/** Shapes for client proposals. Prices are integer cents (CAD) throughout. */

export type Cents = number

export type LicensingModel = "none" | "hybrid" | "subscription"
export type PaidModel = Exclude<LicensingModel, "none">

export type DevelopmentId = "advancedRuleSystem" | "trainerDocumentResources"
export type MigrationId = "chargebackHandler" | "telegramHandler"
export type AiModuleId = "navigationAssistant" | "businessKnowledgeAssistant"

/** What the client chose. Prices, savings and totals are always derived, never stored. */
export interface ProposalSelection {
  schemaVersion: 1
  proposalId: string
  pricingVersion: string
  projectedActiveUsers: number
  development: Record<DevelopmentId, boolean>
  migration: Record<MigrationId, boolean>
  ai: Record<AiModuleId, LicensingModel>
}

export interface CatalogItem<Id extends string> {
  id: Id
  name: string
  summary: string
  price: Cents
}

export interface AiModule {
  id: AiModuleId
  name: string
  summary: string
  capabilities: string[]
  hybrid: { implementation: Cents; monthly: Cents }
  subscription: { monthly: Cents }
  /** Estimated months of development before it is available to users. */
  estimatedDevelopmentMonths: number
}

export interface ProposalConfig {
  id: string
  pricingVersion: string
  clientName: string
  taxNote: string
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
    suite: {
      hybrid: { implementation: Cents; monthly: Cents; shares: Record<AiModuleId, Cents> }
      subscription: { monthly: Cents; shares: Record<AiModuleId, Cents> }
    }
    /** Share of the monthly licence billed while a subscription module is in development, in percent. */
    developmentBillingPercent: number
  }
  measurement: string[]
  terms: string[]
}
