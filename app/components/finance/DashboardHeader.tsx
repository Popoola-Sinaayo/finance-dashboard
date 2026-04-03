import { useFinanceStore } from "~/store/finance-store";
import type { UserRole } from "~/lib/types";

const roles: { value: UserRole; label: string; hint: string }[] = [
  { value: "viewer", label: "Viewer", hint: "Read-only" },
  { value: "admin", label: "Admin", hint: "Add / edit / delete" },
];

export function DashboardHeader() {
  const role = useFinanceStore((s) => s.role);
  const setRole = useFinanceStore((s) => s.setRole);
  const theme = useFinanceStore((s) => s.theme);
  const setTheme = useFinanceStore((s) => s.setTheme);
  const resetDemoData = useFinanceStore((s) => s.resetDemoData);

  return (
    <header className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Finance
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
            Dashboard
          </h1>
          <p className="mt-1 max-w-xl text-sm text-[var(--color-text-muted)]">
            Track balances, spending, and activity. Switch role to see how access changes.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            <span className="text-[var(--color-text-muted)]">Role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-3 py-2 text-sm font-medium text-gray-900 dark:text-gray-100"
            >
              {roles.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label} — {r.hint}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-center gap-1 rounded-xl border border-[var(--color-border-subtle)] p-1">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                theme === "light"
                  ? "bg-white shadow dark:bg-gray-800"
                  : "text-[var(--color-text-muted)]"
              }`}
            >
              Light
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                theme === "dark"
                  ? "bg-gray-900 text-white shadow"
                  : "text-[var(--color-text-muted)]"
              }`}
            >
              Dark
            </button>
          </div>
          {role === "admin" && (
            <button
              type="button"
              onClick={() => {
                if (confirm("Reset all data to the built-in demo set?")) {
                  resetDemoData();
                }
              }}
              className="text-xs font-medium text-[var(--color-text-muted)] underline decoration-dotted hover:text-gray-900 dark:hover:text-gray-200"
            >
              Reset demo data
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
