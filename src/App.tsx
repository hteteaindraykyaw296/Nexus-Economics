import { useLabels } from "./i18n/translate";
import { useState, useEffect, lazy, Suspense } from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import { Language, useText, researchLinks } from "./data/language";
import { Research, Credits, Stories } from "./pages/Documentary";
import { FlaskConical, Menu, X, Globe2, ChevronDown } from "lucide-react";
import { base, type Model } from "./data/scenarios";
import { initial, type Meta } from "./lib/export";
import { Context } from "./components/common/UI";
import { projectConfig as c } from "./data/projectConfig";
import CurrencySelector from "./components/CurrencySelector";
import ExchangeRateSettings from "./components/ExchangeRateSettings";
import { CurrencyContext, verifyRate } from "./lib/currency";
import { defaults, type Currency, type Rate } from "./data/exchangeRates";
import { marketDefaults, keys, type Market } from "./data/scenarios";
import Home from "./pages/Home";
const Overview = lazy(() => import("./pages/Overview"));
const Demo = lazy(() =>
  import("./pages/Overview").then((module) => ({ default: module.Demo })),
);
const Process = lazy(() => import("./pages/ProcessToProfit"));
const Lab = lazy(() => import("./pages/Lab"));
const Community = lazy(() => import("./pages/Community"));
const Risk = lazy(() => import("./pages/RiskAndOptimization"));
const Adoption = lazy(() => import("./pages/IndustrialAdoption"));
const Evidence = lazy(() => import("./pages/ResearchEvidence"));
const Brief = lazy(() =>
  import("./pages/ResearchEvidence").then((module) => ({
    default: module.Brief,
  })),
);
const About = lazy(() => import("./pages/About"));
const MarketIntelligence = lazy(() => import("./pages/MarketIntelligence"));
const MathPage = lazy(() => import("./pages/Math"));
const pages = [
  ["/math", "Your Math", MathPage],
  ["/", "Home", Home],
  ["/community", "For Weavers & Small Enterprises", Community],
  ["/research", "Our Research", Research],
  ["/credits", "Photo Credits", Credits],
  ["/stories", "Stories from the Loom", Stories],
  ["/overview", "60-Second Overview", Overview],
  ["/process", "Process to Profit", Process],
  ["/lab", "Feasibility Lab", Lab],
  ["/risk", "Risk & Optimization", Risk],
  ["/market", "Market Intelligence", MarketIntelligence],
  ["/adoption", "Industrial Adoption", Adoption],
  ["/evidence", "Research & Evidence", Evidence],
  ["/about", "About", About],
  ["/demo", "Guided Demonstration", Demo],
  ["/brief", "Research brief", Brief],
] as const;
function Brand() {
  return (
    <Link className="brand" lang="en" to="/">
      <img
        width="62"
        alt=""
        src={import.meta.env.BASE_URL + "images/emblem.webp"}
      />
      <span>Nexus Economics</span>
    </Link>
  );
}
export default function App() {
  const [my, setMy] = useState(() => localStorage.getItem("language") === "my");
  useEffect(() => {
    document.documentElement.lang = my ? "my" : "en";
    localStorage.setItem("language", my ? "my" : "en");
  }, [my]);
  return (
    <Language.Provider value={my}>
      <Site my={my} setMy={setMy} />
    </Language.Provider>
  );
}
function Site({ my, setMy }: { my: boolean; setMy: (v: boolean) => void }) {
  const tr = useLabels();
  const t = useText();
  const [research, expand] = useState(false);
  const [open, toggle] = useState(false),
    [market, switchMarket] = useState<Market>("Myanmar");
  const [records, save] = useState(() => ({
    Myanmar: { m: base, meta: initial, overrides: [] as string[] },
    Thailand: {
      m: marketDefaults.Thailand,
      meta: initial,
      overrides: [] as string[],
    },
  }));
  const { m, meta, overrides } = records[market];
  const [currency, select] = useState<Currency>(() => {
      const c = localStorage.getItem("currency");
      return c === "THB" || c === "USD" ? c : "MMK";
    }),
    [rates, store] = useState(defaults);
  useEffect(() => localStorage.setItem("currency", currency), [currency]);
  const [original, remember] = useState<Partial<typeof records>>({});
  const prior = original[market];
  function undo() {
    if (prior) {
      restore(market, prior.m, prior.meta, prior.overrides);
      remember({ ...original, [market]: undefined });
    }
  }
  function applyShock(v: Model) {
    if (!prior) {
      remember({ ...original, [market]: records[market] });
      set(v);
    }
  }
  function apply(r: Rate) {
    store((prev) => ({ ...prev, [r.currency]: verifyRate(r) }));
    select(r.currency);
  }
  function restore(v: Market, model: Model, id: Meta, imported?: string[]) {
    switchMarket(v);
    save((prev) => ({
      ...prev,
      [v]: {
        m: model,
        meta: id,
        overrides:
          imported ?? keys.filter((k) => marketDefaults[v][k] !== model[k]),
      },
    }));
  }
  const { pathname, search } = useLocation();
  useEffect(() => {
    toggle(false);
    expand(false);
    window.scrollTo(0, 0);
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [pathname, search]);
  useEffect(() => {
    document.title =
      tr(pages.find((p) => p[0] === pathname)?.[1] ?? "Page") +
      " | Nexus Economics";
  }, [pathname, my]);
  function set(v: Model, id?: Meta) {
    if (id && id.scenarioId !== "demo") {
      // Presets change the process while retaining this market’s starting economics.
      const defaults = marketDefaults[market];
      v = {
        ...v,
        price: defaults.price,
        labour: defaults.labour,
        other: defaults.other,
        fixed: defaults.fixed,
      };
    }
    save((prev) => ({
      ...prev,
      [market]: {
        m: v,
        meta: id ?? meta,
        overrides: id
          ? []
          : [...new Set([...overrides, ...keys.filter((k) => v[k] !== m[k])])],
      },
    }));
  }
  return (
    <CurrencyContext.Provider
      value={{ fx: rates[currency], rates, select, apply }}
    >
      <Context.Provider
        value={{
          applyShock,
          undo: prior ? undo : undefined,
          m,
          set,
          meta,
          market,
          switchMarket,
          restore,
          overrides,
        }}
      >
        <a
          className="skip"
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("main")?.focus();
          }}
        >
          {tr("Skip to content")}
        </a>
        <header
          lang={my ? "my" : "en"}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              if (open)
                document.querySelector<HTMLButtonElement>(".menu")?.focus();
              else if (research)
                document
                  .querySelector<HTMLButtonElement>(".researchNav button")
                  ?.focus();
              expand(false);
              toggle(false);
            }
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) expand(false);
          }}
        >
          <div className="wrap top">
            <Brand />
            <nav
              id="nav"
              className={open ? "open" : ""}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) {
                  toggle(false);
                  expand(false);
                }
              }}
            >
              {[
                ["/", "Home", "ပင်မ"],
                ["/math", "Your Math", "ကိုယ်တိုင်တွက်ရန်"],
                ["/community", "For Weavers & Enterprises", "ရက်ကန်းလုပ်ငန်းရှင်များ"],
                ["/market", "Market Insights", "ဈေးကွက်"],
              ].map(([url, en, mm]) => (
                <NavLink to={url} key={url}>
                  {t(en, mm)}
                </NavLink>
              ))}
              <div className="researchNav">
                <button
                  aria-expanded={research}
                  aria-controls="submenu"
                  onClick={() => expand(!research)}
                >
                  {t("Our Research")}
                  <ChevronDown size={15} />
                </button>
                {research && (
                  <div id="submenu">
                    {researchLinks.map(([url, en, mm]) => (
                      <Link to={url} key={url}>
                        {t(en, mm)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <NavLink to="/about">{t("About")}</NavLink>
              <NavLink className="btn labLink" to="/lab">
                <FlaskConical size={19} />
                {t("Feasibility Lab", "တွက်ချက်ရန်")}
              </NavLink>
            </nav>
            <div className="utilities">
              <label className="language">
                <Globe2 size={18} />
                <select
                  aria-label="Language / ဘာသာစကား"
                  value={my ? "my" : "en"}
                  onChange={(e) => setMy(e.target.value === "my")}
                >
                  <option value="en" aria-label="EN — English">
                    EN
                  </option>
                  <option value="my" aria-label="မြန်မာ — Burmese">
                    မြန်မာ
                  </option>
                </select>
              </label>
              <CurrencySelector />
              <button
                className="menu"
                aria-expanded={open}
                aria-label={t("Navigation")}
                aria-controls="nav"
                onClick={() => {
                  toggle(!open);
                  if (!open)
                    requestAnimationFrame(() =>
                      document
                        .querySelector<HTMLAnchorElement>("#nav a")
                        ?.focus(),
                    );
                }}
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
        {my && (
          <div lang="my" className="draft">
            မြန်မာဘာသာပြန် မူကြမ်း · စစ်ဆေးအတည်ပြုရန် လိုအပ်ပါသည်။
          </div>
        )}
        {[
          "/math",
          "/lab",
          "/market",
          "/risk",
          "/process",
          "/demo",
          "/evidence",
          "/brief",
        ].includes(pathname) && (
          <ExchangeRateSettings key={currency + rates[currency].rate} />
        )}
        <main
          id="main"
          tabIndex={-1}
          lang={my ? "my" : "en"}
          className={pathname === "/" ? "" : "wrap inner"}
        >
          {prior && (
            <button onClick={undo}>
              {t("Restore pre-shock Lab scenario")}
            </button>
          )}
          <Suspense fallback={<p role="status">{t("Loading…")}</p>}>
            <Routes>
              {pages.map(([url, , Page]) => (
                <Route
                  key={url}
                  path={url}
                  element={
                    url === "/lab" ? (
                      <Page
                        key={
                          market +
                          currency +
                          rates[currency].rate +
                          Boolean(prior)
                        }
                      />
                    ) : (
                      <Page />
                    )
                  }
                />
              ))}
              <Route
                path="*"
                element={<Link to="/">{t("Return home")}</Link>}
              />
            </Routes>
          </Suspense>
        </main>
        <footer>
          <div className="wrap actions">
            <Brand />
            <div>
              {c.researcher}
              <br />
              {tr("Independent exploratory research prototype.")}
              <br />
              {tr("The Nexus Initiative · Project 02 · SDG 9 and SDG 12")}
            </div>
            <Link to="/credits">{tr("Photo Credits")}</Link>
            <Link to="/brief">{tr("Research brief")}</Link>
            <Link to="/evidence">{tr("Evidence register")}</Link>
            <a href={c.cottonNexusUrl}>{tr("Project 01 · Cotton Nexus ↗")}</a>
            {import.meta.env.VITE_SOURCE_ZIP && (
              <a href={import.meta.env.VITE_SOURCE_ZIP} download>
                {tr("Download project ZIP")}
              </a>
            )}
          </div>
        </footer>
      </Context.Provider>
    </CurrencyContext.Provider>
  );
}
