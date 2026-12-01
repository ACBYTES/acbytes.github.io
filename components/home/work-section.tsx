import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container } from "@/components/shared/container"
import { CtaLink } from "@/components/shared/cta-link"
import { Illustration } from "@/components/shared/illustrations"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { secondaryCta } from "@/lib/site"
import { ScrollScene } from "@/components/shared/scroll-scene"
import { SplitWords } from "@/components/shared/split-words"
import { cssVars, scrubRange } from "@/lib/css-vars"
import { featuredProjects, projectsData } from "@/utils/project-data"
import { cn } from "@/lib/utils"

const clients = Array.from(new Set(projectsData.map((project) => project.company)))

/** The client's own words from the previous site, shortened with ellipses. Never add wording a client did not give. */
const testimonial =
  "“Working with ACBYTES has completely changed the way we operate. … Our team can now focus on more important, strategic work. … It's made a huge difference.”"

/** Client stories stack like a deck: each one holds while the next arrives over it. */
export function WorkSection() {
  return (
    <section aria-labelledby="work-title" className="relative z-10 rounded-t-panel bg-white pb-24 pt-24 text-navy sm:pt-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="work-title" tone="light" title="Real businesses, running with less friction." accent={["less", "friction"]} />
          <CtaLink {...secondaryCta} variant="outlineLight" className="self-start lg:self-auto" />
        </div>

        <div className="mt-14 space-y-6 lg:space-y-10">
          {featuredProjects.map((project, i) => (
            <div
              key={project.slug}
              className="pin:sticky pin:top-[calc(6rem+var(--i)*1.25rem)]"
              style={cssVars({ "--i": i })}
            >
              <article
                className={cn(
                  "grid overflow-hidden rounded-panel shadow-[0_-14px_40px_-24px_rgb(var(--navy-deep)/0.5)] lg:min-h-[min(34rem,72vh)] lg:grid-cols-2",
                  i % 2 === 0 ? "bg-navy text-white" : "bg-cyan-tint text-navy",
                )}
              >
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                  <p className={cn("font-semibold", i % 2 === 0 ? "text-cyan-bright" : "text-cyan-ink")}>
                    {project.company} <span className="font-medium opacity-80">· {project.story.industry}</span>
                  </p>
                  <h3 className="mt-4 text-display-3 font-semibold">{project.story.headline}</h3>
                  <p className={cn("mt-5 text-lead", i % 2 === 0 ? "text-haze" : "text-slate")}>{project.story.summary}</p>
                  {project.story.stats ? (
                    <dl className="mt-6 flex gap-10">
                      {project.story.stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col-reverse">
                          <dt className={i % 2 === 0 ? "text-haze" : "text-slate"}>{stat.label}</dt>
                          <dd className="text-display-3 font-semibold text-cyan">{stat.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  <ul className="mt-6 space-y-2.5">
                    {project.story.impact.slice(0, 2).map((item) => (
                      <li key={item} className="flex gap-3 font-medium">
                        <span aria-hidden="true" className="mt-[0.45rem] size-2.5 shrink-0 rounded-full border-2 border-cyan" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/projects/${project.slug}/`}
                    className="group mt-8 inline-flex items-center gap-2 self-start font-semibold underline decoration-cyan decoration-2 underline-offset-[6px]"
                  >
                    Read the {project.company} story
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 ease-brand group-hover:translate-x-1" />
                  </Link>
                </div>
                <Reveal className={cn("grid min-h-[20rem] place-items-center p-7 sm:p-10", i % 2 === 0 ? "bg-navy-raised/60" : "bg-navy")}>
                  <Illustration kind={project.story.illustration} className="w-full" />
                </Reveal>
              </article>
            </div>
          ))}
        </div>

        <div className="mt-24 grid gap-14 lg:mt-32 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <h3 className="text-display-3 font-semibold">A platform changes what a business can do.</h3>
            <Reveal index={1}>
              <p className="mt-5 text-lead text-slate">
                When everything runs in one place, operations get more efficient, people are easier to support, and teams
                have the structure to keep growing. That is why we build them.
              </p>
            </Reveal>
          </div>
          <ScrollScene track="view">
            <figure>
              <blockquote className="text-display-3 font-semibold">
                <p>
                  <SplitWords
                    text={testimonial}
                    wordClassName="scrub scrub-dim"
                    wordStyle={(i, total) => scrubRange((i / total) * 0.85, (i / total) * 0.85 + 0.1)}
                  />
                </p>
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 font-semibold text-cyan-ink">
                <span aria-hidden="true" className="size-3 rounded-full border-[3px] border-current" />
                An ACBYTES client
              </figcaption>
            </figure>
          </ScrollScene>
        </div>

        <Reveal className="mt-24 lg:mt-32">
          <p className="text-center font-medium text-slate">We have built for</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-4 text-xl font-semibold text-navy/75">
            {clients.map((client) => (
              <li key={client}>{client}</li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
