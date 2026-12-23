# Changelog

All notable changes to `@figuredout/ui-web` are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- MIT licence, with `repository`, `homepage`, `bugs` and `keywords` in `package.json`.
- GitHub Actions CI: build, tests, Storybook build and `npm pack --dry-run` on pull requests and pushes to `main`.
- Dependabot for npm and GitHub Actions, weekly, grouped minor and patch updates.
- Storybook documentation site on GitHub Pages.
- `.nvmrc` pinning Node 24.

### Changed
- Install from GitHub for now: `npm install github:AlphaArtrem/figuredout-ui-web`. The package is not on npm yet.
- Docs moved into Storybook and project memory, and out of the npm tarball (`docs` removed from `files`).
- The `hybrid-mockup/` hero uses a neutral inline SVG placeholder instead of an image.
- **Visual change:** no component draws a left accent border any more. `InfoBanner` keeps its soft fill, tinted ring
  and icon; `Card` tones tint the hairline; toned `Table` rows keep their wash; the active `DashboardShell` item keeps
  its fill, colour and weight.
- `DashboardShell`'s sidebar header no longer repeats the `subtitle` (the top bar keeps it) and pads its title off
  the top edge.

### Fixed
- Docs site: opening a story and then any docs page no longer shows "Illegal invocation". Storybook 10.5's
  test loader patches `HTMLElement.prototype.focus`, and the lazily loaded docs blocks then read it on the
  prototype; the preview now loads the blocks up front.
- Docs site: the colour mode starts from the visitor's system setting, and the Theme toolbar now themes the
  whole site (sidebar, toolbar and docs pages), not only the story canvases. The fixed-hex "dark" background
  option is gone; use the Theme toolbar.
- README hero redrawn from a hidden `Internal/README hero` story: name and pitch on the left, a faded
  collage of real components on the right, in light and dark.
- README badges for React 18, the Tailwind preset, light and dark themes, WCAG AA contrast, charts and chat.

### Removed
- The mascot image from `hybrid-mockup/`.

## [0.2.6] - 2026-10-09

### Changed
- The toast's action button is 44px tall (`md`) by default; `ToastOptions.action` gains an optional
  `size?: "sm" | "md"`. **Visual change:** every toast with an action grows 8px taller. The dismiss button is
  unchanged (36px).

## [0.2.5] - 2026-10-08

### Fixed
- `NumberField`'s input is 64px wide again. The width now lives on a `w-16 shrink-0` wrapper; consumers that
  worked around it with `[&_input]:w-16` can drop the workaround.

## [0.2.4] - 2026-10-08

### Added
- Icons `Phone`, `Camera` and `ArrowRight` in the `icons` entry.

## [0.2.3] - 2026-09-24

### Fixed
- `ThemeToggle` switches in one press. It cycled system, light, dark, so from "system" on a light device the first press
  changed nothing on screen. It now reads `resolvedTheme` and toggles light and dark.

### Changed
- `ThemeToggle` is an `IconButton` showing only its icon, with an optional `size` (`md` 44px by default, `sm` 36px). It is
  named for the action and still announces the new state through a live region.

## [0.2.2] - 2026-09-23

### Fixed
- Chart `Legend` and `StackedBar` screen-reader output: a hidden ": " separates label and value, and ", " separates count
  and share, so "13" then "3%" is no longer read as "133%". The visual is unchanged.
- `PageHeader` no longer turns a bare `Button` action into a wrapping flex row, which put an icon above its label at 390px.
  `Button` carries `flex-nowrap` in its base classes.

## [0.2.1] - 2026-09-23

### Added
- `Button` takes `iconOnly`, selecting a padding-free square size (36px `sm`, 44px `md`).

### Fixed
- Icon buttons drew their glyph at 12px (4px at 36px) because `px-0` lost to `Button`'s padding in Tailwind's emit order.
  Glyphs now draw at the size passed (14-18px across the package). `IconButton` and `NumberField` steppers use `iconOnly`.
- A loading icon-only button shows the spinner in place of its glyph.

## [0.2.0] - 2026-09-23

Minor release: adds exports and removes none.

### Added
- Data-visualisation set (chart wrappers, legends, stacked bar).
- Chat components: full-height pane, bottom-anchored list, bubbles and composer, plus an assistant bubble token and typing keyframe.
- Navigation and overlays: `SegmentedControl`, Cmd+K `CommandPalette`, phone `BottomNav`, non-modal `Popover` and `NotificationList`.
- `Kbd` and six new icons.

[Unreleased]: https://github.com/AlphaArtrem/figuredout-ui-web/compare/v0.2.3...HEAD
[0.2.3]: https://github.com/AlphaArtrem/figuredout-ui-web/releases/tag/v0.2.3
[0.2.2]: https://github.com/AlphaArtrem/figuredout-ui-web/releases/tag/v0.2.2
[0.2.1]: https://github.com/AlphaArtrem/figuredout-ui-web/releases/tag/v0.2.1
[0.2.0]: https://github.com/AlphaArtrem/figuredout-ui-web/releases/tag/v0.2.0
