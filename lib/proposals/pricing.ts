import type { AiModuleId, Cents, LicensingModel, PaidModel, ProposalConfig, ProposalSelection } from "./types.ts"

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
  model: PaidModel
  /** Charged as development starts. */
  implementation: Cents
  /** Monthly while the module is in development. */
  developmentMonthly: Cents
  /** Monthly once the module is available to users. */
  liveMonthly: Cents
  developmentMonths: number
}

export interface AiQuote {
  /** The licensing model of the AI Suite when it applies. */
  suiteModel: PaidModel | null
  /** Both assistants chosen on different models: suite pricing is available with one model. */
  mixedModels: boolean
  charges: AiModuleCharge[]
  implementation: Cents
  liveMonthly: Cents
  savings: { implementation: Cents; monthly: Cents; annual: Cents } | null
}

const half = (config: ProposalConfig, monthly: Cents) => Math.round((monthly * config.ai.developmentBillingPercent) / 100)

function individualCharge(config: ProposalConfig, id: AiModuleId, model: PaidModel): AiModuleCharge {
  const module = config.ai.modules[id]
  const liveMonthly = model === "hybrid" ? module.hybrid.monthly : module.subscription.monthly
  return {
    id,
    model,
    implementation: model === "hybrid" ? module.hybrid.implementation : 0,
    developmentMonthly: model === "subscription" ? half(config, liveMonthly) : 0,
    liveMonthly,
    developmentMonths: module.estimatedDevelopmentMonths,
  }
}

export function suiteModelOf(selection: ProposalSelection): PaidModel | null {
  const [a, b] = AI_IDS.map((id) => selection.ai[id])
  return a !== "none" && a === b ? a : null
}

export function quoteAi(config: ProposalConfig, selection: ProposalSelection): AiQuote {
  const suiteModel = suiteModelOf(selection)

  if (suiteModel) {
    const suite = config.ai.suite[suiteModel]
    const charges = AI_IDS.map((id, index): AiModuleCharge => ({
      id,
      model: suiteModel,
      // The suite's one implementation fee is carried on the first module.
      implementation: suiteModel === "hybrid" && index === 0 ? config.ai.suite.hybrid.implementation : 0,
      developmentMonthly: suiteModel === "subscription" ? half(config, suite.shares[id]) : 0,
      liveMonthly: suite.shares[id],
      developmentMonths: config.ai.modules[id].estimatedDevelopmentMonths,
    }))
    const individual = AI_IDS.map((id) => individualCharge(config, id, suiteModel))
    const implementationSaved = individual.reduce((s, c) => s + c.implementation, 0) - (suiteModel === "hybrid" ? config.ai.suite.hybrid.implementation : 0)
    const monthlySaved = individual.reduce((s, c) => s + c.liveMonthly, 0) - suite.monthly
    return {
      suiteModel,
      mixedModels: false,
      charges,
      implementation: charges.reduce((s, c) => s + c.implementation, 0),
      liveMonthly: suite.monthly,
      savings: { implementation: implementationSaved, monthly: monthlySaved, annual: monthlySaved * 12 },
    }
  }

  const charges = AI_IDS.filter((id) => selection.ai[id] !== "none").map((id) =>
    individualCharge(config, id, selection.ai[id] as PaidModel),
  )
  return {
    suiteModel: null,
    mixedModels: charges.length === AI_IDS.length,
    charges,
    implementation: charges.reduce((s, c) => s + c.implementation, 0),
    liveMonthly: charges.reduce((s, c) => s + c.liveMonthly, 0),
    savings: null,
  }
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
  maintenance: MaintenanceQuote
  platformMonthly: Cents
  development: Cents
  migrations: MigrationQuote
  ai: AiQuote
  oneTime: Cents
  /** Monthly in the first month of development. */
  firstMonthly: Cents
  /** Monthly once every selected module is available. */
  liveMonthly: Cents
  stages: Stage[]
  /** AI paid monthly before every module is live (estimated). */
  aiBeforeLaunch: Cents
}

export function quoteProposal(config: ProposalConfig, selection: ProposalSelection): ProposalQuote {
  const maintenance = quoteMaintenance(config, selection.projectedActiveUsers)
  const platformMonthly = maintenance.yours + config.adminSuite
  const development = developmentTotal(config, selection)
  const migrations = quoteMigrations(config, selection)
  const ai = quoteAi(config, selection)
  const lastLaunch = ai.charges.reduce((m, c) => Math.max(m, c.developmentMonths), 0)
  let aiBeforeLaunch = 0
  for (let month = 1; month <= lastLaunch; month++) aiBeforeLaunch += aiMonthly(ai, month)
  return {
    maintenance,
    platformMonthly,
    development,
    migrations,
    ai,
    oneTime: development + migrations.total + ai.implementation,
    firstMonthly: platformMonthly + aiMonthly(ai, 1),
    liveMonthly: platformMonthly + ai.liveMonthly,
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

export const licensingLabel: Record<LicensingModel, string> = {
  none: "Not selected",
  hybrid: "Hybrid licensing",
  subscription: "Subscription-based development",
}
