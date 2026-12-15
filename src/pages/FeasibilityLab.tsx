import { useLabels } from "../i18n/translate";
import { useState } from "react";
import { Link } from "react-router-dom";
import { type Field, type Model } from "../data/scenarios";
import { calculate, fmt } from "../lib/economics";
import { useCurrency } from "../lib/currency";
import { download } from "../lib/export";
import { Charts, DemandPlot } from "../components/charts/Charts";
import { Controls } from "../components/calculator/Controls";
import {
  useLab,
  Table,
  Decision,
  Title,
  notice,
} from "../components/common/UI";
export function Compare({ m }: { m: Model }) {
  const tr = useLabels();
  const { a, b, waterPct, heatPct } = calculate(m);
  const { currency, number } = useCurrency();
  const rows = (
    [
      ["Gross kg", "q"],
      ["Acceptable kg", "saleable"],
      ["Sold kg", "sales"],
      ["Unsold kg", "inventory"],
      ["Utilization %", "utilization"],
      ["Fulfillment %", "fulfillment"],
      ["Price USD/kg", "price"],
      ["Variable USD/kg", "variable"],
      ["Water m³", "water"],
      ["Heat kWh", "heat"],
      ["Electricity kWh", "electric"],
      ["Chemicals kg", "chemical"],
      ["Sales USD", "revenue"],
      ["OPEX USD", "opex"],
      ["Surplus USD", "surplus"],
      ["USD/saleable kg", "unit"],
    ] as const
  ).map(([name, key]) => [name, a[key], b[key]] as const);
  return (
    <>
      <Table
        head={["Monthly", "Baseline", "New", "Change"]}
        rows={rows.map(([name, x, y]) => {
          const format = name.includes("USD") ? number : fmt;
          return [
            name.replace("USD", currency),
            format(x),
            format(y),
            format(x !== null && y !== null ? y - x : null),
          ];
        })}
      />
      <p>
        {tr("Water savings")} {fmt(waterPct)}
        {tr("% · Heat savings")} {fmt(heatPct)}
        {tr("%. N/A indicates a zero denominator.")}
      </p>
    </>
  );
}
export function Results({ m }: { m: Model }) {
  const tr = useLabels();
  const r = calculate(m),
    { money } = useCurrency();
  return (
    <div>
      <article aria-live="polite">
        <small>{tr("E4 / Calculated outputs")}</small>
        <h3>{tr("Investment case")}</h3>
        <dl>
          {[
            ["Annual benefit", money(r.annual)],
            [m.years + tr("-year NPV"), money(r.npv)],
            ["Simple annual ROI", r.roi === null ? "N/A" : fmt(r.roi) + "%"],
            [
              "Payback",
              r.payback
                ? fmt(r.payback) + " months"
                : r.capital
                  ? "No recovery"
                  : "No outlay",
            ],
            ["Effective capital", money(r.capital)],
          ].map(([name, value]) => (
            <div key={name}>
              <dt>{tr(name)}</dt>
              <dd>{tr(value)}</dd>
            </div>
          ))}
        </dl>
        <details>
          <summary>{tr("Explain this result")}</summary>
          {tr("Monthly sales change by")} {money(r.b.revenue - r.a.revenue)}{" "}
          {tr("and costs by")} {money(r.b.opex - r.a.opex)}
          {tr(". The difference of")} {money(r.gain)}{" "}
          {tr("repeats for 12 months. NPV discounts each year’s benefit at")}{" "}
          {m.discount}
          {tr("% and subtracts capital.")}
        </details>
      </article>
      <Decision m={m} />
    </div>
  );
}
export default function Lab() {
  const tr = useLabels();
  const { fx } = useCurrency();
  const { m, meta, market, overrides } = useLab(),
    [errors, report] = useState<Field[]>([]);
  return (
    <>
      <Title name={tr("Feasibility Lab")}>
        {tr(notice)}{" "}
        {tr(
          "Demand and Profitability Explorer · Both processes face the same orders. Current production and holding expenses are charged against current sales. Surplus excludes inventory accounting adjustments.",
        )}
      </Title>
      <div className="lab">
        <Controls errors={errors} report={report} />
        {errors.length ? (
          <p role="alert">
            {tr(
              "Insufficient information. Correct highlighted fields. Other pages retain the last valid values.",
            )}
          </p>
        ) : (
          <>
            <div>
              <article>
                <small>{tr("E4 / Baseline vs intervention")}</small>
                <h3>{tr("Monthly comparison")}</h3>
                <Compare m={m} />
                <p>
                  {tr(
                    "Surplus is a simplified pre-tax, pre-financing operating result. Rejected fabric earns nothing. Its cost is already included.",
                  )}
                </p>
              </article>
              <div className="actions">
                <button
                  onClick={() =>
                    download(m, meta, "csv", fx, market, overrides)
                  }
                >
                  {tr("Download CSV")}
                </button>
                <button
                  onClick={() =>
                    download(m, meta, "json", fx, market, overrides)
                  }
                >
                  {tr("Export JSON")}
                </button>
                <Link to="/brief">{tr("Print management decision brief")}</Link>
                <Link to="/risk">{tr("Compare scenarios →")}</Link>
              </div>
            </div>
            <Results m={m} />
          </>
        )}
      </div>
      {!errors.length && (
        <>
          <DemandPlot m={m} />
          <h2>{tr("Quality and investment trade-offs")}</h2>
          <Charts m={m} />
          <p>
            {tr(
              "Incremental operating benefit stands in for cash flow. Taxes, financing, working capital changes and depreciation tax effects are excluded.",
            )}{" "}
            <Link to="/evidence">{tr("Equations and limitations")}</Link>
          </p>
        </>
      )}
    </>
  );
}
