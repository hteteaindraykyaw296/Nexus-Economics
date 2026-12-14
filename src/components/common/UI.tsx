import { createContext, useContext, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useCurrency } from "../../lib/currency";
import type { Model, Market } from "../../data/scenarios";
import type { Meta } from "../../lib/export";
import { calculate, decision, fmt } from "../../lib/economics";
export const Context = createContext<{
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
  return (
    <div className="title">
      <small>Nexus Economics / From Process to Profit</small>
      <h1>{name}</h1>
      <p>{children}</p>
    </div>
  );
}
export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="scroll" tabIndex={0}>
      <table>
        <thead>
          <tr>
            {head.map((x) => (
              <th key={x}>{x}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((x, j) => (
                <td key={j}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function Metrics({ m }: { m: Model }) {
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
          {k}
          <b>{v}</b>
        </article>
      ))}
    </div>
  );
}
export function Decision({ m }: { m: Model }) {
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
      <small>Conditional decision</small>
      <h3>{title}</h3>
      {reason}
      {calculate(m).b.surplus <= 0 && (
        <p>
          <b>
            The intervention does not cover monthly operating costs. Relative
            improvement alone cannot establish business viability.
          </b>
        </p>
      )}
      <p>
        Before investing, meter consumption, test quality, confirm equipment
        quotes and tariffs, and check maintenance needs and local operating
        constraints.
      </p>
    </article>
  );
}
export const notice =
  "Illustrative model scenario — not observed factory data.";
