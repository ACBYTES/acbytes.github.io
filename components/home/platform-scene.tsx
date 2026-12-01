import Image from "next/image"
import {
  BookOpen,
  Bot,
  BriefcaseBusiness,
  ChartNoAxesColumn,
  FolderOpen,
  GitBranch,
  Handshake,
  ListChecks,
  Target,
  TrendingUp,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react"
import { Container } from "@/components/shared/container"
import { CtaLink } from "@/components/shared/cta-link"
import { ScrollScene } from "@/components/shared/scroll-scene"
import { scrubRange } from "@/lib/css-vars"

const points = [
  {
    title: "Everything brought together",
    body: "Videos, trainings, introductions, documents and tools, behind one login.",
  },
  {
    title: "Greater accessibility",
    body: "Each person reaches what they need without having to ask around.",
  },
  {
    title: "Automations that do the work",
    body: "Procedures run by themselves and hand the result to the right person.",
  },
  {
    title: "Tools that enhance your team",
    body: "Faster work, quick answers and a clear next step for everyone.",
  },
  {
    title: "Tracking in one view",
    body: "Goals, milestones and results, visible as they happen.",
  },
  {
    title: "Built for your people",
    body: "A platform for any of these groups, or one that brings them together.",
  },
]

const modules: Array<{ icon: LucideIcon; label: string }> = [
  { icon: BookOpen, label: "Trainings" },
  { icon: Handshake, label: "Introductions" },
  { icon: FolderOpen, label: "Documents" },
  { icon: GitBranch, label: "Automations" },
  { icon: ListChecks, label: "Approvals" },
  { icon: Bot, label: "AI answers" },
  { icon: TrendingUp, label: "Progress" },
  { icon: Target, label: "Goals" },
  { icon: ChartNoAxesColumn, label: "Reports" },
]

const audiences: Array<{ icon: LucideIcon; label: string }> = [
  { icon: UserRound, label: "Clients" },
  { icon: BriefcaseBusiness, label: "Employees" },
  { icon: Users, label: "Team members" },
]

function PlatformWindow() {
  return (
    <div
      aria-hidden="true"
      className="glow-navy mx-auto w-full max-w-2xl rounded-panel p-5 shadow-float sm:p-7 pin:max-w-[min(42rem,calc((100svh-9rem)*0.94))]"
    >
      <div className="flex items-center justify-between gap-4">
        <Image src="/ACBYTES/ACBYTES-CPU.png" alt="" width={535} height={516} className="h-auto w-9 sm:w-11" />
        <p className="text-xs font-semibold text-haze sm:text-sm">Your platform</p>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:mt-5 sm:gap-3">
        {modules.map(({ icon: Icon, label }, i) => (
          <div key={label} className="relative aspect-[1/0.66] overflow-hidden rounded-xl border border-dashed border-white/20">
            <div
              className="scrub scrub-pop absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-white text-navy sm:gap-2"
              style={scrubRange(0.05 + i * 0.075, 0.13 + i * 0.075)}
            >
              <span className="grid size-7 place-items-center rounded-lg bg-cyan-tint text-cyan-ink sm:size-9">
                <Icon className="size-4 sm:size-5" />
              </span>
              <span className="text-[0.6875rem] font-semibold sm:text-sm">{label}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="relative mt-5 grid grid-cols-3 gap-2.5 border-t border-cyan/50 pt-5 sm:gap-3">
        {audiences.map(({ icon: Icon, label }, i) => (
          <span
            key={label}
            className="scrub scrub-pop flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-cyan px-1 py-2.5 text-[0.6875rem] font-bold text-navy sm:gap-2 sm:text-sm"
            style={scrubRange(0.78 + i * 0.05, 0.86 + i * 0.05)}
          >
            <Icon className="hidden size-4 shrink-0 sm:block [@media(max-height:719px)]:hidden" />
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

/** A platform assembles itself, one capability at a time. */
export function PlatformScene() {
  return (
    <ScrollScene
      as="section"
      track="pin"
      when="pinned"
      aria-labelledby="platforms-title"
      className="relative z-10 -mt-[3vw] rounded-t-panel bg-white text-navy pin:h-[320vh]"
    >
      <div id="platforms" className="overflow-hidden pin:sticky pin:top-0 pin:h-svh">
        <Container className="grid items-center gap-14 py-24 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 pin:h-full pin:py-0 pin:pt-20">
          <div>
            <h2 id="platforms-title" className="text-display-2 font-semibold">
              One platform. <span className="text-cyan-ink">Everyone together.</span>
            </h2>
            <p className="mt-4 max-w-lg text-lead text-slate">
              For your clients, your employees, your team members, or all of them at once.
            </p>
            <ScrollScene track="view" when="unpinned" className="mt-8 pin:mt-[min(3.5vh,2rem)]">
              <ol className="pin:grid pin:grid-cols-2 pin:gap-x-6 pin:gap-y-[min(2.6vh,1.75rem)]">
                {points.map((point, i) => (
                  <li key={point.title} className="relative py-4 pl-6 pin:py-0.5 pin:pl-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[3px] overflow-hidden bg-rule">
                      <span className="scrub scrub-y block size-full bg-cyan" style={scrubRange(0.05 + i * 0.15, 0.2 + i * 0.15)} />
                    </span>
                    <h3 className="text-xl font-semibold leading-snug pin:text-lg pin:leading-snug">{point.title}</h3>
                    <p className="mt-1.5 max-w-md leading-relaxed text-slate pin:mt-1 pin:text-[0.9375rem] pin:leading-snug">{point.body}</p>
                  </li>
                ))}
              </ol>
            </ScrollScene>
            <CtaLink
              href="/projects/attarteam/"
              label="See a platform at work"
              variant="navy"
              className="mt-8 pin:mt-[min(3.5vh,2rem)] [@media(min-width:1024px)_and_(max-height:719px)]:hidden"
            />
          </div>
          <ScrollScene track="view" when="unpinned">
            <PlatformWindow />
          </ScrollScene>
        </Container>
      </div>
    </ScrollScene>
  )
}
