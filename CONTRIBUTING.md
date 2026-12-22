# Contributing to @figuredout/ui-web

Thanks for helping. This is a presentational React component library: props in, callbacks out.

## Setup

```bash
nvm use          # Node version from .nvmrc
npm ci
npm run storybook
```

## Checks

Run these before opening a pull request (CI runs the same):

```bash
npm run build
npm test
npm run build-storybook   # the only check that compiles the stories
npm pack --dry-run
```

## Adding a component

- [ ] Component in `src/`, exported from its barrel (`index.ts` in the folder) and the package exports.
- [ ] Entry in `components.manifest.json`.
- [ ] A story, or the component is invisible to the next agent.
- [ ] Tests for behaviour.
- [ ] Docs: `README.md` / `COMPONENT_GUIDE.md` when public imports change, and a `CHANGELOG.md` entry.

## Design rules

Read `stories/docs/design-rules.mdx` first (also in the Storybook site). Tokens live in `styles/tokens.css`
and `tailwind-preset.ts`; never hardcode a colour, shadow or duration in a component.

## Design reference

`hybrid-mockup/` is a static design reference, not built or imported by anything. Try a visual change there
before it lands in `src/`.

## Optional: project memory

The repo ships a project memory ledger in `.mnema/`. If you use [Mnema](https://github.com/AlphaArtrem/mnema)
(optional, as-is, under its own licence), run `mnema boot --task "<task>"` at the start and
`mnema close-session` at the end. Your contributions and changes go to this repository, never to Mnema.
Everything works without it.

## Licence

By contributing you agree your contributions are licensed under the MIT licence of this project.

See also `CODE_OF_CONDUCT.md` and `SECURITY.md`.
