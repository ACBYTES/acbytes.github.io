import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button, type ButtonProps } from "@/components/ui/button"

interface CtaLinkProps extends Pick<ButtonProps, "variant" | "size" | "className"> {
  href: string
  label: string
  arrow?: boolean
}

/** The one call-to-action link treatment used across the site. */
export function CtaLink({ href, label, arrow = true, variant = "brand", size = "xl", className }: CtaLinkProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link href={href}>
        {label}
        {arrow ? (
          <ArrowRight
            aria-hidden="true"
            className="transition-transform duration-300 ease-brand group-hover/button:translate-x-1"
          />
        ) : null}
      </Link>
    </Button>
  )
}
