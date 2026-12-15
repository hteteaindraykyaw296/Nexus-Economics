import { useLabels } from "../../i18n/translate";
import {
  fields,
  type Field,
  marketDefaults,
  presets,
} from "../../data/scenarios";
import { validField } from "../../lib/validation";
import { useCurrency } from "../../lib/currency";
import { initial, parseScenario } from "../../lib/export";
import { useLab } from "../common/UI";
import { useState } from "react";
export function Controls({
  errors,
  report,
}: {
  errors: Field[];
  report: (e: Field[]) => void;
}) {
  const tr = useLabels();
  const { currency, convert, usd, apply } = useCurrency();
  const { m, set, meta, market, restore } = useLab(),
    [message, say] = useState("");
  const [draft, edit] = useState<Partial<Record<Field, string>>>({});
  function clear() {
    edit({});
    report([]);
    say("");
  }
  function field(k: Field) {
    const [name, unit, hint, max = 1e7] = fields[k];
    const money = unit.includes("USD");
    return (
      <div key={k}>
        <label title={tr(hint)}>
          {tr(name)} · {tr(unit.replace("USD", currency))}
          <input
            type="number"
            min={k === "years" ? 1 : 0}
            max={money ? convert(max) : max}
            step={k === "years" ? 1 : "any"}
            aria-invalid={errors.includes(k)}
            value={
              draft[k] ?? (money ? Number(convert(m[k]).toPrecision(13)) : m[k])
            }
            onChange={(e) => {
              const v = money
                  ? usd(e.target.valueAsNumber)
                  : e.target.valueAsNumber,
                ok = validField(k, v);
              edit({ ...draft, [k]: e.target.value });
              report([...errors.filter((x) => x !== k), ...(ok ? [] : [k])]);
              if (ok) set({ ...m, [k]: v });
            }}
            onBlur={() => {
              if (!errors.includes(k)) edit({ ...draft, [k]: undefined });
            }}
          />
        </label>
        {errors.includes(k) && (
          <div role="alert">
            {tr(
              k === "years"
                ? "Whole years 1–50"
                : tr("Enter 0 to ") + (money ? convert(max) : max),
            )}
          </div>
        )}
      </div>
    );
  }
  return (
    <article className="controls">
      <small>{tr("E3 / Model assumptions")}</small>
      <h3>
        {tr(market)} {tr("inputs")}
      </h3>
      <p>{tr("Hypothetical enterprise prices. Edit with local quotes.")}</p>
      <label>
        {tr("Load illustrative scenario")}
        <select
          value=""
          onChange={(e) => {
            clear();
            set(presets[e.target.value], {
              ...initial,
              scenarioName: e.target.value,
              scenarioId: e.target.value.toLowerCase(),
            });
          }}
        >
          <option disabled value="">
            {tr("Choose a preset…")}
          </option>
          {Object.keys(presets).map((k) => (
            <option key={k} value={k}>
              {tr(k)}
            </option>
          ))}
        </select>
      </label>
      <p>
        {tr(meta.scenarioName)} · {tr(meta.sourceProject)} ·{" "}
        {tr(meta.evidenceType)} {tr("(origin, unverified)")}
      </p>
      <button
        className="outline"
        onClick={() => {
          clear();
          set(marketDefaults[market], initial);
        }}
      >
        {tr("Reset to defaults")}
      </button>
      <label>
        {tr("Production strategy")}
        <select
          value={m.strategy}
          onChange={(e) => {
            report(errors.filter((k) => k !== "volume"));
            edit({ ...draft, volume: undefined });
            set({ ...m, strategy: +e.target.value });
          }}
        >
          <option value={0}>{tr("Planned output")}</option>
          <option value={1}>{tr("Full-capacity production")}</option>
          <option value={2}>{tr("Demand-responsive production")}</option>
        </select>
      </label>
      {field("capacity")}
      {m.strategy === 0 && field("volume")}
      {field("demand")}
      <p>{tr("Illustrative share of maximum capacity")}</p>
      <div className="demands">
        {["Weak", "Base", "Strong"].map((s, i) => {
          const pct = [60, 85, 100][i];
          return (
            <button
              key={s}
              className="outline"
              onClick={() => {
                edit({ ...draft, demand: undefined });
                report(errors.filter((x) => x !== "demand"));
                set({ ...m, demand: (m.capacity * pct) / 100 });
              }}
            >
              {tr(s)} {pct}%
            </button>
          );
        })}
      </div>
      {field("price")}
      {field("premium")}
      <p>
        {tr("Premium is hypothetical willingness to pay for the intervention.")}
      </p>
      {field("fixed")}
      {field("other")}
      {field("holding")}
      {(
        [
          "waterPrice",
          "heatPrice",
          "chemicalPrice",
          "water",
          "newWater",
          "heat",
          "newHeat",
          "chemical",
          "newChemical",
          "defect",
          "newDefect",
          "limit",
          "capital",
          "maintenance",
        ] as const
      ).map(field)}
      <details>
        <summary>{tr("Advanced controls")}</summary>
        {(
          [
            "electric",
            "newElectric",
            "powerPrice",
            "labour",
            "discount",
            "years",
            "overrun",
            "downtime",
          ] as const
        ).map(field)}
        {field("backup")}
        {field("importedEquipment")}
        {field("importedChemicals")}
        <p>
          {tr(
            "Downtime reduces intervention availability. Variable costs include resources, labour, backup power and other expenses.",
          )}
        </p>
      </details>
      <label>
        {tr("Import scenario JSON")}
        <input
          type="file"
          accept=".json,application/json"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            try {
              const r = parseScenario(await f.text());
              clear();
              const { scenarioId, scenarioName, sourceProject, evidenceType } =
                r.meta;
              restore(
                r.market ?? market,
                r.m,
                { scenarioId, scenarioName, sourceProject, evidenceType },
                r.overrides,
              );
              if (r.fx) apply(r.fx);
              say("Loaded technical inputs as the intervention.");
            } catch {
              say("Invalid scenario. Check version 1.0, metadata and ranges.");
            }
          }}
        />
      </label>
      <p role="status">{tr(message)}</p>
    </article>
  );
}
