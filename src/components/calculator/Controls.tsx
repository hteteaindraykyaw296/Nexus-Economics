import { fields, type Field, keys, base, presets } from "../../data/scenarios";
import { validField } from "../../lib/validation";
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
  const { m, set, meta } = useLab(),
    [message, say] = useState("");
  const [draft, edit] = useState<Partial<Record<Field, string>>>({});
  function clear() {
    edit({});
    report([]);
    say("");
  }
  function field(k: Field) {
    const [name, unit, hint, max = 1e7] = fields[k];
    return (
      <div key={k}>
        <label title={hint}>
          {name} · {unit}
          <input
            type="number"
            min={k === "years" ? 1 : 0}
            max={max}
            step={k === "years" ? 1 : "any"}
            aria-invalid={errors.includes(k)}
            value={draft[k] ?? m[k]}
            onChange={(e) => {
              const v = e.target.valueAsNumber,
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
            {k === "years" ? "Whole years 1–50" : "Enter 0 to " + max}
          </div>
        )}
      </div>
    );
  }
  return (
    <article className="controls">
      <small>E3 / Model assumptions</small>
      <h3>Production inputs</h3>
      <label>
        Load illustrative scenario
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
            Choose a preset…
          </option>
          {Object.keys(presets).map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </label>
      <p>
        {meta.scenarioName} · {meta.sourceProject} · {meta.evidenceType}{" "}
        (origin, unverified)
      </p>
      <button
        className="outline"
        onClick={() => {
          clear();
          set(base, initial);
        }}
      >
        Reset to defaults
      </button>
      {keys.slice(0, 16).map(field)}
      <details>
        <summary>Advanced controls</summary>
        {keys.slice(16).map(field)}
        <p>
          All amounts in USD. Downtime reduces intervention output each month.
        </p>
      </details>
      <label>
        Import scenario JSON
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
              set(r.m, r.meta);
              say("Loaded technical inputs as the intervention.");
            } catch {
              say("Invalid scenario. Check version 1.0, metadata and ranges.");
            }
          }}
        />
      </label>
      <p role="status">{message}</p>
    </article>
  );
}
