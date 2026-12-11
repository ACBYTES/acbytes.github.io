/** Shapes for client proposals. Prices are integer cents (CAD) throughout. */

export type Cents = number

/** AI assistants are offered by subscription only. */
export type LicensingModel = "none" | "subscription"

export type DevelopmentId = "advancedRuleSystem" | "trainerDocumentResources"
export type MigrationId = "chargebackHandler" | "telegramHandler"
export type AiModuleId = "navigationAssistant" | "businessKnowledgeAssistant"

/** What the client chose. Prices, savings and totals are always derived, never stored. */
export interface ProposalSelection {
  schemaVersion: 1
  proposalId: string
  pricingVersion: string
  /** The growth scenario shown by the slider. An illustration only: it never changes a total. */
  projectedActiveUsers: number
  development: Record<DevelopmentId, boolean>
  migration: Record<MigrationId, boolean>
  ai: Record<AiModuleId, LicensingModel>
}

export interface CatalogItem<Id extends string> {
  id: Id
  name: string
  summary: string
  /** Charged once. */
  price: Cents
  /** Optional monthly license, billed once the item is available. */
  monthly?: Cents
}

export interface AiModule {
  id: AiModuleId
  name: string
  summary: string
  capabilities: string[]
  /** Monthly license once available; a share of it is billed during development. */
  monthly: Cents
  /** Estimated months of development before it is available to users. */
  estimatedDevelopmentMonths: number
}

export interface ProposalConfig {
  id: string
  pricingVersion: string
  clientName: string
  /** First name of the person whose training the AI assistants learn from. */
  trainerName: string
  /** Full sentence: prices exclude tax and fees, which are added on top. */
  taxNote: string
  /** Short label placed beside totals. */
  beforeTaxLabel: string
  current: { activeUsers: number; maintenance: Cents; adminSuite: Cents }
  activeUsers: { min: number; max: number; step: number; default: number }
  maintenance: {
    /** The published rate: a base price for the first users, then a price per block. */
    standard: { base: Cents; includedUsers: number; blockUsers: number; blockPrice: Cents }
    /** This client's rate: a floor that covers their first users until a threshold. */
    client: { minimum: Cents; coveredUsers: number; holdUntilUsers: number }
  }
  adminSuite: Cents
  development: CatalogItem<DevelopmentId>[]
  migrations: { items: CatalogItem<MigrationId>[]; packageName: string; packagePrice: Cents }
  ai: {
    modules: Record<AiModuleId, AiModule>
    suiteName: string
    /** Both assistants together. Shares split the monthly price between them and sum to it. */
    suite: { monthly: Cents; shares: Record<AiModuleId, Cents> }
    /** Minimum commitment in months, counted from when each assistant is available to users. */
    commitmentMonths: number
    /** Says that AI model (API) usage is not part of the license. */
    usageNote: string
    /** Share of the monthly license billed while a module is in development, in percent. */
    developmentBillingPercent: number
  }
  measurement: string[]
  terms: string[]
}
