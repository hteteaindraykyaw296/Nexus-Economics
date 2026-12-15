import type { Currency } from "../data/exchangeRates";
import type { Model } from "../data/scenarios";
import { valid } from "./validation";
export type Quotes = Record<Currency, number>;
function positive(n: number) {
  if (!Number.isFinite(n) || n <= 0) throw RangeError();
  return n;
}
function amount(n: number) {
  if (!Number.isFinite(n) || n < 0) throw RangeError();
  return n;
}
export function exchangeAmount(
  n: number,
  source: Currency,
  target: Currency,
  q: Quotes,
) {
  return amount((amount(n) / positive(q[source])) * positive(q[target]));
}
export function impact(
  cost: number,
  old: number,
  next: number,
  percent: number,
) {
  if (amount(percent) > 100) throw RangeError();
  const change = positive(next) / positive(old) - 1;
  const adjusted = amount(positive(cost) * (1 + (percent / 100) * change));
  return {
    adjusted,
    difference: adjusted - cost,
    percent: (100 * (adjusted - cost)) / cost,
    change,
  };
}
export type Expense = "capital" | "maintenance" | "chemicalPrice";
export function transfer(m: Model, key: Expense, local: number, quote: number) {
  const result = { ...m, [key]: amount(local) / positive(quote) };
  if (!valid(result)) throw RangeError();
  return result;
}
