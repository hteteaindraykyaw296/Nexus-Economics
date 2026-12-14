import { useState, useEffect, lazy, Suspense } from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { base, type Model } from "./data/scenarios";
import { initial, type Meta } from "./lib/export";
import { Context } from "./components/common/UI";
import { projectConfig as c } from "./data/projectConfig";
import Home from "./pages/Home";
const Overview = lazy(() => import("./pages/Overview"));
const Demo = lazy(() =>
  import("./pages/Overview").then((module) => ({ default: module.Demo })),
);
const Process = lazy(() => import("./pages/ProcessToProfit"));
const Lab = lazy(() => import("./pages/FeasibilityLab"));
const Risk = lazy(() => import("./pages/RiskAndOptimization"));
const Adoption = lazy(() => import("./pages/IndustrialAdoption"));
const Evidence = lazy(() => import("./pages/ResearchEvidence"));
const Brief = lazy(() =>
  import("./pages/ResearchEvidence").then((module) => ({
    default: module.Brief,
  })),
);
const About = lazy(() => import("./pages/About"));
const pages = [
  ["/", "Home", Home],
  ["/overview", "60-Second Overview", Overview],
  ["/process", "Process to Profit", Process],
  ["/lab", "Feasibility Lab", Lab],
  ["/risk", "Risk & Optimization", Risk],
  ["/adoption", "Industrial Adoption", Adoption],
  ["/evidence", "Research & Evidence", Evidence],
  ["/about", "About", About],
  ["/demo", "Guided Demonstration", Demo],
  ["/brief", "Research brief", Brief],
] as const;
function Brand() {
  return (
    <Link className="brand" to="/">
      <img
        width="47"
        alt=""
        src={import.meta.env.BASE_URL + "images/mark.svg"}
      />
      <div>
        Nexus
        <br />
        Economics
      </div>
    </Link>
  );
}
export default function App() {
  const [open, toggle] = useState(false),
    [m, update] = useState(base),
    [meta, identify] = useState(initial);
  const { pathname } = useLocation();
  useEffect(() => {
    toggle(false);
    window.scrollTo(0, 0);
    document.title =
      (pages.find((p) => p[0] === pathname)?.[1] ?? "Page") +
      " | Nexus Economics";
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [pathname]);
  function set(v: Model, id?: Meta) {
    update(v);
    if (id) identify(id);
  }
  return (
    <Context.Provider value={{ m, set, meta }}>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <div className="wrap top">
          <Brand />
          <button
            className="menu"
            aria-expanded={open}
            aria-label="Navigation"
            aria-controls="nav"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav id="nav" className={open ? "open" : ""}>
            {pages.slice(0, 8).map(([url, title]) => (
              <NavLink key={url} onClick={() => toggle(false)} to={url}>
                {title}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main tabIndex={-1} className={pathname === "/" ? "" : "wrap inner"}>
        <Suspense fallback={<p role="status">Loading…</p>}>
          <Routes>
            {pages.map(([url, , Page]) => (
              <Route key={url} path={url} element={<Page />} />
            ))}
            <Route path="*" element={<Link to="/">Return home</Link>} />
          </Routes>
        </Suspense>
      </main>
      <footer>
        <div className="wrap actions">
          <Brand />
          <div>
            Engineering Sustainability. Evaluating Viability.
            <br /> Enabling Industrial Transformation.
          </div>
          <Link to="/brief">Research brief</Link>
          <Link to="/evidence">Evidence register</Link>
          <a href={c.cottonNexusUrl}>Cotton Nexus ↗</a>
          {import.meta.env.VITE_SOURCE_ZIP && (
            <a href={import.meta.env.VITE_SOURCE_ZIP} download>
              Download project ZIP
            </a>
          )}
        </div>
      </footer>
    </Context.Provider>
  );
}
