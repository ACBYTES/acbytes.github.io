import { test } from "node:test"
import assert from "node:assert/strict"
import { HARDWARE_TIERS, caRange, tierTotal } from "./self-hosting.ts"

test("tier totals add up their parts", () => {
  const one = tierTotal(HARDWARE_TIERS[0])
  assert.equal(one.min, 24000 + 5700 + 1800 + 5200 + 1100 + 450 + 500 + 800)
  assert.equal(one.max, 24400 + 6000 + 2000 + 8300 + 1400 + 800 + 900 + 1500)
  const frontier = tierTotal(HARDWARE_TIERS[2])
  assert.equal(frontier.min, 511200)
  assert.equal(frontier.max, 923000)
})

test("every part has a sensible range and an https link", () => {
  for (const tier of HARDWARE_TIERS)
    for (const p of tier.parts) {
      assert.ok(p.min > 0 && p.max >= p.min, p.name)
      assert.match(p.link.href, /^https:\/\//, p.name)
    }
})

test("ranges read cleanly", () => {
  assert.equal(caRange(39550, 45300, true), "CA$40,000 to $45,000")
  assert.equal(caRange(24000, 24400), "CA$24,000 to $24,400")
  assert.equal(caRange(500, 500), "about CA$500")
  assert.equal(caRange(450, 800), "CA$450 to $800")
})
