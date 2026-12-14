import { useState } from "react";
import { currencyMY, useText } from "../data/language";
import { currencies, rates } from "../data/exchangeRates";
import { useCurrency, validRate } from "../lib/currency";
import { useLab } from "./common/UI";
export function RateNote() {
  const { fx } = useCurrency();
  return (
    <>
      {fx.currency === "USD" ? (
        "USD · Model currency"
      ) : (
        <>
          1 USD ={" "}
          {fx.rate.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 6,
          })}{" "}
          {fx.currency} · {fx.type} · {fx.date}
        </>
      )}
    </>
  );
}
export default function ExchangeRateSettings() {
  const t = useText();
  const { market, switchMarket } = useLab();
  const { currency, fx, apply } = useCurrency();
  const [edit, setEdit] = useState(false),
    [error, report] = useState(false);
  return (
    <div className="marketbar" lang={t("en", "my")}>
      <div className="wrap">
        <label>
          {t("Operating market", "လုပ်ငန်းတည်နေရာ")}
          <select
            value={market}
            onChange={(e) => switchMarket(e.target.value as typeof market)}
          >
            <option value="Myanmar">{t("Myanmar", "မြန်မာ")}</option>
            <option value="Thailand">{t("Thailand", "ထိုင်း")}</option>
          </select>
        </label>
        <details key={currency}>
          <summary>
            <RateNote /> <b>{t("Rate settings", "ငွေလဲနှုန်း သတ်မှတ်ရန်")}</b>
          </summary>
          <article>
            <small>{t(currencies[currency], currencyMY[currency])}</small>
            {currency === "USD" ? (
              t(
                "USD is the calculation basis. Choose MMK or THB for conversion.",
                "USD ဖြင့် တွက်ထားပါသည်။ ပြောင်းကြည့်ရန် MMK သို့မဟုတ် THB ကို ရွေးပါ။",
              )
            ) : (
              <>
                <label>
                  {t("Exchange-rate basis", "ငွေလဲနှုန်း အမျိုးအစား")}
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
                        <option key={r.type}>{r.type}</option>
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
                      {currency} per USD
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
                    <button>{t("Apply custom rate", "ဤနှုန်းကို သုံးရန်")}</button>
                    {error && (
                      <p role="alert">
                        {t("Check the rate and date.", "နှုန်းနှင့် ရက်စွဲကို စစ်ဆေးပါ။")}
                      </p>
                    )}
                  </form>
                )}
                <p>
                  Applied · <RateNote />
                </p>
                {fx.type === "Custom" ? (
                  "Manual override · unverified"
                ) : (
                  <a href={fx.source} target="_blank" rel="noreferrer">
                    Central bank table ↗
                  </a>
                )}
                <p>
                  Dated snapshot for display only. Actual enterprise rates can
                  differ, including from the CBM reference rate.
                </p>
              </>
            )}
          </article>
        </details>
      </div>
    </div>
  );
}
