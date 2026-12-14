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
  const { money, number, tick, currency } = useCurrency();
  const { m, set, meta } = useLab();
  const [target, toggle] = useState<"annual" | "npv">("npv");
  const data = sensitivity(m, target);
  const stressed = calculate(exposedCosts(m, 0.2));
  const points = screen(m);
  return (
    <>
      <Title name="Risk & Optimization">
        Scenario tests, not forecasts. Presets replace lab inputs. The current
        selection is {meta.scenarioName}.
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
            {name}
          </button>
        ))}
        <Go to="/lab?mode=advanced">Return to lab</Go>
      </div>
      <article>
        <small>E3 / Foreign cost exposure</small>
        <h2>What if foreign currency costs 20% more?</h2>
        <p>
          Set the foreign-invoiced shares. This stress test raises only those
          portions, keeping the valuation rate and local costs fixed. A separate
          supplier price test affects imported equipment alone. The two shocks
          are never stacked.
        </p>
        <div className="grid">
          {(["importedEquipment", "importedChemicals"] as const).map((k) => (
            <label key={k}>
              {fields[k][0]} · {m[k]}%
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
          Stressed capital {money(stressed.capital)} · Intervention chemicals{" "}
          {money(stressed.b.costs.Chemicals)}/mo · NPV {money(stressed.npv)} ·
          Change {money(stressed.npv - calculate(m).npv)}
        </p>
      </article>
      <h2>One variable at a time</h2>
      <p>
        Move each input ±20%, except rejection and downtime (±2 percentage
        points). Keep all others fixed. Changes stop at input limits. Ranked by
        largest absolute effect. Shared costs may affect both lines equally,
        leaving the incremental result unchanged. Zero inputs stay zero under
        percentage shocks.
      </p>
      <label>
        Outcome
        <select
          value={target}
          onChange={(e) => toggle(e.target.value as typeof target)}
        >
          <option value="npv">Net present value</option>
          <option value="annual">Annual incremental benefit</option>
        </select>
      </label>
      <Plot
        height={550}
        title={
          "Sensitivity tornado · change from " + money(calculate(m)[target])
        }
        summary={
          "Largest tested swing · " +
          data[0].label +
          " (" +
          money(data[0].impact) +
          ")"
        }
      >
        <BarChart data={data} layout="vertical" barGap={0}>
          <XAxis tickFormatter={tick} type="number" />
          <YAxis type="category" width={126} interval={0} dataKey="label" />
          <ReferenceLine x={0} />
          <Tooltip formatter={(v) => money(Number(v))} />
          <Legend />
          <Bar
            isAnimationActive={false}
            dataKey="low"
            name="Lower input"
            fill={red}
          />
          <Bar
            isAnimationActive={false}
            dataKey="high"
            name="Higher input"
            fill={teal}
          />
        </BarChart>
      </Plot>
      <Table
        head={[
          "Driver",
          "Lower input Δ " + currency,
          "Higher input Δ " + currency,
        ]}
        rows={data.map((d) => [d.label, number(d.low), number(d.high)])}
      />
      <h2>Finite-scenario multi-objective screening</h2>
      <p>
        Maximize water savings and NPV among eligible designs. A design is
        dominated if another matches both measures and improves at least one.
        The comparison covers only these E3 assumptions.
      </p>
      <label>
        Maximum acceptable defects · {m.limit}%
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
          title={"Water saved (%) vs NPV (" + currency + ")"}
          summary={
            points
              .filter((p) => p.status === "Non-dominated")
              .map((p) => p.name)
              .join(", ") +
            " · " +
            points.filter((p) => p.status === "Non-dominated").length +
            " non-dominated designs"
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
                    {p.name}
                    <br />
                    Heat saved {fmt(p.energy)} kWh/mo
                    <br />
                    Defects {p.model.newDefect}%<br />
                    Capital {money(p.capital)}
                    <br />
                    Annual {money(p.annual)}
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
                name={s}
                data={points.filter((p) => p.status === s)}
                fill={[teal, grey, red][i]}
                shape={i === 0 ? "circle" : i === 1 ? "diamond" : "cross"}
              />
            ))}
          </ScatterChart>
        </Plot>
      ) : (
        <p>
          Enter positive baseline water and production for percentage screening.
        </p>
      )}
      <Table
        head={[
          "Scenario",
          "L/kg",
          "Heat kWh/kg",
          "Dose kg/kg",
          "Defects %",
          "Capital " + currency,
          "Extra " + currency + "/mo",
          "Water saved %",
          "Annual " + currency,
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
