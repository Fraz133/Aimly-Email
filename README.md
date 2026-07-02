# AIMLY Landing Page

Single-page marketing site for AIMLY, built to the master spec. React + Vite + TypeScript, Tailwind (custom token system, no default palette), Framer Motion for the orchestrated hero entrance and scroll reveals. No UI kit.

## Run it

```bash
npm install
npm run dev      # local dev server, usually http://localhost:5173
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
```

## Deploy to Netlify

A `netlify.toml` is included (`command = "npm run build"`, `publish = "dist"`).

- **Git:** push to GitHub, then app.netlify.com → Add new site → Import an existing project.
- **Manual:** `npx netlify-cli deploy --prod` from this folder.

### The apply form

The "Apply for Access / Apply for [Plan]" buttons all scroll to `#apply`, a Netlify Form
(`name="apply"`, `data-netlify="true"`, hidden `form-name` input, honeypot field). Because this is a
client-rendered SPA, `index.html` also contains a hidden static mirror of the form so Netlify detects
it at build time. Submissions appear under Forms in the Netlify dashboard. No backend, no env vars.

## Where things live

- `tailwind.config.ts` — all design tokens (colors, type scale, radii, soft shadows). Single source.
- `src/index.css` — CSS variables + base styles + focus rings.
- `src/context/SpotContext.tsx` — **single source of truth** for the cohort counter (47 / 200).
  Drives the nav badge, hero meter, access-model box, and every Apply label. To wire live data,
  replace the initial `taken` value with a fetch result (one line). At zero, all Apply buttons
  derive to "Join Waitlist" automatically.
- `src/constants.ts` — `APPLY_ANCHOR`, cohort numbers, next-cohort date, nav links.
- `src/components/CapacityMeter.tsx` — the signature segmented gauge. One component, three variants:
  `compact` (nav), `full` (hero), `step-chart` (Smart Schedule batch growth).
- `src/components/MockScreens.tsx` — stylized mock product UI for the six How It Works steps.
- Sections: `Hero`, `Problem`, `HowItWorks`, `WhoItsFor`, `Features`, `AccessModel`, `SocialProof`,
  `Comparison`, `Pricing`, `FAQ`, `FinalCTA`, `ApplyForm`, plus `Nav` / `Footer`.

## Before launch (from the content doc)

- Replace the five placeholder testimonials in `SocialProof.tsx` (marked with a TODO) with real quotes.
- Point the spot counter at live data (see `SpotContext.tsx`).
- Confirm the next-cohort date in `constants.ts` (`NEXT_COHORT`).
- Add the real legal pages behind the footer links.
