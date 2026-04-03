import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency } from "~/lib/format";
import type { Transaction } from "~/lib/types";
import {
  selectBalanceTrend,
  selectSpendingByCategory,
} from "~/store/finance-store";

const PIE_COLORS = [
  "#6366f1",
  "#14b8a6",
  "#f43f5e",
  "#f59e0b",
  "#8b5cf6",
  "#06b6d4",
  "#84cc16",
];

type Props = {
  transactions: Transaction[];
};

export function ChartsSection({ transactions }: Props) {
  const trend = selectBalanceTrend(transactions);
  const categories = selectSpendingByCategory(transactions).slice(0, 8);

  const empty = transactions.length === 0;

  if (empty) {
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-dashed border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-8 text-center text-sm text-[var(--color-text-muted)]">
          Add transactions to see balance trend over time.
        </div>
        <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-dashed border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-8 text-center text-sm text-[var(--color-text-muted)]">
          Spending by category appears once you record expenses.
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-4 shadow-sm">
        <h3 className="mb-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
          Balance trend
        </h3>
        <p className="mb-4 text-xs text-[var(--color-text-muted)]">
          Cumulative balance at month end
        </p>
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="balFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                className="fill-gray-500"
              />
              <YAxis
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) =>
                  new Intl.NumberFormat("en-US", {
                    notation: "compact",
                    maximumFractionDigits: 1,
                  }).format(v as number)
                }
                className="fill-gray-500"
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid var(--color-border-subtle)",
                  fontSize: "12px",
                }}
                formatter={(value) => [
                  formatCurrency(Number(value)),
                  "Balance",
                ]}
              />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="#4f46e5"
                strokeWidth={2}
                fill="url(#balFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-4 shadow-sm">
        <h3 className="mb-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
          Spending breakdown
        </h3>
        <p className="mb-4 text-xs text-[var(--color-text-muted)]">
          Expenses by category (all time)
        </p>
        {categories.length === 0 ? (
          <div className="flex h-[260px] items-center justify-center text-sm text-[var(--color-text-muted)]">
            No expense data yet.
          </div>
        ) : (
          <div className="flex h-[260px] flex-col sm:flex-row sm:items-center">
            <div className="h-[200px] w-full sm:h-full sm:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categories}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={2}
                  >
                    {categories.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatCurrency(Number(value))}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid var(--color-border-subtle)",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-4 flex flex-1 flex-col justify-center gap-2 sm:mt-0 sm:pl-2">
              {categories.map((c, i) => (
                <li
                  key={c.name}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: PIE_COLORS[i % PIE_COLORS.length],
                      }}
                    />
                    <span className="font-medium text-gray-800 dark:text-gray-200">
                      {c.name}
                    </span>
                  </span>
                  <span className="tabular-nums text-[var(--color-text-muted)]">
                    {formatCurrency(c.value)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
