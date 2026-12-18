export const site = {
  name: "INVITO",
  shortName: "INVITO",
  legalName: "INVITO — Digital Invitations",
  tagline: "Digital invitations",
  description:
    "INVITO designs digital invitation websites and matching printed cards for weddings, Nikah, engagements, birthdays, baby showers, housewarmings and every celebration — with live demos, RSVP, countdown, maps and WhatsApp sharing. Serving India and the UAE.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.invito.ae").replace(/\/$/, ""),
  locale: "en_IN",
  // Set these when ready — empty values are hidden across the site.
  instagram: "",
  email: "",
  poweredBy: { name: "Brotobros", url: "https://brotobros.com" },
  whatsapp: [
    { label: "India", number: "918592959403", display: "+91 85929 59403" },
    { label: "UAE", number: "971581361438", display: "+971 58 136 1438" },
  ],
  areaServed: ["India", "United Arab Emirates", "Kerala", "Dubai", "Abu Dhabi", "Sharjah"],
  keywords: [
    "digital wedding invitation",
    "wedding invitation website",
    "online wedding invitation",
    "e-invitation",
    "Nikah invitation",
    "Kerala wedding invitation",
    "wedding invitation UAE",
    "wedding invitation Dubai",
    "engagement invitation",
    "save the date",
    "birthday invitation",
    "baby shower invitation",
    "housewarming invitation",
    "invitation with RSVP",
    "WhatsApp invitation link",
    "custom invitation design",
    "handmade invitation cards",
  ],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/templates", label: "Designs" },
  { href: "/services", label: "Services" },
  { href: "/works", label: "Works" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
