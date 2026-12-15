import { useContext } from "react";
import { Language, useText } from "../data/language";
import { message } from "../i18n/messages";
import { useLab, Go } from "../components/common/UI";
import { useCurrency } from "../lib/currency";
import { calculate, fmt } from "../lib/economics";
import CurrencyExchangeSimulator, {
  CurrencyCards,
} from "../components/CurrencyExchangeSimulator";
import ExchangeRateImpactSimulator from "../components/ExchangeRateImpactSimulator";
export default function MathPage() {
  const my = useContext(Language),
    t = useText(),
    { m, market } = useLab(),
    { money, fx } = useCurrency(),
    r = calculate(m);
  return (
    <>
      <h1>{message("math", my)}</h1>
      <h2>{t("Understand Your Production Costs")}</h2>
      <p>
        {message("result", my, { amount: money(r.a.opex) })} {fx.date}
      </p>
      <p>
        {t("Cost per saleable kg")} · {money(r.a.opex)} ÷ {fmt(r.a.saleable)} kg
        ≈ {money(r.a.unit)}/kg
      </p>
      <CurrencyCards />
      <CurrencyExchangeSimulator key={market} />
      <ExchangeRateImpactSimulator key={market} />
      <h2>{t("Investment and payback")}</h2>
      <p>
        {t("Investment ÷ monthly gain")} · {money(r.capital)} ÷ {money(r.gain)}{" "}
        ≈ {r.payback ? fmt(r.payback) + t(" months", " လ") : "—"}
      </p>
      <h2>{t("Demand and profitability")}</h2>
      <p>
        {t(
          "Sales cannot exceed demand. Revenue less operating costs after improvement",
        )}{" "}
        · {money(r.b.revenue)} − {money(r.b.opex)} ≈ {money(r.b.surplus)}
      </p>
      <details>
        <summary>{t("Advanced model equations")}</summary>NPV = −CAPEX + Σ (
        {money(r.annual)} / (1 + {m.discount}%)ⁿ), n = 1…{m.years} ≈{" "}
        {money(r.npv)}
      </details>
      <Go to="/lab">{t("Edit production inputs")}</Go>
    </>
  );
}
