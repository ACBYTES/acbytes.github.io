import type { AiModuleId, Cents, ProposalConfig, ProposalSelection } from "./types.ts"

const AI_IDS: AiModuleId[] = ["navigationAssistant", "businessKnowledgeAssistant"]

// ---------- Active users ----------

export function standardMaintenance(config: ProposalConfig, activeUsers: number): Cents {
  const { base, includedUsers, blockUsers, blockPrice } = config.maintenance.standard
  return base + Math.max(0, Math.ceil((activeUsers - includedUsers) / blockUsers)) * blockPrice
}

/**
 * The client's maintenance: the minimum covers their first users and holds until the threshold.
 * From the threshold on, users beyond the covered ones are charged at the standard block rate.
 */
export function clientMaintenance(config: ProposalConfig, activeUsers: number): Cents {
  const { minimum, coveredUsers, holdUntilUsers } = config.maintenance.client
  const { blockUsers, blockPrice } = config.maintenance.standard
  if (activeUsers < holdUntilUsers) return minimum
  return Math.max(minimum, minimum + Math.ceil((activeUsers - coveredUsers) / blockUsers) * blockPrice)
}

export interface MaintenanceQuote {
  activeUsers: number
  standard: Cents
  yours: Cents
  discount: Cents
  /** Whole percent off the standard rate. */
  discountPercent: number
  perUserStandard: Cents
  perUser: Cents
}

export function quoteMaintenance(config: ProposalConfig, activeUsers: number): MaintenanceQuote {
  const standard = standardMaintenance(config, activeUsers)
  const yours = clientMaintenance(config, activeUsers)
  const discount = Math.max(0, standard - yours)
  return {
    activeUsers,
    standard,
    yours,
    discount,
    discountPercent: standard > 0 ? Math.round((discount / standard) * 100) : 0,
    perUserStandard: Math.round(standard / activeUsers),
    perUser: Math.round(yours / activeUsers),
  }
}

// ---------- One-time projects and migrations ----------

export function developmentTotal(config: ProposalConfig, selection: ProposalSelection): Cents {
  return config.development.reduce((sum, item) => sum + (selection.development[item.id] ? item.price : 0), 0)
}

/** Monthly licenses of selected projects, billed once each project is available. */
export function developmentMonthly(config: ProposalConfig, selection: ProposalSelection): Cents {
  return config.development.reduce((sum, item) => sum + (selection.development[item.id] ? (item.monthly ?? 0) : 0), 0)
}

export interface MigrationQuote {
  selectedCount: number
  packageApplied: boolean
  total: Cents
  /** Sum of the individual prices of what is selected. */
  individualTotal: Cents
  savings: Cents
}

export function quoteMigrations(config: ProposalConfig, selection: ProposalSelection): MigrationQuote {
  const chosen = config.migrations.items.filter((item) => selection.migration[item.id])
  const individualTotal = chosen.reduce((sum, item) => sum + item.price, 0)
  const packageApplied = chosen.length === config.migrations.items.length
  const total = packageApplied ? config.migrations.packagePrice : individualTotal
  return { selectedCount: chosen.length, packageApplied, total, individualTotal, savings: individualTotal - total }
}

// ---------- AI ----------

export interface AiModuleCharge {
  id: AiModuleId
  /** Monthly while the module is in development. */
  developmentMonthly: Cents
  /** Monthly once the module is available to users. */
  liveMonthly: Cents
  developmentMonths: number
}

export interface AiQuote {
  /** Both assistants chosen: AI Suite pricing applies. */
  suite: boolean
  charges: AiModuleCharge[]
  liveMonthly: Cents
  savings: { monthly: Cents; annual: Cents } | null
}

const developmentShare = (config: ProposalConfig, monthly: Cents) => Math.round((monthly * config.ai.developmentBillingPercent) / 100)

function charge(config: ProposalConfig, id: AiModuleId, liveMonthly: Cents): AiModuleCharge {
  return {
    id,
    developmentMonthly: developmentShare(config, liveMonthly),
    liveMonthly,
    developmentMonths: config.ai.modules[id].estimatedDevelopmentMonths,
  }
}

export function suiteSelected(selection: ProposalSelection): boolean {
  return AI_IDS.every((id) => selection.ai[id] !== "none")
}

