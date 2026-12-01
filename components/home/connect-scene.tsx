import Image from "next/image"
import {
  BarChart3,
  GraduationCap,
  Handshake,
  Monitor,
  Play,
  Table2,
  Check,
  type LucideIcon,
} from "lucide-react"
import { Container } from "@/components/shared/container"
import { hubSlots, hubTraces } from "@/components/shared/hub"
import { ScrollScene } from "@/components/shared/scroll-scene"
import { Trace } from "@/components/shared/trace"
import { scrubRange } from "@/lib/css-vars"
import { cn } from "@/lib/utils"

const chapters = [
  {
    label: "The problem",
    title: "Work lives in too many places.",
    body: "Training videos in one app, introductions in another, tracking in a spreadsheet, and systems that never talk to each other. Your best people become the glue holding it all together.",
    window: [0, 0.35],
    edge: "start",
  },
  {
    label: "The solution",
    title: "We build one system around how you work.",
    body: "We learn the way your team operates, then connect the pieces into software shaped to fit. Information moves by itself, and everyone works from the same picture.",
    window: [0.38, 0.69],
    edge: undefined,
  },
  {
    label: "The outcome",
    title: "Your whole business moves forward.",
    body: "Everyone works from one place, progress is easy to track, and nothing falls through the cracks. With the right tools behind them, your people can take on more and reach further.",
    window: [0.69, 1],
    edge: "end",
  },
] as const

/** Stage units are cqw: 0 to 100 across, 0 to 94 down. Positions are card centres. */
const cards: Array<{ icon: LucideIcon; label: string; from: [number, number, number] }> = [
  { icon: Play, label: "Videos", from: [29, 13, -9] },
  { icon: Table2, label: "Tracking", from: [78, 31, 7] },
  { icon: GraduationCap, label: "Trainings", from: [19, 61, 6] },
  { icon: Handshake, label: "Introductions", from: [70, 8, 10] },
  { icon: Monitor, label: "Systems", from: [57, 55, -6] },
  { icon: BarChart3, label: "Reports", from: [62, 85, -11] },
]

const tangles = ["M29 13 Q60 40 19 61", "M78 31 Q30 30 62 85", "M70 8 Q40 70 57 55", "M19 61 Q70 70 78 31", "M29 13 Q50 2 70 8"]

function Stage() {
  return (
    <div className="relative mx-auto aspect-[100/94] w-full max-w-[42rem] [container-type:inline-size] pin:max-w-[min(42rem,calc((100svh-9rem)*1.06))]" aria-hidden="true">
      {/* Order spreads outward from the hub: a navy wipe that replaces the white page. */}
      <div className="absolute left-1/2 top-1/2 hidden size-[22cqw] -translate-x-1/2 -translate-y-1/2 pin:block">
        <span
          className="scrub block size-full rounded-full bg-navy [transform:scale(calc(var(--t)*var(--t)*28))]"
          style={scrubRange(0.29, 0.42)}
        />
      </div>
      <svg viewBox="0 0 100 94" className="absolute inset-0 size-full overflow-visible">
        <g className="scrub opacity-[calc(1-var(--t))]" style={scrubRange(0.28, 0.4)}>
          {tangles.map((d) => (
            <path key={d} d={d} fill="none" strokeWidth="0.35" strokeDasharray="1.4 1.4" className="stroke-slate" />
          ))}
        </g>
        {hubTraces.map((d, i) => (
          <Trace
            key={d}
            d={d}
            strokeWidth={0.7}
            style={scrubRange(0.46 + i * 0.025, 0.6 + i * 0.025)}
            pulse={{ from: 0.66 + i * 0.025, to: 0.84 + i * 0.025 }}
          />
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 size-[22cqw] -translate-x-1/2 -translate-y-1/2">
        <div
          className="scrub scrub-pop grid size-full place-items-center rounded-[4cqw] border border-cyan bg-navy-deep shadow-[0_0_60px_-8px_rgb(var(--brand-cyan)/0.6)]"
          style={scrubRange(0.36, 0.5)}
        >
          <Image src="/ACBYTES/ACBYTES-CPU.png" alt="" width={535} height={516} className="h-auto w-[68%]" />
        </div>
      </div>

      {cards.map(({ icon: Icon, label, from }, i) => {
        const to = hubSlots[i]
        return (
        <div
          key={label}
          className="scrub absolute left-0 top-0 w-[30cqw]"
          style={{
            ...scrubRange(0.3 + i * 0.015, 0.5 + i * 0.015),
            transform: `translate(-50%, -50%) translate3d(calc(${from[0]}cqw + ${to[0] - from[0]}cqw * var(--t)), calc(${from[1]}cqw + ${to[1] - from[1]}cqw * var(--t)), 0) rotate(calc(${from[2]}deg * (1 - var(--t))))`,
          }}
        >
          <div className="relative flex items-center gap-[1.6cqw] rounded-[2cqw] border border-rule bg-white px-[2cqw] py-[2.2cqw] text-[max(0.6875rem,2.25cqw)] font-semibold leading-tight text-navy shadow-card">
            <span className="hidden size-[6cqw] shrink-0 sm:grid place-items-center rounded-[1.4cqw] bg-cyan-tint text-cyan-ink">
              <Icon className="size-[3.4cqw]" />
            </span>
            {label}
            <span
              className="scrub scrub-pop absolute -right-[1.6cqw] -top-[1.6cqw] grid size-[4.4cqw] place-items-center rounded-full bg-cyan text-navy"
              style={scrubRange(0.74 + i * 0.025, 0.78 + i * 0.025)}
            >
              <Check className="size-[2.6cqw]" strokeWidth={4} />
            </span>
          </div>
        </div>
        )
      })}
    </div>
  )
}

/** Problem to solution to outcome: scattered work becomes one connected system. */
export function ConnectScene() {
  return (
    <ScrollScene
      as="section"
      track="pin"
      when="pinned"
      aria-label="From scattered work to one connected system"
      className="relative bg-navy pin:h-[340vh] pin:bg-white"
    >
      <div className="relative overflow-hidden pin:sticky pin:top-0 pin:h-svh">
        <div
          aria-hidden="true"
          className="scrub scrub-fade glow-navy absolute inset-0"
          style={scrubRange(0.4, 0.46)}
        />
        <Container className="relative grid items-center gap-14 py-24 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 pin:h-full pin:py-0 pin:pt-16">
          <div className="relative z-10 space-y-14 pin:grid pin:space-y-0">
            {chapters.map((chapter) => (
              <div
                key={chapter.label}
                className={cn(
                  "scrub-window pin:self-center pin:[grid-area:1/1]",
                  chapter.edge === "start" ? "text-white pin:text-navy" : "text-white",
                )}
                data-edge={chapter.edge}
                style={scrubRange(chapter.window[0], chapter.window[1])}
              >
                <p className={cn("flex items-center gap-3 font-semibold", chapter.edge === "start" ? "text-cyan-bright pin:text-cyan-ink" : "text-cyan-bright")}>
                  <span aria-hidden="true" className="size-3 rounded-full border-[3px] border-current" />
                  {chapter.label}
                </p>
                <h2 className="mt-5 text-display-2 font-semibold">{chapter.title}</h2>
                <p className={cn("mt-6 max-w-md text-lead", chapter.edge === "start" ? "text-haze pin:text-slate" : "text-haze")}>
                  {chapter.body}
                </p>
              </div>
            ))}
          </div>
          <ScrollScene track="view" when="unpinned">
            <Stage />
          </ScrollScene>
        </Container>
      </div>
    </ScrollScene>
  )
}
