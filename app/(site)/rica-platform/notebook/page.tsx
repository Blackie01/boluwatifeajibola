import RicaNotebookView from "@/components/rica/RicaNotebookView";
import { reflections } from "@/utils/ricaReflectionsData";
import { buildBreadcrumbJsonLd, PERSON_ID, SITE_URL } from "@/utils/seo";

const jsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "RICA Platform", path: "/rica-platform" },
    { name: "The RICA Notebook", path: "/rica-platform/notebook" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/rica-platform/notebook`,
    name: "The RICA Notebook",
    description:
      "Reflections, notes and practical tools for translating research into impact and ideas to change.",
    url: `${SITE_URL}/rica-platform/notebook`,
    inLanguage: "en-GB",
    author: { "@id": PERSON_ID },
    blogPost: reflections.map((reflection) => ({
      "@type": "BlogPosting",
      headline: reflection.title,
      url: `${SITE_URL}/rica-platform/notebook/reflections/${reflection.id}`,
      datePublished: reflection.datePublished,
      author: { "@id": PERSON_ID },
      image: `${SITE_URL}${reflection.image}`,
    })),
  },
];

export default function RicaNotebookPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RicaNotebookView />
    </>
  );
}
