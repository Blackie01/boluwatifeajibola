import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  createPageMetadata,
  PERSON_ID,
  SITE_URL,
} from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Publications",
  description:
    "Browse Bolu Ajibola's published academic articles, policy reports, book chapters, and public commentary on governance, democracy, youth activism, and development.",
  path: "/publications",
});

const jsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Publications", path: "/publications" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/publications`,
    name: "Publications by Bolu Ajibola",
    url: `${SITE_URL}/publications`,
    description:
      "Academic articles, policy reports, book chapters, and public commentary by Bolu Ajibola on governance, democracy, social movements, and development.",
    author: { "@id": PERSON_ID },
  },
];

export default function PublicationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
