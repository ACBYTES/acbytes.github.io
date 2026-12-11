import { test } from "node:test"
import assert from "node:assert/strict"
import { MODEL_PRICES, estimateModel, usd, voiceMinutes, type UsageInputs } from "./ai-usage.ts"

const byName = (name: string) => MODEL_PRICES.find((m) => m.name === name)!
const base: UsageInputs = { users: 2000, requestsPerUser: 20, size: "typical", screenshotPercent: 20, voicePercent: 10 }
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.005, `${a} != ${b}`)

test("2,000 users x 20 typical requests, 20% with a screenshot", () => {
  // 40,000 requests; input 4,000 + 20% x 1,600 = 4,320 tokens each; output 600 each
  close(estimateModel(byName("Claude Haiku 5.5"), base).monthly, 172.8 * 0.1 + 24 * 0.5)
  close(estimateModel(byName("Claude Sonnet 5.5"), base).monthly, 172.8 * 2 + 24 * 10)
  close(estimateModel(byName("GPT-6.2 Astra"), base).monthly, 172.8 * 8 + 24 * 40)
  close(estimateModel(byName("Claude Sonnet 5.5"), base).perUser, (172.8 * 2 + 24 * 10) / 2000)
})

test("text-only models ignore screenshots", () => {
  close(estimateModel(byName("DeepSeek V4 Pro"), base).monthly, 160 * 1.32 + 24 * 3.96)
})

test("Amazon Ergo is text only at $1 in and $3 out per million tokens", () => {
  close(estimateModel(byName("Amazon Ergo 1.0"), base).monthly, 160 * 1 + 24 * 3)
  assert.ok(!MODEL_PRICES.some((m) => m.name.includes("Nova")), "Nova rows were replaced by Ergo")
})

test("voice minutes and formatting", () => {
  assert.equal(voiceMinutes(base), 2000) // 4,000 voice requests x 30 seconds
  assert.equal(usd(1171.2), "US$1,171")
  assert.equal(usd(0.0146), "US$0.01")
  assert.equal(usd(0.004), "under US$0.01")
  assert.equal(usd(0), "US$0.00")
})

test("every model has a positive input and output price", () => {
  for (const m of MODEL_PRICES) assert.ok(m.input > 0 && m.output > 0, m.name)
})
