import { useSpots } from "../context/SpotContext";
import { ApplyButton, Container } from "./ui";
import Reveal from "./Reveal";
import { Check } from "./icons";

const SIGNALS = [
  "Two-minute application",
  "Response within 24 hours",
  "14-day trial, no card required",
  "Cancel anytime, no questions",
];

export default function FinalCTA() {
  const { remaining } = useSpots();
  return (
    <section className="bg-navy py-20 text-white sm:py-28">
      <Container>
        <Reveal>
          <h2 className="max-w-3xl font-display text-display-md text-white">
            <span className="num">{remaining}</span> spots. First come, first approved.
          </h2>
          <p className="mt-6 max-w-prose text-white/70">
            The current cohort has been open for three weeks. At this rate, it closes in under ten
            days. If you have been thinking about fixing your outreach process, this is the moment to
            act. Apply now. Hear back within twenty-four hours. If AIMLY is not the right fit, we
            will tell you honestly.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ApplyButton label="Apply for Early Access" variant="solid-invert" />
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-card border border-hairline-dark px-6 py-3 text-sm font-medium text-white hover:border-teal hover:text-teal"
            >
              See how it works first
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {SIGNALS.map((s) => (
              <li key={s} className="flex items-center gap-2 text-sm text-white/80">
                <Check size={16} className="text-teal" />
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
