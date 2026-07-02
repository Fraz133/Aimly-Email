import { Container, SectionLabel } from "./ui";
import Reveal from "./Reveal";

const NARRATIVE = [
  "Someone opens a browser tab Monday morning and starts searching for companies to target. An hour passes. They have five names. They paste them into a spreadsheet that already has 200 rows from two months ago. They write an email. They send it. They get pulled into something else.",
  "By Friday, maybe fifteen emails have gone out. A couple were follow-ups from campaigns nobody remembers starting. One bounced. Response rate is a number nobody wants to say out loud.",
  "Next Monday, the same thing starts again.",
  "This is not a people problem. The person doing this is capable and hardworking. The problem is that the process is a collection of manual steps held together by effort and browser tabs.",
  "There is no system. There is work pretending to be a system.",
];

const CARDS = [
  {
    title: "Four hours a day on research that never ends.",
    body: "Finding one verified contact properly takes fifteen minutes when done carefully. Building a list of fifty companies takes most of a working day. All of it from publicly available business sources, not purchased lists. That day comes back around every time a campaign wraps up.",
  },
  {
    title: "Emails that read like emails.",
    body: "When you are writing thirty messages by hand, personalisation becomes copying the company name into the second sentence and hoping the rest sounds relevant. Recipients can tell. The reply rates reflect it.",
  },
  {
    title: "Follow-ups that depend on someone remembering.",
    body: "The first email goes out. The follow-up requires a person to check a spreadsheet, remember the right timing, and manually send something on the right day. It happens occasionally. Consistently, it does not happen at all.",
  },
  {
    title: "Three tools that each solve one piece.",
    body: "One for finding leads. One for sending. One for tracking. Three logins, three monthly fees, three learning curves, and they still do not connect the way you need them to.",
  },
];

export default function Problem() {
  return (
    <section className="border-t border-hairline py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionLabel>The Real Problem</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-display text-display-md text-navy">
            This is what B2B outreach looks like for most teams right now.
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 max-w-prose space-y-5 text-lg leading-relaxed text-ink-soft">
            {NARRATIVE.map((p, i) => (
              <p key={i} className={i >= NARRATIVE.length - 2 ? "text-ink" : ""}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </Container>

      <div className="mx-auto mt-14 w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="card-lift h-full rounded-card border border-hairline bg-paper p-6 shadow-soft">
                <p className="num text-mono-label text-ember">0{i + 1}</p>
                <h3 className="mt-3 font-display text-xl text-navy">{c.title}</h3>
                <p className="mt-3 text-sm text-ink-soft">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Container>
        <Reveal>
          <div className="mt-14 rounded-card bg-navy px-8 py-12 text-center">
            <p className="mx-auto max-w-2xl font-display text-2xl leading-snug text-white">
              AIMLY is not a better version of one of those tools. It replaces all of them and
              covers what none of them handled.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
