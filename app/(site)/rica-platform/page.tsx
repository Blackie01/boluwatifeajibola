import RicaPlatformView from "@/components/rica/RicaPlatformView";
import { buildBreadcrumbJsonLd, PERSON_ID, SITE_URL } from "@/utils/seo";

const jsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "RICA Platform", path: "/rica-platform" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/rica-platform`,
    name: "The RICA Platform",
    url: `${SITE_URL}/rica-platform`,
    description:
      "Research, Impact, Creativity, and Activism — conversations, reflections, and practical resources on how ideas develop, interact, and become change.",
    inLanguage: "en-GB",
    author: { "@id": PERSON_ID },
    hasPart: [
      {
        "@type": "WebPage",
        name: "The RICA Ideas Forum",
        url: `${SITE_URL}/rica-platform/ideas-forum`,
      },
      {
        "@type": "WebPage",
        name: "The RICA Notebook",
        url: `${SITE_URL}/rica-platform/notebook`,
      },
    ],
  },
];

export default function RicaPlatformPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RicaPlatformView />
    </>
  );
}
