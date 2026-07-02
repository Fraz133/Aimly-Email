import { Container, SectionLabel, ApplyButton } from "./ui";
import Reveal from "./Reveal";
import { Check, Clock, Mail, Cpu } from "./icons";

interface Plan {
  name: string;
  price: string;
  blurb: string;
  featured?: boolean;
  features: string[];
  soon: string[];
}

const PLANS: Plan[] = [
  {
    name: "Solo",
    price: "29",
    blurb:
      "For individuals and small teams who know who they want to reach and want a system that handles the work.",
    features: [
      "1 branding profile",
      "10 active campaigns",
      "500 Lead Discoveries / month",
      "Deliverability protection",
      "Smart send spacing",
      "Analytics & open tracking",
      "Webhooks & API access",
    ],
    soon: ["Automated follow-ups", "Reply detection"],
  },
  {
    name: "Studio",
    price: "79",
    featured: true,
    blurb: "For teams where outreach is not a side task. It is how the pipeline gets built.",
    features: [
      "Up to 5 branding profiles",
      "25 active campaigns",
      "1,500 Lead Discoveries / month",
      "Deliverability protection",
      "Smart send spacing",
      "Analytics & open tracking",
      "Webhooks & API access",
    ],
    soon: ["Automated follow-ups", "Reply detection"],
  },
  {
    name: "Agency",
    price: "199",
    blurb: "For teams running outreach across multiple clients from a single account.",
    features: [
      "Unlimited branding profiles",
      "Unlimited active campaigns",
      "5,000 Lead Discoveries / month",
      "Deliverability protection",
      "Smart send spacing",
      "Analytics & open tracking",
      "Webhooks & API access",
      "Client workspaces",
    ],
    soon: ["Automated follow-ups", "Reply detection"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-hairline bg-fog py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="mt-4 font-display text-display-md text-navy">
            Straightforward pricing. Bring your own accounts.
          </h2>
          <p className="mt-4 text-lg text-ink">
            Every plan includes the full product. The difference is how much volume you need.
          </p>
          <p className="mt-5 max-w-prose text-ink-soft">
            There are no features hidden behind a higher tier. No per-email charges. No platform
            fees layered on top of what you already pay elsewhere. You connect your own email
            provider and your own AI account. We charge a flat monthly fee for the workflow, the
            automation, and the infrastructure that ties it all together. Your data stays yours.
            Your costs stay yours. Your sending reputation stays yours. Pick the plan that fits your
            volume. Everything else is identical.
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-5 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.06}>
              <div
                className={`card-lift flex h-full flex-col rounded-card bg-paper p-6 sm:p-7 ${
                  plan.featured
                    ? "border-2 border-teal shadow-lift lg:-mt-3 lg:pb-9"
                    : "border border-hairline shadow-soft hover:border-teal"
                }`}
              >
                {plan.featured && (
                  <p className="num mb-3 text-mono-label uppercase text-teal">
                    &#9733; Most teams pick this one
                  </p>
                )}
                <h3 className="font-display text-2xl text-navy">{plan.name}</h3>
                <p className="mt-2 min-h-[3.5rem] text-sm text-ink-soft">{plan.blurb}</p>
                <p className="mt-4">
                  <span className="num text-4xl text-navy">${plan.price}</span>
                  <span className="num text-sm text-ink-soft">/month</span>
                </p>
                <p className="num text-xs text-ink-soft">Billed monthly · Cancel anytime</p>

                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink">
                      <Check size={16} className="mt-0.5 shrink-0 text-teal" />
                      <span>{f}</span>
                    </li>
                  ))}
                  {plan.soon.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                      <Clock size={16} className="mt-0.5 shrink-0 text-ember" />
                      <span>
                        {f} <span className="num text-xs">(coming soon)</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-[6px] border border-hairline bg-fog p-3">
                  <p className="num text-[11px] uppercase tracking-wide text-ink-soft">
                    Use your own accounts
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-xs text-ink">
                    <Mail size={14} className="text-ink-soft" /> Your email provider (SMTP)
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-xs text-ink">
                    <Cpu size={14} className="text-ink-soft" /> Your AI account (LLM keys)
                  </p>
                </div>

                <div className="mt-6">
                  <ApplyButton
                    planLabel={plan.name}
                    withArrow={false}
                    variant={plan.featured ? "solid" : "ghost"}
                    className="w-full"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 rounded-card border border-hairline bg-paper p-6 sm:p-8">
            <p className="font-display text-lg text-navy">
              You bring the accounts. We provide the platform.
            </p>
            <p className="mt-2 max-w-3xl text-sm text-ink-soft">
              Your email provider sends the emails. Your AI account writes them. We provide the
              workflow, the automation, and the infrastructure that connects everything. There are
              no per-email fees. No sending costs marked up. No surprises at the end of the month. A
              flat fee, every month, for a product that does what it says.
            </p>
          </div>
        </Reveal>

        <p className="mt-6 text-xs text-ink-soft">
          All plans include a 14-day trial on approval. No payment required until you have decided
          this works for your team. Access is cohort-based. Applying does not guarantee immediate
          access. It secures your position in the queue.
        </p>
      </Container>
    </section>
  );
}
