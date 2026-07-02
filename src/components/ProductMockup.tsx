import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Grid, Layers, Sliders, Chart, Mail } from "./icons";

/**
 * Shared browser-chrome window used for every product mockup on the page.
 * A thin top bar (three dots + mock URL) wraps a slot; an optional left
 * sidebar with real nav items gives each screen the feel of an actual app.
 */

const SIDEBAR_NAV = [
  { icon: Grid, label: "Dashboard" },
  { icon: Mail, label: "Campaigns" },
  { icon: Layers, label: "Categories" },
  { icon: Chart, label: "Analytics" },
  { icon: Sliders, label: "Settings" },
];

export function ProductMockup({
  url = "app.aimly.com",
  active = "Dashboard",
  sidebar = true,
  children,
  className = "",
}: {
  url?: string;
  active?: string;
  sidebar?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[10px] border border-hairline bg-paper shadow-lift ${className}`}
    >
      {/* window chrome */}
      <div className="flex items-center gap-3 border-b border-hairline bg-fog px-3 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
          <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
          <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
        </span>
        <span className="flex-1 truncate rounded-[5px] border border-hairline bg-paper px-3 py-1 num text-[11px] text-ink-soft">
          {url}
        </span>
      </div>

      <div className="flex">
        {sidebar && (
          <aside className="hidden w-40 shrink-0 border-r border-hairline bg-fog/60 p-3 sm:block">
            <div className="mb-4 flex items-center gap-2 px-1">
              <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-navy font-display text-xs lowercase text-white">
                a
              </span>
              <span className="font-display text-sm lowercase text-navy">aimly</span>
            </div>
            <nav className="space-y-0.5">
              {SIDEBAR_NAV.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className={`flex items-center gap-2 rounded-[6px] px-2 py-1.5 text-xs ${
                    label === active ? "bg-teal-dim text-navy" : "text-ink-soft"
                  }`}
                >
                  <Icon size={14} />
                  {label}
                </span>
              ))}
            </nav>
          </aside>
        )}
        <div className="min-w-0 flex-1 p-4 sm:p-5">{children}</div>
      </div>
    </div>
  );
}

type Pos = "tr" | "br" | "bl" | "tl";

const POS: Record<Pos, string> = {
  tr: "-top-4 -right-4 sm:-top-5 sm:-right-6",
  br: "-bottom-4 -right-4 sm:-bottom-6 sm:-right-6",
  bl: "-bottom-4 -left-4 sm:-bottom-6 sm:-left-6",
  tl: "-top-4 -left-4 sm:-top-5 sm:-left-6",
};

/**
 * Elevated overlay card that lands on top of a mockup slightly after the base
 * screenshot, with a small scale + fade so it "settles" onto the screen.
 */
export function FloatingDetailCard({
  position = "br",
  children,
  className = "",
}: {
  position?: Pos;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : 6 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1], delay: 0.25 }}
      className={`absolute z-20 rounded-card border border-hairline bg-paper p-3 shadow-lift ${POS[position]} ${className}`}
    >
      {children}
    </motion.div>
  );
}
