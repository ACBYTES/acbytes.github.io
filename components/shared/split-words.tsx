import { Fragment, type CSSProperties } from "react"
import { cn } from "@/lib/utils"
import { cssVars } from "@/lib/css-vars"

interface SplitWordsProps {
  text: string
  /** Words rendered in the accent treatment (matched without punctuation). */
  accent?: readonly string[]
  accentClassName?: string
  wordClassName?: string
  /** Offset for stagger when several runs share one sequence. */
  startIndex?: number
  wordStyle?: (index: number, total: number) => CSSProperties
}

/** Splits copy into word spans while keeping the text contiguous for assistive tech. */
export function SplitWords({
  text,
  accent = [],
  accentClassName = "text-cyan",
  wordClassName,
  startIndex = 0,
  wordStyle,
}: SplitWordsProps) {
  const words = text.split(" ")
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span
            className={cn("word", wordClassName, accent.includes(word.replace(/[.,?!]/g, "")) && accentClassName)}
            style={{ ...cssVars({ "--i": startIndex + i }), ...wordStyle?.(i, words.length) }}
          >
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  )
}
