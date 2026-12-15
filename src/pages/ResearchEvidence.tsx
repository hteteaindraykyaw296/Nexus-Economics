import { useLabels } from "../i18n/translate";
import { useCurrency } from "../lib/currency";
import { useLocation } from "react-router-dom";
import { useText, disclosureMY } from "../data/language";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { limitation } from "../data/markets";
import { inputRegister } from "../lib/export";
import { RateNote } from "../components/ExchangeRateSettings";
import { evidence, sources } from "../data/evidence";
import { projectConfig as c, question, subtitle } from "../data/projectConfig";
import {
  Title,
  Table,
  Go,
  Decision,
  useLab,
  notice,
} from "../components/common/UI";
import { calculate, fmt } from "../lib/economics";
import { process } from "./ProcessToProfit";
import { Compare } from "./FeasibilityLab";
const method =
  "Multiply gross mass by input intensity and price. Divide litres by 1,000 for m³. Sales are capped by demand. Revenue equals sold kg times the effective price. Current costs include unsold output without inventory accounting adjustments. Subtract operating costs from sales to find pre-tax, pre-financing surplus. Rejects earn zero and their costs enter only once.";
const limits =
  "Assumed inputs and secondary context cannot establish factory profitability. Verify technical relationships, prices and operating conditions before implementation.";
