import { motion, useReducedMotion } from "framer-motion";
import { NEXT_COHORT } from "../constants";
import { useSpots } from "../context/SpotContext";
import CapacityMeter from "./CapacityMeter";
import { MockHero } from "./MockScreens";
import { ApplyButton, Container } from "./ui";
import { Play } from "./icons";

const HEADLINE_LINES = [
  "B2B outreach is not complicated.",
  "Finding four hours a day to do it right is.",
];

const BODY = [
  "Most B2B teams know exactly who they want to reach. A specific industry, a specific company size, a specific type of decision maker. The targeting is clear.",
  "What stops them is everything that comes before the send button.",
  "Finding the right companies. Getting verified contact details. Writing something that sounds like a person wrote it. Following up before the thread goes quiet. Doing it again the next day.",
  "That is not outreach. That is administration. And it is eating the part of the day that should be spent on actual sales.",
  "AIMLY searches publicly available business information to find the right companies and contacts, then handles the writing, scheduling, and follow-up. You come in for the conversations.",
];

export default function Hero() {
  const { remaining, total, taken } = useSpots();
  const reduce = useReducedMotion();
  const fullFilled = Math.round((taken / total) * 20);

  const rise = (i: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: [0.22, 0.61, 0.36, 1] as const, delay: 0.05 + i * 0.1 },
  });

  return (
    <header id="top" className="mesh-bg relative overflow-hidden">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
        <div>
          <motion.div
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-pill border border-hairline bg-paper/80 px-3 py-1.5 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            <span className="text-xs text-ink-soft">
              <span className="num text-ink">Live</span> · Cohort 1 is open.{" "}
              <span className="num text-ink">{remaining}</span> of{" "}
              <span className="num text-ink">{total}</span> spots remaining. Closes when it is full.
            </span>
          </motion.div>

          <h1 className="mt-6 font-display text-display-lg text-navy">
            {HEADLINE_LINES.map((line, i) => (
              <motion.span key={line} {...rise(i + 1)} className="block">
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.div {...rise(3)} className="mt-7 max-w-prose space-y-4 text-ink-soft">
            {BODY.map((p, i) => (
              <p key={i} className={i === BODY.length - 1 ? "text-ink" : ""}>
                {p}
              </p>
            ))}
          </motion.div>

          <motion.div {...rise(4)} className="mt-8 flex flex-wrap items-center gap-4">
            <ApplyButton label="Apply for Early Access" />
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-teal"
            >
              <Play size={18} /> Watch how it works
            </a>
          </motion.div>

          <motion.p {...rise(5)} className="mt-5 text-xs text-ink-soft">
            No credit card to apply · Up and running in under{" "}
            <span className="num text-ink">15 minutes</span> ·{" "}
            <span className="num text-ink">{remaining}</span> spots. Hard limit, not a timer.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 0.61, 0.36, 1], delay: 0.55 }}
          className="lg:pl-4"
        >
          <MockHero remaining={remaining} filled={fullFilled} />
        </motion.div>
      </Container>

      <Container className="pb-16 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1], delay: 0.8 }}
          className="rounded-card border border-hairline bg-paper/80 p-6 shadow-soft backdrop-blur sm:flex sm:items-center sm:justify-between sm:gap-8"
        >
          <div className="flex-1">
            <p className="num text-mono-label uppercase text-ink-soft">Cohort 1</p>
            <CapacityMeter
              variant="full"
              segments={20}
              filled={fullFilled}
              count={remaining}
              total={total}
              className="mt-3"
              ariaLabel={`${remaining} of ${total} spots remaining, ${Math.round(
                (taken / total) * 100
              )}% full`}
            />
          </div>
          <div className="mt-4 shrink-0 sm:mt-0 sm:text-right">
            <p className="text-sm text-ink">
              <span className="num">{remaining}</span> spots remaining
            </p>
            <p className="num text-xs text-ink-soft">Next cohort: {NEXT_COHORT}</p>
          </div>
        </motion.div>
      </Container>
    </header>
  );
}
