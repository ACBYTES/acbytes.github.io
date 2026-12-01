"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { cssVars } from "@/lib/css-vars"

/** Reveals an element once, when it enters the viewport. */
function useRevealOnce<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.visible = ""
        observer.disconnect()
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

interface RevealProps {
  children: ReactNode
  className?: string
  /** Stagger position among siblings. */
  index?: number
}

export function Reveal({ children, className, index = 0 }: RevealProps) {
  const ref = useRevealOnce<HTMLDivElement>()
  return (
    <div ref={ref} className={cn("reveal", className)} style={cssVars({ "--i": index })}>
      {children}
    </div>
  )
}

/** Wraps a headline whose `.word` children rise in sequence. */
export function WordsReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRevealOnce<HTMLSpanElement>()
  return (
    <span ref={ref} className={cn("words-rise block", className)}>
      {children}
    </span>
  )
}
