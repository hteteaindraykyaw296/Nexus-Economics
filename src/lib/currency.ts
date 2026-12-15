import { createContext, useContext } from "react";
import { type Rate, type Currency, rates } from "../data/exchangeRates";
export function validRate(rate: number, date: string) {
  return (
    Number.isFinite(rate) &&
    rate >= 1e-6 &&
    rate <= 1e7 &&
    typeof date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    Number.isFinite(Date.parse(date)) &&
    new Date(date).toISOString().slice(0, 10) === date
  );
}
export function verifyRate(r: Rate): Rate {
  const known = rates.find(
    (x) =>
      x.currency === r?.currency &&
      x.type === r.type &&
      x.rate === r.rate &&
      x.date === r.date,
  );
  if (known) return known;
  if (
    r?.type === "Custom" &&
    (r.currency === "MMK" || r.currency === "THB") &&
    validRate(r.rate, r.date)
  )
    return {
      currency: r.currency,
      type: "Custom",
      date: r.date,
      rate: r.rate,
      source: "Manual override",
    };
  throw Error("Invalid exchange rate");
}
export function currencyTools(snapshot: Rate) {
  const { currency, rate } = verifyRate(snapshot);
  const convert = (v: number) => v * rate;
  const number = (v: number | null) => {
    if (v === null || !Number.isFinite(v)) return "N/A";
    const n = convert(v),
      a = Math.abs(n);
    if (a > 0 && a < 0.0001) return n.toExponential(3);
    const digits = currency === "MMK" && a >= 1000 ? 0 : 2;
    return n.toLocaleString("en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: a > 0 && a < 1 ? 6 : digits,
    });
  };
  return {
    currency,
    convert,
    number,
    money: (v: number | null) =>
      v === null ? "N/A" : currency + " " + number(v),
    tick: (v: number) =>
      convert(v).toLocaleString("en-US", {
        notation: "compact",
        maximumSignificantDigits: 3,
      }),
    usd: (v: number) => v / rate,
  };
}
export const CurrencyContext = createContext<{
  fx: Rate;
  rates: Record<Currency, Rate>;
  select: (c: Currency) => void;
  apply: (r: Rate) => void;
}>(null!);
export function useCurrency() {
  const state = useContext(CurrencyContext);
  return { ...state, ...currencyTools(state.fx) };
}
