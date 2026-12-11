import { test } from "node:test"
import assert from "node:assert/strict"
import { corefinProposal as config } from "./corefin.ts"
import { defaultSelection, quoteMaintenance, quoteProposal } from "./pricing.ts"
import { CODE_PREFIX, decodeSelection, encodeSelection, shareUrl } from "./selection-code.ts"
import { summaryText } from "./summary-text.ts"
import type { LicensingModel, ProposalSelection } from "./types.ts"

const pick = (o: Partial<{ users: number; projects: boolean; migrations: boolean; nav: LicensingModel; kb: LicensingModel }>): ProposalSelection => {
  const s = defaultSelection(config)
  if (o.users) s.projectedActiveUsers = o.users
  if (o.projects) s.development = { advancedRuleSystem: true, trainerDocumentResources: true }
  if (o.migrations) s.migration = { chargebackHandler: true, telegramHandler: true }
  s.ai = { navigationAssistant: o.nav ?? "none", businessKnowledgeAssistant: o.kb ?? "none" }
  return s
}

test("configured suite shares add up to the suite price", () => {
  const { suite } = config.ai
  assert.equal(suite.shares.navigationAssistant + suite.shares.businessKnowledgeAssistant, suite.monthly)
})

test("maintenance: $1,000 minimum, steps of 2,000 users, $499 discount from 3,000", () => {
  const at = (u: number) => quoteMaintenance(config, u)
  assert.deepEqual([2000, 4000, 6000, 8000, 10000].map((u) => at(u).yours), [100000, 200000, 300000, 400000, 500000])
  assert.deepEqual([2000, 4000, 10000].map((u) => at(u).standard), [149900, 249900, 549900])
  assert.equal(at(2200).yours, 100000)
  assert.equal(at(2200).standard, 174900)
  assert.equal(at(2200).discount, 74900)
  assert.equal(at(2200).discountPercent, 43)
  assert.equal(at(2999).yours, 100000)
  assert.equal(at(3000).yours, 150000)
  assert.equal(at(1000).yours, 100000, "never below the minimum")
  for (const u of [3000, 4000, 6000, 10000]) assert.equal(at(u).discount, 49900)
  assert.equal(at(2000).perUser, 50)
})

test("scenario A: platform only", () => {
  const q = quoteProposal(config, pick({}))
  assert.equal(q.oneTime, 0)
  assert.equal(q.platformMonthly, 200000)
  assert.equal(q.liveMonthly, 200000)
})

test("the active-user slider is an illustration and never changes a total", () => {
  const choices = { projects: true, migrations: true, nav: "subscription", kb: "subscription" } as const
  const base = pick(choices)
  for (const u of [4000, 6000, 8000, 10000]) {
    const s = pick({ ...choices, users: u })
    assert.deepEqual(quoteProposal(config, s), quoteProposal(config, base))
    assert.equal(summaryText(config, s, quoteProposal(config, s)), summaryText(config, base, quoteProposal(config, base)))
  }
})

test("scenario B: both migrations get the package price automatically", () => {
  const q = quoteProposal(config, pick({ migrations: true }))
  assert.equal(q.migrations.packageApplied, true)
  assert.equal(q.oneTime, 349900)
  assert.equal(q.migrations.individualTotal, 399800)
  assert.equal(q.migrations.savings, 49900)
  assert.equal(q.liveMonthly, 200000)
  const one = defaultSelection(config)
  one.migration.chargebackHandler = true
  assert.equal(quoteProposal(config, one).migrations.total, 199900, "reverts to the single price")
})

test("AI is subscription only: no upfront fee, 50% during development", () => {
  const nav = quoteProposal(config, pick({ nav: "subscription" }))
  assert.equal(nav.ai.suite, false)
  assert.equal(nav.oneTime, 0)
  assert.equal(nav.firstMonthly, 200000 + 64950)
  assert.equal(nav.liveMonthly, 200000 + 129900)
  const kb = quoteProposal(config, pick({ kb: "subscription" }))
  assert.equal(kb.firstMonthly, 200000 + 99950)
  assert.equal(kb.liveMonthly, 200000 + 199900)
})

test("AI Suite: $2,999 a month, launching in stages", () => {
  const q = quoteProposal(config, pick({ nav: "subscription", kb: "subscription" }))
  assert.equal(q.ai.suite, true)
  assert.equal(q.oneTime, 0)
  assert.equal(q.firstMonthly, 349950)
  assert.equal(q.liveMonthly, 499900)
  assert.deepEqual(q.ai.savings, { monthly: 29900, annual: 358800 })
  assert.deepEqual(q.stages.map((s) => [s.fromMonth, s.toMonth, s.ai]), [[1, 2, 149950], [3, 3, 209000], [4, null, 299900]])
  assert.equal(q.aiBeforeLaunch, 508900)
})

