import type { Preview } from "@storybook/react-vite"
/* Load the docs blocks bundle eagerly, before any story renders. Storybook 10.5's
 * test loader (run on a story's first render) replaces HTMLElement.prototype.focus
 * with a getter that reads `this.ownerDocument`. When a docs page later lazy-loads
 * the blocks bundle, its bundled react-aria reads `HTMLElement.prototype.focus` on
 * the prototype itself, that getter throws "Illegal invocation", and the page shows
 * the error overlay. Loaded first, react-aria records the native focus before the
 * patch exists and never reads the prototype again. Opening a story and then any
 * docs page reproduces it in a static build. */
import { DocsContainer, type DocsContainerProps } from "@storybook/addon-docs/blocks"
import { ThemeProvider } from "next-themes"
import { useEffect, useSyncExternalStore, type ReactNode } from "react"
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events"
import { addons } from "storybook/preview-api"
import { isMode, siteThemes, systemMode, type Mode } from "./theme"
import { ToastProvider } from "../src/patterns/toast"
import "@fontsource-variable/geist"
import "./preview.css"

function StoryShell({ children, theme }: { children: ReactNode; theme: string }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" forcedTheme={theme} enableSystem={false}>
      <ToastProvider>
        <div className="min-h-screen bg-background p-6 text-fg md:p-10">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </div>
      </ToastProvider>
    </ThemeProvider>
  )
}

/* The current colour mode, as the preview last heard it from the Theme global.
 * Module-level and subscribed once, so a docs page mounted after a toggle still
 * starts in the right mode (a per-page listener would miss the earlier event). */
let currentMode: Mode = systemMode()
const modeListeners = new Set<() => void>()

function followGlobals({ globals }: { globals?: Record<string, unknown> }) {
  const next = globals?.theme
  if (!isMode(next) || next === currentMode) return
  currentMode = next
  modeListeners.forEach((notify) => notify())
}

const channel = addons.getChannel()
channel.on(SET_GLOBALS, followGlobals)
channel.on(GLOBALS_UPDATED, followGlobals)

function subscribeMode(notify: () => void) {
  modeListeners.add(notify)
  return () => modeListeners.delete(notify)
}

/* Docs pages (MDX guides and autodocs) are themed by Storybook, not by our
 * tokens, so they stayed white in dark mode. This container hands them the
 * site theme for the current mode and puts `dark` on <html>, which flips the
 * token variables that preview.css paints the page with. */
function SiteDocsContainer({ children, context }: DocsContainerProps & { children?: ReactNode }) {
  const mode = useSyncExternalStore(subscribeMode, () => currentMode, () => currentMode)
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", mode === "dark")
    root.style.colorScheme = mode
  }, [mode])
  return (
    <DocsContainer context={context} theme={siteThemes[mode]}>
      {children}
    </DocsContainer>
  )
}

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Colour theme",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  /* Start in the visitor's system mode; the toolbar overrides it from there. */
  initialGlobals: { theme: systemMode() },
  decorators: [
    (Story, context) => (
      <StoryShell theme={context.globals.theme === "dark" ? "dark" : "light"}>
        <Story />
      </StoryShell>
    ),
  ],
  parameters: {
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "surface",
      values: [
        { name: "surface", value: "var(--color-bg)" },
        /* No "dark" background: it painted a fixed hex behind light-mode
         * components. Dark mode is the Theme toolbar, which flips the tokens. */
        { name: "raised", value: "var(--color-surface-raised)" },
      ],
    },
    docs: {
      toc: true,
      container: SiteDocsContainer,
    },
    /* The sidebar reads in the order a reader needs it: what the system is,
     * then what it is made of, then what is made from that. */
    options: {
      storySort: {
        order: [
          "Introduction",
          "Guides",
          ["Getting started", "Design rules", "Component guide", "Accessibility"],
          "Foundations",
          "Primitives",
          "Layout",
          "Data",
          "Navigation & input",
          "Feedback & overlays",
          "Chat",
          "Charts",
        ],
      },
    },
  },
}

export default preview
