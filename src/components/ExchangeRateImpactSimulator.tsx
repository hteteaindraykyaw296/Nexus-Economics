import type { Model } from "../data/scenarios";
import { calculate } from "../lib/economics";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Language, useText } from "../data/language";
import type { Currency } from "../data/exchangeRates";
import { useCurrency } from "../lib/currency";
import { impact, transfer, type Expense } from "../lib/simulation";
import { message } from "../i18n/messages";
import { useLab } from "./common/UI";
import { Choice, Input, num } from "./CurrencyExchangeSimulator";
type DemoProps = { demo?: Model; onPreview?: (m: Model) => void };
export default function ExchangeRateImpactSimulator({
  demo,
  onPreview,
}: DemoProps) {
  const { market, undo } = useLab(),
    t = useText();
  const [local, setLocal] = useState<Currency>(
      market === "Thailand" ? "THB" : "MMK",
    ),
    [foreign, setForeign] = useState<Currency>("USD"),
    [kind, set] = useState<Expense>("capital");
  const { rates } = useCurrency();
  return (
    <article className="math">
      <h2>{message("impact", useContext(Language))}</h2>
      <p>
        {t(
          "Hypothetical sensitivity only. Supplier prices and domestic costs stay fixed. Changing display currency alone has no effect.",
        )}
      </p>
      <p>
        {t(
          "Start with a hypothetical 10% rise and 50% exposure. This is a learning exercise, not a forecast.",
        )}
      </p>
      <div className="mathGrid">
        <label>
          {t("Imported input")}
          <select value={kind} onChange={(e) => set(e.target.value as Expense)}>
            <option value="capital">{t("Equipment")}</option>
            <option value="chemicalPrice">
              {t("Dyes and chemicals / kg")}
            </option>
            <option value="maintenance">{t("Spare parts / month")}</option>
          </select>
        </label>
        <Choice
          label={t("Operating currency")}
          value={local}
          set={(c) => {
            if (c === foreign) setForeign(local);
            setLocal(c);
          }}
        />
        <Choice
          label={t("Supplier currency")}
          value={foreign}
          exclude={local}
          set={setForeign}
        />
      </div>
      <Experiment
        demo={demo}
        onPreview={onPreview}
        key={[
          market,
          Boolean(undo),
          kind,
          local,
          foreign,
          rates[local].rate,
          rates[foreign].rate,
        ].join()}
        {...{ kind, local, foreign }}
      />
    </article>
  );
}
function Experiment({
  kind,
  local,
  foreign,
  demo,
  onPreview,
}: DemoProps & { kind: Expense; local: Currency; foreign: Currency }) {
  const { m: lab, applyShock, undo } = useLab(),
    m = demo ?? lab,
    { rates, money } = useCurrency(),
    my = useContext(Language),
    t = useText(),
    navigate = useNavigate();
  const scale = rates[local].rate,
    quote = scale / rates[foreign].rate,
    unit = local + "/" + foreign;
  const cost = useState(String(m[kind] * scale)),
    old = useState(String(quote)),
    next = useState(String(quote * 1.1)),
    share = useState("50");
  const x = +cost[0],
    a = +old[0],
    b = +next[0],
    p = +share[0];
  let result;
  if (
    Number.isFinite(x) &&
    x <= 1e17 &&
    share[0] &&
    a >= 1e-9 &&
    b >= 1e-9 &&
    a <= 1e10 &&
    b <= 1e10 &&
    x > 0 &&
    p >= 0 &&
    p <= 100
  ) {
    const r = impact(x, a, b, p);
    if (r.adjusted / scale <= 1e7) result = r;
  }
  const r = result,
    changed = r ? transfer(m, kind, r.adjusted, scale) : null;
  return (
    <>
      <p>
        {t("Valuation basis")} · 1 USD = {scale} {local} · {rates[local].date}
      </p>
      <div className="mathGrid">
        <Input label={message("before", my) + " · " + local} state={cost} />
        <Input label={t("Foreign share (%)")} state={share} />
        <Input label={t("Original rate") + " · " + unit} state={old} />
        <Input label={t("New rate") + " · " + unit} state={next} />
      </div>
      {r ? (
        <>
          <div aria-live="polite">
            {[x, r.adjusted].map((v, i) => (
              <p key={i}>
                {message(i ? "after" : "before", my)} · {num(v)} {local}
                <span
                  className="costBar"
                  style={{
                    width: (100 * v) / Math.max(x, r.adjusted) + "%",
                    background: i ? "var(--crimson)" : "var(--grey)",
                  }}
                />
              </p>
            ))}
            <strong>
              {t("Cost change")} · {num(r.difference)} {local} ({num(r.percent)}
              %)
            </strong>
            <p>
              {r.difference > 0
                ? t("This increases operating-currency costs.")
                : r.difference < 0
                  ? t("This reduces operating-currency costs.")
                  : t("The cost stays the same.")}
            </p>
          </div>
          <details>
            <summary>{message("how", my)}</summary>
            <p>
              {t(
                "Rate change = new ÷ original − 1. Only the foreign share changes.",
              )}
            </p>
            {num(b)} ÷ {num(a)} − 1 ≈ {num(r.change)}
            <p>
              {num(x)} × (1 + {p}/100 × {num(r.change)}) ≈ {num(r.adjusted)}{" "}
              {local}
            </p>
            {num(r.adjusted)} − {num(x)} ≈ {num(r.difference)} {local} ·{" "}
            {num(r.difference)} ÷ {num(x)} × 100 ≈ {num(r.percent)}%
          </details>
          <p>
            {kind === "chemicalPrice"
              ? t(
                  "Replaces the price per kg for both processes. Each uses its own quantity.",
                )
              : kind === "capital"
                ? t(
                    "Replaces investment before overrun. Exclude any duplicate currency allowance.",
                  )
                : t(
                    "Replaces total extra monthly maintenance, including parts.",
                  )}
          </p>
          {changed && (
            <p>
              NPV · {money(calculate(m).npv)} → {money(calculate(changed).npv)}
            </p>
          )}
          {onPreview && changed && (
            <button onClick={() => onPreview(changed)}>
              {t("Use for the final demonstration step")}
            </button>
          )}
          {undo && (
            <p>
              {t(
                "Restore the previous Lab scenario before applying another shock.",
              )}
            </p>
          )}
          <button
            disabled={!!undo}
            onClick={() => {
              if (changed) applyShock(changed);
              navigate("/lab?mode=advanced");
            }}
          >
            {message("apply", my)}
          </button>
        </>
      ) : (
        <p role="alert">
          {t(
            "Use positive costs and rates, 0–100% exposure and an adjusted cost up to USD 10 million.",
          )}
        </p>
      )}
      <button
        onClick={() => {
          cost[1](String(m[kind] * scale));
          old[1](String(quote));
          next[1](String(quote * 1.1));
          share[1]("50");
        }}
      >
        {message("reset", my)}
      </button>
    </>
  );
}
