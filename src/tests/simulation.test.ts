import { it, expect } from "vitest";
import { exchangeAmount, impact, transfer } from "../lib/simulation";
import { base } from "../data/scenarios";
import { calculate } from "../lib/economics";
import { defaults } from "../data/exchangeRates";
import { csv, exchange, initial } from "../lib/export";
import { messages, message } from "../i18n/messages";
import { translate } from "../i18n/translate";
import dictionary from "../i18n/my.json";
const quotes = { MMK: 3700, THB: 34, USD: 1 };
const codes = ["MMK", "THB", "USD"] as const;
for (const a of codes)
  for (const b of codes)
    if (a !== b)
      it(a + " to " + b, () =>
        expect(exchangeAmount(100 * quotes[a], a, b, quotes)).toBeCloseTo(
          100 * quotes[b],
        ),
      );
it("does not compound rounding or alter ROI, payback or resource quantities", () => {
  const r = calculate(base);
  for (let i = 0; i < 30; i++) {
    const c = codes[i % 3];
    const { results } = exchange(base, initial, defaults[c]);
    expect(results.roi).toBe(r.roi);
    expect(results.payback).toBe(r.payback);
    expect(results.water).toBe(r.water);
    expect(results.annual).toBe(r.annual * defaults[c].rate);
  }
  expect(exchangeAmount(0, "THB", "MMK", quotes)).toBe(0);
});
it.each([NaN, Infinity, -Infinity, -1, 0])(
  "rejects invalid rates including %s",
  (bad) => {
    expect(() =>
      exchangeAmount(1, "USD", "THB", { ...quotes, THB: bad }),
    ).toThrow();
    expect(() => impact(100, bad, 1, 50)).toThrow();
    expect(() => impact(100, 1, bad, 50)).toThrow();
    if (bad !== 0)
      expect(() => exchangeAmount(bad, "USD", "THB", quotes)).toThrow();
  },
);
it.each([
  [0, 120, 100],
  [100, 100, 100],
  [100, 120, 120],
  [50, 120, 110],
  [50, 80, 90],
])("exposure %s and new quote %s", (share, rate, target) => {
  const r = impact(100, 100, rate, share);
  expect(r.adjusted).toBeCloseTo(target);
  expect(r.difference).toBeCloseTo(target - 100);
  expect(r.percent).toBeCloseTo(target - 100);
});
it("transfers one expense without modifying the original", () => {
  const before = calculate(base);
  for (const kind of ["capital", "chemicalPrice", "maintenance"] as const) {
    const adjusted = impact(base[kind] * 34, 34, 40, 60).adjusted;
    const next = transfer(base, kind, adjusted, 34);
    const r = calculate(next);
    expect(next[kind]).toBeCloseTo(adjusted / 34);
    expect(r.npv).not.toEqual(before.npv);
    expect(r.payback).not.toEqual(before.payback);
    expect(r.roi).not.toEqual(before.roi);
    if (kind === "chemicalPrice") {
      expect(r.b.opex).toBeGreaterThan(before.b.opex);
      expect(r.a.costs.Chemicals).toBeCloseTo(
        r.a.chemical * next.chemicalPrice,
      );
      expect(r.b.costs.Chemicals).toBeCloseTo(
        r.b.chemical * next.chemicalPrice,
      );
    }
    expect(calculate(base)).toEqual(before);
  }
});
it("pairs English and Myanmar Unicode with matching placeholders", () => {
  for (const [en, my] of [
    ...Object.entries(dictionary),
    ...Object.values(messages),
  ]) {
    expect(en.trim(), en).not.toBe("");
    expect(my, en).toMatch(/[\u1000-\u109f]/);
    expect(my.match(/\{\w+\}/g)).toEqual(en.match(/\{\w+\}/g));
  }
  for (const my of [true, false]) {
    expect(message("result", my, { amount: "THB 17" })).toContain("THB 17");
    expect(() => message("result", my)).toThrow();
  }
});
it("checks literal translation references and chart and validation labels", () => {
  const sources = import.meta.glob("../**/*.tsx", {
    query: "?raw",
    import: "default",
    eager: true,
  }) as Record<string, string>;
  for (const source of Object.values(sources)) {
    for (const [, key] of source.matchAll(/\btr\(\s*"([^"]+)"\s*,?\s*\)/g))
      expect(Object.hasOwn(dictionary, key.trim()), key).toBe(true);
  }
  expect(translate("Baseline")).toBe("မူလ");
  expect(message("invalid", true)).toContain("ငွေ");
  expect(csv(exchange(base, initial), true)).toContain("ရင်းနှီးမြှုပ်နှံငွေ");
});
