import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { COHORT_TAKEN_DEFAULT, COHORT_TOTAL } from "../constants";

interface SpotState {
  total: number;
  taken: number;
  remaining: number;
  /** true when no spots remain, drives Apply -> Join Waitlist swap everywhere */
  isFull: boolean;
  /** derived label used by every Apply button */
  applyLabel: string;
  filledPct: number;
}

const SpotContext = createContext<SpotState | null>(null);

export function SpotProvider({ children }: { children: ReactNode }) {
  // To wire real data later, replace this initial value with a fetch result.
  const [taken] = useState(COHORT_TAKEN_DEFAULT);
  const total = COHORT_TOTAL;

  const value = useMemo<SpotState>(() => {
    const remaining = Math.max(0, total - taken);
    const isFull = remaining <= 0;
    return {
      total,
      taken,
      remaining,
      isFull,
      applyLabel: isFull ? "Join Waitlist" : "Apply for Access",
      filledPct: Math.round((taken / total) * 100),
    };
  }, [taken, total]);

  return <SpotContext.Provider value={value}>{children}</SpotContext.Provider>;
}

export function useSpots(): SpotState {
  const ctx = useContext(SpotContext);
  if (!ctx) throw new Error("useSpots must be used within SpotProvider");
  return ctx;
}
