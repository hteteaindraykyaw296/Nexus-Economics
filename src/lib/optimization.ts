import { options, type Model } from "../data/scenarios";
import { calculate } from "./economics";
type Point = { waterPct: number | null; npv: number };
export function dominates(a: Point, b: Point) {
  return (
    a.waterPct !== null &&
    b.waterPct !== null &&
    a.waterPct >= b.waterPct &&
    a.npv >= b.npv &&
    (a.waterPct > b.waterPct || a.npv > b.npv)
  );
}
export function screen(m: Model) {
  const set = Object.entries({ "Lab selection": {}, ...options }).map(
    ([name, patch]) => {
      const model = { ...m, ...patch };
      return {
        name,
        model,
        ok: model.newDefect <= m.limit,
        ...calculate(model),
      };
    },
  );
  return set.map((p) => ({
    ...p,
    status: !p.ok
      ? "Over limit"
      : p.waterPct === null
        ? "Undefined"
        : set.some((q) => q.ok && dominates(q, p))
          ? "Dominated"
          : "Non-dominated",
  }));
}
