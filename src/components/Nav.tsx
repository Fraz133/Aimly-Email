import { useEffect, useState } from "react";
import { APPLY_ANCHOR, NAV_LINKS } from "../constants";
import { useSpots } from "../context/SpotContext";
import CapacityMeter from "./CapacityMeter";
import { Container } from "./ui";
import { Menu, Close, Arrow } from "./icons";

export default function Nav() {
  const { remaining, total, taken, applyLabel, isFull } = useSpots();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const compactFilled = Math.round((taken / total) * 8);

  return (
    <nav
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? "border-hairline bg-fog/90 backdrop-blur"
          : "border-transparent bg-fog"
      }`}
      aria-label="Primary"
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-xl lowercase tracking-tight text-navy">
          aimly
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-ink-soft transition-colors hover:text-navy"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right cluster: badge + CTA (always visible, even on mobile) */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center rounded-pill border border-hairline bg-paper px-3 py-1.5 sm:flex">
            <CapacityMeter variant="compact" segments={8} filled={compactFilled} count={remaining} />
          </div>

          <a
            href={APPLY_ANCHOR}
            className="hidden items-center gap-2 rounded-card bg-teal px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-[#4f9aa1] sm:inline-flex"
          >
            {isFull ? "Join Waitlist" : "Apply for Access"}
            {!isFull && <Arrow size={16} />}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-card border border-hairline text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </Container>

      {/* Mobile drawer */}
      {open && (
        <div id="mobile-menu" className="border-t border-hairline bg-fog lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-card px-2 py-3 text-base text-ink hover:bg-teal-dim"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between gap-3">
              <div className="flex items-center rounded-pill border border-hairline bg-paper px-3 py-1.5">
                <CapacityMeter
                  variant="compact"
                  segments={8}
                  filled={compactFilled}
                  count={remaining}
                />
              </div>
              <a
                href={APPLY_ANCHOR}
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-card bg-teal px-4 py-2.5 text-sm font-medium text-navy"
              >
                {applyLabel}
                {!isFull && <Arrow size={16} />}
              </a>
            </div>
          </Container>
        </div>
      )}
    </nav>
  );
}
