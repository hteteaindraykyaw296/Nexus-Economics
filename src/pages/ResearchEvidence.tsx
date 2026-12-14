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
      <Title name="Research & Evidence">{subtitle}</Title>
      <h2>{t("Research perimeter", "သုတေသန နယ်ပယ်နှင့် ကန့်သတ်ချက်များ")}</h2>
      <div className="grid">
        <article>
          <h3>In scope</h3>Exploratory techno-economic modelling of simplified
          textile processes, resource savings, financial screening, quality
          trade-offs and adoption concepts.
        </article>
        <article>
          <h3>Outside scope</h3>Factory audits, industrial experiments,
          validated kinetics, certified designs, full life-cycle assessment, tax
          and financing models, market forecasts, investment advice and
          confirmed partnerships.
        </article>
      </div>
      <p>{t(limits, disclosureMY)}</p>
      <p>
        {t(
          limitation,
          "ဈေးကွက်အချက်အလက်များဖြင့် လုပ်ငန်းတစ်ခုချင်း၏ ဝယ်လိုအားနှင့် အမြတ်ကို အတည်မပြုနိုင်ပါ။ ဈေးနှုန်း၊ ထုတ်လုပ်စရိတ်နှင့် ဝယ်လိုအားတို့ကို လက်တွေ့ကွင်းဆင်း စစ်ဆေးရန် လိုအပ်ပါသည်။",
        )}
      </p>
      <Link to="/market">Regional evidence and exchange-rate sources →</Link>
      <details>
        <summary>Current {market} assumptions · E3</summary>
        <p>
          All local operating inputs are hypothetical. <RateNote />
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
      <Go to="/brief">Print research brief</Go>
      <h2 tabIndex={-1} id="method">
        Research methodology
      </h2>
      <p>{method}</p>
      <details>
        <summary>Equations and financial assumptions</summary>
        <p>
          Saleable mass = gross kg × (1 − rejected fraction). Unit cost =
          monthly OPEX / saleable mass. Intervention downtime reduces gross
          output by its fraction. OPEX includes resources, variable wages and
          other costs, fixed overhead, maintenance and holding expense. For
          responsive production, gross output equals demand divided by
          acceptance fraction, capped at available capacity. Zero yield stops
          responsive production. Full production uses all available capacity.
          Planned production caps the plan at capacity before downtime. The two
          lines face the same demand. Only the intervention can earn the
          hypothetical premium.
        </p>
        <p>
          Annual benefit B = 12 × change in surplus. Capital K includes
          overruns. ROI = 100 × B / K. Payback = 12K / B months for positive B
          and K. NPV = −K + Σ B/(1 + r)ᵗ over years 1 through the horizon.
          Annual r is entered as a percentage. Recurring operating benefits
          proxy cash flows with no taxes, debt, depreciation tax effects or
          working capital changes.
        </p>
        <p>
          With unrestricted demand, fixed output, no holding charge or premium
          and equal gross volumes Q and positive price P and volume, break-even
          rejection = 1 − (baseline surplus + intervention OPEX)/(Q × P). The
          quality ceiling is a separate judgment. This is preliminary screening
          only.
        </p>
      </details>
      <details>
        <summary>Glossary</summary>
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
        Evidence register
      </h2>
      <p>
        Original Myanmar default inputs and outputs only. No E1 published
        empirical measurements are used. E2 provides context, E3 records
        assumptions, E4 marks calculations and E5 covers proposals.
      </p>
      <label>
        Search evidence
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
        rows={evidence(tools)
          .filter((row) =>
            row.join(" ").toLowerCase().includes(q.toLowerCase()),
          )
          .map(([id, name, status, src, value, date, note, url]) => [
            id,
            name,
            <span className="classification">{status}</span>,
            url ? <a href={url}>{src}</a> : src,
            value,
            date,
            note,
          ])}
      />
    </>
  );
}
export function Brief() {
  const t = useText();
  const { money } = useCurrency();
  const { m, meta, market } = useLab(),
    r = calculate(m);
  return (
    <div className="brief">
      <div className="actions">
        <button onClick={() => window.print()}>Print / Save as PDF</button>
        <Link to="/lab?mode=advanced">Edit current scenario</Link>
      </div>
      <section>
        <small>The Nexus Initiative / Research brief · 01</small>
        <h1>Nexus Economics</h1>
        <b>{c.researcher}</b>
        <p>{subtitle}</p>
        <h2>From Process to Profit.</h2>
        <p>
          Smaller textile producers must weigh lower resource bills against
          scarce capital and possible losses from rejected fabric.
        </p>
        <h3>{question}</h3>
        <p>
          Cotton Nexus explores technical feasibility. Nexus Economics
          translates illustrative process changes into costs, investment
          recovery and quality constraints.
        </p>
        <h2>Process and methodology</h2>
        <article>
          {process.map((p) => p[0]).join(" → ")}
          <hr />
          Resource costs + maintenance → operating expenses
          <br />
          Sold kg × effective price → revenue → surplus → investment screening
        </article>
        <p>{method}</p>
        <p>
          {t(
            limitation,
            "ဈေးကွက်အချက်အလက်များဖြင့် လုပ်ငန်းတစ်ခုချင်း၏ ဝယ်လိုအားနှင့် အမြတ်ကို အတည်မပြုနိုင်ပါ။ ဈေးနှုန်း၊ ထုတ်လုပ်စရိတ်နှင့် ဝယ်လိုအားတို့ကို လက်တွေ့ကွင်းဆင်း စစ်ဆေးရန် လိုအပ်ပါသည်။",
          )}
        </p>
        <p>
          Annual benefit equals 12 times the monthly surplus change. Discount
          year-end benefits as cash flows and subtract upfront capital. Check
          rejection against the quality limit before considering returns.
        </p>
      </section>
      <section>
        <small>
          Management decision brief · 02 / E3 assumptions and E4 outputs
        </small>
        <h2>{meta.scenarioName}</h2>
        <p>
          {market} ·{" "}
          {["Planned", "Full capacity", "Demand-responsive"][m.strategy]} ·{" "}
          <RateNote /> · Demand {fmt(m.demand)} kg · {money(m.price)}/kg ·
          Defects {m.defect}% → {m.newDefect}% · Limit {m.limit}%
        </p>
        <Compare m={m} />
        <p>
          Net investment {money(r.capital)} · Annual benefit {money(r.annual)} ·
          ROI {fmt(r.roi)}% · Payback{" "}
          {r.payback
            ? fmt(r.payback) + " months"
            : r.capital
              ? "unavailable"
              : "no outlay"}{" "}
          · {m.years}-year NPV at {m.discount}% {money(r.npv)}
        </p>
        <p>
          Cost reduction of {money(r.a.opex - r.b.opex)} combines with a sales
          change of {money(r.b.revenue - r.a.revenue)} each month. More
          rejection can erase savings.
        </p>
        <Decision m={m} />
        <p>
          {limits} Taxes, financing, working capital and depreciation effects
          are excluded.
        </p>
        <div>
          {sources.map(([s, url]) => (
            <a key={s} href={url}>
              {s} ·{" "}
            </a>
          ))}
        </div>
        <a href={location.href.split("#")[0]}>{location.href.split("#")[0]}</a>
      </section>
    </div>
  );
}
