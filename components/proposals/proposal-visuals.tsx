"use client"

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"
import {
  Brain,
  Check,
  FileText,
  Headset,
  KeyRound,
  MessageSquare,
  Play,
  Presentation,
  ShieldCheck,
  UserRound,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react"
import { cssVars } from "@/lib/css-vars"
import { cn } from "@/lib/utils"
import styles from "./proposal-visuals.module.css"

/**
 * Small animated explainers for each proposal step. They show what happens, not
 * what it costs, and use no client data beyond the selected scenario.
 */

type Vars = Record<`--${string}`, string | number>

/** Classes and timing for one animated element, merged with its own classes. */
function anim(effects: string[], vars?: Vars, className?: string): { className: string; style?: CSSProperties } {
  return { className: cn(className, styles.anim, ...effects.map((e) => styles[e])), style: vars ? cssVars(vars) : undefined }
}

/** Runs the scene's animations only while it is on screen. */
function Scene({ label, caption, children }: { label: string; caption: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.dataset.play = ""
        else delete el.dataset.play
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <figure ref={ref} className={cn(styles.scene, "glow-navy overflow-hidden rounded-2xl text-white shadow-float")}>
      <svg viewBox="0 0 400 240" role="img" aria-label={label} className="block h-auto w-full">
        {children}
      </svg>
      <figcaption className="border-t border-white/10 px-5 py-3 text-sm leading-relaxed text-haze">{caption}</figcaption>
    </figure>
  )
}

function Icon({ icon: Glyph, x, y, size = 18, className }: { icon: LucideIcon; x: number; y: number; size?: number; className?: string }) {
  return <Glyph x={x} y={y} width={size} height={size} strokeWidth={1.75} className={cn("text-cyan", className)} aria-hidden="true" />
}

/** An application window with a title bar. */
function Window({ x, y, w, h, title }: { x: number; y: number; w: number; h: number; title: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} className="fill-navy-raised stroke-white/15" />
      <line x1={x} y1={y + 22} x2={x + w} y2={y + 22} className="stroke-white/10" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 12 + i * 9} cy={y + 11} r={2.5} className="fill-white/25" />
      ))}
      <text x={x + 44} y={y + 15} className={styles.small}>
        {title}
      </text>
    </g>
  )
}

/** A labelled row inside a window: a tool, module or project. */
function Item({ x, y, w, label, icon, dashed, check }: { x: number; y: number; w: number; label: string; icon: LucideIcon; dashed?: boolean; check?: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={30}
        rx={7}
        className={dashed ? "fill-transparent stroke-white/25" : "fill-navy-deep stroke-cyan/70"}
        strokeDasharray={dashed ? "4 4" : undefined}
      />
      {dashed ? null : (
        <>
          <Icon icon={icon} x={x + 9} y={y + 7} size={16} />
          <text x={x + 32} y={y + 19.5} className={styles.label}>
            {label}
          </text>
        </>
      )}
      {check ? <CheckMark cx={x + w - 14} cy={y + 15} /> : null}
    </g>
  )
}

function CheckMark({ cx, cy, ...rest }: { cx: number; cy: number; className?: string; style?: CSSProperties }) {
  return (
    <g {...rest}>
      <circle cx={cx} cy={cy} r={8} className="fill-cyan" />
      <Check x={cx - 5} y={cy - 5} width={10} height={10} strokeWidth={3.5} className="text-navy" aria-hidden="true" />
    </g>
  )
}

function FlowLine({ d }: { d: string }) {
  return <path d={d} fill="none" strokeWidth={1.5} {...anim(["dash"], undefined, cn("stroke-cyan/60", styles.flowLine))} />
}

// ---------- 1. Today ----------

