import { it, expect } from "vitest";
import { base, presets } from "../data/scenarios";
import { calculate, decision } from "../lib/economics";
import { sensitivity } from "../lib/sensitivity";
import { dominates, screen } from "../lib/optimization";
const r = calculate(base);
it("reconciles the conventional line", () =>
  expect(r.a).toMatchObject({
    q: 1000,
    saleable: 970,
    revenue: 5820,
    costs: { Water: 200, Thermal: 500, Chemicals: 800, Other: 2500 },
    opex: 4000,
    surplus: 1820,
  }));
it("reconciles the intervention", () =>
  expect(r.b).toMatchObject({
    q: 1000,
    saleable: 950,
    revenue: 5700,
    costs: {
      Water: 130,
      Thermal: 350,
      Chemicals: 720,
      Other: 2500,
      Maintenance: 30,
    },
    opex: 3730,
    surplus: 1970,
  }));
it("checks incremental outputs", () => {
  expect(r).toMatchObject({
    gain: 150,
    annual: 1800,
    roi: 72,
    water: 35,
    energy: 1500,
  });
  expect(r.payback).toBeCloseTo(16.67);
  expect(r.npv).toBeCloseTo(4323.42);
  expect(r.threshold).toBeCloseTo(7.5);
});
it("zero production", () =>
  expect(calculate({ ...base, volume: 0 })).toMatchObject({
    threshold: null,
    waterPct: null,
    b: { unit: null },
  }));
it("zero capital", () =>
  expect(calculate({ ...base, capital: 0 }).roi).toBeNull());
it("zero discount", () =>
  expect(calculate({ ...base, discount: 0 }).npv).toBe(6500));
it("negative benefit", () =>
  expect(calculate({ ...base, newDefect: 10 }).payback).toBeNull());
it("zero benefit", () =>
  expect(calculate({ ...base, newDefect: 7.5 })).toMatchObject({
    annual: 0,
    payback: null,
  }));
it("full rejection", () =>
  expect(calculate({ ...base, newDefect: 100 }).b.unit).toBeNull());
it("handles production differences and overrun", () =>
  expect(calculate({ ...base, downtime: 20, overrun: 10 })).toMatchObject({
    threshold: null,
    capital: 2750,
    b: { q: 800 },
  }));
it("reconciles waterfall", () => {
  for (const m of Object.values(presets)) {
    const result = calculate(m);
    expect(
      result.bridge.slice(0, -1).reduce((n, v) => n + v.value, 0),
    ).toBeCloseTo(result.gain);
  }
});
it("ranks single factor changes", () => {
  expect(
    sensitivity(base, "npv").find((d) => d.key === "capital")?.high,
  ).toBeCloseTo(-500);
  expect(sensitivity(base, "annual").some((d) => d.key === "capital")).toBe(
    false,
  );
  expect(sensitivity(base, "annual")[0].impact).toBeCloseTo(1440);
});
it("requires strict improvement and eligibility", () => {
  const a = { waterPct: 35, npv: 200 };
  expect(dominates(a, a)).toBe(false);
  expect(dominates(a, { ...a, npv: 199 })).toBe(true);
  expect(dominates(a, { waterPct: 45, npv: 199 })).toBe(false);
  expect(screen({ ...base, limit: 0 }).every((p) => !p.ok)).toBe(true);
});
it("prioritizes quality", () =>
  expect(decision({ ...base, newDefect: 90 })[0]).toMatch(/redesign/));
