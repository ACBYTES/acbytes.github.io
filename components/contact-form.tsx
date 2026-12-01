"use client"

import { useRef, useState, type FormEvent } from "react"
import { AnimatedSuccessDialog } from "@/components/consultation-request-success-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { site } from "@/lib/site"

const FORM_ENDPOINT =
  "https://docs.google.com/forms/u/0/d/e/1FAIpQLSfn8qQcIYLzCsf2Nw3g4A1WrTTAu9wo35JcBEzsDuupkfl-zA/formResponse"

/** Google Form entry ids, keyed by field name. */
const FORM_ENTRIES = {
  firstName: "entry.1484754187",
  lastName: "entry.1473841677",
  email: "entry.1278843840",
  company: "entry.1802342268",
  phone: "entry.53388809",
  message: "entry.1311724580",
} as const

const fieldClass =
  "h-12 border-rule bg-white text-base text-navy placeholder:text-slate/80 focus-visible:ring-cyan md:text-base"
const labelClass = "mb-2 block text-sm font-semibold text-navy"

const fields = [
  { name: "firstName", label: "First name", type: "text", required: true, autoComplete: "given-name" },
  { name: "lastName", label: "Last name", type: "text", required: false, autoComplete: "family-name" },
  { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
  { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization" },
] as const

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = formRef.current
    if (!form || loading) return

    const data = new FormData(form)
    const body = new URLSearchParams()
    for (const [name, entry] of Object.entries(FORM_ENTRIES)) {
      body.append(entry, String(data.get(name) ?? ""))
    }

    setLoading(true)
    setFailed(false)
    try {
      await fetch(FORM_ENDPOINT, {
        method: "POST",
        mode: "no-cors", // Google Forms sends no CORS headers, so the response is opaque
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      })
      setOpen(true)
      form.reset()
    } catch {
      setFailed(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.name}>
              <Label htmlFor={field.name} className={labelClass}>
                {field.label} {field.required ? null : <span className="font-normal text-slate">(optional)</span>}
              </Label>
              <Input
                id={field.name}
                name={field.name}
                type={field.type}
                required={field.required}
                autoComplete={field.autoComplete}
                className={fieldClass}
              />
            </div>
          ))}
        </div>
        <div>
          <Label htmlFor="phone" className={labelClass}>
            Phone
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            pattern="^\+\d{8,15}$"
            title="Include your country code, digits only, for example +12345678900"
            aria-describedby="phone-hint"
            placeholder="+12345678900"
            className={fieldClass}
          />
          <p id="phone-hint" className="mt-2 text-sm text-slate">
            Include your country code, with no spaces.
          </p>
        </div>
        <div>
          <Label htmlFor="message" className={labelClass}>
            What would you like to make easier?
          </Label>
          <Textarea
            id="message"
            name="message"
            required
            placeholder="Tell us about the work that takes too long, the tools that do not talk to each other, or the idea you want to build."
            className={`${fieldClass} min-h-[9rem] py-3`}
          />
        </div>
        <Button type="submit" variant="navy" size="xl" className="w-full" disabled={loading}>
          {loading ? "Sending..." : "Request a consultation"}
        </Button>
        <p aria-live="polite" className="text-sm text-slate">
          {failed ? (
            <span className="font-semibold text-destructive">
              Your message could not be sent. Please try again, or email us at{" "}
              <a href={`mailto:${site.email}`} className="underline">
                {site.email}
              </a>
              .
            </span>
          ) : (
            site.noCostOffer
          )}
        </p>
      </form>
      <AnimatedSuccessDialog open={open} setOpen={setOpen} />
    </>
  )
}
