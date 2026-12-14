import { type Model } from "../data/scenarios";
import { valid } from "./validation";
export const ratio = (x: number, y: number) => (y > 0 ? x / y : null);
export function monthly(m: Model, change: boolean) {
  const availability = change ? 1 - m.downtime / 100 : 1;
  const available = m.capacity * availability,
    yieldRate = 1 - (change ? m.newDefect : m.defect) / 100;
  const q =
    m.strategy === 2
      ? Math.min(available, yieldRate > 0 ? m.demand / yieldRate : 0)
      : m.strategy === 1
        ? available
        : Math.min(m.volume, m.capacity) * availability;
  const saleable = q * yieldRate,
    sales = Math.min(m.demand, saleable),
    inventory = Math.max(0, saleable - sales);
  const price = m.price * (change ? 1 + m.premium / 100 : 1),
    revenue = sales * price;
  const water = (q * (change ? m.newWater : m.water)) / 1000,
    heat = q * (change ? m.newHeat : m.heat),
    chemical = q * (change ? m.newChemical : m.chemical),
    electric = q * (change ? m.newElectric : m.electric);
  const costs = {
    Water: water * m.waterPrice,
    Thermal: heat * m.heatPrice,
    Electricity: electric * m.powerPrice,
    Chemicals: chemical * m.chemicalPrice,
    Other: q * (m.other + m.labour + m.backup),
    Fixed: m.fixed,
    Holding: inventory * m.holding,
    Maintenance: change ? m.maintenance : 0,
  };
  const opex = Object.values(costs).reduce((a, b) => a + b, 0);
  return {
    sales,
    inventory,
    price,
    variable: ratio(
      costs.Water +
        costs.Thermal +
        costs.Electricity +
        costs.Chemicals +
        costs.Other,
      q,
    ),
    utilization: ratio(q * 100, m.capacity),
    fulfillment: ratio(sales * 100, m.demand),
    q,
    saleable,
    revenue,
    water,
    heat,
    chemical,
    electric,
    costs,
    opex,
    surplus: revenue - opex,
    unit: ratio(opex, saleable),
  };
}
// Surplus is linear up to the sales ceiling, then flat. Evaluate the actual
// cost model at both endpoints, including holding and yield-dependent output.
export function breakEven(m: Model, change: boolean) {
  const full = monthly({ ...m, demand: m.capacity }, change);
  if (full.saleable <= 0 || full.price <= 0 || full.surplus < 0) return null;
  const zero = monthly({ ...m, demand: 0 }, change).surplus;
  if (full.surplus === zero) return 0;
  return Math.max(0, (-zero / (full.surplus - zero)) * full.saleable);
}
export function calculate(m: Model) {
  if (!valid(m)) throw Error("Insufficient information.");
  const a = monthly(m, false),
    b = monthly(m, true),
    gain = b.surplus - a.surplus,
    annual = 12 * gain,
    capital = m.capital * (1 + m.overrun / 100);
  const flows = Array.from({ length: m.years + 1 }, (_, year) => ({
    year,
    cash: annual * year - capital,
  }));
  const npv = flows
    .slice(1)
    .reduce(
      (v, { year }) => v + annual / (1 + m.discount / 100) ** year,
      -capital,
    );
  const threshold =
    m.strategy !== 2 &&
    !m.holding &&
    !m.premium &&
    m.demand >= a.q &&
    a.q === b.q &&
    a.q * m.price > 0
      ? 100 * (1 - (a.surplus + b.opex) / (a.q * m.price))
      : null;
  const water = a.water - b.water,
    energy = a.heat - b.heat;
  const waterfall = [
    ...Object.entries(a.costs).map(([name, v]) => ({
      name,
      value: v - b.costs[name as keyof typeof b.costs],
    })),
    { name: "Sales", value: b.revenue - a.revenue },
  ];
  let running = 0;
  const bridge = waterfall
    .map(({ name, value }) => ({
      name,
      value,
      range: [running, (running += value)],
    }))
    .concat({ name: "Net", value: gain, range: [0, gain] });
  return {
    a,
    b,
    gain,
    annual,
    capital,
    flows,
    npv,
    water,
    energy,
    waterPct: ratio(100 * water, a.water),
    heatPct: ratio(100 * energy, a.heat),
    unitChange: a.unit === null || b.unit === null ? null : b.unit - a.unit,
    threshold,
    bridge,
    roi: ratio(annual * 100, capital),
    payback: annual > 0 && capital > 0 ? (capital / annual) * 12 : null,
  };
}
export function decision(m: Model) {
  if (!valid(m))
    return ["Insufficient information.", "Correct inputs to continue."];
  const { annual, npv } = calculate(m);
  if (m.newDefect > m.limit)
    return [
      "Technical redesign required.",
      "Rejection exceeds the selected quality ceiling.",
    ];
  if (annual <= 0)
    return [
      "Economically unattractive under current assumptions.",
      "The change does not increase operating surplus.",
    ];
  if (npv < 0)
    return [
      "Operating improvement identified. The investment case remains weak.",
      "Discounted gains fall short of the upfront cost.",
    ];
  return [
    "Promising candidate for further pilot evaluation.",
    "Rejection meets the limit and discounted operating gains cover the investment.",
  ];
}
export const fmt = (x: number | null) =>
  x === null || !Number.isFinite(x)
    ? "N/A"
    : x !== 0 && Math.abs(x) < 0.005
      ? x.toExponential(2)
      : x.toLocaleString("en-US", { maximumFractionDigits: 2 });
