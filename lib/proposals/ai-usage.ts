/**
 * Example AI model usage costs, shown to clients so they understand that model (API) usage
 * is a separate cost paid to the provider. Prices are USD per million tokens, standard tier,
 * no caching or batch discounts, as published on the date below. Estimates only.
 */

export const AI_PRICES_CHECKED = "December 10, 2026"

export interface ModelPrice {
  provider: "Anthropic" | "OpenAI" | "Google" | "DeepSeek" | "Amazon"
  name: string
  /** USD per million input tokens. */
  input: number
  /** USD per million output tokens. */
  output: number
  /** Accepts screenshots and other images. */
  images: boolean
  note?: string
}

export const MODEL_PRICES: ModelPrice[] = [
  { provider: "Anthropic", name: "Claude Haiku 5.5", input: 0.1, output: 0.5, images: true },
  { provider: "Anthropic", name: "Claude Sonnet 5.5", input: 2, output: 10, images: true },
  { provider: "Anthropic", name: "Claude Opus 5.5", input: 4, output: 20, images: true },
  { provider: "OpenAI", name: "GPT-6 Luna", input: 0.1, output: 0.5, images: true },
  { provider: "OpenAI", name: "GPT-6.2 Sol", input: 2, output: 10, images: true },
  { provider: "OpenAI", name: "GPT-6.2 Astra", input: 8, output: 40, images: true },
  { provider: "Google", name: "Gemini 3.1 Flash-Lite", input: 0.25, output: 1.5, images: true },
  { provider: "Google", name: "Gemini 3.8 Flash", input: 1.5, output: 7.5, images: true, note: "Price from January 1, 2027" },
  { provider: "Google", name: "Gemini 3.1 Pro (preview)", input: 2, output: 12, images: true },
  { provider: "DeepSeek", name: "DeepSeek Flash (V4.1)", input: 0.3, output: 1.2, images: true, note: "Peak-hour price; half outside peak hours" },
  { provider: "DeepSeek", name: "DeepSeek V4 Pro", input: 1.32, output: 3.96, images: false, note: "Peak-hour price; half outside peak hours. Text only" },
  { provider: "Amazon", name: "Amazon Ergo 1.0", input: 1, output: 3, images: false, note: "Text only. Global routing; US-only routing costs 10% more" },
]

/** Voice messages are first turned into text by a speech-to-text service, billed per minute of audio. */
export const SPEECH_TO_TEXT = [
  { name: "OpenAI speech-to-text (gpt-transcribe)", perMinute: 0.0045 },
  { name: "Amazon Transcribe", perMinute: 0.006 },
] as const

export const SOURCES = [
  { label: "Anthropic", href: "https://platform.claude.com/docs/en/about-claude/pricing" },
  { label: "OpenAI", href: "https://developers.openai.com/api/docs/pricing" },
  { label: "Google", href: "https://aistudio.google.com/docs/pricing" },
  { label: "DeepSeek", href: "https://api-docs.deepseek.com/quick_start/pricing" },
  { label: "Amazon Ergo", href: "https://aws.amazon.com/products/ergo/pricing/" },
  { label: "Amazon Transcribe", href: "https://aws.amazon.com/transcribe/pricing/" },
] as const

/** How much each request carries: instructions, retrieved knowledge and history in, the answer out. */
export const REQUEST_SIZES = {
  light: { label: "Short questions", input: 1500, output: 300 },
  typical: { label: "Typical", input: 4000, output: 600 },
  heavy: { label: "Detailed answers", input: 10000, output: 1000 },
} as const
export type RequestSize = keyof typeof REQUEST_SIZES

/** A typical screenshot, about 1920x1080, after the provider resizes it. Counts differ by provider. */
export const TOKENS_PER_SCREENSHOT = 1600
export const MINUTES_PER_VOICE_MESSAGE = 0.5

export interface UsageInputs {
  users: number
  requestsPerUser: number
  size: RequestSize
  /** Percent of requests that include a screenshot. */
  screenshotPercent: number
  /** Percent of requests asked by voice. */
  voicePercent: number
}

export interface ModelEstimate {
  model: ModelPrice
  /** USD a month for all users. */
  monthly: number
  /** USD a month per user. */
  perUser: number
}

export function estimateModel(model: ModelPrice, inputs: UsageInputs): ModelEstimate {
  const requests = inputs.users * inputs.requestsPerUser
  const size = REQUEST_SIZES[inputs.size]
  const imageTokens = model.images ? (TOKENS_PER_SCREENSHOT * inputs.screenshotPercent) / 100 : 0
  const inputTokens = requests * (size.input + imageTokens)
  const outputTokens = requests * size.output
  const monthly = (inputTokens * model.input + outputTokens * model.output) / 1_000_000
  return { model, monthly, perUser: inputs.users > 0 ? monthly / inputs.users : 0 }
}

export function voiceMinutes(inputs: UsageInputs): number {
  return (inputs.users * inputs.requestsPerUser * inputs.voicePercent * MINUTES_PER_VOICE_MESSAGE) / 100
}

const usd0 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
const usd2 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** "US$1,234" for larger amounts, "US$0.06" below ten dollars, "under US$0.01" for tiny ones. */
export function usd(amount: number): string {
  if (amount > 0 && amount < 0.01) return "under US$0.01"
  return "US" + (amount >= 10 ? usd0 : usd2).format(amount)
}
