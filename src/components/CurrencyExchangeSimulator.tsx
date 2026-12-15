import { useLabels } from "../i18n/translate";
import { useContext, useState } from "react";
import { Language, currencyMY, useText } from "../data/language";
import { currencies, type Currency } from "../data/exchangeRates";
import { message } from "../i18n/messages";
import { useCurrency, validRate } from "../lib/currency";
import { exchangeAmount } from "../lib/simulation";
export const codes = Object.keys(currencies) as Currency[];
export const num = (v: number) =>
  v.toLocaleString("en-US", { maximumSignificantDigits: 9 });
export function Input({
  label,
  state,
}: {
  label: string;
  state: [string, (value: string) => void];
}) {
  return (
    <label>
      {label}
      <input
        type="number"
        step="any"
        min="0"
        value={state[0]}
        onChange={(e) => state[1](e.target.value)}
      />
    </label>
  );
}
export function Choice({
  label,
  value,
  set,
  exclude,
}: {
  label: string;
  value: Currency;
  set: (v: Currency) => void;
  exclude?: Currency;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => set(e.target.value as Currency)}>
        {codes
          .filter((c) => c !== exclude)
          .map((c) => (
            <option key={c}>{c}</option>
          ))}
      </select>
    </label>
  );
}
export function CurrencyCards() {
  const { currency, select } = useCurrency(),
    my = useContext(Language);
  return (
    <section className="math">
      <h2>{message("choose", my)}</h2>
      <div className="mathGrid">
        {codes.map((c) => (
          <button
            key={c}
            aria-pressed={currency === c}
            onClick={() => select(c)}
          >
            {c} · {my ? currencyMY[c] : currencies[c]}
          </button>
        ))}
      </div>
    </section>
  );
}
export default function CurrencyExchangeSimulator() {
  const tr = useLabels();
  const { rates, apply, select, currency } = useCurrency(),
    my = useContext(Language),
    t = useText();
  const amount = useState("100"),
    [source, set] = useState<Currency>("USD"),
    mm = useState(String(rates.MMK.rate)),
    th = useState(String(rates.THB.rate));
  const q = { USD: 1, MMK: +mm[0], THB: +th[0] },
    date = new Date().toISOString().slice(0, 10);
  const n = +amount[0],
    ok =
      amount[0] !== "" &&
      n >= 0 &&
      n <= 1e15 &&
      validRate(q.MMK, date) &&
      validRate(q.THB, date);
  const value = (c: Currency) => exchangeAmount(n, source, c, q);
  return (
    <article className="math">
      <h2>{message("convert", my)}</h2>
      <p>
        {t(
          "What is the same sum worth in each currency? Edited rates are assumptions. Official rates may be unavailable to businesses.",
        )}
      </p>
      <div className="mathGrid">
        <Input label={t("Amount")} state={amount} />
        <Choice label={t("Source currency")} value={source} set={set} />
        <Input label="MMK / USD" state={mm} />
        <Input label="THB / USD" state={th} />
      </div>
      {(["MMK", "THB"] as const).map((c) => {
        const r = rates[c];
        return (
          <p key={c}>
            {c} ·{" "}
            {q[c] !== r.rate || r.type === "Custom" ? (
              t("User-defined exchange rate")
            ) : (
              <a href={r.source}>
                {tr(r.type)} · {t("Dated snapshot, retrieved 14 Dec 2026")}
              </a>
            )}{" "}
            · {q[c] === r.rate ? r.date : date}
          </p>
        );
      })}
      <p role="status">
        {t("Current site rates")} · 1 USD = {num(rates.MMK.rate)} MMK ={" "}
        {num(rates.THB.rate)} THB
      </p>
      {ok ? (
        <>
          <div className="mathGrid" aria-live="polite">
            {codes.map((c) => (
              <strong key={c}>
                {c} {c === "THB" ? "฿" : c === "USD" ? "$" : ""}
                {num(value(c))}
              </strong>
            ))}
          </div>
          <details>
            <summary>{message("how", my)}</summary>
            <p>
              {t(
                "Each rate counts units per USD. Divide by the source rate to get base dollars, then multiply by each target rate. Different unit sizes explain the different numbers.",
              )}
            </p>
            {num(n)} ÷ {q[source]} ≈ {num(value("USD"))} USD
            {codes.map((c) => (
              <p key={c}>
                {num(value("USD"))} × {q[c]} ≈ {num(value(c))} {c}
              </p>
            ))}
          </details>
          <button onClick={() => select(source)}>
            {t("Use across site")} · {source}
          </button>
          <button
            onClick={() => {
              for (const c of ["MMK", "THB"] as const)
                if (q[c] !== rates[c].rate)
                  apply({
                    currency: c,
                    type: "Custom",
                    source: "Manual override",
                    rate: q[c],
                    date,
                  });
              select(currency);
            }}
          >
            {t("Apply These Rates")}
          </button>
        </>
      ) : (
        <p role="alert">{message("invalid", my)}</p>
      )}
      <button
        onClick={() => {
          amount[1]("100");
          set("USD");
          mm[1](String(rates.MMK.rate));
          th[1](String(rates.THB.rate));
        }}
      >
        {message("reset", my)}
      </button>
    </article>
  );
}
