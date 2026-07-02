import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * The signature AIMLY element. A segmented capacity gauge, not a progress bar.
 * One component, three scales:
 *   - compact   : nav badge, ~8 segments, no animation loop, state only.
 *   - full      : hero bar, ~20 segments, fills left-to-right on scroll-in.
 *   - step-chart : Smart Schedule, reuses the same segments to show batch growth.
 *
 * Ember only appears when a filled segment sits past the ~90% mark (real scarcity
 * signal, never decorative).
 */

type Variant = "compact" | "full" | "step-chart";

interface StepRow {
  label: string;
  value: number;
}

interface CapacityMeterProps {
  variant?: Variant;
  segments?: number;
  filled?: number;
  count?: number;
  total?: number;
  rows?: StepRow[];
  rowMax?: number;
  className?: string;
  ariaLabel?: string;
}

const EMBER_THRESHOLD = 0.9;

function segColor(index: number, of: number, isFilled: boolean) {
  if (!isFilled) return "bg-fog border border-hairline";
  const pos = (index + 1) / of;
  return pos > EMBER_THRESHOLD ? "bg-ember" : "bg-teal";
}

export default function CapacityMeter({
  variant = "full",
  segments = 20,
  filled = 0,
  count,
  total,
  rows,
  rowMax = 8,
  className = "",
  ariaLabel,
}: CapacityMeterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();

  if (variant === "step-chart" && rows) {
    return (
      <div ref={ref} className={`w-full ${className}`} role="img" aria-label={ariaLabel}>
        <div className="space-y-3">
          {rows.map((row, r) => (
            <div key={row.label} className="flex items-center gap-3">
              <span className="num text-xs w-14 shrink-0 text-ink-soft">{row.label}</span>
              <div className="flex gap-[3px] flex-1">
                {Array.from({ length: rowMax }).map((_, i) => {
                  const isFilled = i < row.value;
                  return (
                    <motion.span
                      key={i}
                      className={`h-3 flex-1 rounded-seg ${segColor(i, rowMax, isFilled)}`}
                      initial={{ opacity: reduce ? 1 : 0, scaleY: reduce ? 1 : 0.4 }}
                      animate={inView ? { opacity: 1, scaleY: 1 } : {}}
                      transition={{
                        duration: 0.35,
                        ease: [0.22, 0.61, 0.36, 1],
                        delay: reduce ? 0 : r * 0.12 + i * 0.02,
                      }}
                      style={{ originY: 1 }}
                    />
                  );
                })}
              </div>
              <span className="num text-xs w-20 shrink-0 text-right text-ink">
                {row.value} {row.value === 1 ? "email" : "emails"}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const isCompact = variant === "compact";
  const segArray = Array.from({ length: segments });

  const bar = (
    <div
      className={`flex ${isCompact ? "gap-[2px]" : "gap-[3px]"} w-full`}
      role="img"
      aria-label={
        ariaLabel ??
        (count != null && total != null ? `${count} of ${total} spots remaining` : undefined)
      }
    >
      {segArray.map((_, i) => {
        const isFilled = i < filled;
        const isBoundary = !isCompact && i === filled - 1;
        return (
          <motion.span
            key={i}
            className={`${isCompact ? "h-2" : "h-3.5"} flex-1 rounded-seg ${segColor(
              i,
              segments,
              isFilled
            )} ${isBoundary ? "seg-pulse" : ""}`}
            initial={isCompact ? false : { opacity: reduce ? 1 : 0, scaleX: reduce ? 1 : 0 }}
            animate={isCompact ? undefined : inView ? { opacity: 1, scaleX: 1 } : {}}
            transition={
              isCompact
                ? undefined
                : {
                    duration: 0.4,
                    ease: [0.22, 0.61, 0.36, 1],
                    delay: reduce || !isFilled ? 0 : i * 0.02,
                  }
            }
            style={{ originX: 0 }}
          />
        );
      })}
    </div>
  );

  if (isCompact) {
    return (
      <div className={`flex items-center gap-2 ${className}`} ref={ref}>
        <div className="w-16">{bar}</div>
        {count != null && (
          <span className="num text-xs text-ink whitespace-nowrap">{count} left</span>
        )}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      {count != null && total != null && (
        <div className="mb-2 flex items-baseline justify-between">
          <span className="num text-lg text-ink">
            {count} <span className="text-ink-soft">/ {total}</span>
          </span>
          <span className="num text-xs text-ink-soft">
            {Math.round(((total - count) / total) * 100)}% full
          </span>
        </div>
      )}
      {bar}
    </div>
  );
}
