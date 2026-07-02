import { Container, SectionLabel } from "./ui";
import Reveal from "./Reveal";

// TODO: replace with real customer quotes before launch.
const TESTIMONIALS = [
  {
    quote:
      "I kept waiting for the part where it did not quite work. Most tools do one thing properly and half-do the rest. The research alone replaced two hours I spent every morning. The emails are not perfect out of the box but editing takes four minutes, not forty.",
    who: "Founder, B2B software agency",
  },
  {
    quote:
      "We had Apollo for leads, Instantly for sending, and a VA keeping everything organised. We cancelled all three within six weeks. Not because AIMLY is fancier. Because the work that required three tools and a person now happens in one place.",
    who: "Head of Sales, Series A SaaS company",
  },
  {
    quote:
      "Follow-ups were what we consistently failed at. Not because nobody cared. Because it required someone to remember on the right day. Now the sequence runs and I check the dashboard to see how it went. That is the whole job.",
    who: "Business Development Lead, IT consulting firm",
  },
  {
    quote:
      "I run outreach for four clients simultaneously. Before AIMLY that meant four spreadsheets, four logins, and constant context switching. Now each client's campaigns stay fully separate inside one account. I move between them without losing the thread.",
    who: "Agency founder, B2B lead generation",
  },
  {
    quote:
      "The thing that surprised me most was how quickly setup went. I expected a week of configuration. We had our first campaign scheduled the same afternoon we got access.",
    who: "VP of Sales, mid-market software company",
  },
];

export default function SocialProof() {
  return (
    <section className="border-t border-hairline bg-fog py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionLabel>Early Access Members</SectionLabel>
          <h2 className="mt-4 font-display text-display-md text-navy">
            What the first teams in are saying.
          </h2>
        </Reveal>

        <div className="mt-12 columns-1 gap-4 md:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={(i % 3) * 0.05}>
              <figure className="card-lift rounded-card border border-hairline bg-paper p-6 shadow-soft">
                <blockquote className="text-ink">
                  <span className="font-display text-2xl leading-none text-teal">&ldquo;</span>
                  {t.quote}
                </blockquote>
                <figcaption className="mt-4 num text-xs uppercase tracking-wide text-ink-soft">
                  {t.who}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
