import Image from "next/image"
import Link from "next/link"
import { Container } from "@/components/shared/container"
import { navigation, site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/10 bg-navy-deep text-haze">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Image src="/ACBYTES/ACBYTES-lockup.png" alt="ACBYTES" width={960} height={282} className="h-12 w-auto" />
          <p className="mt-6 max-w-sm leading-relaxed">
            Software built around the way your business works, so your people have what they need to grow.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3">
          <p className="font-semibold text-white">Start a conversation</p>
          <p>
            <a href={`mailto:${site.email}`} className="text-cyan-bright underline-offset-4 hover:underline">
              {site.email}
            </a>
          </p>
          <p>{site.serviceArea}</p>
        </div>
      </Container>
      <Container className="border-t border-white/10 py-6 text-sm">
        <p>© {new Date().getFullYear()} ACBYTES. All rights reserved.</p>
      </Container>
    </footer>
  )
}
