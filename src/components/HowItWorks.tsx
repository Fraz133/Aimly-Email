import { Container, SectionLabel } from "./ui";
import Reveal from "./Reveal";
import { MOCKS } from "./MockScreens";
import { Shield } from "./icons";

interface Step {
  index: string;
  phase: string;
  title: string;
  body: string[];
  screenshot: string;
}

const STEPS: Step[] = [
  {
    index: "Step 1 of 6",
    phase: "Setup",
    title: "Set up your brand and your campaign defaults.",
    body: [
      "Before you search for a single company, AIMLY needs to understand who is sending and why. You set this up once. Your company name, what you do, the tone of voice your outreach should carry, your email signature, and your logo. Then you connect your email sender account via SMTP, whether that is Google Workspace, Microsoft 365, or any other mail server.",
      "This becomes the foundation that every campaign inherits automatically. Every email that goes out reflects the brand you defined here. You configure it once and never have to repeat it.",
    ],
    screenshot: "Global Settings panel showing Brand Identity, Email Content, and Branding sections.",
  },
  {
    index: "Step 2 of 6",
    phase: "Prospect Research",
    title: "You describe who you want. AIMLY goes and finds them.",
    body: [
      "Not a filter panel with dropdown menus. Not a database you scroll through. You write it the way you would explain it to someone new on the team.",
      '"B2B software agencies in the United States focused on enterprise clients." "Manufacturing companies in Germany with over 50 employees."',
      "AIMLY searches publicly available business information, identifies companies matching your description, and pulls their verified contact details directly into your account.",
      "You come back to a ready list. Not a search engine.",
    ],
    screenshot: "AI Search modal with a plain-language query and results loading.",
  },
  {
    index: "Step 3 of 6",
    phase: "Organisation",
    title: "Sort your companies before anything goes out.",
    body: [
      "Not every company gets the same email. A ten-person startup reads differently to a hundred-person agency. A healthcare company needs different language to a financial services firm.",
      "Create categories. Assign companies to the right ones. One company can sit inside multiple categories when needed. When you build a campaign, you choose the exact segment you want. No confusion about who received what.",
    ],
    screenshot: "Categories page showing two categories with company counts.",
  },
  {
    index: "Step 4 of 6",
    phase: "Campaign Setup",
    title: "Configure once. Run every campaign from the same foundation.",
    body: [
      "Your brand voice, outreach strategy, email signature, and attachments. Set these in global settings one time. Every campaign pulls from those settings automatically.",
      "When a specific campaign needs a different tone or a different document, override just that piece. Nothing else moves.",
      "No re-entering your signature. No re-uploading your brochure. No reconfiguring your brand every time you start something new.",
    ],
    screenshot: "Campaign Preferences showing Inheritance options.",
  },
  {
    index: "Step 5 of 6",
    phase: "Email Generation",
    title: "The emails get written. You review and approve.",
    body: [
      "For each company in your campaign, AIMLY generates an email drawing on what it knows. The company name, what they do, your outreach strategy, your brand voice. The result is not a template with a name slotted in. It is an email written for that specific company.",
      "Review it. Edit where you want. Or generate for your entire list at once and go through them in bulk.",
      "Three formats available. Plain text when you want it to feel personal. HTML when you want it to carry your brand. Templates with placeholders when you need speed across a large list.",
      "You connect your own email provider, so you control the sending. We never mark up your costs.",
    ],
    screenshot: "Bulk email view with company list and generated email content.",
  },
  {
    index: "Step 6 of 6",
    phase: "Send and Schedule",
    title: "Send now, schedule intelligently, or build a sequence and walk away.",
    body: [
      "Sending is not just picking a date and hitting go. AIMLY gives you two distinct ways to control how your outreach goes out.",
      "__Smart Schedule:__ You control how a large send rolls out over time instead of releasing every email at once. You set four things. When sending starts. How many emails go out in the first batch. The interval between batches, for example every day. And how much each batch grows after every interval.",
      "AIMLY then runs that schedule on its own. Say you schedule eight emails, starting with one, on a one-day interval, growing by two each time. Day 1 sends one email. Day 2 sends three. Day 3 sends five. The batches keep climbing at the pace you set until the whole list is done.",
      "This is separate from the automatic spacing AIMLY applies between individual emails, which protects your sender reputation on every send. That behaviour is covered under Intelligent Send Pacing below.",
      "__Sequences:__ Build multi-stage automated follow-up workflows. Set the time delays between each step, write the messages for each stage, and AIMLY executes them automatically. Day 1 introduction, Day 4 follow-up, Day 9 final touch. Each step triggers based on time, not manual action.",
      "Send immediately when a single email needs to go now. Use Smart Schedule when sending to a list. Use Sequences when building a multi-touch campaign that runs over days or weeks.",
      "When replies come in, the sequence pauses automatically for that contact. The only part left for you is the conversation.",
    ],
    screenshot: "Scheduling panel showing Smart Schedule toggle and Sequence builder.",
  },
];

/** Renders __bold__ lead-ins used in Step 6. */
function Para({ text }: { text: string }) {
  const m = text.match(/^__(.+?):__\s*(.*)$/);
  if (m) {
    return (
      <p>
        <span className="font-semibold text-navy">{m[1]}:</span> {m[2]}
      </p>
    );
  }
  return <p>{text}</p>;
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-hairline py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionLabel>How It Works</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-display text-display-md text-navy">
            From an empty account to a scheduled campaign. Every step, plainly explained.
          </h2>
        </Reveal>

        <div className="mt-16 space-y-20">
          {STEPS.map((step, i) => {
            const Mock = MOCKS[i];
            const flip = i % 2 === 1;
            return (
              <Reveal key={step.index}>
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                  <div className={flip ? "lg:order-2" : ""}>
                    <p className="num text-mono-label uppercase text-teal">
                      {step.index} · {step.phase}
                    </p>
                    <h3 className="mt-3 font-display text-xl text-navy sm:text-2xl">{step.title}</h3>
                    <div className="mt-4 space-y-3 text-ink-soft">
                      {step.body.map((p, j) => (
                        <Para key={j} text={p} />
                      ))}
                    </div>
                  </div>

                  <div className={flip ? "lg:order-1" : ""}>
                    <Mock />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Compliance callout after Step 6 */}
        <Reveal>
          <div className="mt-16 rounded-card border border-teal bg-teal-dim p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <Shield size={22} className="mt-0.5 shrink-0 text-navy" />
              <div>
                <p className="font-display text-lg text-navy">Before anything sends</p>
                <p className="mt-2 text-sm text-ink">
                  Every email includes a one-click unsubscribe. If someone replies, your sequence
                  pauses automatically. Invalid addresses are suppressed before sending. Your sender
                  reputation stays protected.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
