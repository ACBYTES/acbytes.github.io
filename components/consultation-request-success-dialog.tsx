"use client"

import { CheckCircle } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { cssVars } from "@/lib/css-vars"
import { site } from "@/lib/site"

interface AnimatedSuccessDialogProps {
  open: boolean
  setOpen: (open: boolean) => void
}

const timeline = [
  { title: "Review", body: "We read what you sent and look for where software could help." },
  { title: "Initial meeting", body: "We talk through how the work happens today." },
  { title: "Planning", body: "We shape a plan tailored to your business." },
]

export function AnimatedSuccessDialog({ open, setOpen }: AnimatedSuccessDialogProps) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[92svh] max-w-lg gap-0 overflow-y-auto rounded-2xl border-white/10 bg-navy p-8 text-white sm:p-10">
        <CheckCircle aria-hidden="true" className="enter size-12 text-cyan" />
        <DialogTitle className="enter mt-6 text-display-3 font-semibold" style={cssVars({ "--i": 1 })}>
          Thank you. Your request is in.
        </DialogTitle>
        <DialogDescription className="enter mt-3 text-base leading-relaxed text-haze" style={cssVars({ "--i": 2 })}>
          We have received your consultation request and will start reviewing it shortly.
        </DialogDescription>
        <ol className="relative mt-8 space-y-5">
          {timeline.map((step, i) => (
            <li
              key={step.title}
              className="enter relative pl-9 before:absolute before:-bottom-5 before:left-[0.4375rem] before:top-3 before:w-0.5 before:bg-cyan/40 last:before:hidden"
              style={cssVars({ "--i": 4 + i * 2 })}
            >
              <span aria-hidden="true" className="absolute left-0 top-1.5 size-4 rounded-full border-4 border-cyan bg-navy" />
              <p className="font-semibold">{step.title}</p>
              <p className="text-sm text-haze">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 font-semibold">{site.noCostOffer}</p>
        <p className="mt-8 border-t border-white/10 pt-6 text-sm text-haze">
          Questions? Reach us at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-cyan-bright underline-offset-4 hover:underline">
            {site.email}
          </a>
        </p>
      </DialogContent>
    </Dialog>
  )
}
