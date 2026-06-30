import type { Metadata } from "next";
import { SITE } from "./site";

type SeoInput = {
  title: string;
  description: string;
  path: string; // e.g. "/services"
  keywords?: string[];
  ogImage?: string;
  type?: "website" | "article";
};

const DEFAULT_OG = "/og/abs-logistic-og.jpg";

/** Builds a complete, consistent Metadata object for any page. */
export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = DEFAULT_OG,
  type = "website",
}: SeoInput): Metadata {
  const url = `${SITE.url}${path === "/" ? "" : path}`;
  const fullTitle =
    path === "/" ? `${SITE.legalName} — ${SITE.tagline}` : `${title} | ${SITE.name}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "ABS Logistics",
      "e-commerce logistics India",
      "warehousing solutions",
      "last mile delivery",
      "logistics support North India",
      ...keywords,
    ],
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: SITE.legalName,
      locale: SITE.locale,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE.legalName} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      site: SITE.twitterHandle,
      creator: SITE.twitterHandle,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
