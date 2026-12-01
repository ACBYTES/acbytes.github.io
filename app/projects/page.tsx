import type { Metadata } from "next"
import { Container } from "@/components/shared/container"
import { CtaBand } from "@/components/shared/cta-band"
import { PageHero } from "@/components/shared/page-hero"
import { CaseStudyCard } from "@/components/work/case-study-card"
import { projectsData } from "@/utils/project-data"

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Client stories from finance, currency exchange and education: how ACBYTES software removed manual work, connected teams and improved customer experiences.",
  alternates: { canonical: "/projects/" },
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Every project starts with something that should be easier."
        accent={["easier"]}
        lead="See what was slowing these organizations down, what we built, and what changed for the people doing the work."
      />
      <section aria-label="Client stories" className="bg-mist py-20 sm:py-28">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            {projectsData.map((project, i) => {
              const wide = i % 3 === 0 || (i === projectsData.length - 1 && i % 3 === 1)
              return <CaseStudyCard key={project.slug} project={project} wide={wide} index={wide ? 0 : (i % 3) - 1} />
            })}
          </div>
        </Container>
      </section>
      <CtaBand
        title="Have a similar challenge?"
        accent={["similar"]}
        body="Tell us what is slowing your team down, and we will talk through what could change."
      />
    </>
  )
}
