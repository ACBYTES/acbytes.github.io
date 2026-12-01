import type { ReactNode } from "react"
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Check,
  Database,
  FileText,
  Globe,
  Inbox,
  ListChecks,
  Lock,
  MessageSquare,
  Play,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
  UserCheck,
  UserRound,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { cssVars } from "@/lib/css-vars"

/**
 * Conceptual illustrations of what each kind of solution does. They are deliberately
 * generic: not screenshots, no client data, no figures.
 */
export type IllustrationKind = "automation" | "software" | "portal" | "website" | "reporting" | "learning" | "chat" | "ai" | "training" | "directory" | "growth" | "forms" | "organization"

function Piece({ i = 0, className, children }: { i?: number; className?: string; children?: ReactNode }) {
  return (
    <div className={cn("ill", className)} style={cssVars({ "--i": i })}>
      {children}
    </div>
  )
}

function Tile({ icon: Icon, label, i, done, className }: { icon: LucideIcon; label: string; i: number; done?: boolean; className?: string }) {
  return (
    <Piece i={i} className={cn("flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-navy shadow-card", className)}>
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-cyan-tint text-cyan-ink">
        <Icon className="size-4" />
      </span>
      <span className="flex-1">{label}</span>
      {done ? (
        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-cyan text-navy">
          <Check className="size-3" strokeWidth={3.5} />
        </span>
      ) : null}
    </Piece>
  )
}

const Bar = ({ className }: { className?: string }) => <span className={cn("block h-2 rounded-full", className)} />

function Automation() {
  const steps: Array<[LucideIcon, string]> = [
    [Zap, "Work starts by itself"],
    [Database, "Information gathered"],
    [ListChecks, "Your rules applied"],
    [FileText, "Documents created"],
    [Bell, "Reminders and follow-ups sent"],
    [RefreshCw, "Records and teams updated"],
  ]
  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="relative rounded-2xl border border-dashed border-cyan/60 px-3 pb-3 pt-7">
        <Piece className="absolute -top-3 left-4 rounded-full bg-cyan px-3 py-1 text-xs font-bold text-navy">Runs on its own</Piece>
        <div className="flex flex-col gap-2">
          {steps.map(([icon, label], i) => (
            <Tile key={label} icon={icon} label={label} i={i + 1} done className="py-1.5" />
          ))}
        </div>
      </div>
      <span className="mx-auto block h-4 w-0.5 bg-cyan/70" />
      <Piece i={8} className="flex items-center gap-3 rounded-xl bg-cyan px-4 py-3 text-sm font-bold text-navy shadow-float">
        <UserCheck className="size-5 shrink-0" />
        <span className="flex-1">Result ready for approval</span>
        <span className="rounded-md bg-navy px-3 py-1.5 text-xs text-white">Approve</span>
      </Piece>
    </div>
  )
}

function Software() {
  const columns = [
    { label: "New", cards: [0, 1] },
    { label: "In review", cards: [2, 3, 4] },
    { label: "Done", cards: [5] },
  ]
  return (
    <div className="mx-auto grid w-full max-w-md grid-cols-3 gap-3">
      {columns.map((column, c) => (
        <Piece key={column.label} i={c} className="rounded-xl bg-white/[0.07] p-3 ring-1 ring-white/10">
          <p className="mb-3 text-xs font-semibold text-haze">{column.label}</p>
          <div className="space-y-2.5">
            {column.cards.map((card) => (
              <div key={card} className={cn("space-y-2 rounded-lg p-3 shadow-card", card === 5 ? "bg-cyan" : "bg-white")}>
                <Bar className={cn("w-4/5", card === 5 ? "bg-navy/70" : "bg-navy/70")} />
                <Bar className={cn("w-1/2", card === 5 ? "bg-navy/30" : "bg-rule")} />
              </div>
            ))}
          </div>
        </Piece>
      ))}
    </div>
  )
}

