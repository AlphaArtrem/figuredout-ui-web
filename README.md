<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-dark.png">
    <img src=".github/assets/hero-light.png" alt="FiguredOut UI: a tokenised React and Tailwind component library. Charts, chat, forms, banners and stat tiles from the library, shown as a collage" width="100%">
  </picture>
</p>

# FiguredOut UI

`@figuredout/ui-web`

[![CI](https://github.com/AlphaArtrem/figuredout-ui-web/actions/workflows/ci.yml/badge.svg)](https://github.com/AlphaArtrem/figuredout-ui-web/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Storybook](https://img.shields.io/badge/docs-Storybook-ff4785.svg)](https://alphaartrem.github.io/figuredout-ui-web/)
![React](https://img.shields.io/badge/React-18-087ea4.svg)
![Tailwind preset](https://img.shields.io/badge/Tailwind-preset-0f766e.svg)
![Light and dark](https://img.shields.io/badge/themes-light%20%2B%20dark-555.svg)
![WCAG AA](https://img.shields.io/badge/contrast-WCAG%20AA-2e7d32.svg)
![Charts](https://img.shields.io/badge/includes-charts-555.svg)
![Chat](https://img.shields.io/badge/includes-chat-555.svg)

Presentational React + TypeScript components with a Tailwind preset and CSS-variable tokens. Light and dark
themes run through `next-themes`, charts are built on Recharts, and icons are a curated Phosphor surface. Props
go in, callbacks come out, and nothing fetches data. The package ships `COMPONENT_GUIDE.md` and
`components.manifest.json` so coding agents can compose UI correctly.

**📖 Docs:** <https://alphaartrem.github.io/figuredout-ui-web/> (Getting started, Design rules, Component guide, Accessibility)

**🤖 Set it up with your AI agent.** Paste this into your coding agent:

```text
Set up @figuredout/ui-web in this project.
1. Install it from GitHub: npm install github:AlphaArtrem/figuredout-ui-web
   (the prepare script builds it on install).
2. Import "@figuredout/ui-web/styles/tokens.css" once, at the app root.
3. Add the preset from "@figuredout/ui-web/tailwind-preset" to tailwind.config presets, and add
   "./node_modules/@figuredout/ui-web/dist/**/*.{js,mjs}" to the content globs.
4. Wrap the app in next-themes ThemeProvider with attribute="class".
5. Before composing any UI, read node_modules/@figuredout/ui-web/COMPONENT_GUIDE.md and
   node_modules/@figuredout/ui-web/components.manifest.json.
6. Import icons only from "@figuredout/ui-web/icons".
7. Never hardcode colours, shadows or durations; use the semantic utilities (bg-surface, text-fg-muted,
   shadow-raised, ...).
```

## Highlights

- **Surface ladder and elevation:** four surface steps and three shadow steps, so position means something.
- **Light and dark:** both themes are first-class, driven by tokens and `next-themes`.
- **Accessibility:** the Storybook a11y addon runs on every story, and text contrast is measured to WCAG AA.
- **Charts:** Recharts wrappers with a categorical and sequential palette, motion off by default.
- **Chat and navigation sets:** `ChatPane`, `MessageList`, `Composer`, `AppTopBar`, `BottomNav`, `CommandPalette`.
- **Agent-ready docs:** a component guide and a machine-readable manifest ship in the package.

## Install

```bash
npm install github:AlphaArtrem/figuredout-ui-web
```

The `prepare` script builds the package on install. A npm registry release will follow. Peers: React and
ReactDOM `^18.2`, Tailwind `^3.4`, `next-themes` `^0.4.6`.

## Quick start

Import the token stylesheet once in the app shell:

```tsx
import "@figuredout/ui-web/styles/tokens.css"
```

Use the Tailwind preset from the consuming app config:

```ts
import uiPreset from "@figuredout/ui-web/tailwind-preset"

export default {
  presets: [uiPreset],
  content: ["./src/**/*.{ts,tsx}", "./node_modules/@figuredout/ui-web/dist/**/*.{js,mjs}"],
}
```

Wrap the app with `ThemeProvider` from `next-themes` using `attribute="class"`.

## Public imports

- `@figuredout/ui-web` exports primitives and layout/application patterns.
- `@figuredout/ui-web/icons` exports the approved Phosphor icon surface.
- `@figuredout/ui-web/charts` exports chart wrappers and color helpers.
- `@figuredout/ui-web/styles/tokens.css` provides CSS custom properties. It also paints `<html>` with the page
  background and hides the page scrollbar (scroll regions inside the layout keep theirs). Without this a dark
  page shows a light stripe down its right edge, because the browser paints the scroll gutter from `color-scheme`.
- `@figuredout/ui-web/tailwind-preset` maps tokens to semantic Tailwind utilities.

## Component surface

Primitives:
`Badge`, `Button`, `IconButton`, `Card`, `CardHeader`, `CardBody`, `CardFooter`, `Checkbox`, `FormField`, `Input`, `Textarea`, `Select`, `Kbd`, `NumberField`, `ScoreChip`, `Skeleton`, `Spinner`, `Switch`, `ThemeToggle`, `LoadingRegion`, `useFieldAria`, `useFieldLabelId`

Layout: `Hero`, `PageBand`, `SeamGrid` / `SeamCell` / `seamCorners`, `StatCardContent`.

Application patterns:
`AppTopBar`, `Avatar`, `BottomNav`, `CommandPalette`, `ConfirmDialog`, `DashboardShell`, `DescriptionList`, `Dialog`, `DropdownMenu`, `EmptyState`, `ExpandableTile`, `FilterBar`, `Hero`, `InfoBanner`, `NotificationList`, `PageBand`, `PageContent`, `PageHeader`, `Pagination`, `Popover`, `SearchInput`, `SeamGrid`, `SegmentedControl`, `SelectMenu`, `Section`, `SettingsSection`, `SidePanel`, `StatCard`, `StatCardContent`, `Stepper`, `Table`, `TableSection`, `Tabs`, `TagPicker`, `ToastProvider`, `Tooltip`, `useCommandPaletteShortcut`, `useToast`

Chat (also from `@figuredout/ui-web`):
`ChatPane`, `ChatHeader`, `MessageList`, `MessageBubble`, `SystemEvent`, `DayDivider`, `TypingIndicator`, `Composer`

Charts (`@figuredout/ui-web/charts`):
`BarChart`, `ChartShell`, `ChartTooltip`, `DonutChart`, `FunnelBars`, `Gauge`, `Heatmap`, `Legend`, `LineChart`, `ProgressRing`, `RankedBars`, `Sparkline`, `StackedBar`, `StepSegments`, `WeightedSegments`, plus `categoricalColor`, `sequentialColor`, `gridColor`, `axisLabelColor`, `trackColor`, `toneColor`

Choosing a chart: split of one whole, `StackedBar` (or `DonutChart`); comparison across categories,
`RankedBars`; trend, `Sparkline` or `LineChart area`; one value toward a limit, `ProgressRing`; a score in a
table or list, `ScoreChip`; "n of total" steps, `StepSegments`; a total of weighted parts, `WeightedSegments`;
a value per row and column, `Heatmap`.

Composition notes (full detail in the Component guide):

- `Section variant="plain"` for page regions; `TableSection` for titled data; `Table framed` only when the table is the focal component.
- `TagPicker` for multi-value choices over a closed list; `SelectMenu` when options must match the theme.
- `SeamGrid` takes a child count that divides evenly by 4, 2 and 1.
- `ChatPane` needs a parent with a bounded height; put a `MessageList` in the middle and a `Composer` in the footer.
- `MessageBubble` voices: `incoming`, `outgoing`, `assistant`.

### Token catalog

- Surfaces: `--color-bg`, `--color-surface`, `--color-surface-raised`, `--color-surface-sunken`
- Ink: `--color-fg`, `--color-fg-muted`, `--color-fg-subtle`
- Structure: `--color-edge`, `--color-edge-strong`
- Brand and focus: `--color-primary`, `--color-primary-hover`, `--color-primary-fg`, `--color-primary-soft`, `--color-focus-ring`
- Chat: `--color-chat-assistant` (the assistant's bubble, not a status colour)
- Status: `--color-success`, `--color-warning`, `--color-danger`, `--color-info` plus `-soft` companions
- Data viz: `--chart-cat-1` through `--chart-cat-6`, `--chart-seq`, `--chart-grid`, `--chart-axis-label`, `--chart-track`
- Typography: `--font-sans`, `--font-mono`, `--text-xs` through `--text-4xl`, `--leading-xs` through `--leading-4xl`
- Layout and motion: spacing, radius, shadow, duration, easing, and z-index tokens in `styles/tokens.css`

## Design principles

Soft Structuralism: warm neutrals, one desaturated teal accent, tinted shadows, Geist and Geist Mono. See the
[Design rules](https://alphaartrem.github.io/figuredout-ui-web/?path=/docs/guides-design-rules--docs) guide.

1. A hairline is an inset ring, never a border.
2. Three elevation steps and no more: `shadow-raised`, `shadow-hover`, `shadow-overlay`.
3. Mono uppercase captions name values; mono tabular figures are values.
4. One duration and one curve (`duration-normal`, `ease-standard`).
5. One focus ring.
6. No left accent borders: tone is a fill, a tinted hairline and an icon.

Also: no raw palette utilities (`gray-*`, `slate-*`, ...), no hex in feature code, no second accent, and status
colours are reserved for status, never chart series.

## Contributing

Contributions are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md). `hybrid-mockup/` is the static design
reference each decision was made in. Try a visual change there before it lands in `src/`.

## Security

Report vulnerabilities privately; see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
