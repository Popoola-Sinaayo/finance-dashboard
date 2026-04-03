import type { Transaction } from "./types";

function tx(
  id: string,
  date: string,
  amount: number,
  category: string,
  type: "income" | "expense",
  description: string
): Transaction {
  return { id, date, amount, category, type, description };
}

/** Seed dataset spanning recent months for trends and categories */
export const MOCK_TRANSACTIONS: Transaction[] = [
  tx("1", "2026-01-05", 5200, "Salary", "income", "Monthly salary"),
  tx("2", "2026-01-08", -89.5, "Food", "expense", "Groceries"),
  tx("3", "2026-01-12", -45, "Transport", "expense", "Transit pass"),
  tx("4", "2026-01-18", -120, "Utilities", "expense", "Electric bill"),
  tx("5", "2026-01-22", -200, "Shopping", "expense", "Winter jacket"),
  tx("6", "2026-02-01", 5200, "Salary", "income", "Monthly salary"),
  tx("7", "2026-02-03", -65, "Food", "expense", "Dining out"),
  tx("8", "2026-02-10", -34.99, "Subscriptions", "expense", "Streaming"),
  tx("9", "2026-02-14", -150, "Health", "expense", "Pharmacy"),
  tx("10", "2026-02-20", -80, "Food", "expense", "Groceries"),
  tx("11", "2026-02-25", -95, "Transport", "expense", "Fuel"),
  tx("12", "2026-03-01", 5200, "Salary", "income", "Monthly salary"),
  tx("13", "2026-03-04", -210, "Food", "expense", "Groceries"),
  tx("14", "2026-03-09", -49, "Subscriptions", "expense", "Cloud storage"),
  tx("15", "2026-03-15", -175, "Shopping", "expense", "Home goods"),
  tx("16", "2026-03-20", -60, "Entertainment", "expense", "Concert tickets"),
  tx("17", "2026-03-28", -125, "Utilities", "expense", "Internet + water"),
  tx("18", "2026-04-01", 5200, "Salary", "income", "Monthly salary"),
  tx("19", "2026-04-02", -72.4, "Food", "expense", "Lunch & coffee"),
  tx("20", "2026-04-03", -15.99, "Subscriptions", "expense", "Newsletter"),
];
