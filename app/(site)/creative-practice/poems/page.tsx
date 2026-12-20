import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageTitle from "@/components/PageTitle";
import { poems } from "@/utils/poemData";
import {
  buildBreadcrumbJsonLd,
  createPageMetadata,
  PERSON_ID,
  SITE_URL,
} from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Poetry",
  description:
    "Read spoken word poems by Bolu Ajibola (MC BSharp) exploring diaspora identity, migration, democratic struggles, solidarity, and social change.",
  path: "/creative-practice/poems",
  image: {
    url: "/japa-travel.jpg",
    alt: "Poetry by Bolu Ajibola",
  },
});

const jsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Creative Practice", path: "/creative-practice" },
    { name: "Poetry", path: "/creative-practice/poems" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Poetry — Creative Practice",
    url: `${SITE_URL}/creative-practice/poems`,
    author: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: poems.map((poem, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/creative-practice/poems/${poem.id}`,
        name: poem.title,
      })),
    },
  },
];

export default function PoemsGallery() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] text-white pt-60 pb-32 flex flex-col justify-start">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12">
        <PageTitle title="Poetry" subTitle="Creative Practice" />

        <div className="mt-16 md:mt-24 columns-1 md:columns-2 lg:columns-3 gap-6 lg:gap-8 space-y-6 lg:space-y-8">
          {poems.map((poem) => (
            <Link
              key={poem.id}
              href={`/creative-practice/poems/${poem.id}`}
              className="block break-inside-avoid group"
            >
              {/* Image Container */}
              <div
                className={`relative w-full overflow-hidden mb-4 ${
                  poem.orientation === "portrait"
                    ? "aspect-[3/4]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={poem.image}
                  alt={poem.title}
                  fill
                  className="object-cover filter grayscale transition-all duration-700 ease-out scale-105 group-hover:scale-100"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Hover Border Accent */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-700 m-4" />
              </div>

              {/* Text Content */}
              <div>
                <h2
                  className="text-xl md:text-2xl text-white font-medium leading-snug group-hover:text-[#d4af37] transition-colors duration-300"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  {poem.title}
                </h2>
                <p className="text-[#a0a0a0] text-sm mt-3 line-clamp-2 leading-relaxed">
                  {poem.stanzas[0]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
