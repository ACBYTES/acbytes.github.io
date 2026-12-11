import type { Metadata, Viewport } from "next"
import { Red_Hat_Display } from "next/font/google"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"
import { site } from "@/lib/site"
import "./global.css"

const fontSans = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const siteTitle = "ACBYTES | Custom software built around your business"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: siteTitle,
    template: "%s | ACBYTES",
  },
  description: site.description,
  icons: { icon: "/favicon.ico" },
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_CA",
    title: siteTitle,
    description: site.description,
    images: [site.shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: site.description,
    images: [site.shareImage],
  },
}

export const viewport: Viewport = { themeColor: "#00043C" }

// Runs before first paint so motion-dependent styles never flash, and so visitors
// without JavaScript or with reduced motion get the finished, static layout.
const motionScript = `(function(){var m=matchMedia("(prefers-reduced-motion: reduce)"),r=document.documentElement;function s(){r.dataset.motion=m.matches?"off":"on"}s();m.addEventListener("change",s)})()`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-lg bg-cyan px-4 py-3 font-semibold text-navy transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
