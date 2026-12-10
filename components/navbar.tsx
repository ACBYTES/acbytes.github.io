"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CtaLink } from "@/components/shared/cta-link"
import { navigation, primaryCta } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Navbar() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => setIsMenuOpen(false), [pathname])

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false)
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [isMenuOpen])

  const isCurrent = (href: string) =>
    !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")))

  // Invoice and proposal links go straight to clients: keep the brand, drop the marketing navigation.
  if (pathname.startsWith("/payment") || pathname.startsWith("/proposals")) {
    return (
      <header className="absolute inset-x-0 top-0 z-50 px-5 pt-7 sm:px-8 lg:px-12">
        <Link href="/" aria-label="ACBYTES home" className="mx-auto block max-w-6xl">
          <Image src="/ACBYTES/ACBYTES-lockup.png" alt="ACBYTES" width={960} height={282} priority className="h-11 w-auto" />
        </Link>
      </header>
    )
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto max-w-[82rem] rounded-2xl border transition-[background-color,border-color,box-shadow] duration-500 ease-brand",
          isScrolled || isMenuOpen ? "border-white/10 bg-navy shadow-float" : "border-transparent bg-transparent",
        )}
      >
        <div className="flex h-16 items-center justify-between gap-6 pl-4 pr-2.5 sm:pl-5">
          <Link href="/" aria-label="ACBYTES home" className="shrink-0">
            <Image src="/ACBYTES/ACBYTES-lockup.png" alt="ACBYTES" width={960} height={282} priority className="h-9 w-auto sm:h-10" />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className="group relative rounded-lg px-4 py-2 text-[0.9375rem] font-medium text-white/80 transition-colors hover:text-white aria-[current=page]:text-white"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-cyan transition-transform duration-300 ease-brand group-hover:scale-x-100 group-aria-[current=page]:scale-x-100"
                />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <CtaLink {...primaryCta} size="default" arrow={false} className="hidden h-11 px-5 sm:inline-flex" />
            <Button
              variant="ghost"
              size="icon"
              className="size-11 hover:bg-white/10 lg:hidden [&_svg]:size-6"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!isMenuOpen} className="border-t border-white/10 px-3 pb-4 pt-2 lg:hidden">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="block rounded-lg px-3 py-3 text-lg font-medium text-white/85 hover:bg-white/5 aria-[current=page]:text-cyan"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <CtaLink {...primaryCta} className="mt-3 w-full sm:hidden" />
        </div>
      </nav>
    </header>
  )
}
