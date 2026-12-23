import { create, type ThemeVars } from "storybook/theming"

/* One colour mode drives the whole docs site: the manager (sidebar, toolbar),
 * the docs pages and the stories. Both the manager and the preview bundle import
 * this module, so they agree on the brand and on what "dark" looks like. */

export type Mode = "light" | "dark"

export function isMode(value: unknown): value is Mode {
  return value === "light" || value === "dark"
}

/** The visitor's system preference; light where it cannot be read (SSR, old browsers). */
export function systemMode(): Mode {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return "light"
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

const brand = {
  brandTitle: "FiguredOut UI",
  brandUrl: "https://github.com/AlphaArtrem/figuredout-ui-web",
  brandTarget: "_blank",
} as const

/* The dark values mirror the dark tokens in styles/tokens.css (bg, surface,
 * edge, fg) so a docs page and the story canvases inside it share one ground.
 * Storybook's theme API takes literal colours, not CSS variables. */
const fontBase = '"Geist Variable", ui-sans-serif, system-ui, sans-serif'

export const siteThemes: Record<Mode, ThemeVars> = {
  light: create({
    base: "light",
    ...brand,
    fontBase,
    colorSecondary: "#15586b",
    appBg: "#f7fafb",
    appContentBg: "#eef2f5",
    appPreviewBg: "#eef2f5",
    appBorderColor: "#d3dee4",
    barBg: "#f7fafb",
    textColor: "#030a0e",
    textMutedColor: "#2c3b42",
  }),
  dark: create({
    base: "dark",
    ...brand,
    fontBase,
    colorSecondary: "#90c2e7",
    appBg: "#08171d",
    appContentBg: "#030a0e",
    appPreviewBg: "#030a0e",
    appBorderColor: "#1e323d",
    barBg: "#08171d",
    textColor: "#f0edef",
    textMutedColor: "#afb1b4",
    textInverseColor: "#030a0e",
  }),
}
