import type { Meta, StoryObj } from "@storybook/react-vite"
import type { ReactNode } from "react"
import { Badge, Button, InfoBanner, Input, MessageBubble, SegmentedControl, StatCardContent, Switch } from "../index"
import { DonutChart, LineChart, ProgressRing, Sparkline } from "../src/charts/index"
import { CheckCircle, Plus, Sparkle } from "../src/icons/index"
import { weeklyData } from "./demo-data"

/* The README hero, drawn from the real components so it cannot drift from them.
 * Hidden from the sidebar (`!dev`); screenshot it at 1280x640 in each theme:
 *   iframe.html?id=internal-readme-hero--hero&viewMode=story&globals=theme:light
 *   iframe.html?id=internal-readme-hero--hero&viewMode=story&globals=theme:dark
 * and save as .github/assets/hero-{light,dark}.png. Text sits left, a collage of
 * components sits right, tilted a little and faded at its edges, as most
 * component-library banners are laid out. */

const meta = {
  title: "Internal/README hero",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen", a11y: { test: "off" } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const TAGS = ["React", "Tailwind preset", "Light + dark", "WCAG AA", "Charts", "Chat", "MIT"]

const series = [
  { key: "accepted", label: "Accepted" },
  { key: "rejected", label: "Rejected" },
]
const spark = weeklyData.map((row) => ({ label: row.week, value: row.accepted }))

/** One surface in the collage: a raised tile with the inset hairline (rule 1). */
function Tile({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl bg-surface p-4 shadow-raised ring-1 ring-inset ring-edge ${className}`}>{children}</div>
}

/* The collage fades into the page on every edge: two linear masks intersected,
 * so a tile cut by the frame dissolves instead of ending in a hard line. */
const collageMask = {
  maskImage:
    "linear-gradient(to right, transparent 0%, black 16%, black 80%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 84%, transparent 100%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, black 16%, black 80%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 84%, transparent 100%)",
  WebkitMaskComposite: "source-in",
} as const

function Collage() {
  return (
    <div className="absolute inset-y-0 right-0 w-[62%] overflow-hidden" style={collageMask} aria-hidden="true">
      <div
        className="absolute left-[6%] top-[-4%] grid w-[920px] grid-cols-3 gap-4"
        style={{ transform: "perspective(1800px) rotateX(10deg) rotateY(-14deg) rotateZ(-4deg) scale(0.8)", transformOrigin: "left top" }}
      >
        <div className="grid content-start gap-4">
          <Tile>
            <StatCardContent title="Events today" value="1,284,940" delta="+12%" tone="success" />
            <div className="mt-3">
              <Sparkline data={spark} />
            </div>
          </Tile>
          <Tile className="grid gap-3">
            <MessageBubble time="18:52">Is the Harbour Road flat still free?</MessageBubble>
            <MessageBubble
              variant="assistant"
              label="Assistant"
              labelIcon={<Sparkle size={12} weight="fill" aria-hidden="true" />}
              time="18:52"
              status="read"
            >
              It is. Shall I book a viewing?
            </MessageBubble>
          </Tile>
          <Tile className="flex items-center justify-around">
            <ProgressRing label="Plan usage" value={320} max={500} caption="of 500" />
            <ProgressRing label="Setup" value={6} max={6} tone="success" icon={<CheckCircle weight="bold" />} />
          </Tile>
          <Tile className="flex flex-wrap gap-2">
            <Badge tone="success" dot>Live</Badge>
            <Badge tone="warning" dot>Degraded</Badge>
            <Badge tone="danger" dot>Failing</Badge>
            <Badge tone="info">Backfill</Badge>
          </Tile>
        </div>

        <div className="grid content-start gap-4 pt-16">
          <Tile>
            <LineChart data={weeklyData} xKey="week" series={series} area highlightIndex={3} />
          </Tile>
          <InfoBanner tone="info" title="Backfill in progress" description="Counts will move until it finishes." />
          <Tile className="grid gap-3">
            <Input defaultValue="prod-analytics" />
            <Switch label="Sync hourly" defaultChecked />
            <div className="flex gap-2">
              <Button size="sm" leadingIcon={<Plus size={14} />}>New sync</Button>
              <Button size="sm" variant="secondary">Cancel</Button>
            </div>
          </Tile>
        </div>

        <div className="grid content-start gap-4 pt-6">
          <Tile>
            <SegmentedControl
              label="Filter"
              size="sm"
              value="all"
              onValueChange={() => {}}
              options={[
                { value: "all", label: "All", count: 47 },
                { value: "you", label: "Needs you", count: 3 },
              ]}
            />
          </Tile>
          <Tile>
            <DonutChart
              entries={[
                { key: "postgres", label: "Postgres", value: 41 },
                { key: "snowflake", label: "Snowflake", value: 26 },
                { key: "segment", label: "Segment", value: 17 },
                { key: "other", label: "Other", value: 16 },
              ]}
            />
          </Tile>
          <Tile>
            <StatCardContent title="Median latency" value="412 ms" description="p95 is 1.9 s" />
          </Tile>
          <Tile>
            <StatCardContent title="Cost this month" value="$4,120" description="Budget $6,000" />
            <div className="mt-3">
              <Sparkline data={spark} />
            </div>
          </Tile>
        </div>
      </div>
    </div>
  )
}

export const Hero: Story = {
  render: () => (
    /* Fixed to the viewport so the story shell's padding and max width do not
     * apply: the screenshot is exactly the 1280x640 frame. */
    <div className="fixed inset-0 z-50 overflow-hidden bg-background text-fg">
      <Collage />
      <div className="absolute inset-y-0 left-0 flex w-[46%] flex-col justify-center gap-6 pl-20 pr-6">
        <p className="m-0 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-fg-subtle">@figuredout/ui-web</p>
        <h1 className="m-0 text-6xl font-semibold leading-[1.02] tracking-tight">FiguredOut UI</h1>
        <p className="m-0 max-w-[26rem] text-xl leading-snug text-fg-muted">
          A tokenised React and Tailwind component library for data-heavy products.
        </p>
        <div className="flex max-w-[28rem] flex-wrap gap-2">
          {TAGS.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </div>
    </div>
  ),
}
