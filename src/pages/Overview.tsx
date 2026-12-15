import { useLabels } from "../i18n/translate";
import { CurrencyCards } from "../components/CurrencyExchangeSimulator";
import ExchangeRateImpactSimulator from "../components/ExchangeRateImpactSimulator";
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
  const tr = useLabels();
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
      <Title name={tr("60-Second Overview")}>
        {tr("Six stages connect the mill floor to the investment decision.")}
      </Title>
      <div className="actions">
        {stages.map((s, j) => (
          <button
            title={tr(s)}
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
        <h2>{tr(stages[i])}</h2>
        <p>{tr(notes[i])}</p>
        {i === 5 && (
          <p>
            {tr(
              "This prototype does not claim to have validated an industrial solution. It demonstrates a structured framework for investigating the technical and economic conditions under which sustainable production could become viable.",
            )}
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
          {tr(playing ? "Pause" : end ? "Replay" : "Play")}
        </button>
        <button className="outline" onClick={() => jump(0)}>
          {tr("Restart")}
        </button>
        <button disabled={!i} onClick={() => jump(i - 1)}>
          {tr("Previous")}
        </button>
        <button disabled={i === 5} onClick={() => jump(i + 1)}>
          {tr("Next")}
        </button>
        <Go to="/lab?mode=advanced">{tr("Try the Model Yourself")}</Go>
      </div>
    </>
  );
}
export function Demo() {
  const tr = useLabels();
  const { money } = useCurrency();
  const [i, step] = useState(0),
    [choice, choose] = useState("Base"),
    [stress, test] = useState(false);
  const { set, market } = useLab();
  const base = marketDefaults[market];
  const selected = { ...base, ...options[choice], strategy: 2 };
  const [preview, previewModel] = useState<typeof selected>();
  const demo =
    stress && i >= 4
      ? { ...selected, demand: selected.capacity * 0.25 }
      : selected;
  const m = i === 5 && preview ? preview : demo;
  const r = calculate(m);
  return (
    <>
      <Title name={tr("Guided Demonstration")}>{tr(notice)}</Title>
      <small>
        {tr("Step")} {i + 1} {tr("of 6")}
      </small>
      <progress value={i + 1} max="6" />
      <h2>
        {tr(
          [
            "Conventional baseline",
            "Choose an intervention",
            "Resource and quality trade-offs",
            "Quality and earnings · Switch currency",
            "Test exchange rates and demand",
            "Demonstration complete",
          ][i],
        )}
      </h2>
      {
        [
          <article>
            {tr("At")} {fmt(r.a.q)} {tr("kg gross output,")} {fmt(r.a.sales)}{" "}
            {tr("kg sell. Revenue of")} {money(r.a.revenue)}{" "}
            {tr("less costs of")} {money(r.a.opex)} {tr("leaves")}{" "}
            {money(r.a.surplus)}
            {tr(
              ". This demonstration matches production to orders within capacity.",
            )}
          </article>,
          <article>
            <label>
              {tr("Illustrative intervention")}
              <select
                value={choice}
                onChange={(e) => {
                  choose(e.target.value);
                  previewModel(undefined);
                  test(false);
                }}
              >
                {["Base", ...Object.keys(options)].map((k) => (
                  <option key={k} value={k}>
                    {tr(k)}
                  </option>
                ))}
              </select>
            </label>
            {tr("Base combines lower water, heat and chemical use.")}
          </article>,
          <article>
            <p>
              {tr("Water savings")} {fmt(r.water)} {tr("m³ · Heat savings")}{" "}
              {fmt(r.energy)} {tr("kWh · Rejection")} {m.defect}% →{" "}
              {m.newDefect}%.
            </p>
            <Compare m={m} />
          </article>,
          <>
            <p>
              {tr("At")} {m.newDefect}
              {tr("% rejection the monthly surplus changes by")} {money(r.gain)}
              {tr(". Rejection can limit sales or require extra production.")}
            </p>
            <CurrencyCards />
            <Metrics m={m} />
            <p>
              NPV {money(r.npv)} · {tr(decision(m)[0])}
            </p>
          </>,
          <>
            <ExchangeRateImpactSimulator demo={demo} onPreview={previewModel} />
            <button
              onClick={() => {
                previewModel(undefined);
                test(!stress);
              }}
            >
              {tr(
                stress
                  ? "Restore original demand"
                  : "Reduce demand to 25% of capacity",
              )}
            </button>
            <p>
              {tr("Demand")} {fmt(m.demand)} {tr("kg · Sold")} {fmt(r.b.sales)}{" "}
              kg · NPV {money(r.npv)}
            </p>
            <Metrics m={m} />
          </>,
          <>
            <p>
              {tr("Initial decision ·")} {tr(decision(selected)[0])} NPV{" "}
              {money(calculate(selected).npv)}
            </p>
            <p>
              {tr("Selected demand")} {fmt(m.demand)} kg · NPV {money(r.npv)}
            </p>
            <Decision m={m} />
          </>,
        ][i]
      }
      <div className="actions">
        <button disabled={!i} onClick={() => step(i - 1)}>
          {tr("Previous")}
        </button>
        {i < 5 ? (
          <button
            onClick={() => {
              if (i === 3) previewModel(undefined);
              step(i + 1);
            }}
          >
            {tr("Next")}
          </button>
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
            {tr("Open result in lab")}
          </Link>
        )}
        <button
          className="outline"
          onClick={() => {
            step(0);
            choose("Base");
            previewModel(undefined);
            test(false);
          }}
        >
          {tr("Reset demonstration")}
        </button>
        <Link to="/lab?mode=advanced">{tr("Skip demonstration")}</Link>
      </div>
    </>
  );
}
