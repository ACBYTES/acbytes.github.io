"use client"

import type { ReactNode } from "react"
import { Check, ChevronDown } from "lucide-react"
import { Container } from "@/components/shared/container"
import { cn } from "@/lib/utils"

export function ProposalSection({
  id,
  step,
  title,
  intro,
  tone = "white",
  visual,
  children,
}: {
  id: string
  step: number
  title: string
  intro?: ReactNode
  tone?: "white" | "mist"
  /** An explanatory scene beside the heading. */
  visual?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-24 py-16 text-navy sm:py-20", tone === "mist" ? "bg-mist" : "bg-white")}>
      <Container>
        <div className={cn(visual && "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:items-center lg:gap-14")}>
          <div className="max-w-3xl">
            <p className="font-semibold text-cyan-ink">Step {step}</p>
            <h2 id={`${id}-title`} className="mt-2 text-display-3 font-semibold">
              {title}
            </h2>
            {intro ? <div className="mt-4 text-lead text-slate">{intro}</div> : null}
          </div>
          {visual ? <div className="max-w-md lg:max-w-none">{visual}</div> : null}
        </div>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  )
}

/** A standard price struck through next to the client's price. */
export function Discounted({ standard, yours, suffix, large }: { standard?: string; yours: string; suffix?: string; large?: boolean }) {
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      {standard ? (
        <s className="text-slate">
          <span className="sr-only">Standard price </span>
          {standard}
        </s>
      ) : null}
      <span className={cn("font-semibold", large ? "text-display-3" : "text-xl")}>
        {standard ? <span className="sr-only">Your price </span> : null}
        {yours}
      </span>
      {suffix ? <span className="text-slate">{suffix}</span> : null}
    </span>
  )
}

export function SavingsBadge({ children }: { children: ReactNode }) {
  return <p className="inline-flex rounded-lg bg-cyan px-3 py-1.5 text-sm font-bold text-navy">{children}</p>
}

export interface Choice<T extends string> {
  value: T
  label: string
}

/** Native radio buttons styled as a segmented control. */
export function ChoiceGroup<T extends string>({
  name,
  legend,
  value,
  choices,
  onChange,
  tone = "light",
}: {
  name: string
  legend: string
  value: T
  choices: Choice<T>[]
  onChange: (value: T) => void
  /** "dark" when the group sits on a navy surface. */
  tone?: "light" | "dark"
}) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {choices.map((choice) => (
          <label key={choice.value} className="relative">
            <input
              type="radio"
              name={name}
              value={choice.value}
              checked={value === choice.value}
              onChange={() => onChange(choice.value)}
              className="peer sr-only"
            />
            <span
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan",
                tone === "dark"
                  ? "border-white/40 bg-transparent text-white hover:border-white peer-checked:border-cyan peer-checked:bg-cyan peer-checked:text-navy"
                  : "border-rule bg-white text-navy hover:border-navy peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white",
              )}
            >
              {choice.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** An add/remove card for a project, with an optional monthly license. */
export function ToggleCard({
  title,
  summary,
  price,
  monthly,
  selected,
  onToggle,
  children,
}: {
  title: string
  summary: string
  price: string
  monthly?: string
  selected: boolean
  onToggle: () => void
  children?: ReactNode
}) {
  return (
    <article className={cn("flex flex-col rounded-2xl border-2 bg-white p-6 transition-colors sm:p-7", selected ? "border-cyan" : "border-rule")}>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-slate">{summary}</p>
      {children}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xl font-semibold">
          {price} <span className="text-base font-normal text-slate">upfront</span>
          {monthly ? (
            <>
              {" + "}
              {monthly}
              <span className="text-base font-normal text-slate">/month</span>
            </>
          ) : null}
        </p>
        <button
          type="button"
          aria-pressed={selected}
          onClick={onToggle}
          className={cn(
            "inline-flex h-11 items-center gap-2 rounded-lg px-5 font-semibold transition-colors",
            selected ? "bg-cyan text-navy hover:bg-cyan-bright" : "border border-navy text-navy hover:bg-navy hover:text-white",
          )}
        >
          {selected ? <Check aria-hidden="true" className="size-4" /> : null}
          {selected ? "Added" : "Add"}
          <span className="sr-only"> {title}</span>
        </button>
      </div>
    </article>
  )
}

export function Row({ label, value, strong }: { label: ReactNode; value: ReactNode; strong?: boolean }) {
  return (
    <div className={cn("flex items-baseline justify-between gap-6 border-t border-rule py-3", strong && "font-semibold")}>
      <dt>{label}</dt>
      <dd className="text-right tabular-nums">{value}</dd>
    </div>
  )
}

/** Button that shows or hides an optional panel (pair it with `hidden={!open}` on the panel). */
export function DisclosureButton({ open, controls, onToggle, children }: { open: boolean; controls: string; onToggle: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      onClick={onToggle}
      className="mt-4 inline-flex items-center gap-2 rounded-lg border border-navy px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
    >
      {children}
      <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
    </button>
  )
}