function Portal({ roles = ["Clients", "Employees", "Team members"] }: { roles?: string[] }) {
  return (
    <div className="mx-auto w-full max-w-md">
      <Piece i={0} className="overflow-hidden rounded-2xl bg-white shadow-float">
        <div className="flex">
          <div className="w-14 space-y-3 bg-mist p-3">
            {[Users, FileText, Play, BarChart3].map((Icon, i) => (
              <span
                key={i}
                className={cn("grid size-8 place-items-center rounded-lg", i === 0 ? "bg-cyan text-navy" : "text-slate")}
              >
                <Icon className="size-4" />
              </span>
            ))}
          </div>
          <div className="flex-1 space-y-3 p-4">
            <Bar className="h-3 w-2/5 bg-navy" />
            {["w-[85%]", "w-[60%]", "w-[40%]"].map((w, i) => (
              <Piece key={w} i={i + 2} className="flex items-center gap-3 rounded-xl border border-rule p-3">
                <span className="size-7 shrink-0 rounded-full bg-cyan-tint" />
                <div className="flex-1 space-y-2">
                  <Bar className="w-1/2 bg-navy/70" />
                  <div className="h-1.5 rounded-full bg-rule">
                    <div className={cn("h-full rounded-full bg-cyan", w)} />
                  </div>
                </div>
              </Piece>
            ))}
          </div>
        </div>
      </Piece>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {roles.map((role, i) => (
          <Piece key={role} i={i + 4} className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20">
            {role}
          </Piece>
        ))}
      </div>
    </div>
  )
}

function Website() {
  return (
    <Piece className="mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-float">
      <div className="flex items-center gap-1.5 bg-mist px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-rule" />
        ))}
        <span className="ml-3 flex flex-1 items-center gap-2 rounded-md bg-white px-3 py-1 text-[0.6875rem] text-slate">
          <Globe className="size-3" /> yourcompany
        </span>
      </div>
      <div className="space-y-4 p-5">
        <Piece i={1} className="space-y-2.5">
          <Bar className="h-4 w-4/5 bg-navy" />
          <Bar className="h-4 w-1/2 bg-navy" />
          <span className="!mt-4 inline-block rounded-lg bg-cyan px-4 py-2 text-xs font-bold text-navy">Compare now</span>
        </Piece>
        {[0, 1, 2].map((row) => (
          <Piece
            key={row}
            i={row + 2}
            className={cn(
              "flex items-center justify-between rounded-xl border px-4 py-3",
              row === 0 ? "border-cyan bg-cyan-tint" : "border-rule",
            )}
          >
            <Bar className="w-24 bg-navy/60" />
            {row === 0 ? <span className="text-xs font-bold text-cyan-ink">Best match</span> : <Bar className="w-12 bg-rule" />}
          </Piece>
        ))}
      </div>
    </Piece>
  )
}

function Reporting() {
  const bars = ["h-[38%]", "h-[56%]", "h-[46%]", "h-[70%]", "h-[62%]", "h-[88%]"]
  return (
    <div className="mx-auto flex w-full max-w-md items-end gap-4">
      <div className="hidden w-24 space-y-3 sm:block">
        {[0, 1, 2].map((i) => (
          <Piece key={i} i={i} className="space-y-1.5 rounded-lg bg-white/10 p-3 ring-1 ring-white/10">
            <Bar className="h-1.5 w-full bg-white/40" />
            <Bar className="h-1.5 w-2/3 bg-white/25" />
            <Bar className="h-1.5 w-4/5 bg-white/25" />
          </Piece>
        ))}
      </div>
      <Piece i={2} className="flex-1 rounded-2xl bg-white p-5 shadow-float">
        <p className="text-sm font-bold text-navy">Ready every morning</p>
        <div className="mt-5 flex h-40 items-end gap-2.5 border-b border-rule">
          {bars.map((h, i) => (
            <Piece key={i} i={i + 3} className={cn("flex-1 rounded-t-md", h, i === bars.length - 1 ? "bg-cyan" : "bg-navy/85")} />
          ))}
        </div>
        <div className="mt-4 space-y-2">
          <Bar className="w-3/4 bg-rule" />
          <Bar className="w-1/2 bg-rule" />
        </div>
      </Piece>
    </div>
  )
}

