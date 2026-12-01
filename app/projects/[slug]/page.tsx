import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { Container } from "@/components/shared/container"
import { CtaBand } from "@/components/shared/cta-band"
import { Illustration } from "@/components/shared/illustrations"
import { PageHero } from "@/components/shared/page-hero"
import { Reveal } from "@/components/shared/reveal"
import { ScrollScene } from "@/components/shared/scroll-scene"
import { StickyStory } from "@/components/shared/sticky-story"
import { EcosystemScene } from "@/components/work/ecosystem-scene"
import { SectionHeading } from "@/components/shared/section-heading"
import { cssVars, scrubRange } from "@/lib/css-vars"
import { site } from "@/lib/site"
import { getProject, projectsData } from "@/utils/project-data"

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return projectsData.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  return {
    title: `${project.story.headline} (${project.company})`,
    description: project.story.summary,
    alternates: { canonical: `/projects/${project.slug}/` },
  }
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const project = getProject((await params).slug)
  if (!project) notFound()

  const { story } = project
  const next = projectsData[(projectsData.indexOf(project) + 1) % projectsData.length]
  const challengeWords = story.challenge.split(" ")

  return (
    <article>
      <PageHero title={story.headline} lead={story.summary}>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/projects/" className="inline-flex items-center gap-2 font-semibold text-white/85 hover:text-white">
            <ArrowLeft aria-hidden="true" className="size-4 text-cyan" /> All client stories
          </Link>
          <p className="font-semibold text-cyan-bright">
            {project.company} <span className="font-medium text-haze">· {story.industry}</span>
          </p>
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-white underline decoration-cyan decoration-2 underline-offset-[6px]"
            >
              Visit {project.title}
              <ExternalLink aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
        </div>
        {story.stats ? (
          <dl className="enter mt-14 flex flex-wrap gap-x-16 gap-y-8 border-t border-white/15 pt-10" style={cssVars({ "--i": 10 })}>
            {story.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-lead text-haze">{stat.label}</dt>
                <dd className="text-display-1 font-semibold text-cyan">{stat.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </PageHero>

      <section className="bg-white py-20 text-navy sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <ScrollScene track="view" className="lg:self-center">
            <h2 className="font-semibold text-cyan-ink">The challenge</h2>
            <p className="mt-5 text-display-3 font-semibold">
              {challengeWords.map((word, i) => (
                <span
                  key={i}
                  className="scrub scrub-dim"
                  style={scrubRange((i / challengeWords.length) * 0.85, (i / challengeWords.length) * 0.85 + 0.1)}
                >
                  {word}{" "}
                </span>
              ))}
            </p>
          </ScrollScene>
          <Reveal className="lg:self-start">
            <div className="glow-navy grid min-h-[22rem] place-items-center rounded-panel p-8 sm:p-12 lg:min-h-[32rem]">
              <Illustration kind={story.illustration} className="w-full" />
            </div>
          </Reveal>
        </Container>
      </section>

      {story.ecosystem ? <EcosystemScene ecosystem={story.ecosystem} /> : null}

      {story.capabilities ? (
        <section aria-label="Platform capabilities" className="bg-white py-24 text-navy sm:py-28">
          <Container>
            <SectionHeading tone="light" title="What the platform makes possible" accent={["possible"]} />
            <StickyStory steps={story.capabilities} />
          </Container>
        </section>
      ) : null}

      {story.audiences ? (
        <section className="bg-mist pt-20 text-navy sm:pt-28">
          <Container>
            <SectionHeading tone="light" title="One platform, serving every role" />
            <ul className="mt-12 grid gap-px overflow-hidden rounded-panel bg-rule shadow-card sm:grid-cols-2 lg:grid-cols-4">
              {story.audiences.map((audience, i) => (
                <li key={audience.title} className="bg-white p-7 sm:p-8">
                  <Reveal index={i}>
                    <h3 className="text-xl font-semibold">{audience.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate">{audience.body}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="bg-mist py-20 text-navy sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="text-display-3 font-semibold">What we delivered</h2>
            <ScrollScene track="view" className="relative mt-10">
              <span aria-hidden="true" className="absolute bottom-3 left-[0.4375rem] top-3 w-0.5 bg-rule">
                <span className="scrub scrub-y block size-full bg-cyan" style={scrubRange(0.1, 0.95)} />
              </span>
              <ol className="space-y-7">
                {story.delivered.map((item) => (
                  <li key={item} className="relative pl-10 text-lg leading-relaxed">
                    <span aria-hidden="true" className="absolute left-0 top-2 size-4 rounded-full border-4 border-cyan bg-mist" />
                    {item}
                  </li>
                ))}
              </ol>
            </ScrollScene>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-panel bg-navy p-8 text-white sm:p-12">
              <h2 className="text-display-3 font-semibold">What changed</h2>
              {project.savingsApproved && project.savings ? <p className="mt-5 text-display-2 font-semibold text-cyan">{project.savings}</p> : null}
              <ul className="mt-8 space-y-5">
                {story.impact.map((item, i) => (
                  <li key={item}>
                    <Reveal index={i} className="flex gap-4 text-lg leading-relaxed text-white/90">
                      <span aria-hidden="true" className="mt-2 size-3 shrink-0 rounded-full border-[3px] border-cyan" />
                      {item}
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {story.partnership ? (
        <section className="bg-white py-24 text-navy sm:py-32">
          <Container>
            <SectionHeading tone="light" title={story.partnership.title}>
              {story.partnership.body}
            </SectionHeading>
          </Container>
        </section>
      ) : null}

      <CtaBand
        title="Have a similar challenge? Let's talk."
        accent={["Let's", "talk"]}
        body={`Tell us what is slowing your team down. ${site.noCostOffer}`}
      />

      <nav aria-label="Next client story" className="border-t border-white/10 bg-navy">
        <Container>
          <Link href={`/projects/${next.slug}/`} className="group flex items-center justify-between gap-6 py-10">
            <span>
              <span className="block text-haze">Next story: {next.company}</span>
              <span className="mt-1 block text-2xl font-semibold">{next.story.headline}</span>
            </span>
            <ArrowRight aria-hidden="true" className="size-7 shrink-0 text-cyan transition-transform duration-300 ease-brand group-hover:translate-x-2" />
          </Link>
        </Container>
      </nav>
    </article>
  )
}
