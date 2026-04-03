import { useFinanceStore } from "~/store/finance-store";
import { ChartsSection } from "./ChartsSection";
import { ClientMount } from "./ClientMount";
import { DashboardHeader } from "./DashboardHeader";
import { InsightsPanel } from "./InsightsPanel";
import { SummaryCards } from "./SummaryCards";
import { ThemeSync } from "./ThemeSync";
import { TransactionsPanel } from "./TransactionsPanel";

export function FinanceDashboard() {
  const transactions = useFinanceStore((s) => s.transactions);

  return (
    <>
      <ThemeSync />
      <div className="min-h-screen bg-[var(--color-surface)] pb-16">
        <DashboardHeader />
        <main className="mx-auto max-w-6xl space-y-10 px-4 py-8">
          <section className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
              Overview
            </h2>
            <SummaryCards transactions={transactions} />
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
              Visualizations
            </h2>
            <ClientMount>
              <ChartsSection transactions={transactions} />
            </ClientMount>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
              Insights
            </h2>
            <InsightsPanel transactions={transactions} />
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
              Activity
            </h2>
            <TransactionsPanel />
          </section>
        </main>
      </div>
    </>
  );
}
