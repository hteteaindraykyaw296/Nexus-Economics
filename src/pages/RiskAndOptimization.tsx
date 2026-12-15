import { useLabels } from "../i18n/translate";
import { useCurrency } from "../lib/currency";
import { useState } from "react";
import {
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Legend,
  Tooltip,
  ReferenceLine,
  CartesianGrid,
} from "recharts";
import { useLab, Title, Table, Go } from "../components/common/UI";
import { Plot, teal, grey, red } from "../components/charts/Charts";
import { fields, presets } from "../data/scenarios";
import { initial } from "../lib/export";
import { fmt, calculate } from "../lib/economics";
import { screen } from "../lib/optimization";
import { exposedCosts, sensitivity } from "../lib/sensitivity";
export default function Risk() {
  const tr = useLabels();
  const { money, number, tick, currency } = useCurrency();
  const { m, set, meta } = useLab();
  const [target, toggle] = useState<"annual" | "npv">("npv");
  const data = sensitivity(m, target);
  const stressed = calculate(exposedCosts(m, 0.2));
  const points = screen(m);
  return (
    <>
      <Title name={tr("Risk & Optimization")}>
        {tr(
          "Scenario tests, not forecasts. Presets replace lab inputs. The current selection is",
        )}{" "}
        {tr(meta.scenarioName)}.
      </Title>
      <div className="actions">
        {Object.entries(presets).map(([name, v]) => (
          <button
            key={name}
            onClick={() =>
              set(v, {
                ...initial,
                scenarioName: name,
                scenarioId: name.toLowerCase(),
              })
            }
          >
            {tr(name)}
          </button>
        ))}
        <Go to="/lab?mode=advanced">{tr("Return to lab")}</Go>
      </div>
      <article>
        <small>{tr("E3 / Foreign cost exposure")}</small>
        <h2>{tr("What if foreign currency costs 20% more?")}</h2>
        <p>
          {tr(
            "Set the foreign-invoiced shares. This stress test raises only those portions, keeping the valuation rate and local costs fixed. A separate supplier price test affects imported equipment alone. The two shocks are never stacked.",
          )}
        </p>
        <div className="grid">
          {(["importedEquipment", "importedChemicals"] as const).map((k) => (
            <label key={k}>
              {tr(fields[k][0])} · {tr(m[k])}%
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={m[k]}
                onChange={(e) => set({ ...m, [k]: e.target.valueAsNumber })}
              />
            </label>
          ))}
        </div>
        <p aria-live="polite">
          {tr("Stressed capital")} {money(stressed.capital)}{" "}
          {tr("· Intervention chemicals")} {money(stressed.b.costs.Chemicals)}/
          {tr("mo")} · NPV {money(stressed.npv)} {tr("· Change")}{" "}
          {money(stressed.npv - calculate(m).npv)}
        </p>
      </article>
      <h2>{tr("One variable at a time")}</h2>
      <p>
        {tr(
          "Move each input ±20%, except rejection and downtime (±2 percentage points). Keep all others fixed. Changes stop at input limits. Ranked by largest absolute effect. Shared costs may affect both lines equally, leaving the incremental result unchanged. Zero inputs stay zero under percentage shocks.",
        )}
      </p>
      <label>
        {tr("Outcome")}
        <select
          value={target}
          onChange={(e) => toggle(e.target.value as typeof target)}
        >
          <option value="npv">{tr("Net present value")}</option>
          <option value="annual">{tr("Annual incremental benefit")}</option>
        </select>
      </label>
      <Plot
        height={550}
        title={
          tr("Sensitivity tornado · change from ") + money(calculate(m)[target])
        }
        summary={
          tr("Largest tested swing · ") +
          tr(data[0].label) +
          " (" +
          money(data[0].impact) +
          ")"
        }
      >
        <BarChart
          data={data.map((v) => ({ ...v, label: tr(v.label) }))}
          layout="vertical"
          barGap={0}
        >
          <XAxis tickFormatter={tick} type="number" />
          <YAxis type="category" width={126} interval={0} dataKey="label" />
          <ReferenceLine x={0} />
          <Tooltip formatter={(v) => money(Number(v))} />
          <Legend />
          <Bar
            isAnimationActive={false}
            dataKey="low"
            name={tr("Lower input")}
            fill={red}
          />
          <Bar
            isAnimationActive={false}
            dataKey="high"
            name={tr("Higher input")}
            fill={teal}
          />
        </BarChart>
      </Plot>
      <Table
        head={[
          "Driver",
          tr("Lower input Δ ") + currency,
          tr("Higher input Δ ") + currency,
        ]}
        rows={data.map((d) => [d.label, number(d.low), number(d.high)])}
      />
      <h2>{tr("Finite-scenario multi-objective screening")}</h2>
      <p>
        {tr(
          "Maximize water savings and NPV among eligible designs. A design is dominated if another matches both measures and improves at least one. The comparison covers only these E3 assumptions.",
        )}
      </p>
      <label>
        {tr("Maximum acceptable defects ·")} {m.limit}%
        <input
          type="range"
          min="0"
          max="100"
          step=".1"
          value={m.limit}
          onChange={(e) => set({ ...m, limit: +e.target.value })}
        />
      </label>
      {calculate(m).a.water > 0 ? (
        <Plot
          title={tr("Water saved (%) vs NPV (") + currency + ")"}
          summary={
            points
              .filter((p) => p.status === "Non-dominated")
              .map((p) => tr(p.name))
              .join(", ") +
            " · " +
            points.filter((p) => p.status === "Non-dominated").length +
            tr(" non-dominated designs")
          }
        >
          <ScatterChart margin={{ top: 15, right: 25 }}>
            <CartesianGrid />
            <XAxis
              type="number"
              dataKey="waterPct"
              unit="%"
              domain={["auto", "auto"]}
            />
            <YAxis
              width={78}
              tickFormatter={tick}
              type="number"
              dataKey="npv"
              domain={["auto", "auto"]}
            />
            <Legend />
            <Tooltip
              content={({ payload }) => {
                const p = payload?.[0]?.payload;
                return p ? (
                  <article>
                    {tr(p.name)}
                    <br />
                    {tr("Heat saved")} {fmt(p.energy)} {tr("kWh/mo")}
                    <br />
                    {tr("Defects")} {tr(p.model.newDefect)}%<br />
                    {tr("Capital")} {money(p.capital)}
                    <br />
                    {tr("Annual")} {money(p.annual)}
                    <br />
                    NPV {money(p.npv)}
                  </article>
                ) : null;
              }}
            />
            {["Non-dominated", "Dominated", "Over limit"].map((s, i) => (
              <Scatter
                isAnimationActive={false}
                key={s}
                name={tr(s)}
                data={points.filter((p) => p.status === s)}
                fill={[teal, grey, red][i]}
                shape={i === 0 ? "circle" : i === 1 ? "diamond" : "cross"}
              />
            ))}
          </ScatterChart>
        </Plot>
      ) : (
        <p>
          {tr(
            "Enter positive baseline water and production for percentage screening.",
          )}
        </p>
      )}
      <Table
        head={[
          tr("Scenario"),
          "L/kg",
          tr("Heat kWh/kg"),
          tr("Dose kg/kg"),
          tr("Defects %"),
          tr("Capital ") + currency,
          tr("Extra ") + currency + "/" + tr("mo"),
          tr("Water saved %"),
          tr("Annual ") + currency,
          "NPV " + currency,
          "Status",
        ]}
        rows={points.map((p) => [
          p.name,
          p.model.newWater,
          p.model.newHeat,
          p.model.newChemical,
          p.model.newDefect,
          number(p.capital),
          number(p.model.maintenance),
          fmt(p.waterPct),
          number(p.annual),
          number(p.npv),
          p.status,
        ])}
      />
    </>
  );
}
