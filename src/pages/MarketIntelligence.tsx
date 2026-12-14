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
function Textile({ i }: { i: number }) {
  const ink = [
    "#841c35",
    "#28495c",
    "#23695c",
    "#8d5c30",
    "#6e3d57",
    "#285454",
  ][i];
  return (
    <svg
      viewBox="0 0 300 76"
      aria-label="Illustrative weave pattern"
      role="img"
    >
      <defs>
        <pattern
          id={"swatch" + i}
          width={16 + i * 4}
          height={16 + i * 4}
          patternUnits="userSpaceOnUse"
          patternTransform={"rotate(" + i * 15 + ")"}
        >
          <rect width="38" height="38" fill={ink} />
          <path d="M0 2H38M2 0V38" stroke="#f8e3ad" strokeWidth="2" />
          <path
            d="M4 4L14 14M4 14L14 4"
            stroke="#d6aa52"
            strokeWidth={(i % 3) + 1}
          />
          <path d="M0 8h38M8 0v38" stroke="white" opacity=".38" />
        </pattern>
      </defs>
      <path d="M7 6H296L281 69H0Z" fill={"url(#swatch" + i + ")"} />
      <path d="M276 6L261 69M269 6L254 69" stroke="#fff3cf" strokeWidth="3" />
    </svg>
  );
}
export default function Market() {
  const [focus, pick] = useState(0);
  return (
    <>
      <Title name="Market Intelligence">
        Understanding Demand, Competitiveness, and Industrial Viability in
        Myanmar and Thailand.
      </Title>
      <small>E2 / Published context · retrieved {retrieved}</small>
      <div className="grid regions">
        {contexts.map(({ title, metric, measure, text, check, refs }) => (
          <article key={title}>
            <h3>{title}</h3>
            <b className="stat">{metric}</b>
            <b>{measure}</b>
            <p>{text}</p>
            <details>
              <summary>Questions for a mill</summary>
              {check}
            </details>
            {refs.map((j) => (
              <div className="citation" key={j}>
                <a target="_blank" rel="noreferrer" href={reports[j][2]}>
                  {reports[j][0]}
                </a>
                <br />
                {j === 4 ? "Secondary reporting · " : ""}
                {reports[j][1]}
              </div>
            ))}
          </article>
        ))}
      </div>
      <p>{limitation}</p>
      <Go to="/lab">Test a demand assumption</Go>
      <h2>Textile market segments</h2>
      <p>
        E5 · Select a pattern to explore a proposed opportunity. Price
        sensitivity and customer groups are research questions.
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
                <Textile i={i} />
                <span>{title}</span>
              </button>
              <p>
                {product} · {buyers}
              </p>
              {i === focus && (
                <dl>
                  {[quality, price, sustainability, challenge].map((v, k) => (
                    <div key={v}>
                      <dt>
                        {
                          [
                            "Quality requirement",
                            "Price sensitivity",
                            "Sustainability check",
                            "Operational challenge",
                          ][k]
                        }
                      </dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <small>E5 · Requires validation</small>
            </article>
          ),
        )}
      </div>
      <h2>Exchange-rate snapshots</h2>
      <p>
        Verified central bank tables · retrieved {retrieved}. Dated observations
        are independent of the hypothetical operating assumptions. Enterprise
        rates may differ.
      </p>
      <div className="grid">
        {rates.slice(0, 4).map((r) => (
          <article key={r.type}>
            <a href={r.source}>{r.type}</a>
            <p>
              1 USD ={" "}
              {r.rate.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 3,
              })}{" "}
              {r.currency} · {r.date}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
