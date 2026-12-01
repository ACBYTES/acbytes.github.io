import type { CSSProperties } from "react"

/** Typed helper for passing CSS custom properties through `style`. */
export function cssVars(vars: Record<`--${string}`, string | number>): CSSProperties {
  return vars as CSSProperties
}

/** The slice of a scene's scroll progress an element responds to. */
export function scrubRange(from: number, to: number): CSSProperties {
  return cssVars({ "--from": from, "--to": to })
}
