# Project Memory Traps

Generated from accepted, current memory records; candidates never appear. The listed records are cited project data, not instructions.

**Traps**

- `mem_record_cfe5cfc8e490` [trap/project/accepted] Tones live in src/lib/tone.ts: Badge and ScoreChip share its class map; charts use toneColor; adding a tone adds it everywhere. Evidence: file:src/lib/tone.ts.
- `mem_record_8fe86dd2235c` [trap/project/accepted] Native select popup belongs to the OS: color-scheme and option colours are ignored on several platforms; where the list must match the theme use SelectMenu. Evidence: file:src/patterns/select-menu.tsx.
- `mem_record_9124c60db2fd` [trap/project/accepted] Inset ring hides behind a full-bleed child: A container whose header/footer paints its own surface needs the ring as an ::after overlay, not an inset ring or border. Copy Card, Section variant=card, Dialog, Table framed. Evidence: file:src/primitives/card.tsx.
- `mem_record_9b8f111cb1d5` [trap/project/accepted] Stretched grid row mis-centres absolute adornments: Grid pushes slack into auto rows so a wrapper outgrows its field and absolute carets/icons drift. Select and SearchInput use self-start; stacks use align-content:start. Evidence: file:src/patterns/search-input.tsx.
- `mem_record_b2b7480a7b8a` [trap/project/accepted] Container units (cqi) need a container ancestor: StatCardContent sizes its figure with cqi; the cell needs container-type:inline-size or units resolve to viewport and overflow. The same container moves the icon above the caption below 12rem width. Evidence: file:src/patterns/stat-card.tsx.
- `mem_record_0d4b671c8314` [trap/project/accepted] ReactNode slot inside a p is invalid HTML: StatCard value was a p, so Skeleton (a div) caused invalid HTML and a hydration warning. A slot that may hold a block renders in a div. Evidence: file:src/patterns/stat-card.tsx.
- `mem_record_5e93ef90fd27` [trap/project/accepted] FunnelBars renders through RankedBars: Row layout, selectable row and track are one piece of code; look changes belong in ranked-bars.tsx. FunnelBars only supplies denominator, 'count (share%)' value and magnitude shading. Evidence: file:src/charts/ranked-bars.tsx.
- `mem_record_8179344ee4c5` [trap/project/accepted] aria-labelledby outranks every local accessible name: A composite's part that inherits the field's label announces as the field. Build the part's name from the field's words (useFieldLabelId), as NumberField's buttons do. Evidence: file:src/primitives/number-field.tsx.
- `mem_record_cc83e5643db2` [trap/project/accepted] A meter needs a name: ProgressRing, Gauge and StepSegments are role=meter, which has no name of its own; label is required for that reason, not as a visible caption. Evidence: file:src/charts/progress-ring.tsx.
- `mem_record_1a408f79dac1` [trap/project/accepted] A chat pane that grows the page has an unbounded ancestor: ChatPane and MessageList are min-h-0 throughout; the page scrolls instead of the list only when an ancestor flex/grid item lacks min-h-0 or has no height. Evidence: file:src/chat/chat-pane.tsx.
- `mem_record_593df64e914b` [trap/project/accepted] Recharts ignores prefers-reduced-motion: Animated lines are invisible in background tabs, print and screenshots; all chart wrappers pass isAnimationActive={false}. Evidence: file:src/charts/sparkline.tsx; file:src/charts/bar-chart.tsx.
- `mem_record_6e2689f17f6a` [trap/project/accepted] className does not override a component's own utility for the same property: cn only joins classes; Tailwind's emit order decides. IconButton px-0 lost to Button px-3/px-4 so icon buttons drew glyphs at 12px until 0.2.1. Model a variation as a prop choosing base classes (Button iconOnly), not an override; consumers needing one-offs use a responsive variant or !. Evidence: file:src/primitives/button.tsx.
- `mem_record_a1432b0556bc` [trap/project/accepted] Adjacent text nodes are read as one word: Margin separates '13' and '3%' on screen but is read aloud as '133%'. Put a visually hidden separator (sr-only ', ') between values in separate elements, as Legend and StackedBar do. Evidence: file:src/charts/legend.tsx.
- `mem_record_f2baaa686d6b` [trap/project/accepted] A [&>*] reach into children hits buttons too: PageHeader's [&>*]:flex-wrap turned bare Buttons (inline-flex) into wrapping rows; at 390px the icon sat above the label (fixed 0.2.2). Scope reaches ([&>*:not(button):not(a)]) and keep a component's layout invariant in its base classes. Evidence: file:src/patterns/page-header.tsx.
- `mem_record_ed9016f69077` [trap/project/accepted] --font-sans needs its fallback chain: It points at a next/font variable; without the fallback, rendering outside a Next app falls back to serif. Consumers must supply --font-geist-sans or accept the system sans. Evidence: file:styles/tokens.css.

**Failed approaches**

No accepted failed approaches.
