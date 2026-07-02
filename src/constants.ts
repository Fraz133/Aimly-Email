/**
 * Single source of truth for cohort scarcity + shared links.
 * Swapping in a real API later is a one-line change in SpotProvider.
 */
export const COHORT_TOTAL = 200;
export const COHORT_TAKEN_DEFAULT = 153; // 47 remaining of 200 => 78% full
export const NEXT_COHORT = "February 2027";

/** Every "Apply" button points at this shared anchor. */
export const APPLY_ANCHOR = "#apply";

export const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Who It's For", href: "#who-its-for" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;
