import { ChartNoAxesColumn, FileCheck, GraduationCap, LayoutDashboard, Play, Settings2, Users, type LucideIcon } from "lucide-react"
import { Container } from "@/components/shared/container"
import { hubSlots, hubTraces } from "@/components/shared/hub"
import { ScrollScene } from "@/components/shared/scroll-scene"
import { Trace } from "@/components/shared/trace"
import { scrubRange } from "@/lib/css-vars"
import type { ProjectEcosystem } from "@/utils/project-data"

const icons: Record<string, LucideIcon> = {
  training: GraduationCap,
  video: Play,
  leadership: Users,
  growth: ChartNoAxesColumn,
  forms: FileCheck,
  admin: Settings2,
}

/** A single portal expands into everything the organization runs on. Representative, not a screenshot. */
export function EcosystemScene({ ecosystem }: { ecosystem: ProjectEcosystem }) {
  return (
    <ScrollScene as="section" track="pin" when="pinned" aria-labelledby="ecosystem-title" className="relative bg-navy pin:h-[260vh]">
      <div className="glow-navy overflow-hidden pin:sticky pin:top-0 pin:h-svh">
        <Container className="grid items-center gap-14 py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 pin:h-full pin:py-0 pin:pt-16">
          <div>
            <h2 id="ecosystem-title" className="text-display-2 font-semibold">
              {ecosystem.title}
            </h2>
            <p className="mt-6 max-w-md text-lead text-haze">{ecosystem.body}</p>
          </div>
          <ScrollScene track="view" when="unpinned">
            <div
              aria-hidden="true"
              className="relative mx-auto aspect-[100/94] w-full max-w-[42rem] [container-type:inline-size] pin:max-w-[min(42rem,calc((100svh-9rem)*1.06))]"
            >
              <svg viewBox="0 0 100 94" className="absolute inset-0 size-full overflow-visible">
                {hubTraces.map((d, i) => (
                  <Trace
                    key={d}
                    d={d}
                    strokeWidth={0.7}
                    style={scrubRange(0.28 + i * 0.04, 0.46 + i * 0.04)}
                    pulse={{ from: 0.6 + i * 0.03, to: 0.85 + i * 0.03 }}
                  />
                ))}
              </svg>
              <div className="absolute left-1/2 top-1/2 z-10 size-[22cqw] -translate-x-1/2 -translate-y-1/2">
                <div
                  className="scrub flex size-full flex-col items-center justify-center gap-[1.4cqw] rounded-[4cqw] border border-cyan bg-navy-deep text-center shadow-[0_0_60px_-8px_rgb(var(--brand-cyan)/0.6)] [transform:scale(calc(1.9-0.9*var(--t)))]"
                  style={scrubRange(0.06, 0.28)}
                >
                  <LayoutDashboard className="size-[7cqw] text-cyan" />
                  <span className="text-[max(0.625rem,2.1cqw)] font-semibold leading-tight">Member portal</span>
                </div>
              </div>
              {ecosystem.modules.map(({ icon, label }, i) => {
                const Icon = icons[icon] ?? LayoutDashboard
                const [x, y] = hubSlots[i]
                return (
                  <div
                    key={label}
                    className="scrub absolute left-0 top-0 w-[30cqw] opacity-[calc(var(--t)*3)]"
                    style={{
                      ...scrubRange(0.12 + i * 0.04, 0.34 + i * 0.04),
                      transform: `translate(-50%, -50%) translate3d(calc(50cqw + ${x - 50}cqw * var(--t)), calc(47cqw + ${y - 47}cqw * var(--t)), 0) scale(calc(0.5 + 0.5 * var(--t)))`,
                    }}
                  >
                    <div className="flex items-center gap-[1.6cqw] rounded-[2cqw] bg-white px-[2cqw] py-[2.2cqw] text-[max(0.6875rem,2.15cqw)] font-semibold leading-tight text-navy shadow-card">
                      <span className="hidden size-[6cqw] shrink-0 place-items-center rounded-[1.4cqw] bg-cyan-tint text-cyan-ink sm:grid">
                        <Icon className="size-[3.4cqw]" />
                      </span>
                      {label}
                    </div>
                  </div>
                )
              })}
            </div>
          </ScrollScene>
        </Container>
      </div>
    </ScrollScene>
  )
}
