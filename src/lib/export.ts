import { translate } from "../i18n/translate";
import { base, keys, type Model, fields } from "../data/scenarios";
import { currencyTools, validRate, verifyRate } from "./currency";
import { defaults, type Rate } from "../data/exchangeRates";
import type { Market } from "../data/scenarios";
import { valid } from "./validation";
import { calculate } from "./economics";
export type Meta = {
  scenarioId: string;
  scenarioName: string;
  sourceProject: string;
  evidenceType: string;
  mmkPerUsd?: number;
  referenceDate?: string;
};
export const initial: Meta = {
  scenarioId: "illustrative-baseline",
  scenarioName: "Illustrative production scenario",
  sourceProject: "Nexus Economics",
  evidenceType: "model-assumption",
};
export function inputRegister(
  m: Model,
  fx: Rate,
  market: Market,
  overrides: string[],
) {
  const { convert, currency } = currencyTools(fx);
  return keys.map((k) => {
    const [name, unit, hint] = fields[k],
      monetary = unit.includes("USD"),
      manual = overrides.includes(k);
    return {
      key: k,
      name,
      value: monetary ? convert(m[k]) : m[k],
      unit: unit.replace("USD", currency),
      market,
      currency: monetary ? currency : "—",
      classification: "E3",
      source: manual ? "User scenario" : "Illustrative model",
      referenceDate: manual ? "Undated" : "2026-12-14",
      applicability: hint,
      uncertainty: "Unverified enterprise assumption",
      manual,
    };
  });
}
export function exchange(
  m: Model,
  meta: Meta,
  fx: Rate = defaults.MMK,
  market: Market = "Myanmar",
  overrides: string[] = [],
) {
  const { convert, currency } = currencyTools(fx),
    r = calculate(m);
  const { mmkPerUsd, referenceDate, ...origin } = meta;
  const results: Record<string, number | null> = {
    annual: convert(r.annual),
    npv: convert(r.npv),
    capital: convert(r.capital),
    gain: convert(r.gain),
    unitChange: r.unitChange === null ? null : convert(r.unitChange),
    roi: r.roi,
    payback: r.payback,
    threshold: r.threshold,
    water: r.water,
    energy: r.energy,
    waterPct: r.waterPct,
    heatPct: r.heatPct,
  };
  for (const [name, line] of Object.entries({
    baseline: r.a,
    intervention: r.b,
  })) {
    for (const key of [
      "q",
      "saleable",
      "sales",
      "inventory",
      "utilization",
      "fulfillment",
      "revenue",
      "opex",
      "surplus",
      "price",
      "variable",
      "unit",
    ] as const) {
      const v = line[key];
      results[name + "." + key] =
        v !== null &&
        ["revenue", "opex", "surplus", "price", "variable", "unit"].includes(
          key,
        )
          ? convert(v)
          : v;
    }
  }
  return {
    schemaVersion: "1.0",
    ...origin,
    ...(mmkPerUsd && referenceDate ? { mmkPerUsd, referenceDate } : {}),
    technicalInputs: {
      waterLitresPerKg: m.newWater,
      thermalKWhPerKg: m.newHeat,
      chemicalKgPerKg: m.newChemical,
      defectRatePercent: m.newDefect,
    },
    model: m,
    modelCurrency: "USD",
    currency,
    exchangeRate: fx,
    market,
    inputs: inputRegister(m, fx, market, overrides),
    results,
    resultsClassification: "E4",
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
  if (j.modelCurrency !== undefined && j.modelCurrency !== "USD") throw Error();
  if (
    j.model !== undefined &&
    !keys
      .slice(0, keys.indexOf("capacity"))
      .every((k) => typeof j.model?.[k] === "number")
  )
    throw Error();
  const original = { ...base, ...j.model };
  if (
    j.model &&
    j.model.capacity === undefined &&
    j.model.demand === undefined
  ) {
    original.capacity = j.model.volume;
    original.demand = j.model.volume;
  }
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
  const meta: Meta = { scenarioId, scenarioName, sourceProject, evidenceType };
  if (j.mmkPerUsd !== undefined || j.referenceDate !== undefined) {
    if (
      typeof j.referenceDate !== "string" ||
      !validRate(j.mmkPerUsd, j.referenceDate)
    )
      throw Error();
    meta.mmkPerUsd = j.mmkPerUsd;
    meta.referenceDate = j.referenceDate;
  }
  if (j.market !== undefined && !["Myanmar", "Thailand"].includes(j.market))
    throw Error();
  const fx =
    j.exchangeRate === undefined
      ? meta.mmkPerUsd
        ? verifyRate({
            currency: "MMK",
            rate: meta.mmkPerUsd,
            source: "Manual override",
            type: "Custom",
            date: meta.referenceDate!,
          })
        : undefined
      : verifyRate(j.exchangeRate);
  if (j.exchangeRate !== undefined && j.currency !== fx?.currency)
    throw Error();
  const overrides = Array.isArray(j.inputs)
    ? keys.filter((k) =>
        j.inputs.some(
          (entry: { key: string; manual: boolean }) =>
            entry?.key === k && entry.manual === true,
        ),
      )
    : undefined;
  return { m, meta, fx, overrides, market: j.market as Market | undefined };
}
export function csv(payload: ReturnType<typeof exchange>, my = false) {
  const {
    results,
    inputs,
    exchangeRate: fx,
    currency,
    market,
    scenarioId,
    scenarioName,
    sourceProject,
    evidenceType,
  } = payload;
  const rows = [
    [
      "Parameter",
      "Value",
      "Unit",
      "Market",
      "Currency",
      "Class",
      "Source",
      "Date",
      "Applicability",
      "Uncertainty",
      "Manual",
    ],
    ...Object.entries({
      market,
      scenarioId,
      scenarioName,
      sourceProject,
      evidenceType,
      ...fx,
      type: fx.type,
    }).map(([k, v]) => [k, v]),
    ...inputs.map(
      ({
        name,
        value,
        unit,
        market,
        currency,
        classification,
        source,
        referenceDate,
        applicability,
        uncertainty,
        manual,
      }) => [
        name,
        value,
        unit,
        market,
        currency,
        classification,
        source,
        referenceDate,
        applicability,
        uncertainty,
        manual,
      ],
    ),
    ...Object.entries(results).map(([k, v]) => [
      k,
      v ?? "N/A",
      /\.(q|saleable|inventory|sales)$/.test(k)
        ? "kg/month"
        : /utilization|fulfillment/.test(k)
          ? "%"
          : /\.(price|unit|variable)$/.test(k)
            ? currency + "/kg"
            : /\.(opex|revenue|surplus)$/.test(k)
              ? currency + "/month"
              : k === "payback"
                ? "months"
                : k === "water"
                  ? "m³/month"
                  : k === "energy"
                    ? "kWh/month"
                    : /Pct|roi|threshold/.test(k)
                      ? "%"
                      : k === "unitChange"
                        ? currency + "/kg"
                        : k === "gain"
                          ? currency + "/month"
                          : k === "annual"
                            ? currency + "/year"
                            : currency,
      market,
      currency,
      "E4",
    ]),
  ];
  return rows
    .map((row) =>
      row
        .map((v) =>
          my && (typeof v === "string" || typeof v === "boolean")
            ? translate(String(v))
            : v,
        )
        .map(
          (v) =>
            '"' +
            String(
              typeof v === "string" && /^\s*[=+@-]/.test(v) ? "'" + v : v,
            ).replaceAll('"', '""') +
            '"',
        )
        .join(","),
    )
    .join("\r\n");
}
export function download(
  m: Model,
  meta: Meta,
  type: "json" | "csv",
  fx: Rate,
  market: Market,
  overrides: string[],
) {
  const payload = exchange(m, meta, fx, market, overrides);
  const data =
    type === "json"
      ? JSON.stringify(payload, null, 2)
      : csv(payload, document.documentElement.lang === "my");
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
