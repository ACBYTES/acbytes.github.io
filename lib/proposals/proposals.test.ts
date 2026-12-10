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

test("configured shares add up to each suite price", () => {
  for (const model of ["hybrid", "subscription"] as const) {
    const suite = config.ai.suite[model]
    assert.equal(suite.shares.navigationAssistant + suite.shares.businessKnowledgeAssistant, suite.monthly)
  }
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

test("scenario B: both migrations get the package price automatically", () => {
  const q = quoteProposal(config, pick({ migrations: true }))
  assert.equal(q.migrations.packageApplied, true)
  assert.equal(q.oneTime, 499900)
  assert.equal(q.migrations.savings, 99900)
  assert.equal(q.liveMonthly, 200000)
  const one = defaultSelection(config)
  one.migration.chargebackHandler = true
  assert.equal(quoteProposal(config, one).migrations.total, 299900, "reverts to the single price")
})

test("scenario C: AI Suite, hybrid", () => {
  const q = quoteProposal(config, pick({ nav: "hybrid", kb: "hybrid" }))
  assert.equal(q.ai.suiteModel, "hybrid")
  assert.equal(q.oneTime, 1249900)
  assert.equal(q.firstMonthly, 200000, "hybrid bills nothing monthly until launch")
  assert.equal(q.liveMonthly, 399900)
  assert.deepEqual(q.ai.savings, { implementation: 1249900, monthly: 39900, annual: 478800 })
  assert.deepEqual(q.stages.map((s) => [s.fromMonth, s.toMonth, s.ai]), [[1, 2, 0], [3, 3, 75000], [4, null, 199900]])
})

test("scenario D: AI Suite, subscription, launching in stages", () => {
  const q = quoteProposal(config, pick({ nav: "subscription", kb: "subscription" }))
  assert.equal(q.oneTime, 0)
  assert.equal(q.firstMonthly, 324950)
  assert.equal(q.liveMonthly, 449900)
  assert.deepEqual(q.ai.savings, { implementation: 0, monthly: 99900, annual: 1198800 })
  assert.deepEqual(q.stages.map((s) => [s.fromMonth, s.toMonth, s.ai]), [[1, 2, 124950], [3, 3, 171400], [4, null, 249900]])
  assert.equal(q.aiBeforeLaunch, 124950 * 2 + 171400)
})

test("scenarios E and F: everything selected", () => {
  const e = quoteProposal(config, pick({ projects: true, migrations: true, nav: "hybrid", kb: "hybrid" }))
  assert.equal(e.oneTime, 1969600)
  assert.equal(e.liveMonthly, 399900)
  const f = quoteProposal(config, pick({ projects: true, migrations: true, nav: "subscription", kb: "subscription" }))
  assert.equal(f.oneTime, 719700)
  assert.equal(f.liveMonthly, 449900)
})

test("scenario G: mixed licensing keeps individual prices and flags the suite", () => {
  const q = quoteProposal(config, pick({ nav: "hybrid", kb: "subscription" }))
  assert.equal(q.ai.suiteModel, null)
  assert.equal(q.ai.mixedModels, true)
  assert.equal(q.ai.savings, null)
  assert.equal(q.oneTime, 999900)
  assert.equal(q.ai.liveMonthly, 309800)
  assert.equal(q.firstMonthly, 200000 + 109950)
  assert.equal(q.liveMonthly, 509800)
})

test("never charges suite and individual prices together", () => {
  for (const model of ["hybrid", "subscription"] as const) {
    const q = quoteProposal(config, pick({ nav: model, kb: model }))
    assert.equal(q.ai.liveMonthly, config.ai.suite[model].monthly)
    assert.equal(q.ai.charges.reduce((s, c) => s + c.liveMonthly, 0), config.ai.suite[model].monthly)
  }
})

test("selection codes round-trip from a code and from a link", () => {
  const s = pick({ users: 6000, projects: true, migrations: true, nav: "hybrid", kb: "subscription" })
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
  assert.equal(err(make({ a: [3, 0] })), "invalid")
  assert.equal(err(make({ d: [1] })), "invalid")
  assert.equal(err(make({ total: 1 })), "ok", "extra fields such as totals are ignored, never trusted")
})

test("plain-text summary lists choices, totals, savings and tax", () => {
  const s = pick({ projects: true, migrations: true, nav: "hybrid", kb: "hybrid" })
  const text = summaryText(config, s, quoteProposal(config, s))
  for (const part of ["Nima Attar Inc.", "$19,696", "$3,999", "Administration Migration Package", "ACBYTES AI Suite", "$478,8", "5% tax"]) {
    assert.ok(text.includes(part.replace("$478,8", "$4,788")), `missing ${part}`)
  }
})
