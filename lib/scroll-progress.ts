/**
 * Shared scroll-progress controller.
 *
 * Every registered scene gets a `--p` custom property (0 to 1) describing how far the
 * visitor has scrolled through it. CSS does the rest (see `.scrub*` in app/global.css).
 * One passive listener and one requestAnimationFrame loop serve all scenes; the loop
 * sleeps as soon as values settle. Native scrolling is never intercepted.
 */

/** Keep in sync with the `pin` variant (tailwind.config.ts) and app/global.css. */
export const PIN_QUERY = "(min-width: 1024px) and (min-height: 600px)"

/**
 * - `pin`:  progress through the scene's extra height while its child is sticky.
 * - `view`: progress as the element rises from the bottom edge to mid-viewport.
 * - `approach`: like `pin`, but starts while the scene is still rising into view.
 */
export type SceneTrack = "pin" | "view" | "approach"

interface Scene {
  el: HTMLElement
  track: SceneTrack
  current: number | null
}

const SMOOTHING = 0.2
const SETTLED = 0.0004

const scenes = new Set<Scene>()
let frame = 0

const clamp = (n: number) => Math.min(1, Math.max(0, n))

function measure({ el, track }: Scene) {
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight
  if (track === "pin") {
    const travel = rect.height - vh
    return travel > 0 ? clamp(-rect.top / travel) : 1
  }
  if (track === "approach") {
    const lead = vh * 0.8
    return clamp((lead - rect.top) / (lead + Math.max(0, rect.height - vh)))
  }
  const start = vh * 0.92
  const end = vh * 0.5 - rect.height * 0.5
  return clamp((start - rect.top) / Math.max(1, start - Math.min(end, start - 1)))
}

function tick() {
  frame = 0
  let moving = false
  const updates: Array<[Scene, number]> = []

  for (const scene of scenes) {
    const target = measure(scene)
    const { current } = scene
    if (current === target) continue
    const next =
      current === null || Math.abs(target - current) < SETTLED
        ? target
        : current + (target - current) * SMOOTHING
    updates.push([scene, next])
    if (next !== target) moving = true
  }

  for (const [scene, value] of updates) {
    scene.current = value
    scene.el.style.setProperty("--p", value.toFixed(4))
  }

  if (moving) schedule()
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(tick)
}

export function registerScene(el: HTMLElement, track: SceneTrack) {
  const scene: Scene = { el, track, current: null }
  if (scenes.size === 0) {
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
  }
  scenes.add(scene)
  schedule()

  return () => {
    scenes.delete(scene)
    el.style.removeProperty("--p")
    if (scenes.size === 0) {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      cancelAnimationFrame(frame)
      frame = 0
    }
  }
}
