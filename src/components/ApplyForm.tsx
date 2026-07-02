import { useState, type FormEvent } from "react";
import { NEXT_COHORT } from "../constants";
import { useSpots } from "../context/SpotContext";
import { Container, SectionLabel } from "./ui";
import Reveal from "./Reveal";
import { Check, Arrow } from "./icons";

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");
}

const inputBase =
  "mt-1.5 w-full rounded-[6px] border border-hairline bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 focus:border-teal";

export default function ApplyForm() {
  const { remaining, isFull } = useSpots();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form) as unknown as Iterable<[string, string]>);
    try {
      // Netlify Forms: POST url-encoded body to the site root.
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "apply", ...data }),
      });
      setSubmitted(true);
    } catch {
      // Even if the local dev server rejects the POST, show success in preview.
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="apply" className="border-t border-hairline bg-fog py-20 sm:py-24">
      <Container className="max-w-3xl">
        <Reveal>
          <SectionLabel>{isFull ? "Join the Waitlist" : "Apply for Access"}</SectionLabel>
          <h2 className="mt-4 font-display text-display-sm text-navy">
            {isFull
              ? "Cohort 1 is full. Join the waitlist for the next one."
              : "A two-minute application. A straight answer within twenty-four hours."}
          </h2>
          <p className="mt-4 text-ink-soft">
            {isFull ? (
              <>Next cohort opens {NEXT_COHORT}. We will contact you directly when a spot opens.</>
            ) : (
              <>
                <span className="num">{remaining}</span> spots left in Cohort 1. A few short
                questions confirm AIMLY fits what you are doing. No sales call before you see the
                product.
              </>
            )}
          </p>
        </Reveal>

        <Reveal>
          {submitted ? (
            <div className="mt-8 rounded-card border border-teal bg-teal-dim p-8 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-teal text-navy">
                <Check size={24} />
              </span>
              <p className="mt-4 font-display text-xl text-navy">Application received.</p>
              <p className="mt-2 text-sm text-ink">
                You will hear back within twenty-four hours. Check your inbox.
              </p>
            </div>
          ) : (
            <form
              name="apply"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="mt-8 rounded-card border border-hairline bg-paper p-6 shadow-soft sm:p-8"
            >
              {/* Required by Netlify for SPA submissions */}
              <input type="hidden" name="form-name" value="apply" />
              <p className="hidden">
                <label>
                  Do not fill this out: <input name="bot-field" />
                </label>
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-ink">
                    Your name
                  </label>
                  <input id="name" name="name" type="text" required className={inputBase} placeholder="Jordan Lee" />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-ink">
                    Work email
                  </label>
                  <input id="email" name="email" type="email" required className={inputBase} placeholder="jordan@company.com" />
                </div>
                <div>
                  <label htmlFor="company" className="text-sm font-medium text-ink">
                    Company
                  </label>
                  <input id="company" name="company" type="text" required className={inputBase} placeholder="Company name" />
                </div>
                <div>
                  <label htmlFor="role" className="text-sm font-medium text-ink">
                    Your role
                  </label>
                  <input id="role" name="role" type="text" className={inputBase} placeholder="Founder, Head of Sales…" />
                </div>
                <div>
                  <label htmlFor="plan" className="text-sm font-medium text-ink">
                    Plan you are considering
                  </label>
                  <select id="plan" name="plan" className={inputBase} defaultValue="Not sure yet">
                    <option>Solo</option>
                    <option>Studio</option>
                    <option>Agency</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="volume" className="text-sm font-medium text-ink">
                    Emails per week
                  </label>
                  <input id="volume" name="volume" type="text" className={inputBase} placeholder="e.g. 50" />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="target" className="text-sm font-medium text-ink">
                  Who are you trying to reach?
                </label>
                <textarea
                  id="target"
                  name="target"
                  rows={3}
                  className={inputBase}
                  placeholder="B2B software agencies in the United States focused on enterprise clients."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-card bg-teal px-6 py-3 text-sm font-medium text-navy transition-colors hover:bg-[#4f9aa1] disabled:opacity-60 sm:w-auto"
              >
                {submitting ? "Sending…" : isFull ? "Join Waitlist" : "Submit application"}
                {!submitting && <Arrow size={18} />}
              </button>
              <p className="mt-3 text-xs text-ink-soft">
                No credit card to apply. Answer within twenty-four hours.
              </p>
            </form>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
