import { useState } from "react";
import { Container, SectionLabel } from "./ui";
import Reveal from "./Reveal";
import { Plus, Close } from "./icons";

const FAQS = [
  {
    q: "Why do I have to apply? Why not just sign up?",
    a: "Most tools let anyone in because more signups means better metrics. We made a different choice. AIMLY onboards in cohorts of 200 teams at a time, because that is the number we can support properly. The first week of every cohort, our founding team is directly available to every new member. Setup gets done correctly. Questions get answered by people who built the product. Campaigns get running. That level of attention does not work at unlimited scale, so we do not do unlimited scale. Applying takes two minutes. You will have a clear answer within twenty-four hours.",
  },
  {
    q: "Is the scarcity real or is it a marketing tactic?",
    a: "The counter reflects actual available spots in the current cohort, updated in real time. When it reaches zero, applications close until the next cohort opens. We have chosen not to compromise the onboarding experience for the sake of growth numbers, and that means the limits are real. When this cohort closes, the next one opens approximately six weeks later. If you are on the waitlist, we will contact you directly.",
  },
  {
    q: "Where do the contacts come from?",
    a: "AIMLY sources company and contact information from publicly available business data. Company websites, professional directories, and business registries. We do not purchase contact lists, access private databases, or collect data from platforms that prohibit it. Every contact AIMLY surfaces has made their professional details publicly visible. You get a current list built from the open web, not a recycled database that was last cleaned two years ago.",
  },
  {
    q: "Do I need my own email provider?",
    a: "Yes, and that is intentional. You connect your own email provider via SMTP, whether that is Google Workspace, Microsoft 365, or any other mail server you use. AIMLY never sends through shared infrastructure. Your emails come from your own domain, your own IP, and your own sending history. Your deliverability reputation is entirely yours to build and protect. We are also not involved in the sending cost itself, which means there is nothing for us to mark up.",
  },
  {
    q: "How is AIMLY different from Apollo?",
    a: "Apollo is a contact database with sequencing features added on. You pay to access their list of contacts, export them, and then send through a separate tool or their own limited mailer. AIMLY is not a database. It searches the live web based on your description and finds companies that match right now, not companies that were added to a list at some point in the past. It also writes the emails, manages the campaigns, and runs the sequences. The difference is less about features and more about model. Apollo sells you access to data. AIMLY handles the entire outreach workflow.",
  },
  {
    q: "How do you make sure the emails are not spam?",
    a: "Several ways, all enforced at the platform level. Every email sent through AIMLY includes a mandatory one-click unsubscribe. When a recipient replies, the sequence pauses automatically so no further emails go out to someone who has already engaged. Invalid and bouncing addresses are suppressed before sending begins. Because you use your own email provider and your own domain, your sending behaviour directly reflects on your own reputation. We built the platform so that responsible outreach is the path of least resistance, not something you have to configure yourself.",
  },
  {
    q: "Can I bring in my own list?",
    a: "Yes. CSV upload is fully supported. Company name and email are the only required fields. Optional fields include phone number, physical address, and company information, all of which AIMLY uses to personalise outreach if provided. Duplicates are detected and skipped automatically. If your existing list lives in a spreadsheet, it transfers into AIMLY in under a minute.",
  },
  {
    q: "Can different team members access the same account?",
    a: "Yes. AIMLY is built to be used by a team, not just a single operator. There is currently one shared login per account. Everyone on your team who needs access can use it. Individual logins with role-based permissions are on the development roadmap and will be available in a future release. If separate logins are a firm requirement today, that is worth knowing before you apply.",
  },
  {
    q: "What happens if the cohort fills up before I am approved?",
    a: "Your application stays on file and moves automatically to the top of the waitlist for the next cohort. You will not need to reapply or re-enter your information. The next cohort opens approximately six weeks after the current one closes. We will notify you directly when your spot is available.",
  },
  {
    q: "Do I need technical knowledge to set this up?",
    a: "No. If you can configure a Gmail account and work with a spreadsheet, you can set up AIMLY. The most technical step in the setup process is connecting your email provider via SMTP, which takes about three minutes with any standard mail service. We walk every new team through onboarding in the first week of their cohort. By the end of that session, you have a live campaign running.",
  },
  {
    q: "What email formats does AIMLY support?",
    a: "Three formats. Plain text, which typically delivers the strongest open rates and reads most naturally to recipients. HTML, which carries your brand identity visually and suits teams that want a polished, designed look. And templates with dynamic placeholders, which let you build one email structure and generate personalised versions for every company on your list at once. You can switch between formats per campaign or per individual email, depending on what the situation calls for.",
  },
  {
    q: "What happens after the fourteen-day trial?",
    a: "You decide. If AIMLY is working for your team, you choose a plan and continue from exactly where you are. Your campaigns, categories, settings, and data carry over without interruption. If it is not the right fit, you cancel before the trial ends and nothing is charged. No calls required, no cancellation forms, no questions asked. We would rather lose a customer honestly than keep one who is not getting value.",
  },
];

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-hairline">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 py-5 text-left"
        >
          <span className="font-medium text-navy">{q}</span>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-hairline text-navy">
            {open ? <Close size={15} /> : <Plus size={15} />}
          </span>
        </button>
      </h3>
      {open && <p className="max-w-prose pb-6 pr-8 text-sm text-ink-soft">{a}</p>}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="border-t border-hairline py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-4 font-display text-display-md text-navy">
            Things people ask before applying.
          </h2>
        </Reveal>
        <Reveal>
          <div className="mt-10 border-t border-hairline">
            {FAQS.map((f) => (
              <Item key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
