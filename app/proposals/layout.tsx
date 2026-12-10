import type { Metadata } from "next"
import type { ReactNode } from "react"

/** Client proposals are shared by private link only: never indexed, never in a sitemap, never linked. */
export const metadata: Metadata = {
  title: "Proposal",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
  openGraph: null,
  twitter: null,
}

export default function ProposalsLayout({ children }: { children: ReactNode }) {
  return children
}
