import Image from "next/image"
import { Check, CheckCheck, FileText, Inbox, ListChecks, type LucideIcon } from "lucide-react"
import { Container } from "@/components/shared/container"
import { CtaLink } from "@/components/shared/cta-link"
import { ScrollScene } from "@/components/shared/scroll-scene"
import { SplitWords } from "@/components/shared/split-words"
import { cssVars, scrubRange } from "@/lib/css-vars"
import { primaryCta, secondaryCta } from "@/lib/site"

const headline = "Software built around the way your business should work."

const statement =
  "Growth should feel like momentum. Too often it feels like more forms, more follow-ups and more hours spent holding everything together."

const flow: Array<{ icon: LucideIcon; label: string; offset: string }> = [
  { icon: Inbox, label: "A request comes in", offset: "lg:-translate-x-[7%]" },
  { icon: FileText, label: "The paperwork fills itself in", offset: "lg:translate-x-[5%]" },
  { icon: ListChecks, label: "The right person approves", offset: "lg:-translate-x-[6%]" },
  { icon: CheckCheck, label: "Your client is kept informed", offset: "lg:translate-x-[2%]" },
]

/** The ring from the ACBYTES mark, holding a request that moves itself. */
function HeroSystem() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[35rem]" style={cssVars({ "--wait": "450ms" })}>
      <svg viewBox="0 0 600 600" className="absolute inset-0 size-full -rotate-[118deg]" aria-hidden="true">
        <circle cx="300" cy="300" r="276" className="fill-navy-deep" />
        <path
          d="M300 14 A286 286 0 1 1 52 157"
          pathLength={1}
          fill="none"
          strokeWidth="22"
          strokeLinecap="round"
          strokeDasharray="1"
          className="enter-draw stroke-cyan"
        />
        <path
          d="M62 140 A286 286 0 0 1 262 16"
          pathLength={1}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray="1"
          className="enter-draw stroke-cyan"
          style={cssVars({ "--i": 12 })}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center" aria-hidden="true">
        <Image
          src="/ACBYTES/ACBYTES-CPU.png"
          alt=""
          width={535}
          height={516}
          priority
          className="enter h-auto w-[18%]"
          style={cssVars({ "--i": 4 })}
        />
        <div className="relative mt-[2%] flex w-[64%] flex-col gap-[0.6rem] sm:gap-3">
          <svg viewBox="0 0 2 100" preserveAspectRatio="none" className="absolute left-1/2 top-0 h-full w-0.5">
            <path
              d="M1 0 V100"
              pathLength={1}
              strokeWidth="2"
              strokeDasharray="1"
              className="enter-draw stroke-cyan/70"
              style={cssVars({ "--i": 8 })}
            />
          </svg>
          {flow.map(({ icon: Icon, label, offset }, i) => (
            <div key={label} className={offset}>
              <div
                className="enter relative flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 text-[0.8125rem] font-semibold text-navy shadow-float sm:px-4 sm:py-3 sm:text-[0.9375rem]"
                style={cssVars({ "--i": 10 + i * 4 })}
              >
                <Icon className="size-4 shrink-0 text-cyan-ink" />
                <span className="flex-1 leading-tight">{label}</span>
                <span
                  className="enter grid size-5 shrink-0 place-items-center rounded-full bg-cyan text-navy"
                  style={cssVars({ "--i": 16 + i * 4 })}
                >
                  <Check className="size-3" strokeWidth={3.5} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function HeroSection() {
  return (
    <ScrollScene as="section" track="pin" when="pinned" className="relative bg-navy pin:h-[250vh]">
      <div className="relative overflow-hidden pin:sticky pin:top-0 pin:h-svh">
        <div className="glow-navy relative">
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMax slice"
            className="pointer-events-none absolute inset-0 size-full"
            aria-hidden="true"
          >
            {[
              "M-20 846 H700 Q730 846 730 816 V720 Q730 690 760 690 H940",
              "M-20 876 H760 Q790 876 790 846 V770 Q790 740 820 740 H980",
            ].map((d, i) => (
              <path
                key={d}
                d={d}
                pathLength={1}
                fill="none"
                strokeWidth="1.5"
                strokeDasharray="1"
                className="enter-draw stroke-navy-line"
                style={cssVars({ "--i": i * 4, "--wait": "300ms" })}
              />
            ))}
          </svg>

          <Container className="relative grid min-h-svh items-center gap-14 pb-16 pt-32 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:pt-28">
            <div className="scrub pin:opacity-[calc(1-var(--t))] pin:[transform:translate3d(0,calc(var(--t)*-4rem),0)]" style={scrubRange(0.04, 0.24)}>
              <h1 className="text-display-1 font-semibold">
                <SplitWords
                  text={headline}
                  accent={["your", "business"]}
                  wordClassName="enter"
                />
              </h1>
              <p className="enter mt-7 max-w-xl text-lead text-haze" style={cssVars({ "--i": 8 })}>
                ACBYTES designs and builds platforms and custom systems that bring your people, tools and information
                together, run your procedures and give your business room to grow.
              </p>
              <div className="enter mt-10 flex flex-col gap-3 sm:flex-row" style={cssVars({ "--i": 11 })}>
                <CtaLink {...primaryCta} />
                <CtaLink {...secondaryCta} variant="outlineDark" arrow={false} />
              </div>
            </div>

            <div className="relative lg:z-10">
              <HeroSystem />
              {/* The ring opens into the next chapter. */}
              <span
                aria-hidden="true"
                className="scrub absolute inset-0 m-auto hidden aspect-square w-full max-w-[35rem] rounded-full bg-white [transform:scale(calc(var(--t)*var(--t)*9))] pin:block"
                style={scrubRange(0.1, 0.5)}
              />
            </div>
          </Container>
        </div>

        <ScrollScene
          track="view"
          when="unpinned"
          className="relative z-20 bg-white pin:pointer-events-none pin:absolute pin:inset-0 pin:grid pin:place-items-center pin:bg-transparent"
        >
          <Container className="py-24 sm:py-32 pin:py-0">
            <p className="mx-auto max-w-5xl text-display-2 font-semibold text-navy">
              <SplitWords
                text={statement}
                accent={["momentum"]}
                accentClassName="text-cyan-ink"
                wordClassName="scrub scrub-dim pin:opacity-[var(--t)]"
                wordStyle={(i, total) => scrubRange(0.36 + (i / total) * 0.45, 0.42 + (i / total) * 0.45)}
              />
            </p>
          </Container>
        </ScrollScene>
      </div>
    </ScrollScene>
  )
}
