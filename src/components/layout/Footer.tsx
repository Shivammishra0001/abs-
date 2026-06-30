import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaLinkedinIn, FaXTwitter, FaFacebookF, FaYoutube } from "react-icons/fa6";
import { SITE, NAV_LINKS, SERVICE_LINKS } from "@/lib/site";
import { Logo } from "./Logo";
import { Newsletter } from "./Newsletter";

const socials = [
  { href: SITE.social.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
  { href: SITE.social.twitter, label: "X (Twitter)", Icon: FaXTwitter },
  { href: SITE.social.facebook, label: "Facebook", Icon: FaFacebookF },
  { href: SITE.social.youtube, label: "YouTube", Icon: FaYoutube },
];

export function Footer() {
  const year = 2026;
  return (
    <footer className="relative overflow-hidden bg-navy-gradient text-white">
      <div className="pointer-events-none absolute inset-0 grid-pattern-light opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange/20 blur-[140px]"
        aria-hidden="true"
      />

      {/* Newsletter band */}
      <div className="section-shell relative border-b border-white/10 py-14">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Stay ahead of your supply chain
            </h2>
            <p className="mt-3 text-pretty text-white/65">
              Logistics insights, network updates, and trade-lane intelligence —
              delivered to your inbox. No spam, unsubscribe anytime.
            </p>
          </div>
          <Newsletter />
        </div>
      </div>

      <div className="section-shell relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="white" showTagline />
            <p className="mt-5 max-w-sm text-pretty text-sm leading-relaxed text-white/65">
              {SITE.description}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition-all hover:-translate-y-0.5 hover:border-orange hover:bg-orange hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <nav aria-label="Company">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Company
              </h3>
              <ul className="mt-5 space-y-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center text-sm text-white/65 transition-colors hover:text-white"
                    >
                      <span className="mr-0 h-px w-0 bg-orange transition-all duration-300 group-hover:mr-2 group-hover:w-4" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Services">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Services
              </h3>
              <ul className="mt-5 space-y-3">
                {SERVICE_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center text-sm text-white/65 transition-colors hover:text-white"
                    >
                      <span className="mr-0 h-px w-0 bg-orange transition-all duration-300 group-hover:mr-2 group-hover:w-4" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Get in touch
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-white/65">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-light" />
                  <span>
                    {SITE.address.street}, {SITE.address.locality},{" "}
                    {SITE.address.city} {SITE.address.postalCode}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-orange-light" />
                  <a href={`tel:${SITE.phoneHref}`} className="hover:text-white">
                    {SITE.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-orange-light" />
                  <a href={`mailto:${SITE.email}`} className="hover:text-white">
                    {SITE.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