export function quoteAi(config: ProposalConfig, selection: ProposalSelection): AiQuote {
  if (suiteSelected(selection)) {
    const charges = AI_IDS.map((id) => charge(config, id, config.ai.suite.shares[id]))
    const monthlySaved = AI_IDS.reduce((s, id) => s + config.ai.modules[id].monthly, 0) - config.ai.suite.monthly
    return {
      suite: true,
      charges,
      liveMonthly: config.ai.suite.monthly,
      savings: { monthly: monthlySaved, annual: monthlySaved * 12 },
    }
  }
  const charges = AI_IDS.filter((id) => selection.ai[id] !== "none").map((id) => charge(config, id, config.ai.modules[id].monthly))
  return { suite: false, charges, liveMonthly: charges.reduce((s, c) => s + c.liveMonthly, 0), savings: null }
}

/** AI amount billed in a given month, counting from the start of development (month 1). */
export function aiMonthly(quote: AiQuote, month: number): Cents {
  return quote.charges.reduce((sum, c) => sum + (month <= c.developmentMonths ? c.developmentMonthly : c.liveMonthly), 0)
}

export interface Stage {
  fromMonth: number
  /** Inclusive; null for "from then on". */
  toMonth: number | null
  ai: Cents
  total: Cents
  live: AiModuleId[]
}

/** Monthly payments by estimated stage, from the start of development until every module is live. */
export function stages(quote: AiQuote, platformMonthly: Cents): Stage[] {
  const lastLaunch = quote.charges.reduce((m, c) => Math.max(m, c.developmentMonths), 0)
  const result: Stage[] = []
  for (let month = 1; month <= lastLaunch + 1; month++) {
    const ai = aiMonthly(quote, month)
    const live = quote.charges.filter((c) => month > c.developmentMonths).map((c) => c.id)
    const previous = result[result.length - 1]
    if (previous && previous.ai === ai && previous.live.length === live.length) previous.toMonth = month
    else result.push({ fromMonth: month, toMonth: month, ai, total: ai + platformMonthly, live })
  }
  if (result.length) result[result.length - 1].toMonth = null
  return result
}

// ---------- Whole proposal ----------

export interface ProposalQuote {
  /** Maintenance at today's active users. The slider's scenario is an illustration and never enters a total. */
  maintenance: MaintenanceQuote
  /** What the client pays today; every add-on is added to it. */
  platformMonthly: Cents
  development: Cents
  /** Monthly licenses of selected projects, once available. */
  developmentMonthly: Cents
  migrations: MigrationQuote
  ai: AiQuote
  oneTime: Cents
  /** Platform plus AI in the first month of development (project licenses start once each project is available). */
  firstMonthly: Cents
  /** Monthly once every selected module is available. */
  liveMonthly: Cents
  stages: Stage[]
  /** AI paid monthly before every module is live (estimated). */
  aiBeforeLaunch: Cents
}

export function quoteProposal(config: ProposalConfig, selection: ProposalSelection): ProposalQuote {
  const maintenance = quoteMaintenance(config, config.current.activeUsers)
  const platformMonthly = config.current.maintenance + config.current.adminSuite
  const development = developmentTotal(config, selection)
  const projectsMonthly = developmentMonthly(config, selection)
  const migrations = quoteMigrations(config, selection)
  const ai = quoteAi(config, selection)
  const lastLaunch = ai.charges.reduce((m, c) => Math.max(m, c.developmentMonths), 0)
  let aiBeforeLaunch = 0
  for (let month = 1; month <= lastLaunch; month++) aiBeforeLaunch += aiMonthly(ai, month)
  return {
    maintenance,
    platformMonthly,
    development,
    developmentMonthly: projectsMonthly,
    migrations,
    ai,
    oneTime: development + migrations.total,
    firstMonthly: platformMonthly + aiMonthly(ai, 1),
    liveMonthly: platformMonthly + ai.liveMonthly + projectsMonthly,
    stages: stages(ai, platformMonthly),
    aiBeforeLaunch,
  }
}

export function defaultSelection(config: ProposalConfig): ProposalSelection {
  return {
    schemaVersion: 1,
    proposalId: config.id,
    pricingVersion: config.pricingVersion,
    projectedActiveUsers: config.activeUsers.default,
    development: { advancedRuleSystem: false, trainerDocumentResources: false },
    migration: { chargebackHandler: false, telegramHandler: false },
    ai: { navigationAssistant: "none", businessKnowledgeAssistant: "none" },
  }
}

/** "12-month minimum commitment". */
export function commitmentLabel(config: ProposalConfig): string {
  return `${config.ai.commitmentMonths}-month minimum commitment`
}
