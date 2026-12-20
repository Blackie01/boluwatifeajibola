import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { researchPapersData } from "@/utils/researchPapers";
import {
  buildBreadcrumbJsonLd,
  createPageMetadata,
  PERSON_ID,
  SITE_URL,
  truncateDescription,
} from "@/utils/seo";
import ConferencePaperContent from "./ConferencePaperContent";

function findPaper(id: string) {
  for (const group of researchPapersData) {
    const found = group.papers.find((p) => p.id.toString() === id);
    if (found) {
      return { paper: found, paperYear: group.year };
    }
  }
  return null;
}

export function generateStaticParams() {
  return researchPapersData.flatMap((group) =>
    group.papers.map((paper) => ({
      id: paper.id.toString(),
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const result = findPaper(id);

  if (!result) {
    return { title: "Paper Not Found" };
  }

  const fallbackDesc = `Conference paper presented at ${result.paper.conferenceName}, ${result.paper.location} (${result.paperYear}). By Bolu Ajibola.`;
  const description = result.paper.abstractParagraphs?.[0]
    ? truncateDescription(result.paper.abstractParagraphs[0])
    : fallbackDesc;

  return createPageMetadata({
    title: result.paper.title,
    description,
    path: `/conference-papers/${id}`,
    type: "article",
    publishedTime: `${result.paperYear}-01-01`,
    authors: ["Bolu Ajibola"],
  });
}

export default async function ConferencePaperPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = findPaper(id);

  if (!result) {
    notFound();
  }

  const abstractText = result.paper.abstractParagraphs?.join(" ");
  const pageUrl = `${SITE_URL}/conference-papers/${id}`;

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Conference Papers", path: "/conference-papers" },
      { name: result.paper.title, path: `/conference-papers/${id}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ScholarlyArticle",
      "@id": pageUrl,
      headline: result.paper.title,
      name: result.paper.title,
      author: { "@id": PERSON_ID },
      datePublished: result.paperYear,
      inLanguage: "en-GB",
      url: pageUrl,
      ...(abstractText ? { abstract: abstractText } : {}),
      ...(result.paper.url ? { sameAs: result.paper.url } : {}),
      isPartOf: {
        "@type": "Event",
        name: result.paper.conferenceName,
        location: {
          "@type": "Place",
          name: result.paper.location,
        },
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ConferencePaperContent
        paper={result.paper}
        paperYear={result.paperYear}
      />
    </>
  );
}
