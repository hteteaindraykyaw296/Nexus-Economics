import { fields, type Field, type Model } from "../data/scenarios";
import { calculate } from "./economics";
// Treat a higher local price of foreign currency as a cost shock at the
// original valuation basis. Supplier and FX shocks are independent cases.
export function exposedCosts(m: Model, shock: number, equipmentOnly = false) {
  const adjust = (v: number, share: number) =>
    Math.min(1e7, v * (1 + (shock * share) / 100));
  return {
    ...m,
    capital: adjust(m.capital, m.importedEquipment),
    chemicalPrice: equipmentOnly
      ? m.chemicalPrice
      : adjust(m.chemicalPrice, m.importedChemicals),
  };
}
export function sensitivity(m: Model, target: "annual" | "npv") {
  const ref = calculate(m)[target];
  const drivers: (Field | "fx" | "imported")[] = [
    "heatPrice",
    "powerPrice",
    "waterPrice",
    "chemicalPrice",
    m.strategy === 0 ? "volume" : "capacity",
    "newDefect",
    "maintenance",
    "demand",
    "labour",
    "price",
    "downtime",
    "fx",
  ];
  if (target === "npv") drivers.push("capital", "imported");
  return drivers
    .map((key) => {
      const label =
        key === "fx"
          ? "Exchange rate"
          : key === "imported"
            ? "Imported equipment"
            : fields[key][0];
      function impact(sign: number) {
        if (key === "fx" || key === "imported")
          return (
            calculate(exposedCosts(m, 0.2 * sign, key === "imported"))[target] -
            ref
          );
        const value =
          key === "newDefect" || key === "downtime"
            ? Math.max(0, Math.min(100, m[key] + 2 * sign))
            : Math.min(1e7, m[key] * (1 + sign * 0.2));
        return calculate({ ...m, [key]: value })[target] - ref;
      }
      const low = impact(-1),
        high = impact(1);
      return {
        key,
        label,
        low,
        high,
        impact: Math.max(Math.abs(low), Math.abs(high)),
      };
    })
    .sort((a, b) => b.impact - a.impact);
}
