import type { ReactNode } from "react"
import { Container } from "@/components/shared/container"
import { SplitWords } from "@/components/shared/split-words"
import { cn } from "@/lib/utils"
import { cssVars } from "@/lib/css-vars"

interface PageHeroProps {
  title: string
  accent?: readonly string[]
  lead?: string
  children?: ReactNode
  className?: string
}

const traces = [
  "M1460 120 H1180 Q1150 120 1150 150 V620",
  "M1460 180 H1240 Q1210 180 1210 210 V620",
  "M1460 240 H1300 Q1270 240 1270 270 V620",
]

/** Interior page opening: staged headline over the circuit texture. */
export function PageHero({ title, accent, lead, children, className }: PageHeroProps) {
  return (
    <section className={cn("glow-navy relative overflow-hidden", className)}>
      <svg viewBox="0 0 1440 600" preserveAspectRatio="xMaxYMid slice" className="pointer-events-none absolute inset-0 hidden size-full md:block" aria-hidden="true">
        {traces.map((d, i) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            fill="none"
            strokeWidth="1.5"
            strokeDasharray="1"
            className="enter-draw stroke-cyan/30"
            style={cssVars({ "--i": i * 3 })}
          />
        ))}
      </svg>
      <Container className="relative pb-20 pt-36 sm:pb-28 sm:pt-44">
        <h1 className="max-w-4xl text-display-1 font-semibold">
          <SplitWords text={title} accent={accent} wordClassName="enter" />
        </h1>
        {lead ? (
          <p className="enter mt-7 max-w-2xl text-lead text-haze" style={cssVars({ "--i": 7 })}>
            {lead}
          </p>
        ) : null}
        {children}
      </Container>
    </section>
  )
}
