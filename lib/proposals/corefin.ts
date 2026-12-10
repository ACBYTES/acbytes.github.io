import type { ProposalConfig } from "./types.ts"

/** Proposal for Nima Attar Inc. All amounts in CAD cents, before tax. */
export const corefinProposal: ProposalConfig = {
  id: "corefin",
  pricingVersion: "2026-12",
  clientName: "Nima Attar Inc.",
  taxNote: "All prices are in Canadian dollars, plus 5% tax and processing fees, as on your current invoices.",
  current: { activeUsers: 2200, maintenance: 100000, adminSuite: 100000 },
  activeUsers: { min: 2000, max: 10000, step: 2000, default: 2000 },
  maintenance: {
    standard: { base: 99900, includedUsers: 1000, blockUsers: 500, blockPrice: 25000 },
    client: { minimum: 100000, coveredUsers: 2000, holdUntilUsers: 3000 },
  },
  adminSuite: 100000,
  development: [
    {
      id: "advancedRuleSystem",
      name: "Advanced Rule System",
      summary:
        "Adds alternative (OR) conditions alongside today's AND-based rules, so business rules and automated decisions can follow more of the ways your organization really works.",
      price: 124900,
    },
    {
      id: "trainerDocumentResources",
      name: "Independent Trainer Center: Document Resources",
      summary:
        "A dedicated library for PDF documents and other approved educational material, separate from the video library, organized and shared by authorized administrators.",
      price: 94900,
    },
  ],
  migrations: {
    items: [
      {
        id: "chargebackHandler",
        name: "Chargeback Handler: web migration",
        summary: "Brings chargeback administration from the desktop software into your web administration platform.",
        price: 299900,
      },
      {
        id: "telegramHandler",
        name: "Telegram Handler: web migration",
        summary: "Brings Telegram administration from the desktop software into your web administration platform.",
        price: 299900,
      },
    ],
    packageName: "Administration Migration Package",
    packagePrice: 499900,
  },
  ai: {
    suiteName: "ACBYTES AI Suite",
    developmentBillingPercent: 50,
    modules: {
      navigationAssistant: {
        id: "navigationAssistant",
        name: "AI Platform Navigation Assistant",
        summary: "Helps every member find resources, use the platform and get started faster.",
        capabilities: [
          "Personalized guidance through the platform",
          "Help with onboarding and adoption",
          "Finds the right training videos and resources",
          "Works only with approved platform services and data",
          "Answers based on each person's permissions and available features",
        ],
        hybrid: { implementation: 999900, monthly: 89900 },
        subscription: { monthly: 129900 },
        estimatedDevelopmentMonths: 2,
      },
      businessKnowledgeAssistant: {
        id: "businessKnowledgeAssistant",
        name: "AI Business Knowledge Assistant",
        summary:
          "Guidance grounded in your approved training, methods and documented expertise, so members can understand and apply them.",
        capabilities: [
          "Retrieves relevant business knowledge",
          "Guidance grounded in your approved training",
          "Help with real business scenarios",
          "Finds relevant educational resources",
          "Processes, transcribes and organizes approved training content",
          "Keeps the knowledge base up to date within the agreed scope",
        ],
        hybrid: { implementation: 1499900, monthly: 149900 },
        subscription: { monthly: 219900 },
        estimatedDevelopmentMonths: 3,
      },
    },
    suite: {
      hybrid: {
        implementation: 1249900,
        monthly: 199900,
        shares: { navigationAssistant: 75000, businessKnowledgeAssistant: 124900 },
      },
      subscription: {
        monthly: 249900,
        shares: { navigationAssistant: 92900, businessKnowledgeAssistant: 157000 },
      },
    },
  },
  measurement: [
    "Active users are unique people who sign in, averaged over a rolling three months.",
    "Pricing is reviewed quarterly, and any change is announced in advance.",
    "Moving the slider explores scenarios only. It does not change what you are billed.",
  ],
  terms: [
    "All prices are in CAD, plus 5% tax and processing fees, as on your current invoices.",
    "One-time development and migration projects each need separate approval.",
    "Hybrid licensing: a one-time implementation fee, charged as development starts, plus monthly licensing from the day the module is available to your users.",
    "Subscription-based development: 50% of the monthly licence while a module is in development, then 100% once it is available to your users.",
    "Proposed commitment: 12 months after availability for hybrid licensing, 24 months for subscription-based development.",
    "Third-party AI usage, external processing services and related infrastructure are paid directly by you.",
    "AI usage is subject to reasonable usage limits and agreed operational policies.",
    "The underlying proprietary software and intellectual property remain with ACBYTES.",
    "Material changes in scope need separate approval.",
    "Development timelines are estimates and depend on finalized requirements.",
    "Final commercial terms are subject to a written agreement.",
  ],
}
