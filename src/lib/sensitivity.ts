import { type Field, type Model } from "../data/scenarios";
import { calculate } from "./economics";
export function sensitivity(m: Model, target: "annual" | "npv") {
  const ref = calculate(m)[target];
  const drivers: Field[] = [
    "heatPrice",
    "waterPrice",
    "chemicalPrice",
    "volume",
    "newDefect",
    "maintenance",
  ];
  if (target === "npv") drivers.push("capital");
  return drivers
    .map((key) => {
      function effect(sign: number) {
        const value =
          key === "newDefect"
            ? Math.min(100, Math.max(0, m[key] + 2 * sign))
            : Math.min(1e7, m[key] * (1 + 0.2 * sign));
        return calculate({ ...m, [key]: value })[target] - ref;
      }
      const low = effect(-1),
        high = effect(1);
      return {
        key,
        low,
        high,
        impact: Math.max(Math.abs(low), Math.abs(high)),
      };
    })
    .sort((a, b) => b.impact - a.impact);
}
