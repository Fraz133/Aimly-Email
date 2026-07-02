import { Container, SectionLabel } from "./ui";
import Reveal from "./Reveal";
import { Check, Cross } from "./icons";

const FITS = [
  {
    title: "B2B sales teams with targets and not enough hours.",
    body: "You know your outreach should be higher volume and better quality. The bottleneck is not motivation. It is the preparation work that eats the day before a single email goes out.",
  },
  {
    title: "Founders running their own outreach.",
    body: "You need to reach fifty companies a week without it taking three days to set up. You need it to run while you are doing everything else a founder has to do.",
  },
  {
    title: "Business development professionals managing pipelines.",
    body: "Your job is conversations and relationships, not spreadsheet management. AIMLY keeps the pipeline moving so you spend time on the part that actually requires a person.",
  },
  {
    title: "Agencies running outreach for multiple clients.",
    body: "Different brands, different audiences, different campaigns, all inside one account. Each client's branding, settings, and campaigns stay fully separate. No cross-contamination.",
  },
];

const NOT = [
  {
    title: "You are sending fewer than ten emails per week.",
    body: "At that volume, the manual way works fine and AIMLY is more than you need right now.",
  },
  {
    title: "You do not have an outreach strategy yet.",
    body: "AIMLY makes a working process faster. It does not build one from nothing. Come back when you know who you are reaching and what you are saying.",
  },
  {
    title: "You are looking for a purchased contact database.",
    body: "AIMLY sources contacts from publicly available business information. It is not a list you buy access to.",
  },
];

export default function WhoItsFor() {
  return (
    <section id="who-its-for" className="border-t border-hairline py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionLabel>Who It's For</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-display text-display-md text-navy">
            AIMLY fits a specific kind of team. You will know within thirty seconds if that is you.
          </h2>
        </Reveal>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-2">
          <div className="h-full rounded-card border border-teal/40 bg-teal-dim/50 p-6 shadow-lift sm:p-8">
            <p className="flex items-center gap-2 font-display text-lg text-navy">
              <span className="h-2 w-2 rounded-full bg-teal" />
              It works well for these teams
            </p>
            <ul className="mt-6 space-y-6">
              {FITS.map((f, i) => (
                <Reveal as="li" key={f.title} delay={i * 0.08} className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal text-white">
                    <Check size={15} />
                  </span>
                  <div>
                    <p className="font-medium text-ink">{f.title}</p>
                    <p className="mt-1 text-sm text-ink-soft">{f.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="h-full rounded-card border border-hairline bg-fog p-6 sm:p-8">
            <p className="flex items-center gap-2 font-display text-lg text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-hairline" />
              Probably not the right fit if
            </p>
            <ul className="mt-6 space-y-6">
              {NOT.map((f, i) => (
                <Reveal as="li" key={f.title} delay={0.32 + i * 0.08} className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-hairline text-ink-soft">
                    <Cross size={14} />
                  </span>
                  <div>
                    <p className="font-medium text-ink-soft">{f.title}</p>
                    <p className="mt-1 text-sm text-ink-soft">{f.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <Reveal>
          <p className="mt-12 text-center font-display text-xl text-navy">
            If the first list described your team, that is reason enough to apply.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
