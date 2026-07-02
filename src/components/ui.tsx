import type { ReactNode } from "react";
import { APPLY_ANCHOR } from "../constants";
import { useSpots } from "../context/SpotContext";
import { Arrow } from "./icons";

/** Small mono section label used at the top of most sections. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="section-label">{children}</p>;
}

/** Centered wrapper enforcing the 1180px content width. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-content px-5 sm:px-8 ${className}`}>{children}</div>;
}

type ApplyProps = {
  /** overrides the derived label, e.g. "Apply for Solo" (still swaps at zero) */
  label?: string;
  planLabel?: string;
  withArrow?: boolean;
  variant?: "solid" | "ghost" | "solid-invert";
  className?: string;
};

/**
 * Every Apply CTA on the page. Points at the shared APPLY_ANCHOR and derives its
 * label from spot state (all plan buttons switch to "Join Waitlist" at zero).
 */
export function ApplyButton({
  label,
  planLabel,
  withArrow = true,
  variant = "solid",
  className = "",
}: ApplyProps) {
  const { isFull, applyLabel } = useSpots();

  let text = label ?? applyLabel;
  if (planLabel) text = isFull ? "Join Waitlist" : `Apply for ${planLabel}`;

  const base =
    "inline-flex items-center justify-center gap-2 rounded-card px-6 py-3 text-sm font-medium transition-colors duration-200 ease-calm";
  const styles: Record<NonNullable<ApplyProps["variant"]>, string> = {
    solid: "bg-teal text-navy hover:bg-[#4f9aa1]",
    "solid-invert": "bg-teal text-navy hover:bg-[#6fbcc4]",
    ghost:
      "border border-hairline text-ink hover:border-teal hover:text-navy bg-transparent",
  };

  return (
    <a href={APPLY_ANCHOR} className={`${base} ${styles[variant]} ${className}`}>
      {text}
      {withArrow && !isFull && <Arrow size={18} />}
    </a>
  );
}
