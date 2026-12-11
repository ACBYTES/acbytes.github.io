"use client"

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react"
import { CalendarClock, Copy, Info, Link2, RotateCcw, Share2, Sparkles, Upload } from "lucide-react"
import { Container } from "@/components/shared/container"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { money, users } from "@/lib/proposals/money"
import { commitmentLabel, defaultSelection, quoteMaintenance, quoteProposal } from "@/lib/proposals/pricing"
import { decodeErrorMessage, decodeSelection, encodeSelection, shareUrl, storageKey } from "@/lib/proposals/selection-code"
import { summaryText } from "@/lib/proposals/summary-text"
import type { AiModuleId, LicensingModel, ProposalConfig, ProposalSelection } from "@/lib/proposals/types"
import { cn } from "@/lib/utils"
import { AiUsageEstimator } from "./ai-usage-estimator"
import { ChoiceGroup, Discounted, ProposalSection, Row, SavingsBadge, ToggleCard } from "./proposal-parts"
import { AiVisual, MigrationVisual, ProjectsVisual, TodayVisual, UsersVisual } from "./proposal-visuals"

const modelChoices = [
  { value: "none", label: "Not included" },
  { value: "subscription", label: "Include" },
] as const satisfies ReadonlyArray<{ value: LicensingModel; label: string }>

const AI_IDS: AiModuleId[] = ["navigationAssistant", "businessKnowledgeAssistant"]

