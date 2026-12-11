import type { ProposalConfig } from "./types.ts"

/** Proposal for Nima Attar Inc. All amounts in CAD cents, before tax. */
export const corefinProposal: ProposalConfig = {
  id: "corefin",
  pricingVersion: "2026-12-b",
  clientName: "Nima Attar Inc.",
  trainerName: "Nima",
  taxNote:
    "All prices are in Canadian dollars and do not include tax. 5% tax and processing fees are added on top of your final total, just as on your current invoices.",
  beforeTaxLabel: "before 5% tax and processing fees",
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
      price: 59900,
      monthly: 19900,
    },
    {
      id: "trainerDocumentResources",
      name: "Independent Trainer Center: Document Resources",
      summary:
        "A dedicated library for PDF documents and other approved educational material, separate from the video library, organized and shared by authorized administrators.",
      price: 59900,
    },
  ],
  migrations: {
    items: [
      {
        id: "chargebackHandler",
        name: "Chargeback Handler: web migration",
        summary: "Brings chargeback administration from the desktop software into your web administration platform.",
        price: 199900,
      },
      {
        id: "telegramHandler",
        name: "Telegram Handler: web migration",
        summary: "Brings Telegram administration from the desktop software into your web administration platform.",
        price: 199900,
      },
    ],
    packageName: "Administration Migration Package",
    packagePrice: 349900,
  },
  ai: {
    suiteName: "ACBYTES AI Suite",
    commitmentMonths: 12,
    usageNote:
      "AI model usage (API) costs are not included in these prices. They are a separate cost, paid directly by you, based on how much the assistants are used and how much content is processed in the Knowledge Center.",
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
        monthly: 129900,
        estimatedDevelopmentMonths: 2,
      },
      businessKnowledgeAssistant: {
        id: "businessKnowledgeAssistant",
        name: "AI Business Knowledge Assistant",
        summary:
          "Guidance grounded in your approved training, methods and documented expertise, so members can understand and apply them. Your administrators keep its knowledge current through a built-in Knowledge Center.",
        capabilities: [
          "Retrieves relevant business knowledge",
          "Guidance grounded in your approved training",
          "Help with real business scenarios",
          "Finds relevant educational resources",
          "Knowledge Center: administrators add videos, recordings, PDFs, slides and documents",
          "Videos and recordings are transcribed and organized automatically",
          "Review and approve content before the assistant uses it",
          "Each item follows your existing roles, so people only get answers from content they can see",
          "Answers show which video or document they came from",
        ],
        monthly: 199900,
        estimatedDevelopmentMonths: 3,
      },
    },
    suite: {
      monthly: 299900,
      shares: { navigationAssistant: 118100, businessKnowledgeAssistant: 181800 },
    },
  },
  measurement: [
    "Active users are unique people who sign in, averaged over a rolling three months.",
    "Pricing is reviewed quarterly, and any change is announced in advance.",
    "Moving the slider explores scenarios only. It does not change what you are billed or any total in this proposal.",
  ],
  terms: [
    "Prices shown do not include tax. 5% tax and processing fees are added on top of every amount, just as on your current invoices.",
    "One-time development and migration projects each need separate approval.",
    "AI solutions are offered by subscription, with no upfront or setup fee: 50% of the monthly license while an assistant is in development, then 100% once it is available to your users.",
    "AI solutions have a minimum 12-month commitment, counted from when each assistant is available to your users.",
    "Third-party AI usage, external processing services and related infrastructure are paid directly by you.",
    "AI usage is subject to reasonable usage limits and agreed operational policies.",
    "ACBYTES builds and maintains the Knowledge Center and the AI assistants. Your administrators add, review and manage the content they learn from; processing that content (such as transcribing videos) is part of AI model usage.",
    "The underlying proprietary software and intellectual property remain with ACBYTES.",
    "Material changes in scope need separate approval.",
    "Development timelines are estimates and depend on finalized requirements.",
    "Final commercial terms are subject to a written agreement.",
  ],
}
