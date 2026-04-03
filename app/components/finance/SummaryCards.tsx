import { formatCurrency } from "~/lib/format";
import type { Transaction } from "~/lib/types";
import { selectGlobalSummary } from "~/store/finance-store";

type Props = {
  transactions: Transaction[];
};

export function SummaryCards({ transactions }: Props) {
  const { balance, income, expenses } = selectGlobalSummary(transactions);

  const items = [
    {
      label: "Total balance",
      value: balance,
      hint: "Income minus expenses (all time)",
      accent: "from-indigo-500/15 to-violet-500/10 dark:from-indigo-400/20 dark:to-violet-500/15",
      border: "border-indigo-200/80 dark:border-indigo-500/30",
    },
    {
      label: "Income",
      value: income,
      hint: "Total credited",
      accent: "from-emerald-500/15 to-teal-500/10 dark:from-emerald-400/20 dark:to-teal-500/15",
      border: "border-emerald-200/80 dark:border-emerald-500/30",
    },
    {
      label: "Expenses",
      value: expenses,
      hint: "Total spent",
      accent: "from-rose-500/15 to-orange-500/10 dark:from-rose-400/20 dark:to-orange-500/15",
      border: "border-rose-200/80 dark:border-rose-500/30",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map((card) => (
        <article
          key={card.label}
          className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br ${card.accent} p-5 shadow-sm ${card.border}`}
        >
          <p className="text-sm font-medium text-[var(--color-text-muted)]">
            {card.label}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">
            {formatCurrency(card.value)}
          </p>
          <p className="mt-1 text-xs text-[var(--color-text-muted)]">{card.hint}</p>
        </article>
      ))}
    </div>
  );
}
