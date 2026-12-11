import { money, users } from "./money.ts"
import { commitmentLabel, type ProposalQuote } from "./pricing.ts"
import type { ProposalConfig, ProposalSelection } from "./types.ts"

/** A plain-text summary for email or messaging. Totals are recalculated, never imported. */
export function summaryText(config: ProposalConfig, selection: ProposalSelection, quote: ProposalQuote): string {
  const lines: string[] = [`ACBYTES proposal for ${config.clientName}: my selection`, ""]

  lines.push(`Current subscription: ${money(quote.platformMonthly)}/month (about ${users(config.current.activeUsers)} active users)`)
  lines.push(`  Maintenance ${money(config.current.maintenance)}/month + admin suite ${money(config.current.adminSuite)}/month`)

  const projects = config.development.filter((p) => selection.development[p.id])
  lines.push(`One-time projects: ${projects.length ? projects.map((p) => `${p.name} (${money(p.price)}${p.monthly ? ` + ${money(p.monthly)}/month` : ""})`).join(", ") : "none"}`)

  const migrations = config.migrations.items.filter((m) => selection.migration[m.id])
  lines.push(
    `Migrations: ${
      quote.migrations.packageApplied
        ? `${config.migrations.packageName} (${money(config.migrations.packagePrice)})`
        : migrations.length
          ? migrations.map((m) => `${m.name} (${money(m.price)})`).join(", ")
          : "none"
    }`,
  )

  if (quote.ai.suite) lines.push(`AI: ${config.ai.suiteName} (subscription)`)
  else if (quote.ai.charges.length) lines.push(`AI: ${quote.ai.charges.map((c) => `${config.ai.modules[c.id].name} (subscription)`).join(", ")}`)
  else lines.push("AI: none")
  if (quote.ai.charges.length) {
    lines.push(`  No upfront fee. ${commitmentLabel(config)}, from when each assistant is available.`)
    lines.push(`  ${config.ai.usageNote}`)
  }

  lines.push("", `All amounts below are ${config.beforeTaxLabel}.`, `One-time investment: ${money(quote.oneTime)}`)
  if (quote.firstMonthly !== quote.liveMonthly) lines.push(`Monthly while AI is in development: from ${money(quote.firstMonthly)} (changes in stages as each module launches)`)
  lines.push(`Monthly once everything is available: ${money(quote.liveMonthly)}`)

  const savings: string[] = []
  if (quote.maintenance.discount > 0) savings.push(`Maintenance discount you have today: ${money(quote.maintenance.discount)}/month`)
  if (quote.migrations.savings > 0) savings.push(`Migration package: ${money(quote.migrations.savings)} once`)
  if (quote.ai.savings) savings.push(`AI Suite: ${money(quote.ai.savings.monthly)}/month (${money(quote.ai.savings.annual)}/year)`)
  if (savings.length) lines.push("", "Savings:", ...savings.map((s) => `  ${s}`))

  lines.push("", config.taxNote, "This is a selection for discussion, not an agreement or a payment.")
  return lines.join("\n")
}
