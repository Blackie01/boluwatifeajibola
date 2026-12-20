import React from "react";
import Link from "next/link";
import Image from "next/image";
import PageTitle from "@/components/PageTitle";
import { reflections } from "@/utils/ricaReflectionsData";
import { buildBreadcrumbJsonLd, PERSON_ID, SITE_URL } from "@/utils/seo";

const jsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "RICA Platform", path: "/rica-platform" },
    { name: "The RICA Notebook", path: "/rica-platform/notebook" },
    { name: "Reflections", path: "/rica-platform/notebook/reflections" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Reflections — The RICA Notebook",
    url: `${SITE_URL}/rica-platform/notebook/reflections`,
    author: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: reflections.map((reflection, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/rica-platform/notebook/reflections/${reflection.id}`,
        name: reflection.title,
      })),
    },
  },
];

export default function ReflectionsIndexPage() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] text-white pt-60 pb-32 flex flex-col justify-start">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12">
        <Link
          href="/rica-platform/notebook"
          className="group inline-flex items-center text-[#a0a0a0] hover:text-[#d4af37] transition-colors mb-8 md:mb-12 text-sm md:text-base font-light tracking-wide"
        >
          <span
            aria-hidden="true"
            className="mr-3 text-lg leading-none transition-transform group-hover:-translate-x-1"
          >
            ←
          </span>
          Back to The RICA Notebook
        </Link>

        <PageTitle title="Reflections" subTitle="The RICA Notebook" />

        <div className="mt-16 md:mt-24 columns-1 md:columns-2 lg:columns-3 gap-6 lg:gap-8 space-y-6 lg:space-y-8">
          {reflections.map((reflection) => (
            <Link
              key={reflection.id}
              href={`/rica-platform/notebook/reflections/${reflection.id}`}
              className="block break-inside-avoid group"
            >
              {/* Image Container */}
              <div
                className={`relative w-full overflow-hidden mb-4 ${
                  reflection.orientation === "portrait"
                    ? "aspect-[3/4]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={reflection.image}
                  alt={reflection.title}
                  fill
                  className={`object-cover ${reflection.imagePosition ?? "object-center"} filter grayscale transition-all duration-700 ease-out scale-105 group-hover:scale-100`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Hover Border Accent */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-700 m-4" />
              </div>

              {/* Text Content */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a0a0a0] mb-2">
                  {reflection.author} · {reflection.dateLabel} ·{" "}
                  {reflection.readTime}
                </p>
                <h2
                  className="text-xl md:text-2xl text-white font-medium leading-snug group-hover:text-[#d4af37] transition-colors duration-300"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  {reflection.title}
                </h2>
                <p className="text-[#a0a0a0] text-sm mt-3 line-clamp-2 leading-relaxed font-light">
                  {reflection.introParagraphs[0]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
