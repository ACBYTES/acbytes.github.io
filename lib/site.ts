/** Site-wide facts used by navigation, metadata and calls to action. */
export const site = {
  name: "ACBYTES",
  url: "https://acbytes.com",
  email: "admin@acbytes.com",
  /** The one approved wording of the no-cost offer. */
  noCostOffer: "The initial meeting and planning phase is at no cost.",
  serviceArea: "Canada & worldwide",
  description:
    "ACBYTES designs and builds platforms, custom software and automations that bring a business together in one place, so its teams can track, operate and grow.",
} as const

export const primaryCta = { label: "Discuss Your Project", href: "/contact/" } as const
export const secondaryCta = { label: "Explore Our Work", href: "/projects/" } as const

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Our Work", href: "/projects/" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact/" },
] as const
