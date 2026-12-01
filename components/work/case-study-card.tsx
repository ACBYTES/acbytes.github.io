import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Illustration } from "@/components/shared/illustrations"
import { Reveal } from "@/components/shared/reveal"
import type { Project } from "@/utils/project-data"
import { cn } from "@/lib/utils"

export function CaseStudyCard({ project, wide = false, index = 0 }: { project: Project; wide?: boolean; index?: number }) {
  return (
    <Reveal index={index} className={cn("h-full", wide && "lg:col-span-2")}>
      <article
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-panel bg-white text-navy shadow-card transition-shadow duration-500 ease-brand focus-within:shadow-float hover:shadow-float",
          wide && "lg:grid lg:grid-cols-2",
        )}
      >
        <div className={cn("glow-navy grid min-h-[18rem] place-items-center p-7 sm:p-9", wide && "lg:order-2 lg:min-h-[26rem]")}>
          <Illustration
            kind={project.story.illustration}
            className="w-full transition-transform duration-700 ease-brand group-hover:-translate-y-1.5"
          />
        </div>
        <div className="flex flex-1 flex-col p-7 sm:p-9 lg:justify-center">
          <p className="font-semibold text-cyan-ink">
            {project.company} <span className="font-medium text-slate">· {project.story.industry}</span>
          </p>
          <h2 className={cn("mt-3 font-semibold", wide ? "text-display-3" : "text-2xl leading-snug tracking-tight")}>
            <Link href={`/projects/${project.slug}/`} className="after:absolute after:inset-0">
              {project.story.headline}
            </Link>
          </h2>
          <p className="mt-4 leading-relaxed text-slate">{project.story.summary}</p>
          <span aria-hidden="true" className={cn("inline-flex items-center gap-2 pt-7 font-semibold", !wide && "mt-auto")}>
            Read the story
            <ArrowRight className="size-4 text-cyan-ink transition-transform duration-300 ease-brand group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    </Reveal>
  )
}
