import { useLabels } from "../../i18n/translate";
import { createContext, useContext, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useCurrency } from "../../lib/currency";
import type { Model, Market } from "../../data/scenarios";
import type { Meta } from "../../lib/export";
import { calculate, decision, fmt } from "../../lib/economics";
export const Context = createContext<{
  applyShock: (m: Model) => void;
  undo?: () => void;
  market: Market;
  switchMarket: (v: Market) => void;
  restore: (v: Market, m: Model, meta: Meta, overrides?: string[]) => void;
  overrides: string[];
  m: Model;
  meta: Meta;
  set: (m: Model, meta?: Meta) => void;
}>(null!);
export const useLab = () => useContext(Context);
export function Go({ to, children }: { to: string; children: ReactNode }) {
  const tr = useLabels();
  return (
    <Link className="btn" to={to}>
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}
export function Title({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  const tr = useLabels();
  return (
    <div className="title">
      <small>{tr("Nexus Economics / From Process to Profit")}</small>
      <h1>{tr(name)}</h1>
      <p>{children}</p>
    </div>
  );
}
export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  const tr = useLabels();
  return (
    <div className="scroll" tabIndex={0}>
      <table>
        <thead>
          <tr>
            {head.map((x) => (
              <th key={x}>{tr(x)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((x, j) => (
                <td key={j}>{tr(x)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function Metrics({ m }: { m: Model }) {
  const tr = useLabels();
  const r = calculate(m),
    { money } = useCurrency();
  return (
    <div className="grid metrics">
      {[
        ["Water saved", fmt(r.water) + " m³/mo"],
        ["Unit cost change", money(r.unitChange) + "/kg"],
        ["Annual incremental benefit", money(r.annual)],
        [
          "Simple payback",
          r.payback
            ? fmt(r.payback) + " months"
            : r.capital
              ? "No recovery"
              : "No outlay",
        ],
      ].map(([k, v]) => (
        <article key={k}>
          {tr(k)}
          <b>{tr(v)}</b>
        </article>
      ))}
    </div>
  );
}
export function Decision({ m }: { m: Model }) {
  const tr = useLabels();
  const [title, reason] = decision(m);
  return (
    <article
      className={
        m.newDefect > m.limit ||
        calculate(m).npv < 0 ||
        calculate(m).annual <= 0
          ? "warn"
          : "pass"
      }
    >
      <small>{tr("Conditional decision")}</small>
      <h3>{tr(title)}</h3>
      {tr(reason)}
      {calculate(m).b.surplus <= 0 && (
        <p>
          <b>
            {tr(
              "The intervention does not cover monthly operating costs. Relative improvement alone cannot establish business viability.",
            )}
          </b>
        </p>
      )}
      <p>
        {tr(
          "Before investing, meter consumption, test quality, confirm equipment quotes and tariffs, and check maintenance needs and local operating constraints.",
        )}
      </p>
    </article>
  );
}
export const notice =
  "Illustrative model scenario — not observed factory data.";
