import { useMemo, useState } from "react";
import { formatCurrency, formatShortDate } from "~/lib/format";
import type { Transaction } from "~/lib/types";
import { downloadText, transactionsToCsv } from "~/lib/export";
import {
  categoryNamesFrom,
  selectFilteredTransactions,
  useFinanceStore,
} from "~/store/finance-store";
import { TransactionDialog } from "./TransactionDialog";

export function TransactionsPanel() {
  const role = useFinanceStore((s) => s.role);
  const transactions = useFinanceStore((s) => s.transactions);
  const filterCategory = useFinanceStore((s) => s.filterCategory);
  const filterType = useFinanceStore((s) => s.filterType);
  const searchQuery = useFinanceStore((s) => s.searchQuery);
  const sortKey = useFinanceStore((s) => s.sortKey);
  const sortDir = useFinanceStore((s) => s.sortDir);
  const setFilterCategory = useFinanceStore((s) => s.setFilterCategory);
  const setFilterType = useFinanceStore((s) => s.setFilterType);
  const setSearchQuery = useFinanceStore((s) => s.setSearchQuery);
  const setSort = useFinanceStore((s) => s.setSort);
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const updateTransaction = useFinanceStore((s) => s.updateTransaction);
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction);

  const categories = useMemo(
    () => categoryNamesFrom(transactions),
    [transactions]
  );

  const filtered = useMemo(
    () => selectFilteredTransactions(useFinanceStore.getState()),
    [
      transactions,
      filterCategory,
      filterType,
      searchQuery,
      sortKey,
      sortDir,
    ]
  );

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);

  const isAdmin = role === "admin";

  function exportCsv() {
    const data = selectFilteredTransactions(useFinanceStore.getState());
    downloadText(
      "transactions.csv",
      transactionsToCsv(data),
      "text/csv;charset=utf-8"
    );
  }

  function exportJson() {
    const data = selectFilteredTransactions(useFinanceStore.getState());
    downloadText(
      "transactions.json",
      JSON.stringify(data, null, 2),
      "application/json"
    );
  }

  return (
    <section className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] shadow-sm">
      <div className="flex flex-col gap-4 border-b border-[var(--color-border-subtle)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Transactions
          </h2>
          <p className="text-xs text-[var(--color-text-muted)]">
            Filter, sort, and search. Admins can add or edit rows.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportCsv}
            className="rounded-xl border border-[var(--color-border-subtle)] px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={exportJson}
            className="rounded-xl border border-[var(--color-border-subtle)] px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Export JSON
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setDialogOpen(true);
              }}
              className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow hover:bg-indigo-500"
            >
              Add transaction
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
        <input
          type="search"
          placeholder="Search description or category…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full flex-1 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-3 py-2 text-sm text-gray-900 dark:text-gray-100"
        />
        <div className="flex flex-wrap gap-2">
          <select
            value={filterType}
            onChange={(e) =>
              setFilterType(e.target.value as "all" | "income" | "expense")
            }
            className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-3 py-2 text-sm text-gray-900 dark:text-gray-100"
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-3 py-2 text-sm text-gray-900 dark:text-gray-100"
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={`${sortKey}-${sortDir}`}
            onChange={(e) => {
              const [k, d] = e.target.value.split("-") as [
                "date" | "amount",
                "asc" | "desc",
              ];
              setSort(k, d);
            }}
            className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-3 py-2 text-sm text-gray-900 dark:text-gray-100"
          >
            <option value="date-desc">Date · newest</option>
            <option value="date-asc">Date · oldest</option>
            <option value="amount-desc">Amount · high</option>
            <option value="amount-asc">Amount · low</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto px-2 pb-4">
        {filtered.length === 0 ? (
          <div className="mx-2 flex min-h-[160px] flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-border-subtle)] py-10 text-center text-sm text-[var(--color-text-muted)]">
            <p>No transactions match your filters.</p>
            {isAdmin && transactions.length === 0 && (
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setDialogOpen(true);
                }}
                className="mt-3 text-indigo-600 underline dark:text-indigo-400"
              >
                Add your first transaction
              </button>
            )}
          </div>
        ) : (
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wide text-[var(--color-text-muted)]">
                <th className="px-3 py-2 font-medium">Date</th>
                <th className="px-3 py-2 font-medium">Description</th>
                <th className="px-3 py-2 font-medium">Category</th>
                <th className="px-3 py-2 font-medium">Type</th>
                <th className="px-3 py-2 text-right font-medium">Amount</th>
                {isAdmin && (
                  <th className="px-3 py-2 text-right font-medium">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {filtered.map((t) => (
                <tr
                  key={t.id}
                  className="transition hover:bg-gray-50/80 dark:hover:bg-gray-900/40"
                >
                  <td className="whitespace-nowrap px-3 py-2.5 tabular-nums text-gray-700 dark:text-gray-300">
                    {formatShortDate(t.date)}
                  </td>
                  <td className="max-w-[200px] truncate px-3 py-2.5 text-gray-800 dark:text-gray-200">
                    {t.description}
                  </td>
                  <td className="px-3 py-2.5">{t.category}</td>
                  <td className="px-3 py-2.5">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        t.type === "income"
                          ? "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                          : "bg-rose-500/15 text-rose-800 dark:text-rose-300"
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>
                  <td
                    className={`px-3 py-2.5 text-right font-medium tabular-nums ${
                      t.type === "income"
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-rose-700 dark:text-rose-400"
                    }`}
                  >
                    {t.type === "income" ? "+" : "−"}
                    {formatCurrency(Math.abs(t.amount))}
                  </td>
                  {isAdmin && (
                    <td className="whitespace-nowrap px-3 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(t);
                          setDialogOpen(true);
                        }}
                        className="mr-2 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm("Delete this transaction?")) {
                            deleteTransaction(t.id);
                          }
                        }}
                        className="text-xs font-medium text-rose-600 hover:underline dark:text-rose-400"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <TransactionDialog
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false);
          setEditing(null);
        }}
        initial={editing}
        categories={categories}
        onSave={(payload) => {
          if (editing) {
            updateTransaction(editing.id, payload);
          } else {
            addTransaction(payload);
          }
        }}
      />
    </section>
  );
}
