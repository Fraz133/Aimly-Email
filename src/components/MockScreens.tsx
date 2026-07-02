import type { ReactNode } from "react";
import { ProductMockup, FloatingDetailCard } from "./ProductMockup";
import CapacityMeter from "./CapacityMeter";
import { Search, Check, Mail, Doc, Sliders, Users, Clock } from "./icons";

function Field({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <span className="num text-[11px] uppercase tracking-wide text-ink-soft">{label}</span>
      <div
        className={`mt-1 rounded-[6px] border border-hairline bg-fog px-3 py-2 text-sm text-ink ${
          mono ? "num" : ""
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function Pill({ children, tone = "teal" }: { children: ReactNode; tone?: "teal" | "muted" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-pill px-2.5 py-0.5 text-xs ${
        tone === "teal" ? "bg-teal-dim text-navy" : "border border-hairline text-ink-soft"
      }`}
    >
      {children}
    </span>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return <div className="relative mx-2 my-5 sm:mr-7">{children}</div>;
}

export function MockHero({ remaining, filled }: { remaining: number; filled: number }) {
  const rows = [
    { name: "Meridian Software", tag: "Enterprise SaaS" },
    { name: "Cobalt Systems", tag: "Enterprise SaaS" },
    { name: "Arc Enterprise Labs", tag: "Enterprise SaaS" },
  ];
  return (
    <div className="relative">
      <ProductMockup url="app.aimly.com/campaigns" active="Campaigns">
        <div className="flex items-center gap-2 rounded-[6px] border border-teal bg-fog px-3 py-2">
          <Search size={16} className="text-teal" />
          <span className="text-sm text-ink">B2B software agencies in the United States</span>
          <span className="ml-auto num text-[11px] text-ink-soft">42 found</span>
        </div>
        <div className="mt-3 space-y-2">
          {rows.map((r) => (
            <div
              key={r.name}
              className="flex items-center justify-between rounded-[6px] border border-hairline bg-paper px-3 py-2.5 text-sm"
            >
              <span className="flex items-center gap-2 text-ink">
                <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-teal-dim num text-[10px] text-navy">
                  {r.name.slice(0, 2).toUpperCase()}
                </span>
                {r.name}
              </span>
              <span className="flex items-center gap-2">
                <Pill tone="muted">{r.tag}</Pill>
                <Check size={15} className="text-teal" />
              </span>
            </div>
          ))}
        </div>
      </ProductMockup>

      <FloatingDetailCard position="tr" className="w-52">
        <p className="num text-[11px] uppercase tracking-wide text-ink-soft">Cohort 1</p>
        <CapacityMeter variant="full" segments={12} filled={Math.round((filled / 20) * 12)} className="mt-2" />
        <p className="mt-2 num text-sm text-navy">{remaining} spots left</p>
      </FloatingDetailCard>
    </div>
  );
}

export function MockSetup() {
  return (
    <Frame>
      <ProductMockup url="app.aimly.com/settings" active="Settings">
        <p className="num text-[11px] uppercase tracking-wide text-teal">Brand Identity</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field label="Company name" value="Northlight Studio" />
          <Field label="Tone of voice" value="Direct, warm, no fluff" />
          <Field label="What you do" value="B2B product design for SaaS" />
          <Field label="Signature" value="Priya, Northlight Studio" />
        </div>
        <div className="mt-3 flex items-center justify-between rounded-[6px] border border-hairline bg-fog px-3 py-2 text-sm">
          <span className="flex items-center gap-2 text-ink">
            <Mail size={16} /> Google Workspace (SMTP)
          </span>
          <Pill>
            <Check size={12} /> Connected
          </Pill>
        </div>
      </ProductMockup>

      <FloatingDetailCard position="br" className="w-48">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-[6px] bg-navy font-display text-sm text-white">
            N
          </span>
          <div>
            <p className="text-xs font-medium text-ink">logo.svg</p>
            <p className="num text-[10px] text-teal">Uploaded</p>
          </div>
        </div>
      </FloatingDetailCard>
    </Frame>
  );
}

export function MockSearch() {
  const rows = [
    { name: "Meridian Software", loc: "United States", ok: true },
    { name: "Cobalt Systems", loc: "United States", ok: true },
    { name: "Verify contacts", loc: "", ok: false },
  ];
  return (
    <Frame>
      <ProductMockup url="app.aimly.com/search" active="Dashboard">
        <div className="rounded-[8px] border border-hairline bg-fog p-3">
          <div className="flex items-center gap-2 rounded-[6px] border border-teal bg-paper px-3 py-2">
            <Search size={16} className="text-teal" />
            <span className="text-sm text-ink">
              B2B software agencies in the US focused on enterprise clients
            </span>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {rows.map((r) => (
            <div
              key={r.name}
              className={`flex items-center justify-between rounded-[6px] border px-3 py-2 text-sm ${
                r.ok ? "border-hairline bg-paper" : "border-dashed border-hairline bg-fog"
              }`}
            >
              <span className={r.ok ? "text-ink" : "num text-ink-soft"}>{r.name}</span>
              {r.ok ? (
                <span className="num text-xs text-ink-soft">{r.loc}</span>
              ) : (
                <span className="flex items-center gap-1 num text-xs text-teal">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" /> loading
                </span>
              )}
            </div>
          ))}
        </div>
      </ProductMockup>

      <FloatingDetailCard position="bl" className="w-56">
        <p className="num text-[11px] uppercase tracking-wide text-ink-soft">Verified match</p>
        <p className="mt-1 text-sm font-medium text-ink">Meridian Software</p>
        <p className="num text-xs text-ink-soft">dana@meridian.io</p>
        <span className="mt-2 inline-flex items-center gap-1 num text-[11px] text-teal">
          <Check size={12} /> Public business data
        </span>
      </FloatingDetailCard>
    </Frame>
  );
}

export function MockCategories() {
  const cats = [
    { name: "Enterprise SaaS", count: 42, tags: ["High priority", "US"] },
    { name: "German Manufacturing", count: 28, tags: ["50+ employees"] },
  ];
  return (
    <Frame>
      <ProductMockup url="app.aimly.com/categories" active="Categories">
        <div className="grid gap-3 sm:grid-cols-2">
          {cats.map((c) => (
            <div key={c.name} className="rounded-[8px] border border-hairline bg-fog p-3">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-teal" />
                <span className="text-sm font-medium text-ink">{c.name}</span>
              </div>
              <p className="mt-2 num text-2xl text-navy">{c.count}</p>
              <p className="num text-[11px] text-ink-soft">companies</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <Pill key={t} tone="muted">
                    {t}
                  </Pill>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ProductMockup>

      <FloatingDetailCard position="tr" className="w-52">
        <p className="text-xs font-medium text-ink">Cobalt Systems</p>
        <p className="num text-[10px] text-ink-soft">in 2 categories</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Pill>Enterprise SaaS</Pill>
          <Pill>Referral targets</Pill>
        </div>
      </FloatingDetailCard>
    </Frame>
  );
}

export function MockCampaign() {
  const rows = [
    { label: "Brand voice", override: false },
    { label: "Email signature", override: false },
    { label: "Attachments", override: true },
    { label: "Outreach strategy", override: false },
  ];
  return (
    <Frame>
      <ProductMockup url="app.aimly.com/campaigns/preferences" active="Campaigns">
        <div className="mb-3 flex items-center gap-2">
          <Sliders size={16} className="text-teal" />
          <span className="text-sm font-medium text-ink">Q3 Enterprise Outreach</span>
        </div>
        <div className="divide-y divide-hairline rounded-[8px] border border-hairline">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between px-3 py-2.5 text-sm">
              <span className="text-ink">{r.label}</span>
              {r.override ? (
                <Pill>Overridden</Pill>
              ) : (
                <span className="num text-xs text-ink-soft">Inherited from global</span>
              )}
            </div>
          ))}
        </div>
      </ProductMockup>

      <FloatingDetailCard position="br" className="w-52">
        <p className="num text-[11px] uppercase tracking-wide text-teal">Override</p>
        <p className="mt-1 text-sm font-medium text-ink">Attachments</p>
        <p className="num text-xs text-ink-soft">case-study-2026.pdf</p>
        <p className="num text-[10px] text-ink-soft">Everything else untouched</p>
      </FloatingDetailCard>
    </Frame>
  );
}

export function MockBulk() {
  const list = ["Meridian Software", "Cobalt Systems", "Arc Enterprise Labs"];
  return (
    <Frame>
      <ProductMockup url="app.aimly.com/campaigns/bulk" active="Campaigns">
        <div className="grid gap-3 sm:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-1.5">
            {list.map((n, i) => (
              <div
                key={n}
                className={`flex items-center justify-between rounded-[6px] px-2.5 py-2 text-sm ${
                  i === 0
                    ? "border border-teal bg-teal-dim text-navy"
                    : "border border-hairline text-ink"
                }`}
              >
                <span className="truncate">{n}</span>
                <Check size={14} className="shrink-0 text-teal" />
              </div>
            ))}
            <p className="num text-[11px] text-ink-soft">42 emails generated</p>
          </div>
          <div className="rounded-[8px] border border-hairline bg-fog p-3">
            <span className="num text-[11px] uppercase tracking-wide text-ink-soft">
              To: Meridian · Plain text
            </span>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              Hi Dana, I saw Meridian moved onboarding in-house last quarter. Most teams your size
              hit a wall there&hellip;
            </p>
          </div>
        </div>
      </ProductMockup>

      <FloatingDetailCard position="tr" className="w-56">
        <div className="mb-1.5 flex items-center gap-2">
          <Doc size={14} className="text-teal" />
          <span className="num text-[11px] text-ink-soft">Generated for Cobalt</span>
        </div>
        <p className="text-xs leading-relaxed text-ink">
          Hi Marco, Cobalt's move into fintech caught my eye&hellip;
        </p>
      </FloatingDetailCard>
    </Frame>
  );
}

export function MockSchedule() {
  return (
    <Frame>
      <ProductMockup url="app.aimly.com/campaigns/schedule" active="Campaigns">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-[8px] border border-hairline bg-fog p-3">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-medium text-ink">Smart Schedule</span>
              <span className="flex h-5 w-9 items-center rounded-pill bg-teal p-0.5">
                <span className="ml-auto h-4 w-4 rounded-full bg-white" />
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-ink-soft">First batch</span>
                <span className="num text-ink">1 email</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-soft">Interval</span>
                <span className="num text-ink">every 1 day</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-soft">Growth</span>
                <span className="num text-ink">+2 / batch</span>
              </div>
            </div>
            <CapacityMeter
              variant="step-chart"
              rowMax={7}
              rows={[
                { label: "Day 1", value: 1 },
                { label: "Day 2", value: 3 },
                { label: "Day 3", value: 5 },
              ]}
              className="mt-3"
              ariaLabel="Batch growth: 1, then 3, then 5 emails"
            />
          </div>
          <div className="rounded-[8px] border border-hairline bg-fog p-3">
            <span className="text-sm font-medium text-ink">Sequence</span>
            <ol className="mt-3 space-y-2">
              {[
                { d: "Day 1", t: "Introduction" },
                { d: "Day 4", t: "Follow-up" },
                { d: "Day 9", t: "Final touch" },
              ].map((s) => (
                <li key={s.d} className="flex items-center gap-2 text-sm">
                  <span className="num rounded-[5px] bg-navy px-1.5 py-0.5 text-[11px] text-white">
                    {s.d}
                  </span>
                  <span className="text-ink">{s.t}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </ProductMockup>

      <FloatingDetailCard position="bl" className="w-52">
        <span className="inline-flex items-center gap-1.5 num text-[11px] text-teal">
          <Clock size={13} /> Reply detected
        </span>
        <p className="mt-1 text-sm font-medium text-ink">Sequence paused</p>
        <p className="num text-[10px] text-ink-soft">Meridian Software</p>
      </FloatingDetailCard>
    </Frame>
  );
}

export const MOCKS = [
  MockSetup,
  MockSearch,
  MockCategories,
  MockCampaign,
  MockBulk,
  MockSchedule,
];
