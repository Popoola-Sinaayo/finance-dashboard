import type { Route } from "./+types/home";
import { FinanceDashboard } from "~/components/finance/FinanceDashboard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Finance Dashboard" },
    {
      name: "description",
      content:
        "Track balances, transactions, and spending patterns with role-based controls.",
    },
  ];
}

export default function Home() {
  return <FinanceDashboard />;
}
