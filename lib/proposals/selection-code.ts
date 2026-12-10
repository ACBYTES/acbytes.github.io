import type { LicensingModel, ProposalConfig, ProposalSelection } from "./types.ts"

/**
 * Shareable selection codes: "ACB-P1." + base64url(compact JSON).
 * Encoding is not encryption or proof of anything; a code is only a requested selection,
 * and prices are always recalculated from the local configuration.
 */
export const CODE_PREFIX = "ACB-P1."
export const MAX_INPUT_LENGTH = 600
const SCHEMA_VERSION = 1

const MODELS: LicensingModel[] = ["none", "hybrid", "subscription"]

interface Compact {
  v: number
  p: string
  pv: string
  u: number
  d: [0 | 1, 0 | 1]
  m: [0 | 1, 0 | 1]
  a: [number, number]
}

function toBase64Url(text: string): string {
  return btoa(text).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

function fromBase64Url(text: string): string {
  const padded = text.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((text.length + 3) % 4)
  return atob(padded)
}

const bit = (value: boolean): 0 | 1 => (value ? 1 : 0)

export function encodeSelection(selection: ProposalSelection): string {
  const compact: Compact = {
    v: SCHEMA_VERSION,
    p: selection.proposalId,
    pv: selection.pricingVersion,
    u: selection.projectedActiveUsers,
    d: [bit(selection.development.advancedRuleSystem), bit(selection.development.trainerDocumentResources)],
    m: [bit(selection.migration.chargebackHandler), bit(selection.migration.telegramHandler)],
    a: [MODELS.indexOf(selection.ai.navigationAssistant), MODELS.indexOf(selection.ai.businessKnowledgeAssistant)],
  }
  return CODE_PREFIX + toBase64Url(JSON.stringify(compact))
}

export function shareUrl(pageUrl: string, selection: ProposalSelection): string {
  return `${pageUrl.split("#")[0]}#selection=${encodeSelection(selection)}`
}

export type DecodeError = "empty" | "too-long" | "format" | "version" | "proposal" | "pricing" | "invalid"

export type DecodeResult = { ok: true; selection: ProposalSelection } | { ok: false; error: DecodeError }

export const decodeErrorMessage: Record<DecodeError, string> = {
  empty: "Paste a selection code or a proposal link.",
  "too-long": "That code is longer than any valid selection code.",
  format: "That doesn't look like an ACBYTES selection code.",
  version: "This code was made by a newer version of the proposal page.",
  proposal: "This code belongs to a different proposal.",
  pricing: "This code was made with earlier pricing. Please make your choices again.",
  invalid: "This code contains a choice this proposal doesn't offer.",
}

/** Pulls the code out of a raw code, a "#selection=" fragment or a full proposal link. */
export function extractCode(input: string): string {
  const trimmed = input.trim()
  const marker = trimmed.indexOf("selection=")
  const code = marker >= 0 ? trimmed.slice(marker + "selection=".length) : trimmed
  const raw = code.split(/[&\s]/)[0] ?? ""
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw // Not URI-encoded; validation below rejects anything malformed.
  }
}

const isBit = (x: unknown): x is 0 | 1 => x === 0 || x === 1
const isPair = <T>(x: unknown, check: (y: unknown) => y is T): x is [T, T] =>
  Array.isArray(x) && x.length === 2 && check(x[0]) && check(x[1])
const isModelIndex = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0 && (x as number) < MODELS.length

export function decodeSelection(input: string, config: ProposalConfig): DecodeResult {
  if (!input.trim()) return { ok: false, error: "empty" }
  if (input.length > MAX_INPUT_LENGTH * 4) return { ok: false, error: "too-long" }
  const code = extractCode(input)
  if (code.length > MAX_INPUT_LENGTH) return { ok: false, error: "too-long" }
  if (!code.startsWith(CODE_PREFIX)) return { ok: false, error: "format" }

  let parsed: unknown
  try {
    const body = code.slice(CODE_PREFIX.length)
    if (!/^[A-Za-z0-9_-]+$/.test(body)) return { ok: false, error: "format" }
    parsed = JSON.parse(fromBase64Url(body))
  } catch {
    return { ok: false, error: "format" }
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return { ok: false, error: "format" }

  const c = parsed as Partial<Compact>
  if (c.v !== SCHEMA_VERSION) return { ok: false, error: typeof c.v === "number" && c.v > SCHEMA_VERSION ? "version" : "format" }
  if (c.p !== config.id) return { ok: false, error: "proposal" }
  if (c.pv !== config.pricingVersion) return { ok: false, error: "pricing" }

  const { min, max, step } = config.activeUsers
  const usersValid = Number.isInteger(c.u) && (c.u as number) >= min && (c.u as number) <= max && ((c.u as number) - min) % step === 0
  if (!usersValid || !isPair(c.d, isBit) || !isPair(c.m, isBit) || !isPair(c.a, isModelIndex)) {
    return { ok: false, error: "invalid" }
  }

  return {
    ok: true,
    selection: {
      schemaVersion: 1,
      proposalId: config.id,
      pricingVersion: config.pricingVersion,
      projectedActiveUsers: c.u as number,
      development: { advancedRuleSystem: c.d[0] === 1, trainerDocumentResources: c.d[1] === 1 },
      migration: { chargebackHandler: c.m[0] === 1, telegramHandler: c.m[1] === 1 },
      ai: { navigationAssistant: MODELS[c.a[0]], businessKnowledgeAssistant: MODELS[c.a[1]] },
    },
  }
}

export function storageKey(config: ProposalConfig): string {
  return `acbytes-proposal:${config.id}:${config.pricingVersion}`
}
