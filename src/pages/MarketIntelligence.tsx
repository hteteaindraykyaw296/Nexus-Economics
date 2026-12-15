import { useLabels } from "../i18n/translate";
import { useState } from "react";
import { Title, Go } from "../components/common/UI";
import {
  contexts,
  segments,
  limitation,
  reports,
  retrieved,
} from "../data/markets";
import { rates } from "../data/exchangeRates";
export default function Market() {
  const tr = useLabels();
  const [focus, pick] = useState(0);
  return (
    <>
      <Title name={tr("Market Intelligence")}>
        {tr(
          "Understanding Demand, Competitiveness, and Industrial Viability in Myanmar and Thailand.",
        )}
      </Title>
      <small>
        {tr("E2 / Published context · retrieved")} {tr(retrieved)}
      </small>
      <div className="grid regions">
        {contexts.map(({ title, metric, measure, text, check, refs }) => (
          <article key={title}>
            <h3>{tr(title)}</h3>
            <b className="stat">{tr(metric)}</b>
            <b>{tr(measure)}</b>
            <p>{tr(text)}</p>
            <details>
              <summary>{tr("Questions for a mill")}</summary>
              {tr(check)}
            </details>
            {refs.map((j) => (
              <div className="citation" key={j}>
                <a target="_blank" rel="noreferrer" href={reports[j][2]}>
                  {tr(reports[j][0])}
                </a>
                <br />
                {tr(j === 4 ? "Secondary reporting · " : "")}
                {tr(reports[j][1])}
              </div>
            ))}
          </article>
        ))}
      </div>
      <p>{tr(limitation)}</p>
      <Go to="/lab?mode=advanced">{tr("Test a demand assumption")}</Go>
      <h2>{tr("Textile market segments")}</h2>
      <p>
        {tr(
          "E5 · Select a segment to explore a proposed opportunity. Price sensitivity and customer groups are research questions.",
        )}
      </p>
      <div className="grid regions">
        {segments.map(
          (
            [title, product, buyers, quality, price, sustainability, challenge],
            i,
          ) => (
            <article key={title} className="segment">
              <button
                className="swatch"
                onClick={() => pick(i === focus ? -1 : i)}
                aria-expanded={i === focus}
              >
                <span>{tr(title)}</span>
              </button>
              <p>
                {tr(product)} · {tr(buyers)}
              </p>
              {i === focus && (
                <dl>
                  {[quality, price, sustainability, challenge].map((v, k) => (
                    <div key={v}>
                      <dt>
                        {tr(
                          [
                            "Quality requirement",
                            "Price sensitivity",
                            "Sustainability check",
                            "Operational challenge",
                          ][k],
                        )}
                      </dt>
                      <dd>{tr(v)}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <small>{tr("E5 · Requires validation")}</small>
            </article>
          ),
        )}
      </div>
      <h2>{tr("Exchange-rate snapshots")}</h2>
      <p>
        {tr("Central bank snapshots · retrieved")} {tr(retrieved)}
        {tr(
          ". Dated observations are independent of the hypothetical operating assumptions. Enterprise rates may differ.",
        )}
      </p>
      <div className="grid">
        {rates.slice(0, 4).map((r) => (
          <article key={r.type}>
            <a href={r.source}>{tr(r.type)}</a>
            <p>
              1 USD ={" "}
              {r.rate.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 3,
              })}{" "}
              {tr(r.currency)} · {tr(r.date)}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
