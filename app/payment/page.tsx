"use client"

import { Suspense, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Check, Copy } from "lucide-react"
import { Container } from "@/components/shared/container"
import { Button } from "@/components/ui/button"
import { cssVars } from "@/lib/css-vars"
import { site } from "@/lib/site"

const DEFAULT_RECEIVER = "etransfer@acbytes.com"

/** Only ACBYTES addresses are ever shown, so an edited link cannot redirect a payment. */
function trustedReceiver(value: string | null) {
  const receiver = value?.trim() ?? ""
  return /^[a-z0-9._%+-]+@acbytes\.com$/i.test(receiver) ? receiver : DEFAULT_RECEIVER
}

function formatAmount(amount: string) {
  const value = Number.parseFloat(amount)
  return Number.isNaN(value)
    ? "$0.00"
    : `$${value.toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

const steps = [
  { title: "Log into your online banking", body: "Use your bank's website or mobile app." },
  { title: "Choose Interac e-Transfer", body: "Find the e-Transfer or money transfer section." },
  { title: "Enter the payment details", body: "Use the exact amount and recipient email shown here." },
  { title: "Add the message", body: "Include the invoice number and description." },
  { title: "Send the transfer", body: "Review the details, then confirm." },
]

const notes = [
  "No security question is required. We use auto-deposit.",
  "Payment will be processed within 1-2 business days.",
  "You'll receive a confirmation email once received.",
  "Keep your e-Transfer confirmation for your records.",
]

function DetailRow({ label, value, copyLabel }: { label: string; value: string; copyLabel: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Failed to copy text: ", error)
    }
  }

  return (
    <div className="flex items-center justify-between gap-4 border-t border-rule py-4">
      <div className="min-w-0">
        <dt className="text-sm text-slate">{label}</dt>
        <dd className="mt-0.5 text-lg font-semibold [overflow-wrap:anywhere]">{value}</dd>
      </div>
      <Button variant="outlineLight" className="shrink-0" aria-label={copyLabel} onClick={copy}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span aria-live="polite" className="sr-only sm:not-sr-only">
          {copied ? "Copied" : "Copy"}
        </span>
      </Button>
    </div>
  )
}

function PaymentContent() {
  const searchParams = useSearchParams()
  const amount = searchParams.get("amount") || "0.00"
  const receiver = trustedReceiver(searchParams.get("receiver"))
  const invoiceNumber = searchParams.get("invoice") || "INV-001"
  const description = searchParams.get("description") || "Automation Services"

  return (
    <section className="glow-navy">
      <Container className="pb-24 pt-32 sm:pt-40">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="enter min-w-0 rounded-panel bg-white p-6 text-navy shadow-float sm:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h1 className="text-display-3 font-semibold">Invoice payment</h1>
              <p className="break-words font-semibold text-cyan-ink">{invoiceNumber}</p>
            </div>
            <p className="mt-8 text-slate">Amount due</p>
            <p className="mt-1 break-words text-display-1 font-semibold tabular-nums">{formatAmount(amount)}</p>
            <p className="mt-3 text-slate">Payable by Interac e-Transfer</p>
            <dl className="mt-8 border-b border-rule">
              <DetailRow label="Send e-Transfer to" value={receiver} copyLabel="Copy e-Transfer address" />
              <DetailRow label="Amount" value={amount} copyLabel="Copy amount" />
              <DetailRow label="Invoice number" value={invoiceNumber} copyLabel="Copy invoice number" />
              <DetailRow label="Description / message" value={description} copyLabel="Copy description" />
            </dl>
            <p className="mt-6 leading-relaxed text-slate">
              Questions about this payment? Write to{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-cyan-ink underline underline-offset-4">
                {site.email}
              </a>
              .
            </p>
          </div>

          <div className="lg:pt-6">
            <h2 className="enter text-display-3 font-semibold" style={cssVars({ "--i": 3 })}>
              How to pay
            </h2>
            <ol className="mt-8">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className="enter relative pb-6 pl-10 before:absolute before:bottom-0 before:left-[0.4375rem] before:top-3 before:w-0.5 before:bg-cyan/40 last:before:hidden"
                  style={cssVars({ "--i": 4 + i })}
                >
                  <span aria-hidden="true" className="absolute left-0 top-1.5 size-4 rounded-full border-4 border-cyan bg-navy" />
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-1 leading-relaxed text-haze">{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="enter mt-4 border-t border-white/15 pt-6" style={cssVars({ "--i": 10 })}>
              <h2 className="font-semibold">Good to know</h2>
              <ul className="mt-3 space-y-2 leading-relaxed text-haze">
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="glow-navy grid min-h-svh place-items-center">
          <p className="text-haze">Loading payment details...</p>
        </div>
      }
    >
      <PaymentContent />
    </Suspense>
  )
}
