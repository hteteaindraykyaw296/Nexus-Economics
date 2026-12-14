import { useCurrency } from "../lib/currency";
import { useState, useEffect } from "react";
import {
  Factory,
  FlaskConical,
  Droplets,
  Scale,
  ChartNoAxesCombined,
  ClipboardCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import CurrencySelector from "../components/CurrencySelector";
import { marketDefaults, options } from "../data/scenarios";
import { decision, calculate, fmt } from "../lib/economics";
import { initial } from "../lib/export";
import {
  Title,
  Decision,
  Go,
  Metrics,
  useLab,
  notice,
} from "../components/common/UI";
import { Compare } from "./FeasibilityLab";

const stages = [
  "The industrial problem",
  "Cotton Nexus engineering",
  "From consumption to cost",
  "Savings versus quality",
  "Investment and uncertainty",
  "A conditional decision",
];
const notes = [
  "A small textile mill has to pay for heat and water on every kilogram, including rejected cloth. Can it afford to improve its process?",
  "Cotton Nexus models cotton processing. Its engineering questions guide the choice of resources to measure here.",
  "Multiply each quantity by its tariff. Add labour, other expenses and maintenance to find the cost of running the line.",
  "Saving water can still hurt earnings. Each rejected kilogram loses a sale while the mill pays the full processing cost.",
  "Compare the upfront expense with discounted gains. Test lower volumes and higher rejection before trusting a payback estimate.",
  "The framework checks quality first, then operating benefit and investment recovery. A positive result calls for a pilot.",
];
export default function Overview() {
  const [i, step] = useState(0),
    [playing, play] = useState(false),
    [end, finish] = useState(false);
  useEffect(() => {
    if (playing) {
      const t = setTimeout(() => {
        if (i < 5) step(i + 1);
        else {
          play(false);
          finish(true);
        }
      }, 10000);
      return () => clearTimeout(t);
    }
  }, [playing, i]);
  function jump(n: number) {
    play(false);
    finish(false);
    step(n);
  }
  const Icon = [
    Factory,
    FlaskConical,
    Droplets,
    Scale,
    ChartNoAxesCombined,
    ClipboardCheck,
  ][i];
  return (
    <>
      <Title name="60-Second Overview">
        Six stages connect the mill floor to the investment decision.
      </Title>
      <div className="actions">
        {stages.map((s, j) => (
          <button
            title={s}
            key={s}
            className={i === j ? "" : "outline"}
            onClick={() => jump(j)}
          >
            {j * 10}–{j * 10 + 10}s
          </button>
        ))}
      </div>
      <article aria-live="polite">
        <Icon size={60} />
        <h2>{stages[i]}</h2>
        <p>{notes[i]}</p>
        {i === 5 && (
          <p>
            This prototype does not claim to have validated an industrial
            solution. It demonstrates a structured framework for investigating
            the technical and economic conditions under which sustainable
            production could become viable.
          </p>
        )}
      </article>
      <div className="actions">
        <button
          onClick={() => {
            if (end) jump(0);
            play(!playing);
          }}
        >
          {playing ? "Pause" : end ? "Replay" : "Play"}
        </button>
        <button className="outline" onClick={() => jump(0)}>
          Restart
        </button>
        <button disabled={!i} onClick={() => jump(i - 1)}>
          Previous
        </button>
        <button disabled={i === 5} onClick={() => jump(i + 1)}>
          Next
        </button>
        <Go to="/lab?mode=advanced">Try the Model Yourself</Go>
      </div>
    </>
  );
}
export function Demo() {
  const { money } = useCurrency();
  const [i, step] = useState(0),
    [choice, choose] = useState("Base"),
    [stress, test] = useState(false);
  const { set, market } = useLab();
  const base = marketDefaults[market];
  const selected = { ...base, ...options[choice], strategy: 2 };
  const m =
    stress && i >= 4
      ? { ...selected, demand: selected.capacity * 0.25 }
      : selected;
  const r = calculate(m);
  return (
    <>
      <Title name="Guided Demonstration">{notice}</Title>
      <small>Step {i + 1} of 6</small>
      <progress value={i + 1} max="6" />
      <h2>
        {
          [
            "Conventional baseline",
            "Choose an intervention",
            "Resource and quality trade-offs",
            "Quality and earnings",
            "Test weaker demand",
            "Demonstration complete",
          ][i]
        }
      </h2>
      {
        [
          <article>
            At {fmt(r.a.q)} kg gross output, {fmt(r.a.sales)} kg sell. Revenue
            of {money(r.a.revenue)} less costs of {money(r.a.opex)} leaves{" "}
            {money(r.a.surplus)}. This demonstration matches production to
            orders within capacity.
          </article>,
          <article>
            <label>
              Illustrative intervention
              <select
                value={choice}
                onChange={(e) => {
                  choose(e.target.value);
                  test(false);
                }}
              >
                {["Base", ...Object.keys(options)].map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            </label>
            Base combines lower water, heat and chemical use.
          </article>,
          <article>
            <p>
              Water savings {fmt(r.water)} m³ · Heat savings {fmt(r.energy)} kWh
              · Rejection {m.defect}% → {m.newDefect}%.
            </p>
            <Compare m={m} />
          </article>,
          <>
            <p>
              At {m.newDefect}% rejection the monthly surplus changes by{" "}
              {money(r.gain)}. Rejection can limit sales or require extra
              production.
            </p>
            <CurrencySelector />
            <Metrics m={m} />
            <p>
              NPV {money(r.npv)} · {decision(m)[0]}
            </p>
          </>,
          <>
            <button onClick={() => test(!stress)}>
              {stress
                ? "Restore original demand"
                : "Reduce demand to 25% of capacity"}
            </button>
            <p>
              Demand {fmt(m.demand)} kg · Sold {fmt(r.b.sales)} kg · NPV{" "}
              {money(r.npv)}
            </p>
            <Metrics m={m} />
          </>,
          <>
            <p>
              Initial decision · {decision(selected)[0]} NPV{" "}
              {money(calculate(selected).npv)}
            </p>
            <p>
              Selected demand {fmt(m.demand)} kg · NPV {money(r.npv)}
            </p>
            <Decision m={m} />
          </>,
        ][i]
      }
      <div className="actions">
        <button disabled={!i} onClick={() => step(i - 1)}>
          Previous
        </button>
        {i < 5 ? (
          <button onClick={() => step(i + 1)}>Next</button>
        ) : (
          <Link
            className="btn"
            to="/lab?mode=advanced"
            onClick={() =>
              set(m, {
                ...initial,
                scenarioId: "demo",
                scenarioName: choice + (stress ? " stress test" : ""),
              })
            }
          >
            Open result in lab
          </Link>
        )}
        <button
          className="outline"
          onClick={() => {
            step(0);
            choose("Base");
            test(false);
          }}
        >
          Reset demonstration
        </button>
        <Link to="/lab?mode=advanced">Skip demonstration</Link>
      </div>
    </>
  );
}
