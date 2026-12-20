import type { Metadata } from "next";

export const SITE_URL = "https://boluajibola.com";
export const SITE_NAME = "Bolu Ajibola";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Bolu Ajibola — Researcher, Creative & R&D Professional",
} as const;

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  image?: string | { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  keywords?: string[];
}

export function createPageMetadata({
  title,
  description,
  path,
  ogTitle,
  image,
  type = "website",
  publishedTime,
  authors,
  keywords,
}: PageMetadataInput): Metadata {
  const fullTitle = ogTitle ?? `${title} | ${SITE_NAME}`;
  const resolvedImage = !image
    ? DEFAULT_OG_IMAGE
    : typeof image === "string"
      ? { url: image, alt: fullTitle }
      : { alt: fullTitle, ...image };

  const twitterImageUrl =
    typeof resolvedImage === "string" ? resolvedImage : resolvedImage.url;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type,
      locale: "en_GB",
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [resolvedImage],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && authors ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [twitterImageUrl],
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function truncateDescription(text: string, maxLength = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}…`;
}
