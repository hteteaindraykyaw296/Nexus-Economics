import { it, expect } from "vitest";
import { base, presets, keys } from "../data/scenarios";
import { valid } from "../lib/validation";
import { exchange, initial, parseScenario } from "../lib/export";
it("rejects invalid ranges", () => {
  for (const k of keys)
    for (const v of [-1, NaN, Infinity])
      expect(valid({ ...base, [k]: v })).toBe(false);
  for (const patch of [
    { years: 0 },
    { years: 1.5 },
    { defect: 101 },
    { newDefect: 101 },
  ])
    expect(valid({ ...base, ...patch })).toBe(false);
});
it("rejects incompatible JSON", () => {
  const j = exchange(base, initial);
  for (const raw of [
    "{",
    "null",
    "{}",
    JSON.stringify({ ...j, schemaVersion: "2" }),
    JSON.stringify({ ...j, technicalInputs: {} }),
    JSON.stringify({
      ...j,
      technicalInputs: { ...j.technicalInputs, defectRatePercent: 102 },
    }),
  ])
    expect(() => parseScenario(raw)).toThrow();
});
it("preserves scenario metadata and complete state", () => {
  const meta = { ...initial, sourceProject: "Cotton Nexus" };
  expect(
    parseScenario(JSON.stringify(exchange(presets.Optimistic, meta))),
  ).toMatchObject({ m: presets.Optimistic, meta });
});
it("loads standalone technical values", () => {
  const { model, ...j } = exchange(presets.Optimistic, initial);
  expect(parseScenario(JSON.stringify(j)).m).toMatchObject({
    volume: 1000,
    newWater: 55,
  });
});
it("reset restores base independently", () => {
  const current = { ...presets.Pessimistic };
  Object.assign(current, presets.Base);
  expect(current).toEqual(base);
  expect(current.volume).toBe(1000);
});
it("keeps manual currency metadata separate from the USD model", () => {
  const meta = { ...initial, mmkPerUsd: 2000, referenceDate: "2026-12-14" };
  const j = exchange(base, meta);
  expect(parseScenario(JSON.stringify(j))).toMatchObject({ m: base, meta });
  for (const change of [
    { mmkPerUsd: 0 },
    { referenceDate: "2026-02-30" },
    { referenceDate: null },
  ])
    expect(() => parseScenario(JSON.stringify({ ...j, ...change }))).toThrow();
});
