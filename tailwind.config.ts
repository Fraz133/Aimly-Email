import type { Config } from "tailwindcss";

/**
 * AIMLY design tokens.
 * Colors, type scale, radii, and shadows are all defined here once.
 * No default Tailwind palette or shadow scale is relied upon in components.
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    // Replace the default palette entirely so no stray Tailwind colors leak in.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#FFFFFF",
      navy: {
        DEFAULT: "#0F2640",
        2: "#16304D",
      },
      fog: "#F4F6F5",
      paper: "#FFFFFF",
      teal: {
        DEFAULT: "#5EADB5",
        dim: "#DDEBEC",
      },
      ember: "#E2A63B",
      ink: {
        DEFAULT: "#101820",
        soft: "#4A5560",
      },
      hairline: {
        DEFAULT: "#DCE3E1",
        dark: "rgba(255,255,255,0.12)",
      },
    },
    fontFamily: {
      display: ['"Fraunces"', "Georgia", "serif"],
      body: ['"Public Sans"', "system-ui", "sans-serif"],
      mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
    },
    // Explicit type scale: [size, { lineHeight, letterSpacing }]
    fontSize: {
      "mono-label": ["0.75rem", { lineHeight: "1.1rem", letterSpacing: "0.08em" }],
      xs: ["0.8125rem", { lineHeight: "1.25rem", letterSpacing: "0" }],
      sm: ["0.9375rem", { lineHeight: "1.55rem", letterSpacing: "0" }],
      base: ["1.0625rem", { lineHeight: "1.7rem", letterSpacing: "0" }],
      lg: ["1.1875rem", { lineHeight: "1.75rem", letterSpacing: "-0.005em" }],
      xl: ["1.375rem", { lineHeight: "1.9rem", letterSpacing: "-0.01em" }],
      "display-sm": ["clamp(1.6rem, 1.1rem + 2.4vw, 2.4rem)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
      "display-md": ["clamp(2rem, 1.3rem + 3.4vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
      "display-lg": ["clamp(2.25rem, 1.2rem + 5vw, 4.5rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
    },
    extend: {
      maxWidth: {
        content: "1180px",
        prose: "640px",
      },
      borderRadius: {
        card: "8px",
        pill: "999px",
        seg: "3px",
      },
      boxShadow: {
        // Very soft, low-opacity only. Precision-instrument, not floaty.
        soft: "0 1px 2px rgba(15,38,64,0.04), 0 8px 24px rgba(15,38,64,0.05)",
        lift: "0 2px 4px rgba(15,38,64,0.05), 0 18px 40px rgba(15,38,64,0.09)",
      },
      transitionTimingFunction: {
        calm: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
