import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Search } from "./icons";

/* Live search input that cycles through example queries. */
const QUERIES = [
  "B2B software agencies in the US focused on enterprise clients",
  "Manufacturing companies in Germany with over 50 employees",
  "Healthcare SaaS startups in the UK, Series A or later",
];

export function CyclingSearch() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % QUERIES.length), 2800);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div className="rounded-[8px] border border-hairline bg-fog p-2.5">
      <div className="flex items-center gap-2 rounded-[6px] border border-teal bg-paper px-2.5 py-2">
        <Search size={15} className="shrink-0 text-teal" />
        <span className="relative h-5 flex-1 overflow-hidden">
          <motion.span
            key={i}
            initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 truncate text-[13px] text-ink"
          >
            {QUERIES[i]}
          </motion.span>
        </span>
        <span className="h-4 w-px animate-pulse bg-teal" aria-hidden />
      </div>
    </div>
  );
}

/* Send pacing: dots scattered at irregular gaps, not a single burst. */
const PACING = [0, 3, 4, 8, 11, 12, 16, 19];

export function PacingViz() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const set = new Set(PACING);
  return (
    <div ref={ref} className="rounded-[8px] border border-hairline bg-fog p-3">
      <div className="flex items-end gap-[3px]">
        {Array.from({ length: 20 }).map((_, i) => {
          const on = set.has(i);
          return (
            <motion.span
              key={i}
              className={`flex-1 rounded-seg ${on ? "h-6 bg-teal" : "h-2 bg-hairline"}`}
              initial={{ opacity: reduce ? 1 : 0, scaleY: reduce ? 1 : 0.3 }}
              animate={inView ? { opacity: 1, scaleY: 1 } : {}}
              transition={{ duration: 0.3, delay: reduce ? 0 : i * 0.04 }}
              style={{ originY: 1 }}
            />
          );
        })}
      </div>
      <div className="mt-2 flex justify-between num text-[10px] text-ink-soft">
        <span>9:00</span>
        <span>Across the day, no burst</span>
        <span>17:00</span>
      </div>
    </div>
  );
}

/* Compact analytics breakdown reusing the segmented visual language. */
const STATS = [
  { label: "Sent", value: 128, fill: 20, tone: "bg-teal" },
  { label: "Opened", value: 74, fill: 12, tone: "bg-teal" },
  { label: "Scheduled", value: 41, fill: 7, tone: "bg-navy" },
  { label: "Failed", value: 3, fill: 1, tone: "bg-ember" },
];

export function AnalyticsMini() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className="space-y-2.5 rounded-[8px] border border-hairline bg-fog p-3">
      {STATS.map((s, r) => (
        <div key={s.label} className="flex items-center gap-3">
          <span className="w-16 shrink-0 text-xs text-ink-soft">{s.label}</span>
          <div className="flex flex-1 gap-[3px]">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.span
                key={i}
                className={`h-2.5 flex-1 rounded-seg ${i < s.fill ? s.tone : "border border-hairline bg-paper"}`}
                initial={{ opacity: reduce ? 1 : 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.25, delay: reduce ? 0 : r * 0.1 + i * 0.015 }}
              />
            ))}
          </div>
          <span className="num w-8 shrink-0 text-right text-xs text-ink">{s.value}</span>
        </div>
      ))}
    </div>
  );
}
