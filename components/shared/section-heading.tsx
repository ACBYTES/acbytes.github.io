import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Reveal, WordsReveal } from "@/components/shared/reveal"
import { SplitWords } from "@/components/shared/split-words"

interface SectionHeadingProps {
  title: string
  accent?: readonly string[]
  children?: ReactNode
  tone?: "dark" | "light"
  as?: "h1" | "h2"
  id?: string
  className?: string
}

export function SectionHeading({
  title,
  accent,
  children,
  tone = "dark",
  as: Heading = "h2",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Heading
        id={id}
        className={cn(
          "font-semibold",
          Heading === "h1" ? "text-display-1" : "text-display-2",
          tone === "dark" ? "text-white" : "text-navy",
        )}
      >
        <WordsReveal>
          <SplitWords text={title} accent={accent} accentClassName={tone === "dark" ? "text-cyan" : "text-cyan-ink"} />
        </WordsReveal>
      </Heading>
      {children ? (
        <Reveal index={2} className={cn("mt-6 max-w-2xl text-lead", tone === "dark" ? "text-haze" : "text-slate")}>
          {children}
        </Reveal>
      ) : null}
    </div>
  )
}
