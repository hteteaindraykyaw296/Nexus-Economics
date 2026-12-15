import { useLabels } from "../i18n/translate";
import { useState } from "react";
import { interventions, profiles } from "../data/interventions";
import { fmt } from "../lib/economics";
import { Title, Table } from "../components/common/UI";
const factors = [
  "Affordability",
  "Resource efficiency",
  "Ease of implementation",
  "Quality protection",
  "Maintenance capability",
];
export default function Adoption() {
  const tr = useLabels();
  const [i, pick] = useState(0),
    [weights, set] = useState<number[]>([...profiles[0][2]]);
  const total = weights.reduce((a, b) => a + b);
  return (
    <>
      <Title name={tr("Industrial Adoption")}>
        {tr(
          "E5 · Proposed interventions for pilot testing. Benefits, capital needs and complexity require site verification.",
        )}
      </Title>
      <Table
        head={[
          "Approach",
          "Principle and potential benefit",
          "Cost and operation",
          "Quality",
          "Maintenance",
          "Validation",
        ]}
        rows={interventions.map((row) => row.slice(0, 6).map(String))}
      />
      <h2>{tr("Technology screening matrix")}</h2>
      <p>
        {tr(
          "Choose an illustrative enterprise to set initial weights. These profiles and ratings are judgments, with no survey data.",
        )}
      </p>
      <label>
        {tr("Enterprise")}
        <select
          value={i}
          onChange={(e) => {
            const n = +e.target.value;
            pick(n);
            set([...profiles[n][2]]);
          }}
        >
          {profiles.map(([name], j) => (
            <option key={name} value={j}>
              {tr(name)}
            </option>
          ))}
        </select>
      </label>
      <p>{tr(profiles[i][1])}</p>
      <div className="grid five">
        {factors.map((name, j) => (
          <label key={j}>
            {tr(name)} · {tr(weights[j])}
            <input
              type="range"
              min="0"
              max="5"
              value={weights[j]}
              onChange={(e) =>
                set(weights.map((w, k) => (k === j ? +e.target.value : w)))
              }
            />
          </label>
        ))}
      </div>
      <p>
        {tr(
          "Rating 1–5, higher is better. Multiply each rating by its weight and divide the sum by total weight (",
        )}
        {tr(total)}).{" "}
        {tr(total === 0 ? "Select a positive weight to score designs." : "")}
      </p>
      <Table
        head={["Technology", ...factors, "Score / 5"]}
        rows={interventions.map((row) => [
          row[0],
          ...row[6],
          fmt(
            total
              ? row[6].reduce<number>((s, v, j) => s + v * weights[j], 0) /
                  total
              : null,
          ),
        ])}
      />
      <h2>{tr("Myanmar · questions for fieldwork")}</h2>
      <div className="grid">
        <article>
          <h3>{tr("Capital and supply")}</h3>
          {tr(
            "Can financing cover imported equipment and exchange-rate exposure? Check chemical supply, spare parts and lead times against production schedules.",
          )}
        </article>
        <article>
          <h3>{tr("Operations and markets")}</h3>
          {tr(
            "Can energy reliability, workforce training and maintenance capacity sustain output? Test how scale changes unit cost and whether quality meets buyers’ competitive requirements.",
          )}
        </article>
      </div>
      <h2>{tr("Implementation roadmap")}</h2>
      <div className="actions">
        {[
          "Resource audit",
          "Low-cost process improvements",
          "Pilot testing",
          "Technical validation",
          "Economic evaluation",
          "Conditional implementation",
        ].map((s, i) => (
          <b key={s}>
            {i + 1}. {tr(s)}
          </b>
        ))}
      </div>
      <p>
        {tr(
          "Investigate shared wastewater treatment, cooperative equipment ownership, leasing and operator training services. Each concept needs local cost and governance checks.",
        )}
      </p>
    </>
  );
}
