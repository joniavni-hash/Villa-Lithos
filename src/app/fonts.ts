import localFont from "next/font/local";

/*
 * Fonts are served from files in ./fonts instead of next/font/google, so a
 * build never depends on fetching them from Google Fonts. Two production
 * builds failed in December 2026 on that fetch. The files are the Latin
 * subsets published by Fontsource (SIL Open Font License).
 */

/* Display: Italiana for H1/H2, stat numerals, brand mark */
export const display = localFont({
  src: "./fonts/italiana-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

/* Labels: Jura for uppercase kickers, nav, buttons, small tracked text */
export const label = localFont({
  src: "./fonts/jura-latin-wght-normal.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-label",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

/* Body: Inter for paragraphs, H3, FAQ, forms */
export const sans = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "300 600",
  style: "normal",
  variable: "--font-body",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

export const fontVariables = `${display.variable} ${label.variable} ${sans.variable}`;
