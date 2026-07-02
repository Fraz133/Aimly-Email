import { Container, SectionLabel } from "./ui";
import Reveal from "./Reveal";
import { Check, Cross } from "./icons";

type Cell = "Yes" | "No" | "Limited";

const COLS = ["AIMLY", "Apollo", "Instantly", "Lemlist"] as const;

const ROWS: { feature: string; cells: Cell[] }[] = [
  { feature: "Live AI prospect research (public data)", cells: ["Yes", "No", "No", "No"] },
  { feature: "AI-written emails per company", cells: ["Yes", "Limited", "No", "Limited"] },
  { feature: "Global settings with campaign overrides", cells: ["Yes", "No", "No", "No"] },
  { feature: "Centralised attachment library", cells: ["Yes", "No", "No", "No"] },
  { feature: "Campaign management", cells: ["Yes", "Yes", "Yes", "Yes"] },
  { feature: "Drip scheduling", cells: ["Yes", "Yes", "Yes", "Yes"] },
  { feature: "Bulk email generation", cells: ["Yes", "No", "Limited", "No"] },
  { feature: "Mandatory one-click unsubscribe", cells: ["Yes", "No", "No", "Limited"] },
  { feature: "Reply detection and sequence pause", cells: ["Yes", "No", "Limited", "Limited"] },
  { feature: "Bring your own SMTP and LLM", cells: ["Yes", "No", "Yes", "Yes"] },
  { feature: "Full workflow in one platform", cells: ["Yes", "No", "No", "No"] },
  { feature: "Cohort onboarding with founder access", cells: ["Yes", "No", "No", "No"] },
  { feature: "Brand management (logo, signature, sender setup)", cells: ["Yes", "No", "No", "Limited"] },
  { feature: "Category sorting (multi-category company assignment)", cells: ["Yes", "No", "No", "No"] },
  { feature: "Smart scheduling (staggered delivery intervals)", cells: ["Yes", "No", "No", "No"] },
  { feature: "Anti-spam blockade (domain rate-limit protection)", cells: ["Yes", "No", "Limited", "No"] },
];

const COMPANIONS = [
  {
    name: "Apollo",
    body: "A contact database. You search their records, export leads, and use another tool to send. It does that part well. It stops there.",
  },
  {
    name: "Instantly",
    body: "An email sending platform. Fast, reliable, built for volume. It does not find your prospects or write your emails.",
  },
  {
    name: "Lemlist",
    body: "Makes emails look good. Templates, branded design, personalisation images. Still needs a separate tool to source the companies it sends to.",
  },
];

function CellMark({ value, aimly }: { value: Cell; aimly?: boolean }) {
  if (value === "Yes")
    return (
      <span className="inline-flex items-center justify-center" aria-label="Yes">
        <Check size={18} className={aimly ? "text-teal" : "text-navy"} />
      </span>
    );
  if (value === "No")
    return (
      <span className="inline-flex items-center justify-center text-hairline" aria-label="No">
        <Cross size={16} />
      </span>
    );
  return (
    <span className="num text-xs text-ember" aria-label="Limited">
      Limited
    </span>
  );
}

export default function Comparison() {
  return (
    <section className="border-t border-hairline py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionLabel>How We Compare</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-display text-display-md text-navy">
            How AIMLY fits against what you are probably already running.
          </h2>
          <p className="mt-5 max-w-prose text-ink-soft">
            Most outreach tools solve one piece of the problem well. You end up stitching three or
            four together to cover the full workflow, and they still do not connect properly.
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-10 overflow-x-auto rounded-card border border-hairline">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Feature comparison of AIMLY, Apollo, Instantly, and Lemlist
              </caption>
              <thead>
                <tr className="border-b border-hairline bg-fog">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 bg-fog px-4 py-3 text-xs font-semibold uppercase tracking-wide text-ink-soft"
                  >
                    Feature
                  </th>
                  {COLS.map((c) => (
                    <th
                      key={c}
                      scope="col"
                      className={`px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide ${
                        c === "AIMLY" ? "bg-teal-dim text-navy" : "text-ink-soft"
                      }`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, r) => (
                  <tr key={row.feature} className={r % 2 ? "bg-fog/40" : "bg-paper"}>
                    <th
                      scope="row"
                      className={`sticky left-0 z-10 px-4 py-3 text-sm font-normal text-ink ${
                        r % 2 ? "bg-fog" : "bg-paper"
                      }`}
                    >
                      {row.feature}
                    </th>
                    {row.cells.map((cell, i) => (
                      <td
                        key={i}
                        className={`px-4 py-3 text-center ${i === 0 ? "bg-teal-dim/60" : ""}`}
                      >
                        <CellMark value={cell} aimly={i === 0} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <p className="mt-4 text-xs text-ink-soft">
          AIMLY searches publicly available business information in real time. It does not access
          private databases or purchased contact lists.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {COMPANIONS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <div className="card-lift rounded-card border border-hairline bg-paper p-6 shadow-soft">
                <p className="font-display text-lg text-navy">{c.name}</p>
                <p className="mt-2 text-sm text-ink-soft">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-12 max-w-2xl text-center font-display text-xl leading-snug text-navy">
            AIMLY does the research, generates the emails, manages the campaigns, and sends the
            sequences. The workflow that requires three subscriptions elsewhere lives in one place
            here.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
