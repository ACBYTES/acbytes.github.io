import { Container } from "@/components/shared/container"
import { ScrollScene } from "@/components/shared/scroll-scene"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/shared/reveal"
import { scrubRange } from "@/lib/css-vars"

const steps = [
  {
    title: "We learn your business",
    body: "We spend time inside your day-to-day, watching how work really moves and listening to the people who do it.",
  },
  {
    title: "We find what is worth changing",
    body: "Together we look at each task and decide where software will make a difference, and where it would not.",
  },
  {
    title: "We build it with you",
    body: "You see working versions early. Your team's feedback shapes them, so the result fits from the first day.",
  },
  {
    title: "We stay until it sticks",
    body: "We roll it out, train your people and keep improving it as your business changes.",
  },
]

const principles = [
  {
    title: "Plain language, always",
    body: "We turn what your team tells us into software, and explain every decision in terms of your business.",
  },
  {
    title: "Made for the people using it",
    body: "Our solutions are designed for staff who are not technical, and refined with their feedback.",
  },
  {
    title: "In your hands, not ours",
    body: "We build in the controls your team needs to adjust content, roles and rules without calling a developer.",
  },
]

/** How an engagement works, and what it is like to work with ACBYTES. */
export function AboutSection() {
  return (
    <section id="about" className="relative bg-mist py-24 text-navy sm:py-32">
      <Container>
        <SectionHeading tone="light" title="We start in your office, not in our code." accent={["your", "office"]}>
          Good software comes from understanding the work first. Here is what an engagement looks like.
        </SectionHeading>

        <ScrollScene track="view" className="relative mt-16 lg:mt-24">
          <span aria-hidden="true" className="absolute bottom-0 left-[0.6875rem] top-2 w-0.5 bg-rule lg:bottom-auto lg:left-0 lg:right-0 lg:top-[0.6875rem] lg:h-0.5 lg:w-auto">
            <span className="scrub scrub-y block size-full bg-cyan lg:scrub-x" style={scrubRange(0.1, 0.95)} />
          </span>
          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-10">
            {steps.map((step, i) => (
              <li key={step.title} className="relative pl-12 lg:pl-0 lg:pt-14">
                <span aria-hidden="true" className="absolute left-0 top-0 grid size-6 place-items-center rounded-full border-[5px] border-rule bg-mist">
                  <span
                    className="scrub scrub-pop absolute -inset-[5px] rounded-full border-[5px] border-cyan"
                    style={scrubRange(0.08 + i * 0.25, 0.16 + i * 0.25)}
                  />
                </span>
                <div className="scrub scrub-rise" style={scrubRange(0.06 + i * 0.2, 0.22 + i * 0.2)}>
                  <h3 className="text-[1.375rem] font-semibold leading-snug">{step.title}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-slate">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </ScrollScene>

        <div className="mt-24 grid gap-px overflow-hidden rounded-panel bg-rule shadow-card lg:mt-32 lg:grid-cols-3">
          {principles.map((principle, i) => (
            <div key={principle.title} className="bg-white p-8 sm:p-10">
              <Reveal index={i}>
                <h3 className="text-xl font-semibold">{principle.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{principle.body}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
