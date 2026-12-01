import { Container } from "@/components/shared/container"
import { CtaLink } from "@/components/shared/cta-link"
import { ScrollScene } from "@/components/shared/scroll-scene"
import { scrubRange } from "@/lib/css-vars"
import { primaryCta, site } from "@/lib/site"

/** Bookend to the hero: the page closes back down into the ACBYTES ring. */
export function ClosingCta() {
  return (
    <ScrollScene as="section" track="approach" when="pinned" aria-labelledby="closing-title" className="relative bg-navy pin:h-[150vh]">
      <div className="glow-navy relative grid min-h-[44rem] place-items-center overflow-hidden py-28 pin:sticky pin:top-0 pin:h-svh pin:min-h-0 pin:py-0">
        <svg
          viewBox="0 0 600 600"
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 w-[min(170vw,52rem)] -translate-x-1/2 -translate-y-1/2 pin:w-[max(94svh,46rem)]"
        >
          <g transform="rotate(-118 300 300)">
            <path
              d="M300 14 A286 286 0 1 1 52 157"
              pathLength={1}
              fill="none"
              strokeWidth="13"
              strokeLinecap="round"
              className="scrub scrub-draw stroke-cyan"
              style={scrubRange(0.34, 0.82)}
            />
            <path
              d="M62 140 A286 286 0 0 1 262 16"
              pathLength={1}
              fill="none"
              strokeWidth="4"
              strokeLinecap="round"
              className="scrub scrub-draw stroke-cyan"
              style={scrubRange(0.8, 0.95)}
            />
          </g>
        </svg>

        <span
          aria-hidden="true"
          className="scrub absolute left-1/2 top-1/2 hidden size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mist [transform:translate(-50%,-50%)_scale(calc((1-var(--t))*(1-var(--t))*4))] pin:block"
          style={scrubRange(0.04, 0.42)}
        />

        <Container className="scrub scrub-rise relative text-center" style={scrubRange(0.38, 0.54)}>
          <h2 id="closing-title" className="mx-auto max-w-[8.6em] text-display-2 font-semibold">
            How far could your business <span className="text-cyan">go?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lead text-haze">
            With a platform or software built for the way they work, teams can advance, grow and achieve things they
            did not know were within reach. {site.noCostOffer}
          </p>
          <div className="mt-10 flex flex-col items-center gap-5">
            <CtaLink {...primaryCta} />
            <p className="text-haze">
              or write to{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-cyan-bright underline-offset-4 hover:underline">
                {site.email}
              </a>
            </p>
          </div>
        </Container>
      </div>
    </ScrollScene>
  )
}