function Learning() {
  return (
    <div className="mx-auto grid w-full max-w-md grid-cols-[1.15fr_1fr] items-center gap-4">
      <Piece className="space-y-3 rounded-2xl bg-white p-5 shadow-float">
        <BookOpen className="size-5 text-cyan-ink" />
        {["w-full", "w-5/6"].map((w) => (
          <Bar key={w} className={cn(w, "bg-rule")} />
        ))}
        <div className="rounded-lg border-2 border-cyan bg-cyan-tint p-3">
          <Bar className="w-full bg-navy/70" />
          <Bar className="mt-2 w-2/3 bg-navy/70" />
        </div>
        {["w-full", "w-11/12", "w-3/5"].map((w) => (
          <Bar key={w} className={cn(w, "bg-rule")} />
        ))}
      </Piece>
      <div className="space-y-3">
        <Tile icon={Play} label="Watch" i={2} />
        <Tile icon={Check} label="Practise" i={3} />
        <Tile icon={MessageSquare} label="Ask" i={4} />
      </div>
    </div>
  )
}

function Chat() {
  return (
    <div className="mx-auto w-full max-w-sm space-y-3 text-sm font-medium">
      <Piece i={0} className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-cyan px-4 py-3 text-navy">
        Where do I find my next step?
      </Piece>
      <Piece i={1} className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-navy shadow-card">
        Here it is, with the document you need.
      </Piece>
      <Tile icon={FileText} label="Getting started guide" i={2} className="max-w-[85%]" />
      <div className="flex gap-2">
        {["Open", "Mark complete"].map((action, i) => (
          <Piece key={action} i={i + 3} className="rounded-full px-4 py-2 text-xs font-semibold text-white ring-1 ring-cyan">
            {action}
          </Piece>
        ))}
      </div>
    </div>
  )
}

function Intelligence() {
  return (
    <div className="mx-auto w-full max-w-md space-y-3">
      <Piece i={0} className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-cyan px-4 py-3 text-sm font-semibold text-navy">
        Which applications are waiting on us?
      </Piece>
      <Piece i={2} className="w-[85%] rounded-2xl rounded-bl-sm bg-white p-4 text-navy shadow-float">
        <p className="flex items-center gap-2 text-sm font-bold">
          <Sparkles className="size-4 text-cyan-ink" /> Here is the list, most urgent first
        </p>
        <div className="mt-3 space-y-2">
          {["w-full", "w-4/5", "w-11/12"].map((w, i) => (
            <div key={w} className="flex items-center gap-2">
              <span className={cn("size-2 rounded-full", i === 0 ? "bg-cyan" : "bg-rule")} />
              <Bar className={cn(w, i === 0 ? "bg-navy/70" : "bg-rule")} />
            </div>
          ))}
        </div>
      </Piece>
      <div className="grid gap-3 sm:grid-cols-2">
        <Tile icon={FileText} label="Files processed" i={4} done />
        <Tile icon={RefreshCw} label="Next step started" i={5} done />
      </div>
    </div>
  )
}

function Training() {
  return (
    <div className="mx-auto w-full max-w-md space-y-3">
      <Piece className="relative grid aspect-[16/8] place-items-center overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/20">
        <span className="grid size-14 place-items-center rounded-full bg-cyan text-navy">
          <Play className="size-6 fill-current" />
        </span>
        <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white">
          <Lock className="size-3" /> Private
        </span>
      </Piece>
      <Tile icon={Check} label="Foundations" i={2} done className="py-2.5" />
      <Tile icon={Check} label="Core skills" i={3} done className="py-2.5" />
      <Tile icon={Lock} label="Advanced, opens on completion" i={4} className="py-2.5 opacity-80" />
    </div>
  )
}

