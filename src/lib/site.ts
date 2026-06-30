/**
 * Central site configuration — single source of truth for URLs, contact
 * details, and navigation. Imported by SEO, layout, and content modules so
 * nothing drifts out of sync.
 */

export const SITE = {
  name: "ABS Logistics",
  legalName: "ABS Logistics Pvt. Ltd.",
  shortName: "ABS",
  // Update to the production domain before deploy.
  url: "https://www.abslogistics.com",
  description:
    "ABS Logistics Pvt. Ltd. delivers reliable warehousing, skilled manpower, delivery fleets, delivery executives, and end-to-end e-commerce logistics for leading retail and e-commerce brands across North India.",
  tagline: "Powering e-commerce logistics across North India.",
  locale: "en_IN",
  email: "contact@abslogistics.com",
  phone: "+91 120 456 7890",
  phoneHref: "+911204567890",
  foundingYear: "2015",
  address: {
    street: "ABS House, Sector 63",
    locality: "Noida",
    region: "Uttar Pradesh",
    city: "Noida",
    postalCode: "201301",
    country: "IN",
    countryName: "India",
  },
  geo: { lat: 28.6276, lng: 77.3795 },
  social: {
    linkedin: "https://www.linkedin.com/company/abs-logistics",
    twitter: "https://twitter.com/abslogistics",
    facebook: "https://www.facebook.com/abslogistics",
    youtube: "https://www.youtube.com/@abslogistics",
  },
  twitterHandle: "@abslogistics",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICE_LINKS = [
  { label: "Warehousing Solutions", href: "/services/warehousing-solutions" },
  { label: "Manpower Solutions", href: "/services/manpower-solutions" },
  { label: "Delivery Fleet", href: "/services/delivery-fleet" },
  { label: "Delivery Executives", href: "/services/delivery-executives" },
  { label: "End-to-End Logistics", href: "/services/end-to-end-logistics" },
] as const;

export type NavLink = (typeof NAV_LINKS)[number];