export default function Evidence() {
  const tr = useLabels();
  const { search: query } = useLocation(),
    t = useText();
  useEffect(() => {
    const id = new URLSearchParams(query).get("section");
    if (id === "register" || id === "method") {
      const frame = requestAnimationFrame(() =>
        document.getElementById(id)?.focus(),
      );
      return () => cancelAnimationFrame(frame);
    }
  }, [query]);
  const tools = useCurrency(),
    { m, market, overrides } = useLab();
  const [q, search] = useState("");
  return (
    <>
      <Title name={tr("Research & Evidence")}>{tr(subtitle)}</Title>
      <h2>{t("Research perimeter")}</h2>
      <div className="grid">
        <article>
          <h3>{tr("In scope")}</h3>
          {tr(
            "Exploratory techno-economic modelling of simplified textile processes, resource savings, financial screening, quality trade-offs and adoption concepts.",
          )}
        </article>
        <article>
          <h3>{tr("Outside scope")}</h3>
          {tr(
            "Factory audits, industrial experiments, validated kinetics, certified designs, full life-cycle assessment, tax and financing models, market forecasts, investment advice and confirmed partnerships.",
          )}
        </article>
      </div>
      <p>{t(limits, disclosureMY)}</p>
      <p>
        {t(
          limitation,
          "ဈေးကွက်အချက်အလက်များဖြင့် လုပ်ငန်းတစ်ခုချင်း၏ ဝယ်လိုအားနှင့် အမြတ်ကို အတည်မပြုနိုင်ပါ။ ဈေးနှုန်း၊ ထုတ်လုပ်စရိတ်နှင့် ဝယ်လိုအားတို့ကို လက်တွေ့ကွင်းဆင်း စစ်ဆေးရန် လိုအပ်ပါသည်။",
        )}
      </p>
      <Link to="/market">
        {tr("Regional evidence and exchange-rate sources →")}
      </Link>
      <details>
        <summary>
          {tr("Current")} {tr(market)} {tr("assumptions · E3")}
        </summary>
        <p>
          {tr("All local operating inputs are hypothetical.")} <RateNote />
        </p>
        <Table
          head={[
            "Input",
            "Value",
            "Unit",
            "Source",
            "Reference date",
            "Applies to",
            "Uncertainty",
            "Manual",
          ]}
          rows={inputRegister(m, tools.fx, market, overrides).map((v) => [
            v.name,
            v.currency === "—" ? fmt(v.value) : tools.number(m[v.key]),
            v.unit,
            v.source,
            v.referenceDate,
            v.applicability,
            v.uncertainty,
            v.manual ? "Yes" : "No",
          ])}
        />
      </details>
      <Go to="/brief">{tr("Print research brief")}</Go>
      <h2 tabIndex={-1} id="method">
        {tr("Research methodology")}
      </h2>
      <p>{tr(method)}</p>
      <details>
        <summary>{tr("Equations and financial assumptions")}</summary>
        <p>
          {tr(
            "Saleable mass = gross kg × (1 − rejected fraction). Unit cost = monthly OPEX / saleable mass. Intervention downtime reduces gross output by its fraction. OPEX includes resources, variable wages and other costs, fixed overhead, maintenance and holding expense. For responsive production, gross output equals demand divided by acceptance fraction, capped at available capacity. Zero yield stops responsive production. Full production uses all available capacity. Planned production caps the plan at capacity before downtime. The two lines face the same demand. Only the intervention can earn the hypothetical premium.",
          )}
        </p>
        <p>
          {tr(
            "Annual benefit B = 12 × change in surplus. Capital K includes overruns. ROI = 100 × B / K. Payback = 12K / B months for positive B and K. NPV = −K + Σ B/(1 + r)ᵗ over years 1 through the horizon. Annual r is entered as a percentage. Recurring operating benefits proxy cash flows with no taxes, debt, depreciation tax effects or working capital changes.",
          )}
        </p>
        <p>
          {tr(
            "With unrestricted demand, fixed output, no holding charge or premium and equal gross volumes Q and positive price P and volume, break-even rejection = 1 − (baseline surplus + intervention OPEX)/(Q × P). The quality ceiling is a separate judgment. This is preliminary screening only.",
          )}
        </p>
      </details>
      <details>
        <summary>{tr("Glossary")}</summary>
        <Table
          head={["Term", "Meaning"]}
          rows={[
            ["CAPEX", "Upfront capital expenditure"],
            ["OPEX", "Recurring operating expenditure"],
            ["ROI", "Annual benefit as a share of investment"],
            [
              "Payback period",
              "Time for undiscounted gains to recover capital",
            ],
            [
              "NPV",
              "Net present value of future incremental cash flows less initial cost",
            ],
            ["Sensitivity analysis", "Change one input to measure its effect"],
            [
              "Pareto frontier",
              "Eligible choices where improving one goal requires sacrificing another",
            ],
            ["Defect rate", "Rejected share of gross output"],
          ]}
        />
      </details>
      <h2 tabIndex={-1} id="register">
        {tr("Evidence register")}
      </h2>
      <p>
        {tr(
          "Original Myanmar default inputs and outputs only. No E1 published empirical measurements are used. E2 provides context, E3 records assumptions, E4 marks calculations and E5 covers proposals.",
        )}
      </p>
      <label>
        {tr("Search evidence")}
        <input
          type="search"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
      </label>
      <Table
        head={[
          "ID",
          "Claim or input",
          "Classification",
          "Origin",
          "Value and unit",
          "Reference",
          "Applicability and limits",
        ]}
        rows={evidence(tools, tr)
          .filter((row) =>
            row
              .map((v) => tr(v))
              .join(" ")
              .toLowerCase()
              .includes(q.toLowerCase()),
          )
          .map(([id, name, status, src, value, date, note, url]) => [
            <code>{id}</code>,
            name,
            <span className="classification">{tr(status)}</span>,
            url ? <a href={url}>{tr(src)}</a> : src,
            value,
            date,
            note,
          ])}
      />
    </>
  );
}
export function Brief() {
  const tr = useLabels();
  const t = useText();
  const { money } = useCurrency();
  const { m, meta, market } = useLab(),
    r = calculate(m);
  return (
    <div className="brief">
      <div className="actions">
        <button onClick={() => window.print()}>
          {tr("Print / Save as PDF")}
        </button>
        <Link to="/lab?mode=advanced">{tr("Edit current scenario")}</Link>
      </div>
      <section>
        <small>{tr("The Nexus Initiative / Research brief · 01")}</small>
        <h1>Nexus Economics</h1>
        <b>{c.researcher}</b>
        <p>{tr(subtitle)}</p>
        <h2>{tr("From Process to Profit.")}</h2>
        <p>
          {tr(
            "Smaller textile producers must weigh lower resource bills against scarce capital and possible losses from rejected fabric.",
          )}
        </p>
        <h3>{tr(question)}</h3>
        <p>
          {tr(
            "Cotton Nexus explores technical feasibility. Nexus Economics translates illustrative process changes into costs, investment recovery and quality constraints.",
          )}
        </p>
        <h2>{tr("Process and methodology")}</h2>
        <article>
          {process.map((p) => tr(p[0])).join(" → ")}
          <hr />
          {tr("Resource costs + maintenance → operating expenses")}
          <br />
          {tr(
            "Sold kg × effective price → revenue → surplus → investment screening",
          )}
        </article>
        <p>{tr(method)}</p>
        <p>
          {t(
            limitation,
            "ဈေးကွက်အချက်အလက်များဖြင့် လုပ်ငန်းတစ်ခုချင်း၏ ဝယ်လိုအားနှင့် အမြတ်ကို အတည်မပြုနိုင်ပါ။ ဈေးနှုန်း၊ ထုတ်လုပ်စရိတ်နှင့် ဝယ်လိုအားတို့ကို လက်တွေ့ကွင်းဆင်း စစ်ဆေးရန် လိုအပ်ပါသည်။",
          )}
        </p>
        <p>
          {tr(
            "Annual benefit equals 12 times the monthly surplus change. Discount year-end benefits as cash flows and subtract upfront capital. Check rejection against the quality limit before considering returns.",
          )}
        </p>
      </section>
      <section>
        <small>
          {tr("Management decision brief · 02 / E3 assumptions and E4 outputs")}
        </small>
        <h2>{tr(meta.scenarioName)}</h2>
        <p>
          {tr(market)} ·{" "}
          {tr(["Planned", "Full capacity", "Demand-responsive"][m.strategy])} ·{" "}
          <RateNote /> {tr("· Demand")} {fmt(m.demand)} kg · {money(m.price)}/kg
          ·{tr("Defects")} {m.defect}% → {m.newDefect}
          {tr("% · Limit")} {m.limit}%
        </p>
        <Compare m={m} />
        <p>
          {tr("Net investment")} {money(r.capital)} {tr("· Annual benefit")}{" "}
          {money(r.annual)} · ROI {fmt(r.roi)}
          {tr("% · Payback")}{" "}
          {tr(
            r.payback
              ? fmt(r.payback) + " months"
              : r.capital
                ? "unavailable"
                : "no outlay",
          )}{" "}
          · {m.years}
          {tr("-year NPV at")} {m.discount}% {money(r.npv)}
        </p>
        <p>
          {tr("Cost reduction of")} {money(r.a.opex - r.b.opex)}{" "}
          {tr("combines with a sales change of")}{" "}
          {money(r.b.revenue - r.a.revenue)}{" "}
          {tr("each month. More rejection can erase savings.")}
        </p>
        <Decision m={m} />
        <p>
          {tr(limits)}{" "}
          {tr(
            "Taxes, financing, working capital and depreciation effects are excluded.",
          )}
        </p>
        <div>
          {sources.map(([s, url]) => (
            <a key={s} href={url}>
              {tr(s)} ·{" "}
            </a>
          ))}
        </div>
        <a href={location.href.split("#")[0]}>{location.href.split("#")[0]}</a>
      </section>
    </div>
  );
}
