import type { Cents } from "./types.ts"

const whole = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 })
const exact = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", currencyDisplay: "narrowSymbol", minimumFractionDigits: 2 })

/** "$1,000" for whole dollars, "$1,249.50" otherwise. */
export function money(cents: Cents): string {
  return cents % 100 === 0 ? whole.format(cents / 100) : exact.format(cents / 100)
}

export function users(count: number): string {
  return count.toLocaleString("en-CA")
}
