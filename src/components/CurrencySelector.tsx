import { currencies, type Currency } from "../data/exchangeRates";
import { useCurrency } from "../lib/currency";
export default function CurrencySelector() {
  const { currency, select } = useCurrency();
  return (
    <span className="currency-wrap">
      <select
        className="currency"
        aria-label="Display currency"
        title={currencies[currency]}
        value={currency}
        onChange={(e) => select(e.target.value as Currency)}
      >
        {Object.entries(currencies).map(([c, name]) => (
          <option key={c} title={name} aria-label={c + " — " + name} value={c}>
            {c} — {name}
          </option>
        ))}
      </select>
      <b aria-hidden="true">{currency}</b>
    </span>
  );
}
