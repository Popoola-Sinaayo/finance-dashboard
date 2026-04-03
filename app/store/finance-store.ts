import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  SortDir,
  SortKey,
  ThemeMode,
  Transaction,
  UserRole,
} from "~/lib/types";
import { MOCK_TRANSACTIONS } from "~/lib/mock-data";
import { monthKey, parseMonthKey } from "~/lib/format";

type FinanceState = {
  transactions: Transaction[];
  role: UserRole;
  theme: ThemeMode;
  filterCategory: string;
  filterType: "all" | "income" | "expense";
  searchQuery: string;
  sortKey: SortKey;
  sortDir: SortDir;
  setRole: (role: UserRole) => void;
  setTheme: (theme: ThemeMode) => void;
  setFilterCategory: (c: string) => void;
  setFilterType: (t: "all" | "income" | "expense") => void;
  setSearchQuery: (q: string) => void;
  setSort: (key: SortKey, dir: SortDir) => void;
  addTransaction: (t: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, patch: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  resetDemoData: () => void;
};

function uid(): string {
  return crypto.randomUUID();
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      transactions: MOCK_TRANSACTIONS,
      role: "viewer",
      theme: "light",
      filterCategory: "all",
      filterType: "all",
      searchQuery: "",
      sortKey: "date",
      sortDir: "desc",

      setRole: (role) => set({ role }),
      setTheme: (theme) => set({ theme }),
      setFilterCategory: (filterCategory) => set({ filterCategory }),
      setFilterType: (filterType) => set({ filterType }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setSort: (sortKey, sortDir) => set({ sortKey, sortDir }),

      addTransaction: (t) =>
        set((s) => ({
          transactions: [{ ...t, id: uid() }, ...s.transactions],
        })),

      updateTransaction: (id, patch) =>
        set((s) => ({
          transactions: s.transactions.map((x) =>
            x.id === id ? { ...x, ...patch } : x
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((x) => x.id !== id),
        })),

      resetDemoData: () => set({ transactions: MOCK_TRANSACTIONS }),
    }),
    {
      name: "finance-dashboard",
      partialize: (s) => ({
        transactions: s.transactions,
        role: s.role,
        theme: s.theme,
      }),
    }
  )
);

export function selectFilteredTransactions(s: FinanceState): Transaction[] {
  const q = s.searchQuery.trim().toLowerCase();
  let list = [...s.transactions];

  if (s.filterType !== "all") {
    list = list.filter((t) => t.type === s.filterType);
  }
  if (s.filterCategory !== "all") {
    list = list.filter((t) => t.category === s.filterCategory);
  }
  if (q) {
    list = list.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.amount.toString().includes(q)
    );
  }

  list.sort((a, b) => {
    const dir = s.sortDir === "asc" ? 1 : -1;
    if (s.sortKey === "amount") {
      return (a.amount - b.amount) * dir;
    }
    return (new Date(a.date).getTime() - new Date(b.date).getTime()) * dir;
  });

  return list;
}

export function selectCategories(s: FinanceState): string[] {
  return categoryNamesFrom(s.transactions);
}

export function categoryNamesFrom(transactions: Transaction[]): string[] {
  const set = new Set(transactions.map((t) => t.category));
  return Array.from(set).sort();
}

export function selectSummary(transactions: Transaction[]) {
  let income = 0;
  let expenses = 0;
  for (const t of transactions) {
    if (t.type === "income") income += t.amount;
    else expenses += Math.abs(t.amount);
  }
  const balance = income - expenses;
  return { income, expenses, balance };
}

/** Full dataset summary (ignores filters) */
export function selectGlobalSummary(transactions: Transaction[]) {
  return selectSummary(transactions);
}

/** Monthly expense totals by category (all time in dataset) */
export function selectSpendingByCategory(transactions: Transaction[]) {
  const map = new Map<string, number>();
  for (const t of transactions) {
    if (t.type === "expense") {
      const v = Math.abs(t.amount);
      map.set(t.category, (map.get(t.category) ?? 0) + v);
    }
  }
  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

/** Running balance by month end (cumulative) */
export function selectBalanceTrend(transactions: Transaction[]) {
  const byMonth = new Map<string, { income: number; expense: number }>();
  for (const t of transactions) {
    const key = monthKey(t.date);
    const cur = byMonth.get(key) ?? { income: 0, expense: 0 };
    if (t.type === "income") cur.income += t.amount;
    else cur.expense += Math.abs(t.amount);
    byMonth.set(key, cur);
  }
  const keys = Array.from(byMonth.keys()).sort();
  let running = 0;
  return keys.map((k) => {
    const { income, expense } = byMonth.get(k)!;
    running += income - expense;
    const { year, month } = parseMonthKey(k);
    const label = new Date(year, month, 1).toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
    });
    return { month: k, label, balance: running, income, expense };
  });
}

export function selectInsights(transactions: Transaction[]) {
  const byCat = selectSpendingByCategory(transactions);
  const highest = byCat[0];

  const now = new Date();
  const thisM = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastM = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, "0")}`;

  let thisSpend = 0;
  let lastSpend = 0;
  for (const t of transactions) {
    if (t.type !== "expense") continue;
    const mk = monthKey(t.date);
    const v = Math.abs(t.amount);
    if (mk === thisM) thisSpend += v;
    if (mk === lastM) lastSpend += v;
  }

  const mom =
    lastSpend === 0
      ? null
      : ((thisSpend - lastSpend) / lastSpend) * 100;

  return {
    highestCategory: highest
      ? { name: highest.name, amount: highest.value }
      : null,
    monthlyComparison: {
      thisMonth: thisSpend,
      lastMonth: lastSpend,
      percentChange: mom,
    },
  };
}
