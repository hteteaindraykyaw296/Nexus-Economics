import { base, keys, fields } from "./scenarios";
import { projectConfig as c } from "./projectConfig";
import { calculate, fmt } from "../lib/economics";
export const sources = [
  ["Cotton Nexus · V2 research prototype", c.cottonNexusUrl],
  ["UN DESA · Goal 9", "https://sdgs.un.org/goals/goal9"],
  ["UN DESA · Goal 12", "https://sdgs.un.org/goals/goal12"],
];
const r = calculate(base);
export const evidence = (
  {
    number,
    currency,
  }: ReturnType<typeof import("../lib/currency").currencyTools>,
  tr: (s: string) => string = (s) => s,
) => [
  ...sources.map(([name, url], i) => [
    "C" + i,
    i ? "SDG alignment" : "Process framing",
    "E2 · Secondary context",
    name,
    "—",
    "14 Dec 2026 · accessed",
    i
      ? "Goal scope only, no impact estimate"
      : "Conceptual inputs only, no live exchange",
    url,
  ]),
  ...keys.map((k) => [
    k,
    fields[k][0],
    "E3 · " +
      (fields[k][1].includes("USD")
        ? tr("Hypothetical economic input")
        : tr("Illustrative assumption")),
    "Prototype defaults",
    (fields[k][1].includes("USD") ? number(base[k]) : base[k]) +
      " " +
      fields[k][1].replace("USD", currency),
    "v1.0 · Dec 2026",
    tr(fields[k][2]) + ". " + tr("No factory measurements."),
    "",
  ]),
  ...Object.entries({
    annual: "USD/year",
    npv: "USD",
    roi: "%",
    payback: "months",
    water: "m³/month",
    energy: "kWh/month",
    threshold: "% defects",
  } as const).map(([k, u]) => [
    "R-" + k,
    k,
    "E4 · Calculated model output",
    "Base model",
    (u.includes("USD") ? number : fmt)(r[k as "annual"]) +
      " " +
      tr(u).replace("USD", currency),
    "v1.0 · Dec 2026",
    "Constant flows, hypothetical prices",
    "",
  ]),
  [
    "P1",
    "Adoption options",
    "E5 · Proposed interventions",
    "Screening matrix",
    "1–5 rating",
    "v1.0 · Dec 2026",
    "Judgment only, requires trials",
    "",
  ],
  ...["knhXQdmseXs", "8qSS44OZ2-U", "--toxFDWLsM"].map((id, i) => [
    "V" + i,
    "Source verification required.",
    "E2 candidate · unverified",
    tr("User-supplied video ") + id,
    "—",
    "Unknown",
    "Excluded from analysis. Title, uploader, content and relevance unverified.",
    "",
  ]),
];
