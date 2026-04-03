import { formatCurrency } from "~/lib/format";
import type { Transaction } from "~/lib/types";
import { selectInsights } from "~/store/finance-store";

type Props = {
  transactions: Transaction[];
};

export function InsightsPanel({ transactions }: Props) {
  const { highestCategory, monthlyComparison } = selectInsights(transactions);

  if (transactions.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-8 text-center text-sm text-[var(--color-text-muted)]">
        Insights will appear here once you have transaction data.
      </section>
    );
  }

  const cards: { title: string; body: string; foot?: string }[] = [];

  if (highestCategory) {
    cards.push({
      title: "Top spending category",
      body: `${highestCategory.name} leads your spending at ${formatCurrency(highestCategory.amount)} all time.`,
      foot: "Use this to spot where budgets can help most.",
    });
  }

  const { thisMonth, lastMonth, percentChange } = monthlyComparison;
  if (lastMonth > 0 || thisMonth > 0) {
    const change =
      percentChange === null
        ? "Not enough history to compare months yet."
        : percentChange === 0
          ? "Spending is flat versus last month."
          : percentChange > 0
            ? `Spending is up ${percentChange.toFixed(1)}% from last month.`
            : `Spending is down ${Math.abs(percentChange).toFixed(1)}% from last month.`;

    cards.push({
      title: "Month over month",
      body: `This month: ${formatCurrency(thisMonth)} · Last month: ${formatCurrency(lastMonth)}.`,
      foot: change,
    });
  }

  const avgExpense =
    transactions.filter((t) => t.type === "expense").length > 0
      ? transactions
          .filter((t) => t.type === "expense")
          .reduce((s, t) => s + Math.abs(t.amount), 0) /
        transactions.filter((t) => t.type === "expense").length
      : 0;

  if (avgExpense > 0) {
    cards.push({
      title: "Average expense",
      body: `Each expense entry averages ${formatCurrency(avgExpense)}.`,
      foot: "Helpful baseline when reviewing discretionary categories.",
    });
  }

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {cards.map((c) => (
        <article
          key={c.title}
          className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-5 shadow-sm"
        >
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {c.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            {c.body}
          </p>
          {c.foot && (
            <p className="mt-3 text-xs text-[var(--color-text-muted)]">{c.foot}</p>
          )}
        </article>
      ))}
    </section>
  );
}
