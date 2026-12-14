import { it, expect } from "vitest";
import { base, marketDefaults } from "../data/scenarios";
import { calculate, monthly, breakEven } from "../lib/economics";
import { currencyTools, verifyRate } from "../lib/currency";
import { defaults, rates } from "../data/exchangeRates";
import { exchange, initial, csv, parseScenario } from "../lib/export";
it("converts all dated references once", () => {
  expect(rates.map((r) => currencyTools(r).convert(1))).toEqual([
    3697.1, 2100, 3506.2, 34.068, 1,
  ]);
});
it("switching leaves base units, return and payback unchanged", () => {
  const m = { ...base },
    before = calculate(m);
  for (let i = 0; i < 30; i++)
    for (const rate of rates) {
      const out = exchange(m, initial, rate);
      expect(out.results.roi).toEqual(before.roi);
      expect(out.results.payback).toEqual(before.payback);
      expect(out.model).toEqual(base);
      expect(currencyTools(rate).usd(out.results.npv!)).toBeCloseTo(
        before.npv,
        9,
      );
    }
});
it("rejects invalid rates and dates", () => {
  for (const rate of [-1, 0, NaN, Infinity])
    expect(() =>
      verifyRate({ ...defaults.MMK, type: "Custom", rate }),
    ).toThrow();
  expect(() =>
    verifyRate({ ...defaults.THB, type: "Custom", date: "2026-02-31" }),
  ).toThrow();
});
it("retains market and rate metadata in both formats", () => {
  const j = exchange(base, initial, defaults.THB, "Thailand");
  expect(parseScenario(JSON.stringify(j))).toMatchObject({
    market: "Thailand",
    fx: defaults.THB,
    m: base,
  });
  for (const key of ["THB", "34.068", "2026-12-14", "Thailand"])
    expect(csv(j)).toContain(key);
});
it("different editable assumptions affect operating results", () =>
  expect(calculate(marketDefaults.Thailand).a.opex).not.toEqual(
    calculate(marketDefaults.Myanmar).a.opex,
  ));
it.each([0, 1, 2])("caps sales and inventory for mode %i", (strategy) => {
  for (const demand of [0, 600, 1000, 1234])
    for (const newDefect of [0, 20, 100]) {
      const r = monthly(
        { ...base, demand, strategy, newDefect, downtime: 10 },
        true,
      );
      expect(r.q).toBeLessThanOrEqual(900);
      expect(r.sales).toBeLessThanOrEqual(r.saleable);
      expect(r.sales).toBeLessThanOrEqual(demand);
      expect(r.inventory).toBeGreaterThanOrEqual(0);
      if (!demand || newDefect === 100) expect(r.sales).toBe(0);
    }
});
it("responsive output targets good kilograms", () => {
  expect(
    monthly({ ...base, strategy: 2, newDefect: 20, demand: 400 }, true).q,
  ).toBe(500);
  expect(monthly({ ...base, strategy: 2, demand: 0 }, true).q).toBe(0);
  expect(monthly({ ...base, capacity: 0 }, true).utilization).toBeNull();
});
it("recalculates NPV from capped sales", () => {
  const r = calculate({ ...base, demand: 600 });
  expect(r.b.inventory).toBe(350);
  expect(r.gain).toBe(270);
  expect(r.npv).toBeGreaterThan(calculate(base).npv);
});
it("tests break-even on the operating curve", () => {
  expect(breakEven(base, false)).toBeCloseTo(4000 / 6);
  for (const strategy of [0, 1, 2])
    for (const change of [false, true]) {
      const m = { ...base, holding: 0.25, fixed: 150, premium: 10, strategy };
      const d = breakEven(m, change)!;
      expect(d).toBeGreaterThan(0);
      expect(monthly({ ...m, demand: d }, change).surplus).toBeCloseTo(0, 8);
    }
  for (const patch of [
    { price: 0 },
    { fixed: 1e5 },
    { newDefect: 100 },
    { price: 1, strategy: 2 },
  ])
    expect(breakEven({ ...base, ...patch }, true)).toBeNull();
});
import { exposedCosts, sensitivity } from "../lib/sensitivity";
it("applies depreciation only to exposed portions", () => {
  const m = { ...base, importedEquipment: 50, importedChemicals: 25 };
  expect(exposedCosts(base, 0.2)).toEqual(base);
  expect(exposedCosts(m, 0.2)).toEqual({
    ...m,
    capital: 2750,
    chemicalPrice: 4.2,
  });
  expect(exposedCosts(m, 0.2, true)).toEqual({ ...m, capital: 2750 });
  expect(sensitivity(m, "npv").find((d) => d.key === "fx")?.high).toBeCloseTo(
    calculate(exposedCosts(m, 0.2)).npv - calculate(m).npv,
  );
});