function months(from: number, to: number | null) {
  if (to === null) return `Month ${from} on`
  return from === to ? `Month ${from}` : `Months ${from} to ${to}`
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export function ProposalExperience({ config }: { config: ProposalConfig }) {
  const [selection, setSelection] = useState<ProposalSelection>(() => defaultSelection(config))
  const [ready, setReady] = useState(false)
  const [status, setStatus] = useState<{ tone: "ok" | "error"; text: string } | null>(null)
  const [suitePromptOpen, setSuitePromptOpen] = useState(false)
  const [importValue, setImportValue] = useState("")
  const suitePromptShown = useRef(false)

  const quote = useMemo(() => quoteProposal(config, selection), [config, selection])
  // The slider's growth scenario. An illustration only: totals always start from today's subscription.
  const scenario = useMemo(() => quoteMaintenance(config, selection.projectedActiveUsers), [config, selection.projectedActiveUsers])
  const code = useMemo(() => encodeSelection(selection), [selection])

  // Restore: a shared link first, then this browser's saved choices, then the defaults.
  useEffect(() => {
    const fromLink = window.location.hash.includes("selection=") ? decodeSelection(window.location.hash, config) : null
    if (fromLink?.ok) {
      setSelection(fromLink.selection)
      setStatus({ tone: "ok", text: "Choices restored from the shared link." })
    } else {
      if (fromLink && !fromLink.ok) setStatus({ tone: "error", text: `The shared link couldn't be used. ${decodeErrorMessage[fromLink.error]}` })
      try {
        const saved = window.localStorage.getItem(storageKey(config))
        const restored = saved ? decodeSelection(saved, config) : null
        if (restored?.ok) setSelection(restored.selection)
      } catch {
        // Storage can be unavailable (private browsing); the page still works.
      }
    }
    setReady(true)
  }, [config])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(storageKey(config), code)
    } catch {
      // Not saved; nothing else depends on it.
    }
  }, [code, config, ready])

  const update = useCallback((change: (draft: ProposalSelection) => void) => {
    setSelection((current) => {
      const next: ProposalSelection = structuredClone(current)
      change(next)
      return next
    })
  }, [])

  const chooseModule = (id: AiModuleId, model: LicensingModel) => {
    const other = selection.ai[AI_IDS.find((x) => x !== id)!]
    update((d) => {
      d.ai[id] = model
    })
    if (model !== "none" && other === "none" && !suitePromptShown.current) {
      suitePromptShown.current = true
      setSuitePromptOpen(true)
    }
  }

  const chooseSuite = (model: LicensingModel) => {
    suitePromptShown.current = true
    update((d) => {
      d.ai.navigationAssistant = model
      d.ai.businessKnowledgeAssistant = model
    })
  }

  const announce = (ok: boolean, success: string, failure: string) => setStatus({ tone: ok ? "ok" : "error", text: ok ? success : failure })

  const onCopyCode = async () => announce(await copyText(code), "Selection code copied. Paste it into an email or message to ACBYTES.", "Copying didn't work here. Select the code below and copy it yourself.")

  const onShare = async () => {
    const url = shareUrl(window.location.href, selection)
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `ACBYTES proposal for ${config.clientName}`, url })
        setStatus({ tone: "ok", text: "Link shared." })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return
      }
    }
    announce(await copyText(url), "Link copied. Anyone who opens it sees these choices.", "Copying didn't work here. Copy the selection code below instead.")
  }

  const onCopySummary = async () =>
    announce(await copyText(summaryText(config, selection, quote)), "Summary copied, ready to paste into a message.", "Copying didn't work here. Please try again.")

  const onImport = (event: FormEvent) => {
    event.preventDefault()
    const result = decodeSelection(importValue, config)
    if (result.ok) {
      setSelection(result.selection)
      setImportValue("")
      setStatus({ tone: "ok", text: "Choices restored. All prices were recalculated." })
    } else setStatus({ tone: "error", text: decodeErrorMessage[result.error] })
  }

  const onReset = () => {
    setSelection(defaultSelection(config))
    try {
      window.localStorage.removeItem(storageKey(config))
    } catch {}
    if (window.location.hash) history.replaceState(null, "", window.location.pathname)
    suitePromptShown.current = false
    setStatus({ tone: "ok", text: "Your choices were cleared." })
  }

  const { maintenance: today, migrations, ai } = quote
  const addedMonthly = quote.liveMonthly - quote.platformMonthly
  const suite = ai.suite
  const halfOf = (monthly: number) => (monthly * config.ai.developmentBillingPercent) / 100
  const modules = config.ai.modules
  const userStops = Array.from(
    { length: (config.activeUsers.max - config.activeUsers.min) / config.activeUsers.step + 1 },
    (_, i) => config.activeUsers.min + i * config.activeUsers.step,
  )

  return (
    <>
      {/* 2. Today */}
      <ProposalSection
        id="today"
        step={1}
        title="Your subscription today"
        visual={<TodayVisual />}
        intro="Your monthly subscription covers two separate things: running and supporting your platform, and the license for the ACBYTES administration software your team uses."
      >
        <div className="grid gap-4 md:grid-cols-[1fr_1fr_1.2fr]">
          <div className="rounded-2xl border border-rule p-6">
            <p className="text-slate">Platform maintenance and support</p>
            <p className="mt-2 text-display-3 font-semibold">{money(config.current.maintenance)}</p>
            <p className="text-slate">a month</p>
          </div>
          <div className="rounded-2xl border border-rule p-6">
            <p className="text-slate">Administration software license</p>
            <p className="mt-2 text-display-3 font-semibold">{money(config.current.adminSuite)}</p>
            <p className="text-slate">a month</p>
          </div>
          <div className="rounded-2xl bg-navy p-6 text-white">
            <p className="text-haze">Today, with about {users(config.current.activeUsers)} active users</p>
            <p className="mt-2 text-display-3 font-semibold">{money(config.current.maintenance + config.current.adminSuite)} a month</p>
            <p className="text-sm text-haze">{config.beforeTaxLabel}</p>
            <p className="mt-3 text-haze">
              Standard maintenance for {users(config.current.activeUsers)} users is <s>{money(today.standard)}</s>. You pay{" "}
              {money(today.yours)}.
            </p>
            <p className="mt-4 inline-flex rounded-lg bg-cyan px-3 py-1.5 font-bold text-navy">
              You save {money(today.discount)} a month ({today.discountPercent}% off)
            </p>
          </div>
        </div>
      </ProposalSection>

      {/* 3. Active users */}
      <ProposalSection
        id="active-users"
        step={2}
        title="How pricing grows with active users"
        tone="mist"
        visual={
          <UsersVisual
            stops={userStops}
            selected={selection.projectedActiveUsers}
            caption={`Each ${users(config.activeUsers.step)} active users adds one step. Today you have about ${users(config.current.activeUsers)}, so this is a look ahead, not a charge.`}
          />
        }
        intro={`Maintenance grows predictably with your organization: each 2,000 active users adds ${money(config.maintenance.client.minimum)}. Your first 2,000 users stay at ${money(config.maintenance.client.minimum)}, the minimum, until you reach ${users(config.maintenance.client.holdUntilUsers)}.`}
      >
        <p className="mb-6 flex gap-3 rounded-xl border border-cyan bg-cyan-tint px-5 py-4 font-medium">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cyan-ink" />
          <span>
            For illustration only. It shows what to expect as you grow and isn&apos;t part of your total. Everything you add in the next steps is added to your
            current {money(quote.platformMonthly)} a month.
          </span>
        </p>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <div className="rounded-2xl bg-white p-6 shadow-card sm:p-8">
            <label htmlFor="active-users-range" className="font-semibold">
              Explore growth: <span className="text-cyan-ink">{users(selection.projectedActiveUsers)} active users</span>
            </label>
            <p className="mt-1 text-sm text-slate">A scenario only. Today you have about {users(config.current.activeUsers)}.</p>
            <input
              id="active-users-range"
              type="range"
              min={config.activeUsers.min}
              max={config.activeUsers.max}
              step={config.activeUsers.step}
              value={selection.projectedActiveUsers}
              aria-valuetext={`${users(selection.projectedActiveUsers)} active users`}
              onChange={(e) => update((d) => void (d.projectedActiveUsers = Number(e.target.value)))}
              className="mt-6 w-full accent-cyan-ink"
            />
            <div aria-hidden="true" className="mt-2 flex justify-between text-sm text-slate">
              {Array.from({ length: (config.activeUsers.max - config.activeUsers.min) / config.activeUsers.step + 1 }, (_, i) => (
                <span key={i}>{users(config.activeUsers.min + i * config.activeUsers.step)}</span>
              ))}
            </div>
            <details className="group mt-8 border-t border-rule pt-4">
              <summary className="cursor-pointer font-semibold text-navy">How active users are measured</summary>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate">
                {config.measurement.map((line) => (
                  <li key={line}>{line}</li>
                ))}
                <li>
                  From the {users(config.maintenance.client.holdUntilUsers)}th user, users beyond your first{" "}
                  {users(config.maintenance.client.coveredUsers)} are charged at the standard rate. Your discount stays.
                </li>
              </ul>
            </details>
          </div>

          <dl className="rounded-2xl bg-white p-6 shadow-card sm:p-8" aria-live="polite">
            <Row
              label={`Maintenance at ${users(selection.projectedActiveUsers)} users`}
              value={<Discounted standard={scenario.discount ? money(scenario.standard) : undefined} yours={money(scenario.yours)} suffix="/month" />}
            />
            <Row label="Administration software license" value={<span className="text-xl font-semibold">{money(config.adminSuite)}<span className="text-base font-normal text-slate">/month</span></span>} />
            <Row
              label="Per active user"
              value={<Discounted standard={scenario.discount ? money(scenario.perUserStandard) : undefined} yours={money(scenario.perUser)} suffix="/month" />}
            />
            <Row label={<>Future example<span className="block text-sm font-normal text-slate">not in your total, {config.beforeTaxLabel}</span></>} value={<span className="text-display-3 font-semibold">{money(scenario.yours + config.adminSuite)}<span className="text-base font-normal text-slate">/month</span></span>} strong />
            {scenario.discount ? (
              <div className="mt-4">
                <SavingsBadge>
                  Your discount: {money(scenario.discount)} a month ({scenario.discountPercent}% off the standard rate)
                </SavingsBadge>
              </div>
            ) : null}
          </dl>
        </div>
      </ProposalSection>

      {/* 4. One-time projects */}
      <ProposalSection
        id="projects"
        step={3}
        title="One-time projects"
        visual={<ProjectsVisual />}
        intro="Improvements to your platform, each priced on its own. Add either, both or neither. A monthly license starts once the improvement is available."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {config.development.map((item) => (
            <ToggleCard
              key={item.id}
              title={item.name}
              summary={item.summary}
              price={money(item.price)}
              monthly={item.monthly ? money(item.monthly) : undefined}
              selected={selection.development[item.id]}
              onToggle={() => update((d) => void (d.development[item.id] = !d.development[item.id]))}
            />
          ))}
        </div>
        <p className="mt-6 text-right text-lg">
          Projects: <strong>{money(quote.development)}</strong> upfront
          {quote.developmentMonthly ? (
            <>
              {" + "}
              <strong>{money(quote.developmentMonthly)}</strong>/month
            </>
          ) : null}
        </p>
      </ProposalSection>

      {/* 5. Migrations */}
      <ProposalSection
        id="migrations"
        step={4}
        title="Administration software migrations"
        tone="mist"
        visual={<MigrationVisual />}
        intro={`Move desktop administration tools into your web administration platform. These are one-time fees; your ${money(config.adminSuite)} monthly license doesn't change.`}
      >
        <div className="flex flex-col gap-4 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <p className="text-xl font-semibold">{config.migrations.packageName}</p>
            <p className="mt-1 text-haze">
              Both migrations for <strong className="text-white">{money(config.migrations.packagePrice)}</strong> instead of{" "}
              <s>{money(config.migrations.items.reduce((s, i) => s + i.price, 0))}</s>.
            </p>
          </div>
          <Button
            type="button"
            variant="brand"
            size="xl"
            aria-pressed={migrations.packageApplied}
            onClick={() =>
              update((d) => {
                const all = !migrations.packageApplied
                for (const item of config.migrations.items) d.migration[item.id] = all
              })
            }
          >
            {migrations.packageApplied ? "Package selected" : "Select the package"}
          </Button>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {config.migrations.items.map((item) => (
            <ToggleCard
              key={item.id}
              title={item.name}
              summary={item.summary}
              price={money(item.price)}
              selected={selection.migration[item.id]}
              onToggle={() => update((d) => void (d.migration[item.id] = !d.migration[item.id]))}
            />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-end gap-4 text-lg">
          {migrations.packageApplied ? <SavingsBadge>Package price applied: you save {money(migrations.savings)}</SavingsBadge> : null}
          <p>
            Migrations: <strong>{money(migrations.total)}</strong>
          </p>
        </div>
      </ProposalSection>

      {/* 6. AI */}
      <ProposalSection
        id="ai"
        step={5}
        title="AI solutions"
        visual={<AiVisual trainer={config.trainerName} />}
        intro="Two assistants built into your platform. One helps members find their way; the other puts your organization's knowledge to work. Each is available on its own, and together they cost less as the AI Suite."
      >
        <p className="mb-6 flex gap-3 rounded-xl border border-cyan bg-cyan-tint px-5 py-4 font-medium">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cyan-ink" />
          {config.ai.usageNote}
        </p>
        <p className="mb-6 -mt-3 flex gap-3 rounded-xl border border-rule bg-white px-5 py-4 font-medium">
          <CalendarClock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cyan-ink" />
          <span>
            AI solutions are offered by subscription with no upfront fee, and have a minimum {config.ai.commitmentMonths}-month commitment, counted from
            when each assistant is available to your users.
          </span>
        </p>
        <div className="grid gap-6 lg:grid-cols-2">
          {AI_IDS.map((id) => {
            const m = modules[id]
            const model = selection.ai[id]
            return (
              <article key={id} className={cn("flex flex-col rounded-2xl border-2 bg-white p-6 sm:p-7", model !== "none" ? "border-cyan" : "border-rule")}>
                <h3 className="text-xl font-semibold">{m.name}</h3>
                <p className="mt-2 leading-relaxed text-slate">{m.summary}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-slate">
                  {m.capabilities.map((c) => (
                    <li key={c} className="flex gap-2">
                      <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-cyan" />
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-rule pt-5">
                  <ChoiceGroup name={id} legend={`Include the ${m.name}`} value={model} choices={[...modelChoices]} onChange={(v) => chooseModule(id, v)} />
                  <p className="mt-4 text-slate" aria-live="polite">
                    {suite && model !== "none" ? (
                      `Included in the ${config.ai.suiteName} at suite pricing.`
                    ) : (
                      <>
                        <strong className="text-navy">{money(m.monthly)} a month</strong> once available. {money(halfOf(m.monthly))} a month during
                        development (about {m.estimatedDevelopmentMonths} months). {commitmentLabel(config)}.
                      </>
                    )}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        <article className={cn("mt-6 rounded-2xl p-6 sm:p-8", suite ? "bg-navy text-white" : "border-2 border-dashed border-navy/30 bg-mist")}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="flex items-center gap-2 text-xl font-semibold">
                <Sparkles aria-hidden="true" className="size-5 text-cyan" /> {config.ai.suiteName}: both assistants, discounted
              </p>
              <p className={cn("mt-2", suite ? "text-haze" : "text-slate")}>
                {money(config.ai.suite.monthly)} a month for both, instead of {money(AI_IDS.reduce((s, id) => s + modules[id].monthly, 0))}. Choose both
                assistants and suite pricing applies automatically.
              </p>
            </div>
            <ChoiceGroup name="suite" legend={`Include the ${config.ai.suiteName}`} value={suite ? "subscription" : "none"} choices={[...modelChoices]} onChange={chooseSuite} tone={suite ? "dark" : "light"} />
          </div>
          {suite && ai.savings ? (
            <div className="mt-6 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2">
              <p className="text-lg">
                {money(ai.charges.reduce((s, c) => s + c.developmentMonthly, 0))} a month while both are in development, then {money(config.ai.suite.monthly)} a
                month. No upfront fee.
                <span className="mt-2 block text-sm text-haze">
                  {commitmentLabel(config)}, from when each assistant is available. AI model usage (API) costs are separate and not included.
                </span>
              </p>
              <div className="flex flex-wrap items-start gap-2 sm:justify-end">
                <SavingsBadge>
                  Save {money(ai.savings.monthly)} a month ({money(ai.savings.annual)} a year)
                </SavingsBadge>
              </div>
            </div>
          ) : null}
        </article>

        <AiUsageEstimator projectedUsers={selection.projectedActiveUsers} />

        <details className="mt-6 rounded-2xl border border-rule bg-white p-6">
          <summary className="cursor-pointer font-semibold">How AI billing works</summary>
          <p className="mt-4 max-w-3xl text-slate">
            There is no upfront or setup fee. While an assistant is being built you pay {config.ai.developmentBillingPercent}% of its monthly license, and the
            full license once it is available to your users. The {config.ai.commitmentMonths}-month minimum commitment starts when each assistant becomes
            available.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-rule">
                  <th className="py-2 pr-4 font-semibold"></th>
                  <th className="py-2 pr-4 font-semibold">During development</th>
                  <th className="py-2 font-semibold">Once available</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {AI_IDS.map((id) => (
                  <tr key={id} className="border-b border-rule">
                    <th className="py-2 pr-4 font-medium">{modules[id].name}</th>
                    <td className="py-2 pr-4">{money(halfOf(modules[id].monthly))}/month</td>
                    <td className="py-2">{money(modules[id].monthly)}/month</td>
                  </tr>
                ))}
                <tr>
                  <th className="py-2 pr-4 font-semibold">{config.ai.suiteName}</th>
                  <td className="py-2 pr-4 font-semibold">{money(halfOf(config.ai.suite.monthly))}/month</td>
                  <td className="py-2 font-semibold">{money(config.ai.suite.monthly)}/month</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-slate">
            Development times are estimates and depend on finalized requirements. With the Suite, each assistant&apos;s development rate applies until it
            launches, so the amount changes in stages.
          </p>
        </details>
      </ProposalSection>

      {/* 7. Summary */}
      <ProposalSection id="summary" step={6} title="Your selection" tone="mist" intro={config.taxNote}>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl bg-white p-6 shadow-card sm:p-8">
            <h3 className="text-xl font-semibold">By deliverable</h3>
            <dl className="mt-4" aria-live="polite">
              <Row label="Your current subscription" value={`${money(quote.platformMonthly)}/month`} />
              <Row
                label="One-time projects"
                value={
                  quote.development
                    ? `${money(quote.development)} once${quote.developmentMonthly ? ` + ${money(quote.developmentMonthly)}/month` : ""}`
                    : "None"
                }
              />
              <Row
                label={migrations.packageApplied ? config.migrations.packageName : "Migrations"}
                value={migrations.total ? `${money(migrations.total)} once` : "None"}
              />
              <Row
                label={suite ? config.ai.suiteName : "AI solutions"}
                value={ai.charges.length ? `${money(ai.liveMonthly)}/month once live` : "None"}
              />
              {ai.charges.length ? (
                <p className="pt-1 text-sm text-slate">
                  Subscription with no upfront fee. {commitmentLabel(config)}, from when each assistant is available. AI model usage (API) costs are
                  separate and not included above.
                </p>
              ) : null}
            </dl>
          </div>
          <div className="rounded-2xl bg-navy p-6 text-white sm:p-8">
            <p className="mb-5 rounded-lg bg-white/10 px-3 py-2 text-sm text-haze">
              All totals are <strong className="text-white">{config.beforeTaxLabel}</strong>, which are added on top.
            </p>
            <dl className="space-y-5">
              <div>
                <dt className="text-haze">One-time investment</dt>
                <dd className="text-display-3 font-semibold">{money(quote.oneTime)}</dd>
              </div>
              {quote.firstMonthly !== quote.liveMonthly ? (
                <div>
                  <dt className="text-haze">Monthly while AI is in development</dt>
                  <dd>
                    <ul className="mt-1 space-y-1">
                      {quote.stages.slice(0, -1).map((s) => (
                        <li key={s.fromMonth} className="flex justify-between gap-4 tabular-nums">
                          <span className="text-haze">{months(s.fromMonth, s.toMonth)} (estimated)</span>
                          <span className="font-semibold">{money(s.total)}</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-haze">Monthly once everything is available</dt>
                <dd className="text-display-3 font-semibold text-cyan">{money(quote.liveMonthly)}</dd>
                <dd className="text-sm text-haze">
                  {addedMonthly
                    ? `Your current ${money(quote.platformMonthly)} plus ${money(addedMonthly)} for what you added`
                    : "Your current subscription, with no monthly additions"}
                </dd>
              </div>
            </dl>
            {today.discount || migrations.savings || ai.savings ? (
              <div className="mt-6 border-t border-white/15 pt-5">
                <p className="font-semibold">Your savings</p>
                <ul className="mt-2 space-y-1 text-haze">
                  {today.discount ? <li>Maintenance discount you have today: {money(today.discount)} a month</li> : null}
                  {migrations.savings ? <li>Migration package: {money(migrations.savings)} once</li> : null}
                  {ai.savings ? (
                    <li>
                      AI Suite: {money(ai.savings.monthly)} a month ({money(ai.savings.annual)} a year)
                    </li>
                  ) : null}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </ProposalSection>

      {/* 8. Terms and sharing */}
      <ProposalSection
        id="share"
        step={7}
        title="Send us your choices"
        intro="Copy your selection code or share a link, and send it to us by email or message. Sharing a selection isn't signing an agreement, approving development or making a payment."
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="flex flex-wrap gap-3">
              <Button type="button" variant="navy" size="xl" onClick={onCopyCode}>
                <Copy aria-hidden="true" /> Copy selection code
              </Button>
              <Button type="button" variant="outlineLight" size="xl" onClick={onShare}>
                <Share2 aria-hidden="true" /> Share a link
              </Button>
              <Button type="button" variant="outlineLight" size="xl" onClick={onCopySummary}>
                <Link2 aria-hidden="true" /> Copy a written summary
              </Button>
            </div>
            <label htmlFor="selection-code" className="mt-6 block text-sm font-semibold text-slate">
              Your selection code
            </label>
            <input
              id="selection-code"
              readOnly
              value={code}
              onFocus={(e) => e.currentTarget.select()}
              className="mt-2 h-12 w-full rounded-lg border border-rule bg-mist px-3 font-mono text-sm text-navy"
            />
            <p role="status" aria-live="polite" className={cn("mt-4 min-h-6 font-semibold", status?.tone === "error" ? "text-destructive" : "text-cyan-ink")}>
              {status?.text}
            </p>
          </div>
          <div className="rounded-2xl border border-rule p-6">
            <form onSubmit={onImport}>
              <label htmlFor="import-code" className="font-semibold">
                Open a saved selection
              </label>
              <p className="mt-1 text-sm text-slate">Paste a selection code or a proposal link.</p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  id="import-code"
                  value={importValue}
                  onChange={(e) => setImportValue(e.target.value)}
                  maxLength={2400}
                  className="h-12 min-w-0 flex-1 rounded-lg border border-rule px-3 text-navy"
                />
                <Button type="submit" variant="navy" size="xl">
                  <Upload aria-hidden="true" /> Open
                </Button>
              </div>
            </form>
            <Button type="button" variant="ghost" className="mt-5 px-0 text-slate hover:bg-transparent hover:text-navy" onClick={onReset}>
              <RotateCcw aria-hidden="true" /> Clear my choices
            </Button>
          </div>
        </div>

        <details className="mt-10 rounded-2xl border border-rule p-6">
          <summary className="cursor-pointer font-semibold">Commercial terms</summary>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate">
            {config.terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </details>
      </ProposalSection>

      {/* Always-visible totals */}
      <div className="sticky bottom-0 z-40 border-t border-white/10 bg-navy/95 text-white backdrop-blur supports-[backdrop-filter]:bg-navy/90">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3 text-sm sm:text-base">
          <p>
            One-time <strong className="tabular-nums">{money(quote.oneTime)}</strong>
          </p>
          <p>
            Monthly once live <strong className="tabular-nums text-cyan">{money(quote.liveMonthly)}</strong>
          </p>
          <p className="w-full text-xs text-haze sm:w-auto">{config.beforeTaxLabel}</p>
          <a href="#summary" className="hidden font-semibold underline decoration-cyan underline-offset-4 sm:inline">
            See summary
          </a>
        </Container>
      </div>

      <Dialog open={suitePromptOpen} onOpenChange={setSuitePromptOpen}>
        <DialogContent className="max-w-md rounded-2xl border-0 bg-white p-8 text-navy">
          <DialogTitle className="flex items-center gap-2 text-2xl font-semibold">
            <Sparkles aria-hidden="true" className="size-6 text-cyan-ink" /> Save with the {config.ai.suiteName}
          </DialogTitle>
          <DialogDescription className="text-base leading-relaxed text-slate">
            Add the other assistant and pay {money(config.ai.suite.monthly)} a month for both instead of{" "}
            {money(AI_IDS.reduce((s, id) => s + modules[id].monthly, 0))}. Suite pricing applies automatically.
          </DialogDescription>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button
              type="button"
              variant="brand"
              size="xl"
              onClick={() => {
                chooseSuite("subscription")
                setSuitePromptOpen(false)
              }}
            >
              Get suite pricing
            </Button>
            <Button type="button" variant="outlineLight" size="xl" onClick={() => setSuitePromptOpen(false)}>
              Keep one assistant
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
