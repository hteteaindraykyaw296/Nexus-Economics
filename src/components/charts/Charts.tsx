import { useCurrency } from "../../lib/currency";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  ReferenceDot,
} from "recharts";
import { type Model } from "../../data/scenarios";
import { breakEven, monthly, calculate, fmt } from "../../lib/economics";
import type { ReactElement } from "react";
export const teal = "var(--chart-secondary)",
  red = "var(--chart-intervention)",
  grey = "var(--chart-baseline)";
export function Plot({
  title,
  summary,
  children,
  height = 270,
}: {
  title: string;
  summary: string;
  children: ReactElement;
  height?: number;
}) {
  return (
    <article className="plot">
      <h3>{title}</h3>
      <ResponsiveContainer width="100%" height={height} minWidth={0}>
        {children}
      </ResponsiveContainer>
      <p>{summary}</p>
    </article>
  );
}

export function Quality({ m }: { m: Model }) {
  const { money, tick, currency } = useCurrency();
  const { threshold, annual } = calculate(m);
  const feasible = threshold !== null && threshold >= 0 && threshold <= 100;
  const max = Math.min(
    100,
    Math.ceil(Math.max(10, m.newDefect, feasible ? threshold : 0) * 1.2),
  );
  const data = Array.from(
    new Set([
      ...Array.from({ length: 41 }, (_, i) => (max * i) / 40),
      m.newDefect,
    ]),
  )
    .sort((a, b) => a - b)
    .map((d) => ({ d, Annual: calculate({ ...m, newDefect: d }).annual }));
  return (
    <Plot
      title={"Defects (%) vs annual benefit (" + currency + ")"}
      summary={
        `Selected ● ${fmt(m.newDefect)}% yields ${money(annual)}. ` +
        (threshold === null
          ? "Analytic defect threshold requires equal fixed volumes, unrestricted demand, positive sales potential and no holding cost or premium."
          : `Break-even at ${fmt(threshold)}%. ` +
            (threshold < 0
              ? "Even perfect yield loses money."
              : threshold > 100
                ? "Benefit stays positive across all physical rates."
                : "Higher rejection erodes the benefit."))
      }
    >
      <LineChart data={data} margin={{ right: 18, top: 14 }}>
        <CartesianGrid vertical={false} />
        <XAxis type="number" dataKey="d" domain={[0, max]} unit="%" />
        <YAxis
          width={68}
          tickFormatter={tick}
          domain={[
            (x: number) => Math.min(x, 0),
            (x: number) => Math.max(x, 0),
          ]}
        />
        <Tooltip
          labelFormatter={(x) => fmt(Number(x)) + "% defects"}
          formatter={(v) => money(Number(v))}
        />
        <ReferenceLine y={0} stroke="var(--ink)" />
        {feasible && (
          <ReferenceLine
            x={threshold}
            stroke={red}
            strokeDasharray="4 3"
            label={{
              value: "Break-even",
              position:
                threshold > max / 2 ? "insideTopRight" : "insideTopLeft",
            }}
          />
        )}
        <Line
          dataKey="Annual"
          dot={false}
          stroke={teal}
          strokeWidth={3}
          isAnimationActive={false}
        />
        <ReferenceDot x={m.newDefect} y={annual} r={6} fill={red} />
      </LineChart>
    </Plot>
  );
}
export function Charts({ m }: { m: Model }) {
  const { money, number, tick, currency } = useCurrency();
  const { a, b, flows, bridge, gain, payback } = calculate(m);
  const resource = ["water", "heat", "chemical", "electric"] as const;
  const data = resource
    .filter((k) => a[k] > 0)
    .map((k) => ({
      name: k,
      Baseline: 100,
      Intervention: (b[k] / a[k]) * 100,
    }));
  const costs = Object.entries(a.costs).map(([name, Baseline]) => ({
    name,
    Baseline,
    Intervention: b.costs[name as keyof typeof b.costs],
  }));
  const sales = [a, b].map(({ revenue, opex }, i) => ({
    name: i ? "Intervention" : "Baseline",
    Revenue: revenue,
    OPEX: opex,
  }));
  return (
    <div className="grid plots">
      <Quality m={m} />
      <Plot
        title={"Cumulative cash flow · " + currency}
        summary={
          "Undiscounted, by year. " +
          (payback
            ? "Simple payback in " + fmt(payback) + " months."
            : m.capital
              ? "No finite payback."
              : "No upfront investment.")
        }
      >
        <LineChart data={flows} margin={{ right: 18 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="year" type="number" domain={[0, m.years]} />
          <YAxis width={70} tickFormatter={tick} />
          <Tooltip formatter={(v) => money(Number(v))} />
          <ReferenceLine y={0} stroke="var(--ink)" ifOverflow="extendDomain" />
          {payback && payback <= m.years * 12 ? (
            <ReferenceLine stroke={red} x={payback / 12} label="Payback" />
          ) : null}
          <Line dataKey="cash" stroke={teal} isAnimationActive={false} />
        </LineChart>
      </Plot>
      {[data, costs, sales].map((rows, i) => (
        <Plot
          key={i}
          title={
            [
              "Resource use · % of baseline",
              "Operating costs · " + currency + "/month",
              "Sales and costs · " + currency + "/month",
            ][i]
          }
          summary={
            [
              "Monthly quantities indexed to 100. Zero baselines omitted. See table for absolute units.",
              "Includes fixed maintenance and variable production costs.",
              "Monthly surplus changes by " + money(gain) + ".",
            ][i]
          }
        >
          <BarChart
            layout="vertical"
            data={rows as Array<Record<string, string | number>>}
          >
            <XAxis type="number" tickFormatter={i ? tick : undefined} />
            <YAxis type="category" dataKey="name" width={90} />
            <Tooltip
              formatter={(v) => (i ? money(Number(v)) : fmt(Number(v)) + "%")}
            />
            <Legend />
            <Bar
              dataKey={i === 2 ? "Revenue" : "Baseline"}
              fill={grey}
              isAnimationActive={false}
            />
            <Bar
              dataKey={i === 2 ? "OPEX" : "Intervention"}
              fill={red}
              isAnimationActive={false}
            />
          </BarChart>
        </Plot>
      ))}
      <Plot
        title={"Surplus waterfall · " + currency + "/month"}
        summary={bridge.map((v) => v.name + " " + number(v.value)).join(" · ")}
      >
        <BarChart data={bridge} layout="vertical">
          <XAxis type="number" tickFormatter={tick} />
          <YAxis width={90} type="category" dataKey="name" />
          <Tooltip
            formatter={(_, __, item) => [money(item.payload.value), "Change"]}
          />
          <ReferenceLine x={0} />
          <Bar
            dataKey="range"
            isAnimationActive={false}
            shape={(p: any) => (
              <rect
                y={p.y}
                height={p.height}
                x={Math.min(p.x, p.x + p.width)}
                width={Math.abs(p.width)}
                fill={p.payload.value < 0 ? red : teal}
              />
            )}
          />
        </BarChart>
      </Plot>
    </div>
  );
}
export function DemandPlot({ m }: { m: Model }) {
  const { money, currency, tick } = useCurrency();
  const a = breakEven(m, false),
    b = breakEven(m, true);
  const upper = Math.max(m.capacity, m.demand, 1);
  const data = [
    ...new Set(
      [
        0,
        ...Array.from({ length: 51 }, (_, i) => (upper * i) / 50),
        m.demand,
        a,
        b,
        ...[true, false].map(
          (c) => monthly({ ...m, demand: m.capacity }, c).saleable,
        ),
      ].filter((x): x is number => x !== null),
    ),
  ]
    .sort((x, y) => x - y)
    .map((d) => ({
      d,
      Conventional: monthly({ ...m, demand: d }, false).surplus,
      Efficient: monthly({ ...m, demand: d }, true).surplus,
    }));
  const label = (x: number | null) =>
    x === null ? "no feasible break-even within capacity" : fmt(x) + " kg";
  return (
    <Plot
      title={"Demand (kg) vs monthly surplus · " + currency}
      summary={
        "Break-even demand · Conventional " +
        label(a) +
        " · Efficient " +
        label(b) +
        ". Vertical line marks selected demand. Zero with no overhead can mean break-even at idle."
      }
    >
      <LineChart data={data} margin={{ right: 20, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          type="number"
          dataKey="d"
          domain={[0, upper]}
          tickFormatter={fmt}
        />
        <YAxis width={75} tickFormatter={tick} />
        <Tooltip
          labelFormatter={(v) => fmt(Number(v)) + " kg"}
          formatter={(v) => money(Number(v))}
        />
        <Legend />
        <ReferenceLine y={0} ifOverflow="extendDomain" stroke="var(--ink)" />
        <ReferenceLine x={m.demand} stroke={teal} strokeDasharray="5 3" />
        {["Conventional", "Efficient"].map((key, i) => (
          <Line
            key={key}
            dataKey={key}
            stroke={i ? red : grey}
            strokeDasharray={i ? undefined : "6 3"}
            strokeWidth={3}
            dot={false}
            isAnimationActive={false}
          />
        ))}
        {[a, b].map((x, i) =>
          x === null ? null : (
            <ReferenceDot key={i} x={x} y={0} fill={i ? red : grey} r={5} />
          ),
        )}
      </LineChart>
    </Plot>
  );
}
