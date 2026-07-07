"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/atoms/Card";
import { Label } from "@/components/atoms/Label";
import { formatCompactCurrency, formatCurrency } from "@/lib/salesUtils";
import type { CategoryTotal, ChartKind, MonthlyTotal } from "@/types/sales";

interface SalesChartProps {
  monthly: MonthlyTotal[];
  categories: CategoryTotal[];
  chartKind: ChartKind;
  threshold: number;
  year: number;
}

const NAVY = "#1e3a5f";
const AMBER = "#cb8a2e";
const TEAL = "#2f7d6e";
const ROSE = "#b3543f";
const DIM = "#dcd8cf";

const PIE_COLORS = [NAVY, AMBER, TEAL, ROSE];

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number; name: string; payload?: { category?: string } }[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const entry = payload[0];
  const name = label ?? entry.payload?.category ?? entry.name;
  return (
    <div className="bg-ink text-paper font-data text-xs px-3 py-2 rounded-sm shadow-lg">
      <div className="uppercase tracking-wide text-paper/60 mb-0.5">{name}</div>
      <div className="text-sm">{formatCurrency(entry.value)}</div>
    </div>
  );
}

export function SalesChart({ monthly, categories, chartKind, threshold, year }: SalesChartProps) {
  return (
    <Card className="p-5">
      <div className="flex items-baseline justify-between mb-4">
        <Label>
          {year} monthly sales{chartKind === "pie" ? " by category" : ""}
        </Label>
        <span className="font-data text-xs text-ink-soft">
          threshold {formatCompactCurrency(threshold)}
        </span>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartKind === "bar" ? (
            <BarChart data={monthly} margin={{ top: 4, right: 8, left: 8, bottom: 0 }}>
              <CartesianGrid stroke="var(--line)" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: "var(--ink-soft)", fontSize: 12 }}
                axisLine={{ stroke: "var(--line)" }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => formatCompactCurrency(Number(v))}
                tick={{ fill: "var(--ink-soft)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={56}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(30,58,95,0.06)" }} />
              <Bar dataKey="total" radius={[3, 3, 0, 0]}>
                {monthly.map((entry) => (
                  <Cell
                    key={entry.month}
                    fill={entry.total >= threshold ? NAVY : DIM}
                  />
                ))}
              </Bar>
            </BarChart>
          ) : chartKind === "line" ? (
            <LineChart data={monthly} margin={{ top: 4, right: 8, left: 8, bottom: 0 }}>
              <CartesianGrid stroke="var(--line)" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: "var(--ink-soft)", fontSize: 12 }}
                axisLine={{ stroke: "var(--line)" }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => formatCompactCurrency(Number(v))}
                tick={{ fill: "var(--ink-soft)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={56}
              />
              <Tooltip content={<ChartTooltip />} />
              <Line
                type="monotone"
                dataKey="total"
                stroke={AMBER}
                strokeWidth={2.5}
                dot={(props: { cx?: number; cy?: number; payload?: MonthlyTotal }) => {
                  const { cx, cy, payload } = props;
                  const below = (payload?.total ?? 0) < threshold;
                  return (
                    <circle
                      key={`dot-${payload?.month}`}
                      cx={cx}
                      cy={cy}
                      r={4}
                      fill={below ? DIM : AMBER}
                      stroke={NAVY}
                      strokeWidth={below ? 0 : 1}
                    />
                  );
                }}
                activeDot={{ r: 6, fill: NAVY }}
              />
            </LineChart>
          ) : (
            <PieChart>
              <Tooltip content={<ChartTooltip />} />
              <Legend
                wrapperStyle={{ fontFamily: "var(--font-data)", fontSize: 12, color: "var(--ink-soft)" }}
              />
              <Pie
                data={categories}
                dataKey="total"
                nameKey="category"
                innerRadius={55}
                outerRadius={95}
                paddingAngle={2}
              >
                {categories.map((entry, i) => (
                  <Cell key={entry.category} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
