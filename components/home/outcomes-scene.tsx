import { Fragment } from "react"
import { Container } from "@/components/shared/container"
import { ScrollScene } from "@/components/shared/scroll-scene"
import { scrubRange } from "@/lib/css-vars"
import { cn } from "@/lib/utils"

/**
 * Illustrative week of scattered tools and manual steps, day by day. null = already
 * connected; a trailing "*" marks work that rightly stays with people.
 */
const workdays: Array<{ day: string; tasks: Array<string | null> }> = [
  { day: "Mon", tasks: ["Sheets", "Status calls", null, "Sign-off*", "Shared drive", "Chat groups"] },
  { day: "Tue", tasks: ["Inbox", null, "Data entry", "Paper forms", null, "Chasing"] },
  { day: "Wed", tasks: [null, "Re-typing", "Chat groups", "Inbox", "Status calls", null] },
  { day: "Thu", tasks: ["Paper forms", "Decisions*", null, "Chasing", "Sheets", "Inbox"] },
  { day: "Fri", tasks: ["Chat groups", "Shared drive", "Sheets", null, "Data entry", "Planning*"] },
]

/** Days off: nobody is working, and the platform still is. */
const daysOff: Array<{ day: string; tasks: string[] }> = [
  { day: "Sat", tasks: ["Reports", "Checks", "Reminders", "Updates", "Tracking", "Alerts"] },
  { day: "Sun", tasks: ["Tracking", "Reports", "Updates", "Checks", "Alerts", "Reports"] },
]

/** What the same work becomes once it lives in one platform. */
const connected = ["Tracked", "Automated", "Shared", "Connected", "Visible"]

const gains = [
  { title: "Everything in one place", body: "No more scattered tools or information. One platform runs it all." },
  { title: "Easier tracking", body: "Progress, people and results, clear the moment you look." },
  { title: "More accessibility", body: "Everyone reaches what they need, when they need it." },
  { title: "For your employees", body: "The tools and procedures their work depends on." },
  { title: "For your team members", body: "Trainings, progress and support to advance." },
  { title: "For your clients", body: "Answers, documents and updates, always at hand." },
]

const tile = "relative h-11 overflow-hidden rounded-lg sm:h-14 pin:h-[min(7.6vh,4rem)]"
const tileLabel = "absolute inset-0 grid place-items-center px-0.5 text-center text-[0.6875rem] leading-tight"

/** Phones show four tiles per day, one day per row; larger screens show a full seven-day calendar. */
const mobileHidden = (slot: number) => (slot > 3 ? "hidden sm:block" : "")

function Week() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-2xl">
      <div className="grid grid-cols-[2.5rem_repeat(4,minmax(0,1fr))] gap-1.5 sm:grid-flow-col sm:grid-cols-7 sm:grid-rows-[auto_repeat(6,minmax(0,1fr))] sm:gap-2">
        {workdays.map(({ day, tasks }, d) => (
          <Fragment key={day}>
            <p className="self-center text-sm font-semibold text-haze sm:pb-1 sm:text-center">{day}</p>
            {tasks.map((task, slot) => {
              const start = 0.08 + slot * 0.06 + ((d * 3 + slot) % 5) * 0.022
              const stays = task?.endsWith("*")
              return (
                <div
                  key={slot}
                  className={cn(tile, mobileHidden(slot), task ? "bg-navy-raised ring-1 ring-inset ring-white/10" : "bg-cyan")}
                >
                  {task ? <span className={cn(tileLabel, "font-medium text-haze")}>{task.replace("*", "")}</span> : null}
                  {task && !stays ? (
                    <>
                      <span
                        className="scrub absolute inset-0 origin-bottom bg-cyan [transform:scaleY(var(--t))]"
                        style={scrubRange(start, start + 0.1)}
                      />
                      <span
                        className={cn(tileLabel, "scrub scrub-fade font-bold text-navy")}
                        style={scrubRange(start + 0.08, start + 0.12)}
                      >
                        {connected[(slot * 2 + d) % connected.length]}
                      </span>
                    </>
                  ) : null}
                </div>
              )
            })}
          </Fragment>
        ))}
        {daysOff.map(({ day, tasks }, d) => (
          <Fragment key={day}>
            <p className="self-center text-sm font-semibold text-cyan-bright sm:pb-1 sm:text-center">{day}</p>
            {tasks.map((task, slot) => {
              const start = 0.62 + slot * 0.035 + d * 0.06
              return (
                <div key={slot} className={cn(tile, mobileHidden(slot), "border border-dashed border-white/20")}>
                  {slot === 0 ? (
                    <span
                      className={cn(tileLabel, "scrub font-medium text-haze opacity-[calc(1-var(--t))]")}
                      style={scrubRange(start, start + 0.06)}
                    >
                      Day off
                    </span>
                  ) : null}
                  <span
                    className={cn(tileLabel, "scrub scrub-fade rounded-lg bg-cyan/20 font-bold text-cyan-bright ring-1 ring-inset ring-cyan")}
                    style={scrubRange(start, start + 0.1)}
                  >
                    {task}
                  </span>
                </div>
              )
            })}
          </Fragment>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-haze">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-navy-raised ring-1 ring-inset ring-white/25" /> Scattered tools and manual steps
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-cyan" /> In one platform
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-cyan/20 ring-1 ring-inset ring-cyan" /> Running on days off
        </span>
      </div>
    </div>
  )
}

/** A scattered working week becomes one platform as the visitor scrolls. No client figures are claimed. */
export function OutcomesScene() {
  return (
    <ScrollScene as="section" track="pin" when="pinned" aria-labelledby="outcomes-title" className="relative bg-navy pin:h-[260vh]">
      <div className="glow-navy overflow-hidden pin:sticky pin:top-0 pin:h-svh">
        <Container className="grid items-center gap-14 py-24 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 pin:h-full pin:py-0 pin:pt-16">
          <div>
            <h2 id="outcomes-title" className="text-display-2 font-semibold">
              One place to run, track and <span className="text-cyan">grow</span> your business.
            </h2>
            <ScrollScene track="view" when="unpinned" className="mt-10 pin:mt-[min(4vh,2.5rem)]">
              <ul className="pin:grid pin:grid-cols-2 pin:gap-x-8 pin:gap-y-[min(2.6vh,1.5rem)]">
                {gains.map((gain, i) => (
                  <li key={gain.title} className="relative border-t border-white/10 py-5 pl-7 pin:border-t-0 pin:py-1 pin:pl-6">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[3px] overflow-hidden">
                      <span
                        className="scrub scrub-y block size-full bg-cyan"
                        style={scrubRange(0.12 + i * 0.12, 0.24 + i * 0.12)}
                      />
                    </span>
                    <h3 className="text-xl font-semibold">{gain.title}</h3>
                    <p className="mt-1.5 max-w-md leading-relaxed text-haze pin:mt-1 pin:text-[0.9375rem] pin:leading-snug">{gain.body}</p>
                  </li>
                ))}
              </ul>
            </ScrollScene>
          </div>
          <div>
            <ScrollScene track="view" when="unpinned">
              <Week />
            </ScrollScene>
            <p className="mx-auto mt-5 max-w-2xl font-semibold">
              Even on days off, important reports and tasks keep running.
            </p>
            <p className="mx-auto mt-1.5 max-w-2xl text-sm text-haze/80">
              An illustration. What it looks like for you depends on your business.
            </p>
          </div>
        </Container>
      </div>
    </ScrollScene>
  )
}
