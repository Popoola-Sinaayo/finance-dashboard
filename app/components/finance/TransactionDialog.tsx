import { useEffect, useState } from "react";
import type { Transaction, TransactionType } from "~/lib/types";
import { formatShortDate } from "~/lib/format";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (payload: Omit<Transaction, "id">) => void;
  initial?: Transaction | null;
  categories: string[];
};

const defaultCategories = [
  "Food",
  "Transport",
  "Utilities",
  "Shopping",
  "Health",
  "Entertainment",
  "Subscriptions",
  "Salary",
  "Other",
];

export function TransactionDialog({
  open,
  onClose,
  onSave,
  initial,
  categories,
}: Props) {
  const mergedCats = Array.from(new Set([...defaultCategories, ...categories])).sort();

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState<TransactionType>("expense");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (!open) return;
    if (initial) {
      setDate(initial.date.slice(0, 10));
      setAmount(String(Math.abs(initial.amount)));
      setCategory(initial.category);
      setType(initial.type);
      setDescription(initial.description);
    } else {
      setDate(new Date().toISOString().slice(0, 10));
      setAmount("");
      setCategory("Food");
      setType("expense");
      setDescription("");
    }
  }, [open, initial]);

  if (!open) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const raw = parseFloat(amount);
    if (Number.isNaN(raw) || raw <= 0) return;
    const signed = type === "income" ? raw : -raw;
    onSave({
      date: new Date(date).toISOString(),
      amount: signed,
      category,
      type,
      description: description.trim() || "Transaction",
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tx-dialog-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-6 shadow-xl">
        <h2
          id="tx-dialog-title"
          className="text-lg font-semibold text-gray-900 dark:text-gray-100"
        >
          {initial ? "Edit transaction" : "Add transaction"}
        </h2>
        {initial && (
          <p className="mt-1 text-xs text-[var(--color-text-muted)]">
            Originally {formatShortDate(initial.date)}
          </p>
        )}
        <form onSubmit={submit} className="mt-4 space-y-4">
          <label className="block text-sm">
            <span className="text-[var(--color-text-muted)]">Date</span>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-3 py-2 text-gray-900 dark:text-gray-100"
            />
          </label>
          <label className="block text-sm">
            <span className="text-[var(--color-text-muted)]">Amount (USD)</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-3 py-2 text-gray-900 dark:text-gray-100"
            />
          </label>
          <fieldset className="text-sm">
            <legend className="text-[var(--color-text-muted)]">Type</legend>
            <div className="mt-2 flex gap-2">
              {(
                [
                  ["expense", "Expense"],
                  ["income", "Income"],
                ] as const
              ).map(([v, label]) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setType(v)}
                  className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition ${
                    type === v
                      ? "border-indigo-500 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                      : "border-[var(--color-border-subtle)] bg-[var(--color-surface)] text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="block text-sm">
            <span className="text-[var(--color-text-muted)]">Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-3 py-2 text-gray-900 dark:text-gray-100"
            >
              {mergedCats.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-[var(--color-text-muted)]">Description</span>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-3 py-2 text-gray-900 dark:text-gray-100"
              placeholder="e.g. Weekly groceries"
            />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--color-border-subtle)] px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-500"
            >
              {initial ? "Save changes" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
