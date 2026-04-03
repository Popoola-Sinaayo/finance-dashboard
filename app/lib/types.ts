export type UserRole = "viewer" | "admin";

export type TransactionType = "income" | "expense";

export type Transaction = {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
};

export type SortKey = "date" | "amount";
export type SortDir = "asc" | "desc";

export type ThemeMode = "light" | "dark";
