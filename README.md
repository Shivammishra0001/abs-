# ABS Logistics Pvt. Ltd. — Corporate Website

Premium, static, SEO-first corporate site built with the App Router.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Lenis smooth scroll · Framer Motion · Swiper.js · React Icons · Lucide Icons.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (fully static)
npm run start    # serve the production build
```

## Project structure

```
src/
  app/                 # App Router pages + route handlers (sitemap, robots, manifest)
    services/[slug]/   # Dynamic, statically-generated service pages
  components/
    layout/            # Navbar, Footer, Logo, PageHero
    ui/                # Reusable primitives: Button, Container, Accordion, …
    motion/            # Reveal / RevealGroup animation wrappers
    seo/               # JsonLd renderer
    providers/         # Lenis + GSAP smooth-scroll provider
    contact/           # ContactForm (client)
  sections/            # Composable page sections (home/*, Cta, Faq)
  lib/
    site.ts            # Single source of truth: URLs, contact, navigation
    content.ts         # All realistic logistics copy / data
    seo.ts             # buildMetadata() helper (per-page metadata)
    schema.ts          # Organization / WebSite / LocalBusiness / Breadcrumb / FAQ / Service JSON-LD
```

## Before deploy

- Set the production domain in [`src/lib/site.ts`](src/lib/site.ts) (`SITE.url`) — it
  drives canonical URLs, sitemap, robots, and all JSON-LD `@id`s.
- Update real contact details, social links, and the head-office geo-coordinates
  in the same file.
- Point `ContactForm` ([`src/components/contact/ContactForm.tsx`](src/components/contact/ContactForm.tsx))
  at your real form/CRM endpoint (currently a simulated submit with success state).

## SEO & assets

Per-page title, description, keywords, canonical, Open Graph, Twitter Card, and
Schema.org JSON-LD (Organization, WebSite, LocalBusiness, Breadcrumb, Service,
FAQPage). `robots.txt`, `sitemap.xml`, and `manifest.webmanifest` are generated
by route handlers. Favicon, app icons, and the OG image live in `public/` and
`src/app/`.
