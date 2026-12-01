import type { SVGProps } from "react"
import { cn } from "@/lib/utils"

type TraceProps = SVGProps<SVGPathElement> & {
  /** Include a highlight that travels the path with scroll. */
  pulse?: { from: number; to: number }
}

/** A circuit trace in the logo's visual language. Drawn by `.scrub-draw`. */
export function Trace({ d, className, style, pulse, ...props }: TraceProps) {
  return (
    <>
      <path
        d={d}
        pathLength={1}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("scrub scrub-draw stroke-cyan", className)}
        style={style}
        {...props}
      />
      {pulse ? (
        <path
          d={d}
          pathLength={1}
          fill="none"
          strokeLinecap="round"
          className="scrub scrub-pulse stroke-white"
          style={{ ["--from" as string]: pulse.from, ["--to" as string]: pulse.to }}
          strokeWidth={props.strokeWidth}
        />
      ) : null}
    </>
  )
}
