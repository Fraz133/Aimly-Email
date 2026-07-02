import type { ComponentType } from "react";
import { Container, SectionLabel } from "./ui";
import Reveal from "./Reveal";
import { CyclingSearch, PacingViz, AnalyticsMini } from "./FeatureVisuals";
import {
  Search,
  Grid,
  Layers,
  Sliders,
  Mail,
  Doc,
  Clock,
  Users,
  Shield,
  Gauge,
  Lock,
  Chart,
} from "./icons";

const LARGE = [
  {
    icon: Search,
    title: "Live Prospect Research (Public Data)",
    body: "AIMLY searches publicly available business information in real time based on your description. Company websites, professional profiles, and business registries. Not a static database updated quarterly. Not a purchased list. The contacts it finds exist now, are operating now, and have made their professional details publicly visible.",
    visual: <CyclingSearch />,
  },
  {
    icon: Gauge,
    title: "Intelligent Send Pacing",
    body: "When a list of emails goes out, AIMLY does not release them all at once. It distributes delivery across randomised, natural intervals that mirror the way a person actually works through their outreach during the day. A hundred emails do not leave the account in a single burst. They go out across a window of time, at varying gaps, with no predictable pattern. This matters because inbox providers watch for volume spikes. A sudden blast from a single domain is one of the clearest signals of automated bulk sending. Intelligent Send Pacing removes that signal. Your emails arrive as individual messages, not as part of a detectable mass send, which protects your domain reputation and keeps your campaigns landing in inboxes rather than spam folders.",
    visual: <PacingViz />,
  },
  {
    icon: Chart,
    title: "Campaign Analytics",
    body: "Sent, opened, scheduled, failed, drafted. Every campaign shows its full picture without digging through sent folders. The numbers you need to make decisions are on the dashboard when you open it.",
    visual: <AnalyticsMini />,
  },
];

interface Small {
  icon: ComponentType<{ size?: number; className?: string }>;
  title: string;
  body: string;
}

const SMALL: Small[] = [
  {
    icon: Grid,
    title: "Campaign Management With Structure",
    body: "Create a campaign, name it, enroll your companies, configure your preferences. The campaign tracks everything from there. Who was contacted, when, what was sent, what is scheduled next. One dashboard. No spreadsheets. No cross-referencing sent folders.",
  },
  {
    icon: Layers,
    title: "Smart Categories",
    body: "One company can belong to multiple categories at once. A software company can also be in your high-priority list and your referral target list. The logic is yours. AIMLY follows it. When you build a campaign, your audience is already sorted exactly the way you need it.",
  },
  {
    icon: Sliders,
    title: "Global Settings and Campaign Overrides",
    body: "Set your brand identity, strategy, and attachments once. Every campaign inherits them automatically. When a campaign needs something different, override exactly what needs changing and leave everything else untouched. This is the feature that saves the most time once you understand how it works.",
  },
  {
    icon: Mail,
    title: "Email Generation That Reads Like a Person Wrote It",
    body: "The emails AIMLY generates use real information about each company. The tone matches your configured brand voice. The content reflects your outreach strategy. Plain text, HTML, or templates with dynamic placeholders. Review and edit before anything sends.",
  },
  {
    icon: Doc,
    title: "Centralised Attachment Library",
    body: "Upload your case study, capability deck, and pricing document once. Attach them globally so every campaign includes them automatically. Attach them to a specific campaign only when that campaign calls for something different. Never search your downloads folder before hitting send again.",
  },
  {
    icon: Clock,
    title: "Drip Sequences That Run Without You",
    body: "Build the sequence once. Day 1 introduction, Day 4 follow-up, Day 9 final touch. AIMLY sends each email at the right time whether you are in a meeting, travelling, or away from your desk. You check the results. The sequence runs itself.",
  },
  {
    icon: Users,
    title: "Bulk Email Operations",
    body: "Generate personalised emails for an entire company list at once. Apply attachments across all of them in one step. Set branding across the full campaign without going company by company. Review everything in bulk before a single email leaves your account.",
  },
  {
    icon: Shield,
    title: "Deliverability Protection",
    body: "Mandatory one-click unsubscribe on every message, enforced by the platform. Invalid and bouncing addresses are suppressed automatically before sending. If a recipient replies, their sequence pauses immediately. Your sender reputation stays intact across every campaign, without any manual intervention.",
  },
  {
    icon: Lock,
    title: "Your Accounts, Your Control",
    body: "You connect your own email provider via SMTP and your own AI account via LLM keys. AIMLY orchestrates the workflow. You keep full control of your data, your sending reputation, and your costs. No shared sending infrastructure. No hidden markups. What you pay us is a flat monthly fee, nothing more.",
  },
];

export default function Features() {
  return (
    <section id="features" className="border-t border-hairline bg-fog py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionLabel>What's Inside</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-display text-display-md text-navy">
            Everything your outreach team needs. Written honestly, without the brochure language.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {LARGE.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={i * 0.08}>
                <div className="card-lift flex h-full flex-col rounded-card border border-hairline bg-paper p-6 shadow-soft">
                  <span className="grid h-10 w-10 place-items-center rounded-[7px] bg-teal-dim text-navy">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 font-display text-lg leading-snug text-navy">{f.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-ink-soft">{f.body}</p>
                  <div className="mt-5">{f.visual}</div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SMALL.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card-lift flex h-full gap-3 rounded-card border border-hairline bg-paper p-5 shadow-soft">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[7px] bg-teal-dim text-navy">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3 className="font-display text-base leading-snug text-navy">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-ink-soft">{f.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
