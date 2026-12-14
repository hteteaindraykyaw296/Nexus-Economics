import { base, keys, type Model, fields } from "../data/scenarios";
import { valid } from "./validation";
import { calculate } from "./economics";
export const initial = {
  scenarioId: "illustrative-baseline",
  scenarioName: "Illustrative production scenario",
  sourceProject: "Nexus Economics",
  evidenceType: "model-assumption",
};
export type Meta = typeof initial;
export function exchange(m: Model, meta: Meta) {
  return {
    schemaVersion: "1.0",
    ...meta,
    technicalInputs: {
      waterLitresPerKg: m.newWater,
      thermalKWhPerKg: m.newHeat,
      chemicalKgPerKg: m.newChemical,
      defectRatePercent: m.newDefect,
    },
    model: m,
  };
}
export function parseScenario(raw: string) {
  const j = JSON.parse(raw);
  if (
    j?.schemaVersion !== "1.0" ||
    !j.technicalInputs ||
    Object.keys(initial).some(
      (k) => typeof j[k] !== "string" || !j[k].trim() || j[k].length > 160,
    )
  )
    throw Error();
  const {
    scenarioId,
    scenarioName,
    sourceProject,
    evidenceType,
    technicalInputs: t,
  } = j;
  const original = j.model === undefined ? base : j.model;
  if (!valid(original)) throw Error();
  const m = { ...base };
  for (const k of keys) m[k] = original[k];
  Object.assign(m, {
    newWater: t.waterLitresPerKg,
    newHeat: t.thermalKWhPerKg,
    newChemical: t.chemicalKgPerKg,
    newDefect: t.defectRatePercent,
  });
  if (!valid(m)) throw Error();
  return { m, meta: { scenarioId, scenarioName, sourceProject, evidenceType } };
}
export function download(m: Model, meta: Meta, type: "csv" | "json") {
  const r = calculate(m);
  const rows = [
    ["Parameter", "Value", "Unit"],
    ...Object.entries(meta).map(([k, v]) => [
      k,
      /^\s*[=+@-]/.test(v) ? "'" + v : v,
      "",
    ]),
    ...keys.map((k) => [fields[k][0], m[k], fields[k][1]]),
    ...Object.entries(r)
      .filter(([, v]) => v === null || typeof v === "number")
      .map(([k, v]) => [
        k,
        v ?? "N/A",
        k === "payback"
          ? "months"
          : k === "water"
            ? "m³/month"
            : k === "energy"
              ? "kWh/month"
              : /Pct|roi|threshold/.test(k)
                ? "%"
                : k === "unitChange"
                  ? "USD/kg"
                  : k === "gain"
                    ? "USD/month"
                    : k === "annual"
                      ? "USD/year"
                      : "USD",
      ]),
  ];
  const data =
    type === "json"
      ? JSON.stringify(exchange(m, meta), null, 2)
      : rows
          .map((row) =>
            row
              .map((v) => '"' + String(v).replaceAll('"', '""') + '"')
              .join(","),
          )
          .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([data], {
      type: type === "csv" ? "text/csv" : "application/json",
    }),
  );
  a.download = "nexus-economics." + type;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
