import { APPLY_ANCHOR } from "../constants";
import { Container } from "./ui";
import { Shield, Check, Lock, LinkedIn, Reddit } from "./icons";

const NAV = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Who It's For", href: "#who-its-for" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Apply for Access", href: APPLY_ANCHOR },
  { label: "Login", href: "#" },
];

const LEGAL = ["Privacy Policy", "Terms of Service", "Refund Policy", "Anti-Spam Policy"];

const COMPLIANCE = [
  { icon: Shield, text: "Mandatory opt-out on every email, enforced by platform" },
  { icon: Check, text: "CAN-SPAM & GDPR compliant" },
  { icon: Check, text: "No spam facilitation" },
  { icon: Lock, text: "API keys never stored on our servers" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Compliance bar: slim full-width strip above the copyright line */}
      <div className="border-b border-hairline-dark">
        <Container className="flex flex-col gap-2 py-3 text-[12px] text-teal sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
          {COMPLIANCE.map(({ icon: Icon, text }) => (
            <span key={text} className="flex items-center gap-2">
              <Icon size={14} />
              {text}
            </span>
          ))}
        </Container>
      </div>

      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl lowercase text-white">aimly</p>
            <p className="mt-2 max-w-xs text-sm text-white/60">
              Email the human way. At machine scale.
            </p>
            <div className="mt-5 flex items-center gap-4 text-white/70">
              <a href="#" aria-label="LinkedIn" className="flex items-center gap-2 text-sm hover:text-teal">
                <LinkedIn size={18} /> LinkedIn
              </a>
              <a href="#" aria-label="Reddit" className="flex items-center gap-2 text-sm hover:text-teal">
                <Reddit size={18} /> Reddit
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="num text-mono-label uppercase text-white/40">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-white/70 hover:text-teal">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <p className="num text-mono-label uppercase text-white/40">Legal</p>
            <ul className="mt-4 space-y-2.5">
              {LEGAL.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-white/70 hover:text-teal">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-hairline-dark pt-6">
          <p className="num text-xs text-white/50">2026 AIMLY. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
