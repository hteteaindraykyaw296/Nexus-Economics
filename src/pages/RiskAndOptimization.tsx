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
import { sensitivity } from "../lib/sensitivity";
export default function Risk() {
  const { m, set, meta } = useLab();
  const [target, toggle] = useState<"annual" | "npv">("npv");
  const data = sensitivity(m, target).map((d) => ({
    ...d,
    label: fields[d.key][0],
  }));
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
        <Go to="/lab">Return to lab</Go>
      </div>
      <h2>One variable at a time</h2>
      <p>
        Move each input ±20%, except rejection (±2 percentage points). Keep all
        others fixed. Changes stop at input limits. Ranked by largest absolute
        effect.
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
        title={
          "Sensitivity tornado · change from USD " + fmt(calculate(m)[target])
        }
        summary={
          "Largest tested swing · " +
          data[0].label +
          " (USD " +
          fmt(data[0].impact) +
          ")"
        }
      >
        <BarChart data={data} layout="vertical" barGap={0}>
          <XAxis type="number" />
          <YAxis type="category" width={116} dataKey="label" />
          <ReferenceLine x={0} />
          <Tooltip formatter={(v) => fmt(Number(v))} />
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
        head={["Driver", "Lower input Δ USD", "Higher input Δ USD"]}
        rows={data.map((d) => [d.label, fmt(d.low), fmt(d.high)])}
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
      {m.water > 0 && m.volume > 0 ? (
        <Plot
          title="Water saved (%) vs NPV (USD)"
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
                    Capital USD {fmt(p.capital)}
                    <br />
                    Annual USD {fmt(p.annual)}
                    <br />
                    NPV USD {fmt(p.npv)}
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
          "Capital USD",
          "Extra USD/mo",
          "Water saved %",
          "Annual USD",
          "NPV USD",
          "Status",
        ]}
        rows={points.map((p) => [
          p.name,
          p.model.newWater,
          p.model.newHeat,
          p.model.newChemical,
          p.model.newDefect,
          fmt(p.capital),
          p.model.maintenance,
          fmt(p.waterPct),
          fmt(p.annual),
          fmt(p.npv),
          p.status,
        ])}
      />
    </>
  );
}
