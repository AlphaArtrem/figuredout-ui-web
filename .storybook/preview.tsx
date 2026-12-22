import type { Preview } from "@storybook/react-vite"
import { ThemeProvider } from "next-themes"
import type { ReactNode } from "react"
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
  initialGlobals: { theme: "light" },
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
        { name: "raised", value: "var(--color-surface-raised)" },
        { name: "dark", value: "#121110" },
      ],
    },
    docs: {
      toc: true,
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