export function TodayVisual() {
  return (
    <Scene
      label="Two parts of one subscription: your hosted platform, running and monitored, and the licensed administration software your team uses."
      caption="One subscription, two parts: we keep your platform running and supported, and license the administration software your team uses."
    >
      <Window x={20} y={28} w={200} h={160} title="Your platform" />
      <polyline points="36,100 82,100 94,78 108,124 120,90 130,100 204,100" fill="none" strokeWidth={2} className="stroke-white/10" />
      <polyline
        points="36,100 82,100 94,78 108,124 120,90 130,100 204,100"
        fill="none"
        strokeWidth={2.5}
        strokeLinejoin="round"
        pathLength={1}
        {...anim(["beat"], undefined, "stroke-cyan")}
      />
      <circle cx={42} cy={148} r={4} {...anim(["pulse"], undefined, "fill-cyan")} />
      <text x={54} y={152} className={styles.small}>
        Running and monitored
      </text>
      <Icon icon={ShieldCheck} x={35} y={160} size={14} />
      <text x={54} y={171} className={styles.small}>
        Supported by ACBYTES
      </text>

      <FlowLine d="M220 112 H250" />

      <Window x={250} y={58} w={130} h={120} title="Admin software" />
      <Icon icon={KeyRound} x={302} y={94} size={26} />
      <text x={315} y={142} textAnchor="middle" className={styles.label}>
        Licensed
      </text>
      <text x={315} y={160} textAnchor="middle" className={styles.small}>
        for your team
      </text>

      <text x={120} y={218} textAnchor="middle" className={styles.label}>
        Maintenance and support
      </text>
      <text x={315} y={218} textAnchor="middle" className={styles.label}>
        Admin software license
      </text>
    </Scene>
  )
}

// ---------- 2. Active users ----------

const COLUMN_X = [60, 130, 200, 270, 340]

function Person({ cx, cy, lit }: { cx: number; cy: number; lit: boolean }) {
  const fill = cn(styles.person, lit ? "fill-cyan" : "fill-white/15")
  return (
    <g>
      <circle cx={cx} cy={cy - 8} r={6} className={fill} />
      <path d={`M${cx - 11} ${cy + 11} a11 10 0 0 1 22 0 z`} className={fill} />
    </g>
  )
}

export function UsersVisual({ stops, selected, caption }: { stops: number[]; selected: number; caption: ReactNode }) {
  const litColumns = stops.filter((s) => s <= selected).length
  const format = (n: number) => n.toLocaleString("en-CA")
  return (
    <Scene
      label={`Active users grow in steps of ${format(stops[0])}. The scenario shown is ${format(selected)} active users, ${litColumns} of ${stops.length} steps.`}
      caption={caption}
    >
      <text x={200} y={38} textAnchor="middle" className={styles.big}>
        {format(selected)} active users
      </text>
      <text x={200} y={58} textAnchor="middle" className={styles.small}>
        each step adds the same predictable amount
      </text>
      {COLUMN_X.slice(0, stops.length).map((x, column) => (
        <g key={x} {...anim(["rise", "once"], { "--delay": `${column * 90}ms` })}>
          {[0, 1, 2].map((row) => (
            <Person key={row} cx={x} cy={170 - row * 36} lit={column < litColumns} />
          ))}
          <text x={x} y={226} textAnchor="middle" className={styles.small}>
            {format(stops[column])}
          </text>
        </g>
      ))}
      <rect x={30} y={196} width={340} height={4} rx={2} className="fill-white/15" />
      <rect x={30} y={196} width={340} height={4} rx={2} className={cn("fill-cyan", styles.growth)} style={cssVars({ "--fill": litColumns / stops.length })} />
    </Scene>
  )
}

// ---------- 3. One-time projects ----------

const PROJECT_SHIFT = -187

