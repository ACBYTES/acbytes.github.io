import type { Metadata } from "next"
import type { ReactNode } from "react"
import { site } from "@/lib/site"

/** Invoice links are sent directly to clients. This route stays out of search and the sitemap. */
export const metadata: Metadata = {
  title: "Invoice payment",
  description: "Payment instructions for your ACBYTES invoice.",
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    siteName: site.name,
    type: "website",
    title: "Invoice payment | ACBYTES",
    description: "Payment instructions for your ACBYTES invoice.",
    images: [site.shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Invoice payment | ACBYTES",
    description: "Payment instructions for your ACBYTES invoice.",
    images: [site.shareImage],
  },
}

export default function PaymentLayout({ children }: { children: ReactNode }) {
  return children
}
