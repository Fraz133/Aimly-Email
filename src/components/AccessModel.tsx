import { NEXT_COHORT } from "../constants";
import { useSpots } from "../context/SpotContext";
import CapacityMeter from "./CapacityMeter";
import { ApplyButton, Container, SectionLabel } from "./ui";
import Reveal from "./Reveal";

const BODY = [
  "When a product opens to everyone from day one, two things break.",
  "Support breaks first. Not because the team is incapable but because there is a physical limit to how many people can be properly onboarded at once. Open signups ignore that limit. The result is new users who signed up, got no real attention, did not see results, and left. Nobody wins there.",
  "The product loses focus second. When you are trying to serve every possible use case, you end up building something that does a lot of things adequately and nothing particularly well.",
  "We decided against both outcomes before we launched.",
  "AIMLY onboards in cohorts. Two hundred teams at a time. The first week of every cohort, we are directly available to every team that just joined. Not a knowledge base. Not a ticketing system. The people who built the product, while the setup is fresh and the questions are real.",
  "When a cohort fills up, applications close. The next cohort opens when we have capacity to do it properly. That is six weeks from now.",
];

const PILLARS = [
  {
    title: "A limit that is real.",
    body: "Two hundred teams per cohort. When the counter reaches zero, applications close. The number on this page reflects actual remaining spots, updated daily.",
  },
  {
    title: "Two minutes to apply.",
    body: "A few short questions to confirm AIMLY fits what you are doing. Not a lengthy form. Not a sales call before you can see the product. A quick check, then a straight answer within twenty-four hours.",
  },
  {
    title: "Founding team access.",
    body: "During your first thirty days, you are not routed to a help desk. You reach the people who designed and built AIMLY. Questions get complete answers from people who know every corner of the product.",
  },
];

export default function AccessModel() {
  const { remaining, total, taken } = useSpots();
  const fullFilled = Math.round((taken / total) * 20);

  return (
    <section className="border-t border-hairline py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionLabel>Why Apply?</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-display text-display-md text-navy">
            We do not offer open signups. Here is the full explanation.
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 max-w-prose space-y-5 text-ink-soft">
            {BODY.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-12 rounded-card bg-navy px-8 py-10">
            <p className="mx-auto max-w-2xl text-center font-display text-2xl leading-snug text-white">
              This is not a marketing position. It is the only version of this product we are
              prepared to ship.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="card-lift h-full rounded-card border border-hairline bg-paper p-6 shadow-soft">
                <span className="num text-2xl text-teal">{i + 1}</span>
                <h3 className="mt-2 font-display text-lg text-navy">{p.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 grid items-center gap-8 rounded-card border border-hairline bg-fog p-6 sm:p-8 lg:grid-cols-[1fr_auto]">
            <div>
              <CapacityMeter
                variant="full"
                segments={20}
                filled={fullFilled}
                className="max-w-md"
                ariaLabel={`${remaining} of ${total} spots remaining`}
              />
              <p className="mt-4 font-display text-xl text-navy">
                <span className="num">{remaining}</span> spots left in Cohort 1.
              </p>
              <p className="num text-sm text-ink-soft">Next cohort opens {NEXT_COHORT}.</p>
            </div>
            <div className="text-left lg:text-right">
              <ApplyButton label="Apply for Early Access" />
              <p className="mt-3 text-xs text-ink-soft">
                Two-minute application. Answer within twenty-four hours.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
