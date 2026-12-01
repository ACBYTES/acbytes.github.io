"use client"

import { useEffect, useRef, type HTMLAttributes } from "react"
import { PIN_QUERY, registerScene, type SceneTrack } from "@/lib/scroll-progress"

interface ScrollSceneProps extends HTMLAttributes<HTMLElement> {
  as?: "section" | "div"
  track: SceneTrack
  /**
   * `always`: track at every size.
   * `pinned`: only where pinned layouts are active; otherwise the scene rests at its end state.
   * `unpinned`: only where pinned layouts are inactive; otherwise it inherits the outer scene.
   */
  when?: "always" | "pinned" | "unpinned"
}

/** Publishes scroll progress to its subtree as the CSS variable `--p`. */
export function ScrollScene({ as: Tag = "div", track, when = "always", ...props }: ScrollSceneProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const pinMedia = window.matchMedia(PIN_QUERY)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let release: (() => void) | undefined

    const sync = () => {
      release?.()
      release = undefined
      el.style.removeProperty("--p")
      if (reduced.matches) return
      const active = when === "always" || (when === "pinned") === pinMedia.matches
      if (active) release = registerScene(el, track)
      else if (when === "pinned") el.style.setProperty("--p", "1")
    }

    sync()
    pinMedia.addEventListener("change", sync)
    reduced.addEventListener("change", sync)
    return () => {
      release?.()
      pinMedia.removeEventListener("change", sync)
      reduced.removeEventListener("change", sync)
    }
  }, [track, when])

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node
      }}
      {...props}
    />
  )
}
