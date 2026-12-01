import { Container } from "@/components/shared/container"
import { CtaLink } from "@/components/shared/cta-link"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/shared/reveal"
import { primaryCta } from "@/lib/site"

export function CtaBand({ title, accent, body }: { title: string; accent?: readonly string[]; body: string }) {
  return (
    <section className="glow-navy">
      <Container className="flex flex-col gap-10 py-24 sm:py-32 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading title={title} accent={accent}>
          {body}
        </SectionHeading>
        <Reveal index={3} className="shrink-0">
          <CtaLink {...primaryCta} />
        </Reveal>
      </Container>
    </section>
  )
}
