import type { Config } from "tailwindcss";

/**
 * Colours resolve through CSS variables defined in index.css, so a single
 * `.dark` class on <html> swaps the entire identity — Soft Blue (light) for
 * Neon Engineering (dark). Components never need `dark:` variants for palette
 * colours, and never hardcode a hex.
 */
const token = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Surfaces
        canvas: token("--c-canvas"),
        surface: token("--c-surface"),
        raised: token("--c-raised"),
        card: token("--c-card"),

        // Type
        ink: token("--c-ink"),
        muted: token("--c-muted"),
        faint: token("--c-faint"),
        tech: token("--c-tech"),

        // Borders
        line: {
          DEFAULT: token("--c-line"),
          soft: token("--c-line-soft"),
          violet: token("--c-line-violet"),
        },

        // Primary accent — neon pink in dark, royal blue in light
        accent: {
          DEFAULT: token("--c-accent"),
          hot: token("--c-accent-hot"),
          soft: token("--c-accent-soft"),
          edge: token("--c-accent-edge"),
          fill: token("--c-accent-fill"),
          "fill-hot": token("--c-accent-fill-hot"),
        },
        onaccent: token("--c-on-accent"),

        // Secondary accent — violet in dark, indigo in light
        violet: {
          DEFAULT: token("--c-violet"),
          bright: token("--c-violet-bright"),
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgb(var(--c-shadow) / 0.05)",
        lift: "0 10px 30px -18px rgb(var(--c-shadow) / 0.5)",
        // Accent glows — subtle by design. Neon is an accent, not a coating.
        cta: "0 6px 22px -10px rgb(var(--c-glow) / 0.55)",
        "cta-hot": "0 8px 28px -10px rgb(var(--c-glow) / 0.75)",
        glow: "0 0 0 1px rgb(var(--c-accent) / 0.14), 0 10px 34px -16px rgb(var(--c-glow) / 0.5)",
        node: "0 0 0 4px rgb(var(--c-accent) / 0.14), 0 0 18px -2px rgb(var(--c-glow) / 0.65)",
      },
      borderRadius: {
        card: "1rem",
        panel: "1.25rem",
        photo: "1.5rem",
      },
      maxWidth: { wrap: "70rem" },
      spacing: {
        // Section rhythm — used instead of ad-hoc mt-8/10/12/16/20 values.
        gap: "0.75rem",   // small internal        12px
        rel: "1.25rem",   // related content       20px
        comp: "1.75rem",  // component separation  28px
        sect: "4rem",     // major section         64px
      },
    },
  },
  plugins: [],
} satisfies Config;
