import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { StickyStory, type StoryStep } from "@/components/shared/sticky-story"

const services: StoryStep[] = [
  {
    title: "Workflow automation",
    problem: "Procedures that only move when someone pushes them.",
    body: "We turn your procedures into automations that operate on their own. The work starts by itself, moves through every step, follows up where needed and finishes. The result then goes to the responsible person, ready to approve.",
    examples: {
      title: "Work that gets done by itself",
      items: [
        "Daily checks and reports",
        "Onboarding and next steps",
        "Documents prepared and filed",
        "Reminders and follow-ups",
        "Rankings, milestones and results",
        "Records kept up to date",
      ],
    },
    gains: ["Procedures run themselves", "Consistent results", "You approve the outcome"],
    proof: { label: "See how a back office lost its busywork", href: "/projects/admin-assistance/" },
    illustration: "automation",
  },
  {
    title: "Custom business software",
    problem: "Off-the-shelf tools that almost fit.",
    body: "When teams bend around a product, they invent workarounds. We build software around your process instead, so the way you already work well becomes the way the system works.",
    gains: ["Fits your process", "Adjustable by your staff", "Built to grow"],
    proof: { label: "See software built around an organization", href: "/projects/attarteam/" },
    illustration: "software",
  },
  {
    title: "Platforms and portals",
    problem: "People asking where things are.",
    body: "One place for clients, employees, team members, or any combination of them. Everyone sees what they need and nothing they should not, and leadership always knows where things stand.",
    gains: ["Shared visibility", "Controlled access", "Less back and forth"],
    proof: { label: "See one home for an advisory team", href: "/projects/paragon-professionals/" },
    illustration: "portal",
  },
  {
    title: "Websites and digital experiences",
    problem: "A site that looks fine and does little.",
    body: "We design customer-facing experiences around the decision your visitor is trying to make, and give your team the tools to keep them current without calling a developer.",
    gains: ["Clearer choices", "Easier enquiries", "Managed by you"],
    proof: { label: "See an exchange made easier to choose", href: "/projects/moneyex/" },
    illustration: "website",
  },
  {
    title: "Reporting and data processing",
    problem: "Information everywhere, answers nowhere.",
    body: "We gather information from where it lives, clean it, and deliver it as reports people can read and act on. You always know where the business stands.",
    gains: ["Timely answers", "Consistent numbers", "Readable reports"],
    proof: { label: "See personal reports produced at scale", href: "/projects/student-career-reports/" },
    illustration: "reporting",
  },
  {
    title: "AI-enhanced solutions",
    problem: "Too much information, too many questions.",
    body: "We put AI to work across your operations: making automations smarter, processing information, answering questions and keeping everything moving faster. It can carry a process on its own or support the person running it, whichever suits the work.",
    gains: ["Smarter automation", "Information processed", "Questions answered"],
    proof: { label: "Ask whether AI fits your work", href: "/contact/" },
    illustration: "ai",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="relative bg-mist pb-24 pt-24 text-navy sm:pt-32 lg:pb-32">
      <Container>
        <SectionHeading tone="light" title="Tell us what slows you down. We build what speeds it up." accent={["speeds", "it", "up"]}>
          Six ways we help businesses replace friction with flow. Most projects combine more than one.
        </SectionHeading>
        <StickyStory steps={services} />
      </Container>
    </section>
  )
}