function Directory() {
  return (
    <div className="mx-auto w-full max-w-md">
      <Piece className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm text-slate shadow-card">
        <Search className="size-4 text-cyan-ink" /> Search leaders
      </Piece>
      <Piece i={1} className="mt-3 flex flex-wrap gap-2">
        {["Language", "Region", "Experience"].map((filter) => (
          <span key={filter} className="rounded-full px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/30">
            {filter}
          </span>
        ))}
      </Piece>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {[0, 1, 2, 3].map((card) => (
          <Piece key={card} i={card + 2} className="rounded-2xl bg-white p-4 shadow-card">
            <span className="grid size-9 place-items-center rounded-full bg-cyan-tint text-cyan-ink">
              <UserRound className="size-4" />
            </span>
            <Bar className="mt-3 w-3/4 bg-navy/75" />
            <Bar className="mt-2 w-1/2 bg-rule" />
            <span className="mt-3 flex items-center gap-1 text-cyan">
              <Award className="size-4" />
              <Award className="size-4" />
            </span>
          </Piece>
        ))}
      </div>
    </div>
  )
}

function Growth() {
  const groups: Array<[string, string[]]> = [
    ["Recruitment", ["w-[46%]", "w-[64%]", "w-[86%]"]],
    ["Licensing", ["w-[34%]", "w-[58%]", "w-[74%]"]],
  ]
  return (
    <div className="mx-auto w-full max-w-md space-y-4">
      {groups.map(([label, bars], g) => (
        <Piece key={label} i={g * 2} className="rounded-2xl bg-white p-5 shadow-float">
          <p className="flex items-center gap-2 text-sm font-bold text-navy">
            <TrendingUp className="size-4 text-cyan-ink" /> {label}
          </p>
          <div className="mt-4 space-y-2.5">
            {bars.map((w, i) => (
              <span key={w} className="block h-3 rounded-full bg-mist">
                <span className={cn("block h-full rounded-full", w, i === 2 ? "bg-cyan" : "bg-navy/80")} />
              </span>
            ))}
          </div>
        </Piece>
      ))}
    </div>
  )
}

function Forms() {
  return (
    <div className="mx-auto grid w-full max-w-md grid-cols-[1.1fr_0.9fr] items-center gap-4">
      <Piece className="space-y-3 rounded-2xl bg-white p-5 shadow-float">
        <Bar className="h-3 w-3/5 bg-navy" />
        {[0, 1, 2].map((field) => (
          <div key={field} className="space-y-1.5">
            <Bar className="h-1.5 w-1/3 bg-rule" />
            <span className="flex h-8 items-center rounded-lg border border-rule px-3">
              <Bar className="w-1/2 bg-navy/50" />
            </span>
          </div>
        ))}
        <span className="block rounded-lg bg-cyan py-2 text-center text-xs font-bold text-navy">Submit</span>
      </Piece>
      <div className="space-y-3">
        <Tile icon={Inbox} label="Received" i={2} done />
        <Tile icon={ListChecks} label="Reviewed" i={3} done />
        <Tile icon={Users} label="Access set" i={4} done />
      </div>
    </div>
  )
}

const kinds: Record<IllustrationKind, () => ReactNode> = {
  automation: Automation,
  software: Software,
  portal: () => <Portal />,
  organization: () => <Portal roles={["Members", "Leaders", "Administrators"]} />,
  website: Website,
  reporting: Reporting,
  learning: Learning,
  chat: Chat,
  ai: Intelligence,
  training: Training,
  directory: Directory,
  growth: Growth,
  forms: Forms,
}

export function Illustration({ kind, className }: { kind: IllustrationKind; className?: string }) {
  const Art = kinds[kind]
  return (
    <div aria-hidden="true" className={cn("pointer-events-none select-none", className)}>
      <Art />
    </div>
  )
}
