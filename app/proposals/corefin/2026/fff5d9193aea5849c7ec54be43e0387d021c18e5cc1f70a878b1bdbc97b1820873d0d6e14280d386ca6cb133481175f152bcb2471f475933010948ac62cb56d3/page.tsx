import type { Metadata } from "next"
import { Container } from "@/components/shared/container"
import { ProposalExperience } from "@/components/proposals/proposal-experience"
import { SplitWords } from "@/components/shared/split-words"
import { cssVars } from "@/lib/css-vars"
import { corefinProposal as config } from "@/lib/proposals/corefin"

export const metadata: Metadata = {
  title: `Proposal for ${config.clientName}`,
}

export default function CorefinProposalPage() {
  return (
    <>
      <section className="glow-navy">
        <Container className="pb-16 pt-32 sm:pb-20 sm:pt-40">
          <p className="enter font-semibold text-cyan-bright">Prepared for {config.clientName}</p>
          <h1 className="mt-4 max-w-4xl text-display-1 font-semibold">
            <SplitWords text="Your platform, and what comes next." accent={["next."]} wordClassName="enter" />
          </h1>
          <p className="enter mt-6 max-w-2xl text-lead text-haze" style={cssVars({ "--i": 6 })}>
            Review your subscription, see how pricing grows with your organization, and choose the projects and AI solutions that fit. Totals update as you
            choose, and you can send your selection straight to us.
          </p>
          <p className="enter mt-6 max-w-2xl text-sm text-haze" style={cssVars({ "--i": 8 })}>
            {config.taxNote} This page is a proposal for discussion, not an agreement.
          </p>
        </Container>
      </section>
      <ProposalExperience config={config} />
    </>
  )
}