export function ProjectsVisual() {
  const projects = [
    { y: 64, label: "Rule system", icon: Workflow, delay: "0s" },
    { y: 112, label: "Document library", icon: FileText, delay: "0.5s" },
  ]
  return (
    <Scene
      label="Each project is approved, built into your platform and then live for your team. The stages shown are approve, build and live."
      caption="You approve each project on its own. We build it into your platform, and your team uses it from launch. Each is priced once, and any monthly license starts at launch."
    >
      <text x={105} y={44} textAnchor="middle" className={styles.small}>
        Approved project
      </text>
      {projects.map((p) => (
        <Item key={p.label} x={25} y={p.y} w={160} label={p.label} icon={p.icon} dashed />
      ))}

      <Window x={195} y={28} w={185} h={140} title="Your platform" />
      {projects.map((p) => (
        <g key={p.label}>
          <Item x={212} y={p.y} w={160} label={p.label} icon={p.icon} dashed />
          <g {...anim(["arrive"], { "--delay": p.delay })}>
            <Item x={212} y={p.y} w={160} label={p.label} icon={p.icon} />
          </g>
          <CheckMark cx={358} cy={p.y + 15} {...anim(["arriveLate"], { "--delay": p.delay })} />
          <g {...anim(["carryIn"], { "--dx": `${PROJECT_SHIFT}px`, "--dy": "0px", "--delay": p.delay }, styles.packet)}>
            <Item x={212} y={p.y} w={160} label={p.label} icon={p.icon} />
          </g>
        </g>
      ))}

      <line x1={80} y1={200} x2={320} y2={200} strokeWidth={2} className="stroke-white/15" />
      {[
        [80, "Approve"],
        [200, "Build"],
        [320, "Live"],
      ].map(([x, step]) => (
        <g key={step}>
          <circle cx={x as number} cy={200} r={4} className="fill-white/30" />
          <text x={x as number} y={226} textAnchor="middle" className={styles.small}>
            {step}
          </text>
        </g>
      ))}
      <circle cx={320} cy={200} r={7} {...anim(["stepper"], undefined, "fill-cyan")} />
    </Scene>
  )
}

// ---------- 4. Migrations ----------

export function MigrationVisual() {
  const tools = [
    { from: 70, to: 62, label: "Chargebacks", delay: "0s" },
    { from: 106, to: 100, label: "Telegram", delay: "0.6s" },
  ]
  return (
    <Scene
      label="Chargeback and Telegram administration move from the desktop software into the web administration platform."
      caption="Chargeback and Telegram administration move out of the desktop software and into your web administration platform, so your team can use them in the browser."
    >
      {/* Desktop */}
      <rect x={20} y={40} width={150} height={108} rx={9} className="fill-navy-raised stroke-white/15" />
      <rect x={82} y={148} width={26} height={12} className="fill-white/15" />
      <rect x={60} y={160} width={70} height={5} rx={2.5} className="fill-white/20" />
      <text x={32} y={58} className={styles.small}>
        Desktop software
      </text>
      {tools.map((t) => (
        <g key={t.label} {...anim(["leave"], { "--delay": t.delay }, styles.dimmed)}>
          <Item x={30} y={t.from} w={130} label={t.label} icon={MessageSquare} />
        </g>
      ))}

      <FlowLine d="M172 96 C 190 70, 206 70, 223 90" />

      {/* Web platform */}
      <Window x={225} y={30} w={160} h={118} title="Web administration" />
      {tools.map((t) => (
        <g key={t.label}>
          <Item x={235} y={t.to} w={142} label={t.label} icon={MessageSquare} dashed />
          <g {...anim(["arrive"], { "--delay": t.delay })}>
            <Item x={235} y={t.to} w={142} label={t.label} icon={MessageSquare} />
          </g>
          <CheckMark cx={363} cy={t.to + 15} {...anim(["arriveLate"], { "--delay": t.delay })} />
          <g {...anim(["carryIn"], { "--dx": "-205px", "--dy": `${t.from - t.to}px`, "--delay": t.delay }, styles.packet)}>
            <Item x={235} y={t.to} w={142} label={t.label} icon={MessageSquare} />
          </g>
        </g>
      ))}

      <text x={95} y={196} textAnchor="middle" className={styles.small}>
        Today: desktop
      </text>
      <text x={305} y={196} textAnchor="middle" className={styles.label}>
        After: in your web platform
      </text>
    </Scene>
  )
}

// ---------- 5. AI ----------

const BRAIN = { x: 200, y: 112 }

