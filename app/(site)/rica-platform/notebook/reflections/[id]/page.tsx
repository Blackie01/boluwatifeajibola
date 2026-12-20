import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PageTitle from "@/components/PageTitle";
import { getReflectionById, reflections } from "@/utils/ricaReflectionsData";
import {
  buildBreadcrumbJsonLd,
  createPageMetadata,
  PERSON_ID,
  SITE_URL,
  truncateDescription,
} from "@/utils/seo";

export function generateStaticParams() {
  return reflections.map((reflection) => ({
    id: reflection.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const reflection = getReflectionById(id);

  if (!reflection) {
    return { title: "Reflection Not Found" };
  }

  return createPageMetadata({
    title: reflection.title,
    ogTitle: `${reflection.title} | The RICA Notebook`,
    description: truncateDescription(reflection.introParagraphs[0]),
    path: `/rica-platform/notebook/reflections/${reflection.id}`,
    image: {
      url: reflection.image,
      width: 1024,
      height: 682,
      alt: reflection.title,
    },
    type: "article",
    publishedTime: reflection.datePublished,
    authors: [reflection.author],
  });
}

export default async function ReflectionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const reflection = getReflectionById(id);

  if (!reflection) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/rica-platform/notebook/reflections/${reflection.id}`;
  const articleBodyText = reflection.blocks
    .map((block) =>
      block.type === "heading"
        ? block.text
        : block.segments
            .map((seg) => (seg.type === "link" ? seg.label : seg.value))
            .join(""),
    )
    .join(" ");
  const wordCount = articleBodyText.trim().split(/\s+/).length;

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "RICA Platform", path: "/rica-platform" },
      { name: "The RICA Notebook", path: "/rica-platform/notebook" },
      { name: "Reflections", path: "/rica-platform/notebook/reflections" },
      {
        name: reflection.title,
        path: `/rica-platform/notebook/reflections/${reflection.id}`,
      },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": pageUrl,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      headline: reflection.title,
      description: reflection.introParagraphs[0],
      image: `${SITE_URL}${reflection.image}`,
      datePublished: reflection.datePublished,
      dateModified: reflection.datePublished,
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      articleSection: reflection.lensLabel,
      inLanguage: "en-GB",
      wordCount,
      isPartOf: {
        "@type": "Blog",
        "@id": `${SITE_URL}/rica-platform/notebook`,
        name: "The RICA Notebook",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-white pt-60 flex flex-col justify-start overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 md:mb-12">
          <Link
            href="/rica-platform/notebook"
            className="group inline-flex items-center text-[#a0a0a0] hover:text-[#d4af37] transition-colors text-sm md:text-base font-light tracking-wide"
          >
            <span
              aria-hidden="true"
              className="mr-3 text-lg leading-none transition-transform group-hover:-translate-x-1"
            >
              ←
            </span>
            Back to The RICA Notebook
          </Link>

          <Link
            href="/rica-platform/notebook/reflections"
            className="font-mono text-xs uppercase tracking-[0.18em] text-[#a0a0a0] hover:text-white transition-colors"
          >
            All reflections
          </Link>
        </div>

        <PageTitle
          title={reflection.title}
          subTitle={`${reflection.author} · ${reflection.dateLabel} · ${reflection.readTime}`}
        />
      </div>

      {/* Full width editorial image matching individual poem display */}
      <div className="w-full relative h-[50vh] md:h-[70vh] my-16 overflow-hidden group border-y border-[#2a2a2a]">
        <Image
          src={reflection.image}
          alt={reflection.title}
          fill
          sizes="100vw"
          className={`object-cover ${reflection.imagePosition ?? "object-center"} filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-out scale-105 group-hover:scale-100`}
          priority
        />
        <div className="absolute top-0 right-0 w-8 h-8 md:w-16 md:h-16 border-t-2 border-r-2 border-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-700 m-4 md:m-8" />
      </div>

      {/* Article Reading Column */}
      <article className="max-w-7xl mx-auto w-full px-6 md:px-12 pb-32">
        <div className="max-w-3xl mx-auto text-[#a0a0a0] text-base sm:text-[17px] leading-[1.85] flex flex-col gap-7">
          {reflection.blocks.map((block, idx) => {
            if (block.type === "heading") {
              return (
                <h2
                  key={idx}
                  className="text-xl sm:text-2xl font-medium text-white tracking-tight pt-5 leading-snug"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  {block.text}
                </h2>
              );
            }

            return (
              <p key={idx} className="font-light">
                {block.segments.map((seg, sIdx) =>
                  seg.type === "link" ? (
                    <a
                      key={sIdx}
                      href={seg.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#d4af37] underline decoration-[#d4af37]/45 underline-offset-4 hover:text-white hover:decoration-white transition-colors"
                    >
                      {seg.label}
                    </a>
                  ) : (
                    <React.Fragment key={sIdx}>{seg.value}</React.Fragment>
                  ),
                )}
              </p>
            );
          })}

          {/* Bottom Navigation Strip */}
          <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm">
            <Link
              href="/rica-platform/notebook"
              className="group inline-flex items-center text-[#a0a0a0] hover:text-white transition-colors font-light"
            >
              <span
                aria-hidden="true"
                className="mr-2 transition-transform group-hover:-translate-x-1"
              >
                ←
              </span>
              Return to The RICA Notebook
            </Link>

            <Link
              href="/rica-platform/ideas-forum"
              className="group inline-flex items-center text-[#a0a0a0] hover:text-[#d4af37] transition-colors font-light"
            >
              Visit the RICA Ideas Forum
              <span
                aria-hidden="true"
                className="ml-2 transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
