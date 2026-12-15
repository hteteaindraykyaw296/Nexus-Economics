import { useLabels } from "../i18n/translate";
import { useState } from "react";
import { Link } from "react-router-dom";
import { base, options, presets } from "../data/scenarios";
import { initial } from "../lib/export";
import { Title, Table, useLab } from "../components/common/UI";
export const process = [
  [
    "Raw Cotton",
    "Grade incoming fibre",
    "Labour",
    "Sorting time and usable yield",
    "Contamination",
  ],
  [
    "Preparation",
    "Remove oils and impurities",
    "Water, heat, auxiliaries",
    "Bath and heating expense",
    "Uneven wetting",
  ],
  [
    "Dyeing",
    "Build the target shade",
    "Dyes, auxiliaries, heat, water",
    "Dosing and energy costs",
    "Uneven shade",
  ],
  [
    "Washing",
    "Remove unfixed dye",
    "Water, pump electricity",
    "Intake and discharge loads",
    "Poor wash fastness",
  ],
  [
    "Drying",
    "Remove moisture",
    "Thermal energy, electricity",
    "Fuel demand and line speed",
    "Shrinkage",
  ],
  [
    "Quality Control",
    "Inspect fabric against specification",
    "Labour and electricity",
    "Lost sales or rework",
    "Missed defects",
  ],
  [
    "Saleable Textile",
    "Release accepted output",
    "Labour",
    "Accepted weight earns revenue",
    "Buyer returns",
  ],
];
export default function Process() {
  const tr = useLabels();
  const [i, step] = useState(2),
    [name, select] = useState("Base"),
    { set } = useLab();
  return (
    <>
      <Title name={tr("Process to Profit")}>
        {tr(
          "Follow a simplified cotton line. Select a stage to connect its engineering function to the cost of saleable cloth.",
        )}
      </Title>
      <p>
        {tr("Water + heat + electricity + dyes and auxiliaries + labour ↓")}
      </p>
      <div className="actions">
        {process.map(([s], j) => (
          <button
            key={s}
            className={i === j ? "" : "outline"}
            onClick={() => step(j)}
          >
            {tr(s)}
            {j < 6 ? " →" : ""}
          </button>
        ))}
      </div>
      <article>
        <small>{tr("E3 / Illustrative process")}</small>
        <h2>{tr(process[i][0])}</h2>
        <div className="grid">
          {process[i].slice(1).map((s, j) => (
            <div key={s}>
              <b>
                {tr(
                  ["Function", "Inputs", "Economic effect", "Quality risk"][j],
                )}
              </b>
              <p>{tr(s)}</p>
            </div>
          ))}
        </div>
      </article>
      <p>
        {tr(
          "↓ Wastewater · Rejected fabric · Reprocessing needs · Saleable products",
        )}
      </p>
      <h2>{tr("From engineering quantities to money")}</h2>
      <Table
        head={["Process measure", "Economic translation"]}
        rows={[
          ["Water", "m³ × water tariff"],
          ["Heat", "Thermal kWh × heat price"],
          ["Electricity", "Electric kWh × power tariff"],
          ["Chemicals", "kg × chemical price"],
          ["Processing time", "Cycle time can change output and labour hours"],
          ["Dye uniformity", "Uneven colour may lead to rejection or rework"],
          ["Dye uptake", "Utilization can affect dose and shade quality"],
        ]}
      />
      <p>
        {tr(
          "Defects are hypothetical inputs. Neither uniformity nor uptake predicts a validated rejection rate here.",
        )}
      </p>
      <label>
        {tr("Scenario")}
        <select value={name} onChange={(e) => select(e.target.value)}>
          {Object.keys({ ...presets, ...options }).map((k) => (
            <option key={k} value={k}>
              {tr(k)}
            </option>
          ))}
        </select>
      </label>
      <Link
        className="btn"
        to="/lab?mode=advanced"
        onClick={() =>
          set(presets[name] ?? { ...base, ...options[name] }, {
            ...initial,
            scenarioName: name,
            scenarioId: name.toLowerCase().replaceAll(" ", "-"),
          })
        }
      >
        {tr("Use This Scenario in Feasibility Lab")}
      </Link>
    </>
  );
}