export function AiVisual({ trainer }: { trainer: string }) {
  const sources = [
    { y: 122, label: "Videos", icon: Play },
    { y: 152, label: "PDFs", icon: FileText },
    { y: 182, label: "Slides", icon: Presentation },
  ]
  const targets = [
    { y: 62, label: "Agents", icon: Headset, bubbleY: 36 },
    { y: 168, label: "Users", icon: Users, bubbleY: 196 },
  ]
  return (
    <Scene
      label={`The AI assistants learn from ${trainer}'s approved training videos, PDFs and slides, then help agents and answer users.`}
      caption={`The assistants learn from ${trainer}'s approved training in the Knowledge Center, then help agents and answer users' questions, each within their own permissions.`}
    >
      {/* Learning */}
      <text x={56} y={24} textAnchor="middle" className={styles.small}>
        Learns from
      </text>
      <circle cx={56} cy={58} r={20} className="fill-white/10 stroke-white/20" />
      <Icon icon={UserRound} x={45} y={47} size={22} className="text-white" />
      <text x={56} y={98} textAnchor="middle" className={styles.label}>
        {trainer}&apos;s training
      </text>
      {sources.map((s, i) => (
        <g key={s.label}>
          <FlowLine d={`M92 ${s.y + 11} L${BRAIN.x - 38} ${BRAIN.y}`} />
          <rect x={20} y={s.y} width={72} height={22} rx={6} className="fill-navy-raised stroke-white/15" />
          <Icon icon={s.icon} x={27} y={s.y + 4} size={14} />
          <text x={46} y={s.y + 15} className={styles.small}>
            {s.label}
          </text>
          <circle
            cx={92}
            cy={s.y + 11}
            r={3.5}
            {...anim(["flow"], { "--dx": `${BRAIN.x - 38 - 92}px`, "--dy": `${BRAIN.y - s.y - 11}px`, "--delay": `${i * 0.8}s` }, cn("fill-cyan", styles.packet))}
          />
        </g>
      ))}

      {/* Assistant */}
      <circle cx={BRAIN.x} cy={BRAIN.y} r={48} fill="none" strokeWidth={1.5} {...anim(["pulse"], undefined, "stroke-cyan/40")} />
      <circle cx={BRAIN.x} cy={BRAIN.y} r={36} strokeWidth={2} className="fill-navy-deep stroke-cyan" />
      <Icon icon={Brain} x={BRAIN.x - 18} y={BRAIN.y - 18} size={36} />
      <text x={BRAIN.x} y={BRAIN.y + 72} textAnchor="middle" className={styles.label}>
        AI assistants
      </text>

      {/* Helping */}
      <text x={340} y={24} textAnchor="middle" className={styles.small}>
        Helps and answers
      </text>
      {targets.map((t, i) => {
        const start = { x: BRAIN.x + 36, y: BRAIN.y + (t.y < BRAIN.y ? -10 : 10) }
        const end = { x: 330, y: t.y }
        return (
          <g key={t.label}>
            <FlowLine d={`M${start.x} ${start.y} L${end.x} ${end.y}`} />
            <circle cx={350} cy={t.y} r={20} className="fill-white/10 stroke-white/20" />
            <Icon icon={t.icon} x={339} y={t.y - 11} size={22} className="text-white" />
            <text x={350} y={t.y + 36} textAnchor="middle" className={styles.label}>
              {t.label}
            </text>
            {[0, 1].map((k) => (
              <circle
                key={k}
                cx={start.x}
                cy={start.y}
                r={3.5}
                {...anim(["flow"], { "--dx": `${end.x - start.x}px`, "--dy": `${end.y - start.y}px`, "--delay": `${0.4 + i * 0.6 + k * 1.2}s` }, cn("fill-cyan", styles.packet))}
              />
            ))}
            <g {...anim(["pop"], { "--delay": `${i * 2}s` })}>
              <rect x={250} y={t.bubbleY} width={50} height={22} rx={8} className="fill-cyan" />
              <rect x={258} y={t.bubbleY + 6} width={30} height={3} rx={1.5} className="fill-navy/70" />
              <rect x={258} y={t.bubbleY + 13} width={20} height={3} rx={1.5} className="fill-navy/70" />
            </g>
          </g>
        )
      })}
    </Scene>
  )
}