test("everything selected", () => {
  const q = quoteProposal(config, pick({ projects: true, migrations: true, nav: "subscription", kb: "subscription" }))
  assert.equal(q.oneTime, 59900 + 59900 + 349900)
  assert.equal(q.liveMonthly, 499900 + 19900)
})

test("Advanced Rule System: $599 upfront plus $199 a month once available", () => {
  const s = defaultSelection(config)
  s.development.advancedRuleSystem = true
  const q = quoteProposal(config, s)
  assert.equal(q.oneTime, 59900)
  assert.equal(q.developmentMonthly, 19900)
  assert.equal(q.liveMonthly, 200000 + 19900)
  assert.equal(q.firstMonthly, 200000, "the license starts once the rule system is available")
  s.development.trainerDocumentResources = true
  assert.equal(quoteProposal(config, s).developmentMonthly, 19900, "the trainer documents have no monthly fee")
})

test("never charges suite and individual prices together", () => {
  const q = quoteProposal(config, pick({ nav: "subscription", kb: "subscription" }))
  assert.equal(q.ai.liveMonthly, config.ai.suite.monthly)
  assert.equal(q.ai.charges.reduce((s, c) => s + c.liveMonthly, 0), config.ai.suite.monthly)
})

test("selection codes round-trip from a code and from a link", () => {
  const s = pick({ users: 6000, projects: true, migrations: true, nav: "subscription" })
  const code = encodeSelection(s)
  assert.ok(code.startsWith(CODE_PREFIX))
  assert.ok(code.length < 120)
  assert.deepEqual(decodeSelection(code, config), { ok: true, selection: s })
  const link = shareUrl("https://acbytes.com/proposals/corefin/x/", s)
  assert.deepEqual(decodeSelection(link, config), { ok: true, selection: s })
  assert.deepEqual(decodeSelection(`  ${code}\n`, config), { ok: true, selection: s })
})

test("selection codes reject anything malformed, foreign or outdated", () => {
  const good = JSON.parse(atob(encodeSelection(defaultSelection(config)).slice(CODE_PREFIX.length).replace(/-/g, "+").replace(/_/g, "/")))
  const make = (patch: object) => CODE_PREFIX + btoa(JSON.stringify({ ...good, ...patch })).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
  const err = (input: string) => {
    const r = decodeSelection(input, config)
    return r.ok ? "ok" : r.error
  }
  assert.equal(err(""), "empty")
  assert.equal(err("hello"), "format")
  assert.equal(err(CODE_PREFIX + "!!!"), "format")
  assert.equal(err(CODE_PREFIX + "abc$%"), "format", "a stray % must not throw")
  assert.equal(err("https://acbytes.com/p/#selection=%E0%A4%A"), "format")
  assert.equal(err(CODE_PREFIX + "x".repeat(700)), "too-long")
  assert.equal(err(make({ v: 2 })), "version")
  assert.equal(err(make({ p: "other" })), "proposal")
  assert.equal(err(make({ pv: "2025-01" })), "pricing")
  assert.equal(err(make({ u: 2500 })), "invalid")
  assert.equal(err(make({ u: 12000 })), "invalid")
  assert.equal(err(make({ a: [2, 0] })), "invalid", "the retired hybrid option is not accepted")
  assert.equal(err(make({ d: [1] })), "invalid")
  assert.equal(err(make({ total: 1 })), "ok", "extra fields such as totals are ignored, never trusted")
})

test("AI commitment: 12 months, shown only when AI is chosen", () => {
  assert.equal(config.ai.commitmentMonths, 12)
  const none = defaultSelection(config)
  assert.ok(!summaryText(config, none, quoteProposal(config, none)).includes("commitment"))
  const s = pick({ kb: "subscription" })
  const text = summaryText(config, s, quoteProposal(config, s))
  assert.ok(text.includes("No upfront fee. 12-month minimum commitment"))
})

test("the written summary says AI usage costs are separate only when AI is chosen", () => {
  const none = defaultSelection(config)
  assert.ok(!summaryText(config, none, quoteProposal(config, none)).includes("API"))
  const s = pick({ nav: "subscription" })
  assert.ok(summaryText(config, s, quoteProposal(config, s)).includes("AI model usage (API) costs are not included"))
})

test("plain-text summary lists choices, totals, savings and tax", () => {
  const s = pick({ projects: true, migrations: true, nav: "subscription", kb: "subscription" })
  const text = summaryText(config, s, quoteProposal(config, s))
  for (const part of ["Nima Attar Inc.", "$4,697", "$5,198", "$599 + $199/month", "Administration Migration Package", "ACBYTES AI Suite", "AI Suite: $299/month", "$3,588/year", "5% tax"]) {
    assert.ok(text.includes(part), `missing ${part}`)
  }
  assert.ok(!/hybrid/i.test(text))
})
