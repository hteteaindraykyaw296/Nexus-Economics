import { useLabels } from "../../i18n/translate";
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
  const tr = useLabels();
  return (
    <article className="plot">
      <h3>{tr(title)}</h3>
      <ResponsiveContainer width="100%" height={height} minWidth={0}>
        {children}
      </ResponsiveContainer>
      <p>{tr(summary)}</p>
    </article>
  );
}

export function Quality({ m }: { m: Model }) {
  const tr = useLabels();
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
      title={tr("Defects (%) vs annual benefit (") + currency + ")"}
      summary={
        `${tr("Selected ●")} ${fmt(m.newDefect)}${tr("% yields")} ${money(annual)}. ` +
        (threshold === null
          ? tr(
              "Analytic defect threshold requires equal fixed volumes, unrestricted demand, positive sales potential and no holding cost or premium.",
            )
          : `${tr("Break-even at")} ${fmt(threshold)}%. ` +
            (threshold < 0
              ? tr("Even perfect yield loses money.")
              : threshold > 100
                ? tr("Benefit stays positive across all physical rates.")
                : tr("Higher rejection erodes the benefit.")))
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
          labelFormatter={(x) => fmt(Number(x)) + tr("% defects")}
          formatter={(v) => money(Number(v))}
        />
        <ReferenceLine y={0} stroke="var(--ink)" />
        {feasible && (
          <ReferenceLine
            x={threshold}
            stroke={red}
            strokeDasharray="4 3"
            label={{
              value: tr("Break-even"),
              position:
                threshold > max / 2 ? "insideTopRight" : "insideTopLeft",
            }}
          />
        )}
        <Line
          name={tr("Annual")}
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
  const tr = useLabels();
  const { money, number, tick, currency } = useCurrency();
  const { a, b, flows, bridge, gain, payback } = calculate(m);
  const resource = ["water", "heat", "chemical", "electric"] as const;
  const data = resource
    .filter((k) => a[k] > 0)
    .map((k) => ({
      name: tr(k),
      Baseline: 100,
      Intervention: (b[k] / a[k]) * 100,
    }));
  const costs = Object.entries(a.costs).map(([name, Baseline]) => ({
    name: tr(name),
    Baseline,
    Intervention: b.costs[name as keyof typeof b.costs],
  }));
  const sales = [a, b].map(({ revenue, opex }, i) => ({
    name: tr(i ? "Intervention" : "Baseline"),
    Revenue: revenue,
    OPEX: opex,
  }));
  return (
    <div className="grid plots">
      <Quality m={m} />
      <Plot
        title={tr("Cumulative cash flow · ") + currency}
        summary={
          tr("Undiscounted, by year. ") +
          (payback
            ? tr("Simple payback in ") + fmt(payback) + tr(" months.")
            : m.capital
              ? tr("No finite payback.")
              : tr("No upfront investment."))
        }
      >
        <LineChart data={flows} margin={{ right: 18 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="year" type="number" domain={[0, m.years]} />
          <YAxis width={70} tickFormatter={tick} />
          <Tooltip formatter={(v) => money(Number(v))} />
          <ReferenceLine y={0} stroke="var(--ink)" ifOverflow="extendDomain" />
          {payback && payback <= m.years * 12 ? (
            <ReferenceLine
              stroke={red}
              x={payback / 12}
              label={tr("Payback")}
            />
          ) : null}
          <Line
            name={tr("cash")}
            dataKey="cash"
            stroke={teal}
            isAnimationActive={false}
          />
        </LineChart>
      </Plot>
      {[data, costs, sales].map((rows, i) => (
        <Plot
          key={i}
          title={
            [
              tr("Resource use · % of baseline"),
              tr("Operating costs · ") + currency + "/" + tr("month"),
              tr("Sales and costs · ") + currency + "/" + tr("month"),
            ][i]
          }
          summary={
            [
              tr(
                "Monthly quantities indexed to 100. Zero baselines omitted. See table for absolute units.",
              ),
              tr("Includes fixed maintenance and variable production costs."),
              tr("Monthly surplus changes by ") + money(gain) + ".",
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
              name={tr(i === 2 ? "Revenue" : "Baseline")}
              dataKey={i === 2 ? "Revenue" : "Baseline"}
              fill={grey}
              isAnimationActive={false}
            />
            <Bar
              name={tr(i === 2 ? "OPEX" : "Intervention")}
              dataKey={i === 2 ? "OPEX" : "Intervention"}
              fill={red}
              isAnimationActive={false}
            />
          </BarChart>
        </Plot>
      ))}
      <Plot
        title={tr("Surplus waterfall · ") + currency + "/" + tr("month")}
        summary={bridge
          .map((v) => tr(v.name) + " " + number(v.value))
          .join(" · ")}
      >
        <BarChart
          data={bridge.map((v) => ({ ...v, name: tr(v.name) }))}
          layout="vertical"
        >
          <XAxis type="number" tickFormatter={tick} />
          <YAxis width={90} type="category" dataKey="name" />
          <Tooltip
            formatter={(_, __, item) => [
              money(item.payload.value),
              tr("Change"),
            ]}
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
  const tr = useLabels();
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
    x === null ? tr("no feasible break-even within capacity") : fmt(x) + " kg";
  return (
    <Plot
      title={tr("Demand (kg) vs monthly surplus · ") + currency}
      summary={
        tr("Break-even demand · Conventional ") +
        label(a) +
        tr(" · Efficient ") +
        label(b) +
        tr(
          ". Vertical line marks selected demand. Zero with no overhead can mean break-even at idle.",
        )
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
            name={tr(key)}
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
