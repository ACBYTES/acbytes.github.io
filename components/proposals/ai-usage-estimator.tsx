"use client"

import { useEffect, useId, useMemo, useState } from "react"
import { ExternalLink } from "lucide-react"
import {
  AI_PRICES_CHECKED,
  MINUTES_PER_VOICE_MESSAGE,
  MODEL_PRICES,
  REQUEST_SIZES,
  SOURCES,
  SPEECH_TO_TEXT,
  TOKENS_PER_SCREENSHOT,
  estimateModel,
  usd,
  voiceMinutes,
  type RequestSize,
  type UsageInputs,
} from "@/lib/proposals/ai-usage"
import { users as formatUsers } from "@/lib/proposals/money"
import { ChoiceGroup, DisclosureButton } from "./proposal-parts"
import { SelfHostingOption } from "./self-hosting-option"

const sizeChoices = (Object.keys(REQUEST_SIZES) as RequestSize[]).map((value) => ({ value, label: REQUEST_SIZES[value].label }))
const percentChoices = (values: number[]) => values.map((v) => ({ value: String(v), label: `${v}%` }))

const fieldClass = "h-11 w-32 rounded-lg border border-rule bg-white px-3 text-navy tabular-nums"

/** Example provider costs for AI model usage. Paid by the client to the provider; not ACBYTES pricing. */
export function AiUsageEstimator({ projectedUsers }: { projectedUsers: number }) {
  const [inputs, setInputs] = useState<UsageInputs>({
    users: projectedUsers,
    requestsPerUser: 20,
    size: "typical",
    screenshotPercent: 20,
    voicePercent: 10,
  })

  // Follow the active-user scenario above unless the number here is changed by hand.
  const [usersEdited, setUsersEdited] = useState(false)
  useEffect(() => {
    if (!usersEdited) setInputs((current) => ({ ...current, users: projectedUsers }))
  }, [projectedUsers, usersEdited])

  const set = <K extends keyof UsageInputs>(key: K, value: UsageInputs[K]) => setInputs((current) => ({ ...current, [key]: value }))
  const estimates = useMemo(() => MODEL_PRICES.map((model) => estimateModel(model, inputs)), [inputs])
  const minutes = voiceMinutes(inputs)
  const requests = inputs.users * inputs.requestsPerUser
  const providers = [...new Set(MODEL_PRICES.map((m) => m.provider))]
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <section aria-labelledby="ai-usage-title" className="mt-10 rounded-2xl border border-rule bg-mist p-6 sm:p-8">
      <h3 id="ai-usage-title" className="text-2xl font-semibold">
        Want to see what AI model usage might cost?
      </h3>
      <p className="mt-3 max-w-3xl text-slate">
        Each question an assistant answers is processed by an AI model from a provider such as Anthropic, OpenAI, Google, DeepSeek or Amazon. The provider bills
        that usage <strong className="text-navy">directly to you, in US dollars</strong>. It is not part of the ACBYTES prices on this page.
      </p>
      <DisclosureButton open={open} controls={panelId} onToggle={() => setOpen((value) => !value)}>
        {open ? "Hide the API cost examples" : "Show example API costs"}
      </DisclosureButton>

      <div id={panelId} hidden={!open}>
      <p className="mt-6 max-w-3xl text-slate">Use the settings to see roughly what different models would cost.</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="flex flex-wrap items-end gap-6">
            <div>
              <label htmlFor="ai-users" className="block text-sm font-semibold">
                People using the assistants
              </label>
              <input
                id="ai-users"
                type="number"
                min={0}
                max={100000}
                step={100}
                value={inputs.users}
                onChange={(e) => {
                  setUsersEdited(true)
                  set("users", Math.max(0, Math.min(100000, Math.round(Number(e.target.value) || 0))))
                }}
                className={`mt-2 ${fieldClass}`}
              />
            </div>
            <div>
              <label htmlFor="ai-requests" className="block text-sm font-semibold">
                Requests per person each month
              </label>
              <input
                id="ai-requests"
                type="number"
                min={0}
                max={2000}
                step={5}
                value={inputs.requestsPerUser}
                onChange={(e) => set("requestsPerUser", Math.max(0, Math.min(2000, Math.round(Number(e.target.value) || 0))))}
                className={`mt-2 ${fieldClass}`}
              />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">Typical request</p>
            <div className="mt-2">
              <ChoiceGroup name="ai-size" legend="Typical request size" value={inputs.size} choices={sizeChoices} onChange={(v) => set("size", v)} />
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <div>
            <p className="text-sm font-semibold">Requests that include a screenshot</p>
            <div className="mt-2">
              <ChoiceGroup
                name="ai-screens"
                legend="Share of requests with a screenshot"
                value={String(inputs.screenshotPercent)}
                choices={percentChoices([0, 10, 20, 50])}
                onChange={(v) => set("screenshotPercent", Number(v))}
              />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">Requests asked by voice</p>
            <div className="mt-2">
              <ChoiceGroup
                name="ai-voice"
                legend="Share of requests asked by voice"
                value={String(inputs.voicePercent)}
                choices={percentChoices([0, 10, 25, 50])}
                onChange={(v) => set("voicePercent", Number(v))}
              />
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-slate" aria-live="polite">
        That is {formatUsers(requests)} requests a month. Each typical request carries about {formatUsers(REQUEST_SIZES[inputs.size].input)} tokens in (the
        question, instructions and relevant training material) and {formatUsers(REQUEST_SIZES[inputs.size].output)} tokens out. A screenshot adds about{" "}
        {formatUsers(TOKENS_PER_SCREENSHOT)}.
      </p>

      <div className="mt-4 overflow-hidden rounded-xl border border-rule bg-white">
        <table className="w-full text-left">
          <caption className="sr-only">Estimated monthly AI model usage cost by model, paid to the provider in US dollars</caption>
          <thead>
            <tr className="border-b border-rule text-sm text-slate">
              <th scope="col" className="px-4 py-3 font-semibold">Model</th>
              <th scope="col" className="hidden px-4 py-3 text-right font-semibold sm:table-cell">Per person / month</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">
                <span className="sm:hidden">Per month</span>
                <span className="hidden sm:inline">Everyone / month</span>
              </th>
            </tr>
          </thead>
          {providers.map((provider) => (
            <tbody key={provider}>
              <tr className="bg-mist">
                <th scope="colgroup" colSpan={3} className="px-3 py-2 text-sm font-semibold text-cyan-ink sm:px-4">
                  {provider}
                </th>
              </tr>
              {estimates
                .filter((e) => e.model.provider === provider)
                .map(({ model, monthly, perUser }) => (
                  <tr key={model.name} className="border-t border-rule">
                    <th scope="row" className="px-3 py-3 font-medium sm:px-4">
                      {model.name}
                      {model.note ? <span className="block text-xs font-normal text-slate">{model.note}</span> : null}
                    </th>
                    <td className="hidden px-4 py-3 text-right tabular-nums sm:table-cell">{usd(perUser)}</td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">
                      {usd(monthly)}
                      <span className="block text-xs font-normal text-slate sm:hidden">{usd(perUser)} per person</span>
                    </td>
                  </tr>
                ))}
            </tbody>
          ))}
        </table>
      </div>

      {minutes > 0 ? (
        <p className="mt-4 text-slate">
          <strong className="text-navy">Voice:</strong> about {formatUsers(Math.round(minutes))} minutes of speech a month (
          {MINUTES_PER_VOICE_MESSAGE * 60} seconds per voice request) are turned into text first, adding{" "}
          {SPEECH_TO_TEXT.map((s, i) => (
            <span key={s.name}>
              {i > 0 ? " or " : ""}
              <strong className="text-navy">{usd(minutes * s.perMinute)}</strong> with {s.name}
            </span>
          ))}
          .
        </p>
      ) : null}

      <div className="mt-8 border-t border-rule pt-4 text-sm text-slate">
        <p>
          Examples only, from each provider&apos;s published standard prices on {AI_PRICES_CHECKED}, without caching or volume discounts that can lower them.
          Providers change their prices, and real costs depend on how the assistants are used. Image token counts differ by provider; these examples count about{" "}
          {formatUsers(TOKENS_PER_SCREENSHOT)} tokens per screenshot for every model that accepts images.
        </p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          <span>Price lists:</span>
          {SOURCES.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-cyan-ink underline underline-offset-2">
              {s.label}
              <ExternalLink aria-hidden="true" className="size-3" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </p>
      </div>
      <SelfHostingOption
        hostedMin={Math.min(...estimates.map((e) => e.monthly))}
        hostedMax={Math.max(...estimates.map((e) => e.monthly))}
      />
      </div>
    </section>
  )
}
