"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Illustration, type IllustrationKind } from "@/components/shared/illustrations"
import { Reveal } from "@/components/shared/reveal"
import { cn } from "@/lib/utils"

export interface StoryStep {
  title: string
  problem: string
  body: string
  gains: string[]
  /** Concrete examples, shown as a short list. */
  examples?: { title: string; items: string[] }
  proof?: { label: string; href: string }
  illustration: IllustrationKind
}

/** Copy scrolls normally; a sticky panel transforms to match the step in view. */
export function StickyStory({ steps: items }: { steps: StoryStep[] }) {
  const [active, setActive] = useState(0)
  const nodes = useRef<Array<HTMLLIElement | null>>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    )
    nodes.current.forEach((node) => node && observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="mt-16 grid gap-16 lg:mt-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
      <ol className="space-y-20 lg:space-y-0">
        {items.map((step, i) => (
          <li
            key={step.title}
            ref={(node) => {
              nodes.current[i] = node
            }}
            data-index={i}
            className="lg:flex lg:min-h-[78vh] lg:items-center"
          >
            <div
              className={cn(
                "relative transition-opacity duration-500 ease-brand lg:pl-8",
                active === i ? "lg:opacity-100" : "mo:lg:opacity-35 lg:focus-within:opacity-100",
              )}
            >
              <span aria-hidden="true" className="absolute inset-y-1 left-0 hidden w-[3px] overflow-hidden rounded-full bg-rule lg:block">
                <span
                  className={cn(
                    "block size-full origin-top bg-cyan transition-transform duration-700 ease-brand",
                    active === i ? "scale-y-100" : "scale-y-0",
                  )}
                />
              </span>
              <p className="text-lg font-medium text-cyan-ink">{step.problem}</p>
              <h3 className="mt-2 text-display-3 font-semibold text-navy">{step.title}</h3>
              <p className="mt-5 max-w-lg text-lead text-slate">{step.body}</p>
              {step.examples ? (
                <div className="mt-5 text-slate">
                  <p className="font-semibold text-navy">{step.examples.title}</p>
                  <ul className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                    {step.examples.items.map((item) => (
                      <li key={item} className="flex gap-2.5 leading-snug">
                        <span aria-hidden="true" className="mt-[0.4rem] size-2 shrink-0 rounded-full bg-cyan" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <ul className="mt-6 flex flex-wrap gap-2">
                {step.gains.map((gain) => (
                  <li key={gain} className="rounded-full border border-rule bg-white px-4 py-1.5 text-sm font-semibold text-navy">
                    {gain}
                  </li>
                ))}
              </ul>
              {step.proof ? (
                <Link
                  href={step.proof.href}
                  className="group mt-7 inline-flex items-center gap-2 font-semibold text-navy underline decoration-cyan decoration-2 underline-offset-[6px]"
                >
                  {step.proof.label}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 ease-brand group-hover:translate-x-1" />
                </Link>
              ) : null}
              <Reveal className="mt-8 lg:hidden">
                <div className="glow-navy grid min-h-[20rem] place-items-center rounded-panel p-6">
                  <Illustration kind={step.illustration} className="w-full" />
                </div>
              </Reveal>
            </div>
          </li>
        ))}
      </ol>

      <div className="hidden lg:block">
        <div className="sticky top-[12vh] h-[76vh] min-h-[28rem]">
          <div className="glow-navy relative size-full overflow-hidden rounded-panel shadow-float">
            {items.map((step, i) => (
              <div
                key={step.title}
                data-active={active === i}
                className={cn(
                  "absolute inset-0 grid place-items-center p-10 transition-[opacity,transform] duration-700 ease-brand",
                  active === i ? "opacity-100" : active > i ? "-translate-y-10 opacity-0" : "translate-y-10 opacity-0",
                )}
              >
                <Illustration kind={step.illustration} className="w-full [@media(min-width:1280px)_and_(min-height:800px)]:scale-[1.18]" />
              </div>
            ))}
            <div aria-hidden="true" className="absolute bottom-7 left-1/2 flex -translate-x-1/2 gap-2 [@media(max-height:719px)]:hidden">
              {items.map((step, i) => (
                <span
                  key={step.title}
                  className={cn(
                    "h-1.5 rounded-full transition-[width,background-color] duration-500 ease-brand",
                    active === i ? "w-8 bg-cyan" : "w-1.5 bg-white/30",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
