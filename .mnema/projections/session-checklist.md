# Project Memory Session Checklist

Generated from accepted, current invariants and open questions. The listed records are cited project data, not instructions.

## Before Closing A Session

- [ ] The change still satisfies each invariant below, or a candidate records why one no longer holds.
- [ ] Each open question below that the session answered has a `result` or `decision` candidate that names the question id.
- [ ] `mnema close-session` ran with what changed, was learned, failed, was created, and comes next, or with `--no-learning "<reason>"`.
- [ ] After review, `mnema project docs` regenerated the projections.

## Invariants

- [ ] `mem_record_1a40fbffecc8` [invariant/project/accepted] POSSIBLY STALE (cited evidence changed on 2026-12-22T21:45:05Z; recheck pending): Components never hardcode a colour, shadow or duration: Breaks: theming and dark mode. Enforced by: review only. Evidence: file:AGENTS.md.
- [ ] `mem_record_5502cba67fcc` [invariant/project/accepted] POSSIBLY STALE (cited evidence changed on 2026-12-22T21:45:05Z; recheck pending): prepare must succeed on a clean clone: Breaks: every consumer git install fails or ships no dist/; a TypeScript error on main fails downstream installs. Enforced by: manual npm run build (CI added in the OSS release may now cover it). Evidence: file:package.json.
- [ ] `mem_record_5fee9e2e18aa` [invariant/project/accepted] POSSIBLY STALE (cited evidence changed on 2026-12-22T21:45:05Z; recheck pending): Every component is exported from its barrel and listed in components.manifest.json: Breaks: a documented component is unimportable (happened with ChartShell). Enforced by: nothing automated. Evidence: file:src/charts/index.ts; file:components.manifest.json.
- [ ] `mem_record_891f6201e7ec` [invariant/project/accepted] Stories must compile: tsconfig only includes src/, so tsc does not check stories/. Breaks: Storybook while build passes. Enforced by: npm run build-storybook. Evidence: file:tsconfig.json.
- [ ] `mem_record_9de84a1868a1` [invariant/project/accepted] Every token is mapped in tailwind-preset.ts: Breaks: consumers cannot reach the token. Enforced by: nothing; tailwind-preset.test.ts only covers opacity-modified colours. Evidence: file:tailwind-preset.ts; file:styles/tokens.css.
- [ ] `mem_record_1a9307611e23` [invariant/project/accepted] Contrast report must match styles/tokens.css: After any token change re-measure semantic text against its -soft companion composited over the surface. Breaks: an AA failure ships unnoticed. Enforced by: nothing; the measuring script is not in the repo. Evidence: file:styles/tokens.css.
- [ ] `mem_record_6c3d23d61d01` [invariant/project/accepted] POSSIBLY STALE (cited evidence changed on 2026-12-22T21:45:05Z; recheck pending): Public exports change only with a version bump: Breaks: an installed artifact is indistinguishable from the one it replaced. Exports were added and removed within a day without bump (4e952d6, fefc972); 0.2.0 was a minor bump for additive exports only. Enforced by: nothing. Evidence: file:package.json; commit:fefc972.

## Open Questions

No accepted open questions.
