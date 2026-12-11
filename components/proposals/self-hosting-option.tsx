"use client"

import { useId, useState } from "react"
import { ExternalLink, Server } from "lucide-react"
import { HARDWARE_PRICES_CHECKED, HARDWARE_TIERS, USD_TO_CAD, caRange, tierTotal } from "@/lib/proposals/self-hosting"
import { usd } from "@/lib/proposals/ai-usage"
import { DisclosureButton } from "./proposal-parts"

/** Owning the hardware instead: what it takes, approximate Canadian prices, where to buy. */
export function SelfHostingOption({ hostedMin, hostedMax }: { hostedMin: number; hostedMax: number }) {
  const oneGpu = tierTotal(HARDWARE_TIERS[0])
  const [open, setOpen] = useState(false)
  const panelId = useId()
  return (
    <div className="mt-8 border-t border-rule pt-8">
      <h4 className="flex items-center gap-2 text-xl font-semibold">
        <Server aria-hidden="true" className="size-5 text-cyan-ink" /> Prefer to run AI on your own hardware?
      </h4>
      <p className="mt-3 max-w-3xl rounded-xl border border-cyan bg-cyan-tint px-4 py-3 font-medium">
        Running AI on your own hardware is not recommended for an organization of your size and usage. At your current settings, hosted AI costs about{" "}
        {usd(hostedMin)} to {usd(hostedMax)} a month, while even the smallest suitable server costs about {caRange(oneGpu.min, oneGpu.max, true)} up front, before
        electricity, maintenance and staff time.
      </p>
      <DisclosureButton open={open} controls={panelId} onToggle={() => setOpen((value) => !value)}>
        {open ? "Hide the hardware options" : "Show the hardware options anyway"}
      </DisclosureButton>

      <div id={panelId} hidden={!open}>
      <p className="mt-6 max-w-3xl text-slate">
        Instead of paying a provider per request, you can buy a server and run an AI model yourself. Keep in mind:
      </p>
      <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-slate">
        <li>
          <strong className="text-navy">Only open models can run on your own hardware.</strong> Claude, GPT and Gemini are available only as hosted services. Open
          models are capable, but the ones that fit on a single server are generally less capable than the best hosted models.
        </li>
      </ul>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {HARDWARE_TIERS.map((tier) => {
          const total = tierTotal(tier)
          return (
            <article key={tier.id} className="flex flex-col rounded-2xl border border-rule bg-white p-5 sm:p-6">
              <h5 className="text-lg font-semibold">{tier.name}</h5>
              <p className="mt-1 text-sm text-slate">{tier.summary}</p>
              <p className="mt-4 text-display-3 font-semibold leading-tight">{caRange(total.min, total.max, true)}</p>
              <p className="text-sm text-slate">hardware, approximate, before tax</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div>
                  <dt className="font-semibold">Runs</dt>
                  <dd className="text-slate">{tier.runs}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Capacity</dt>
                  <dd className="text-slate">{tier.capacity}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Electricity</dt>
                  <dd className="text-slate">
                    {caRange(tier.power.min, tier.power.max)} a month ({tier.power.note})
                  </dd>
                </div>
              </dl>
              <details className="mt-4 border-t border-rule pt-3">
                <summary className="cursor-pointer text-sm font-semibold">Parts and where to buy</summary>
                <ul className="mt-3 space-y-3 text-sm">
                  {tier.parts.map((part) => (
                    <li key={part.name}>
                      <p className="font-medium">{part.name}</p>
                      <p className="flex flex-wrap items-center gap-x-3 text-slate">
                        <span className="tabular-nums">
                          {caRange(part.min, part.max)}
                          {part.estimate ? " (estimate)" : ""}
                        </span>
                        <a href={part.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-cyan-ink underline underline-offset-2">
                          {part.link.label}
                          <ExternalLink aria-hidden="true" className="size-3" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </p>
                    </li>
                  ))}
                </ul>
              </details>
              {tier.notes.map((note) => (
                <p key={note} className="mt-3 text-xs text-slate">
                  {note}
                </p>
              ))}
            </article>
          )
        })}
      </div>

      <p className="mt-5 text-sm text-slate">
        Approximate Canadian retail prices on {HARDWARE_PRICES_CHECKED}, before tax. Graphics card and memory prices are unusually volatile right now because of a
        global memory shortage. US-dollar prices are converted at about {USD_TO_CAD.toFixed(2)}. Not included: setup, the operating system and AI serving software,
        security updates, monitoring, staff time, and replacing hardware after roughly three to five years. Confirm any configuration with a hardware specialist
        before buying.
      </p>
      </div>
    </div>
  )
}
