import type { Metadata } from "next"
import { Mail, MapPin } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Container } from "@/components/shared/container"
import { SplitWords } from "@/components/shared/split-words"
import { cssVars } from "@/lib/css-vars"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell ACBYTES what is slowing your business down. The initial meeting and planning phase is at no cost.",
  alternates: { canonical: "/contact/" },
}

const expectations = [
  { title: "We review what you send", body: "We read your description and look for where software could help." },
  { title: "We talk it through", body: "A conversation about how the work happens today and where it gets stuck." },
  { title: "You get a proposal", body: "A plan tailored to your business, so you can decide with the full picture." },
]

export default function ContactPage() {
  return (
    <section className="glow-navy relative overflow-hidden">
      <Container className="relative grid gap-14 pb-24 pt-36 sm:pt-44 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <h1 className="text-display-1 font-semibold">
            <SplitWords text="Let's make work easier." accent={["easier"]} wordClassName="enter" />
          </h1>
          <p className="enter mt-7 max-w-lg text-lead text-haze" style={cssVars({ "--i": 5 })}>
            Tell us what is slowing you down. You do not need a specification or the right technical words, just a
            description of the problem.
          </p>

          <div className="enter mt-12" style={cssVars({ "--i": 8 })}>
            <h2 className="text-xl font-semibold">What happens next</h2>
            <ol className="relative mt-6 space-y-7">
              {expectations.map((step) => (
                <li
                  key={step.title}
                  className="relative pl-10 before:absolute before:-bottom-7 before:left-[0.4375rem] before:top-3 before:w-0.5 before:bg-cyan/40 last:before:hidden"
                >
                  <span aria-hidden="true" className="absolute left-0 top-1.5 size-4 rounded-full border-4 border-cyan bg-navy" />
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-1 leading-relaxed text-haze">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <ul className="enter mt-12 space-y-3" style={cssVars({ "--i": 11 })}>
            <li className="flex items-center gap-3">
              <Mail aria-hidden="true" className="size-5 text-cyan" />
              <a href={`mailto:${site.email}`} className="font-semibold underline-offset-4 hover:underline">
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin aria-hidden="true" className="size-5 text-cyan" />
              {site.serviceArea}
            </li>
          </ul>
        </div>

        <div className="enter" style={cssVars({ "--i": 6 })}>
          <div className="rounded-panel bg-mist p-6 text-navy shadow-float sm:p-10">
            <h2 className="mb-7 text-display-3 font-semibold">Discuss your project</h2>
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  )
}
