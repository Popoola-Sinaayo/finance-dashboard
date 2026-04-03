import { useEffect, useState, type ReactNode } from "react";

/** Avoids SSR/client mismatch for charts and persisted store flash */
export function ClientMount({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) {
    return (
      <div className="min-h-[50vh] animate-pulse rounded-2xl bg-[var(--color-border-subtle)]/40" />
    );
  }
  return <>{children}</>;
}
