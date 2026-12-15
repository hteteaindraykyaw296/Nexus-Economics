import { useLabels } from "../i18n/translate";
import { useState } from "react";
import { currencyMY, useText } from "../data/language";
import { currencies, rates } from "../data/exchangeRates";
import { useCurrency, validRate } from "../lib/currency";
import { useLab } from "./common/UI";
export function RateNote() {
  const tr = useLabels();
  const { fx } = useCurrency();
  return (
    <>
      {fx.currency === "USD" ? (
        tr("USD · Model currency")
      ) : (
        <>
          1 USD ={" "}
          {tr(
            fx.rate.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 6,
            }),
          )}{" "}
          {fx.currency} · {tr(fx.type)} · {fx.date}
        </>
      )}
    </>
  );
}
export default function ExchangeRateSettings() {
  const tr = useLabels();
  const t = useText();
  const { market, switchMarket } = useLab();
  const { currency, fx, apply } = useCurrency();
  const [edit, setEdit] = useState(false),
    [error, report] = useState(false);
  return (
    <div className="marketbar" lang={t("en", "my")}>
      <div className="wrap">
        <label>
          {t("Operating market")}
          <select
            value={market}
            onChange={(e) => switchMarket(e.target.value as typeof market)}
          >
            <option value="Myanmar">{t("Myanmar")}</option>
            <option value="Thailand">{t("Thailand")}</option>
          </select>
        </label>
        <details key={currency}>
          <summary>
            <RateNote /> <b>{t("Rate settings")}</b>
          </summary>
          <article>
            <small>{t(currencies[currency], currencyMY[currency])}</small>
            {currency === "USD" ? (
              t(
                "USD is the calculation basis. Choose MMK or THB for conversion.",
              )
            ) : (
              <>
                <label>
                  {t("Exchange-rate basis")}
                  <select
                    value={edit ? "Custom" : fx.type}
                    onChange={(e) => {
                      const r = rates.find((x) => x.type === e.target.value);
                      setEdit(!r);
                      if (r) apply(r);
                      report(false);
                    }}
                  >
                    {rates
                      .filter((r) => r.currency === currency)
                      .map((r) => (
                        <option key={r.type} value={r.type}>
                          {tr(r.type)}
                        </option>
                      ))}
                    <option value="Custom">{t("Custom", "ကိုယ်တိုင်ထည့်ရန်")}</option>
                  </select>
                </label>
                {(edit || fx.type === "Custom") && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const data = new FormData(e.currentTarget),
                        rate = Number(data.get("rate")),
                        date = String(data.get("date"));
                      report(!validRate(rate, date));
                      if (validRate(rate, date)) {
                        apply({
                          currency,
                          type: "Custom",
                          source: "Manual override",
                          rate,
                          date,
                        });
                        setEdit(false);
                      }
                    }}
                  >
                    <label>
                      {tr(currency)} {tr("per USD")}
                      <input
                        name="rate"
                        type="number"
                        required
                        step="any"
                        min="0.000001"
                        max="10000000"
                        defaultValue={fx.rate}
                      />
                    </label>
                    <label>
                      {t("Reference date", "ရက်စွဲ")}
                      <input
                        required
                        name="date"
                        type="date"
                        defaultValue={fx.date}
                      />
                    </label>
                    <button>{t("Apply custom rate")}</button>
                    {error && (
                      <p role="alert">{t("Check the rate and date.")}</p>
                    )}
                  </form>
                )}
                <p>
                  {tr("Applied ·")} <RateNote />
                </p>
                {fx.type === "Custom" ? (
                  tr("Manual override · unverified")
                ) : (
                  <a href={fx.source} target="_blank" rel="noreferrer">
                    {tr("Central bank table ↗")}
                  </a>
                )}
                <p>
                  {tr(
                    "Dated snapshot for display only. Actual enterprise rates can differ, including from the CBM reference rate.",
                  )}
                </p>
              </>
            )}
          </article>
        </details>
      </div>
    </div>
  );
}
