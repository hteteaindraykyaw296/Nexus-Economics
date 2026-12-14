import { type Model, type Field, fields, keys } from "../data/scenarios";
export function validField(k: Field, v: number) {
  return (
    Number.isFinite(v) &&
    (k !== "strategy" || Number.isInteger(v)) &&
    v >= 0 &&
    v <= (fields[k][3] ?? 1e7) &&
    (k !== "years" || (v >= 1 && Number.isInteger(v)))
  );
}
export function valid(m: Model) {
  return !!m && keys.every((k) => validField(k, m[k]));
}
