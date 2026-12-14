import { currencyMY, useText } from "../data/language";
import { currencies, type Currency } from "../data/exchangeRates";
import { useCurrency } from "../lib/currency";
export default function CurrencySelector() {
  const t = useText();
  const { currency, select } = useCurrency();
  return (
    <span className="currency-wrap">
      <select
        className="currency"
        aria-label={t("Display currency", "ငွေကြေးယူနစ်")}
        title={t(currencies[currency], currencyMY[currency])}
        value={currency}
        onChange={(e) => select(e.target.value as Currency)}
      >
        {Object.entries(currencies).map(([c, name]) => (
          <option key={c} title={t(name, currencyMY[c as Currency])} value={c}>
            {c} — {t(name, currencyMY[c as Currency])}
          </option>
        ))}
      </select>
      <b aria-hidden="true">{currency}</b>
    </span>
  );
}
