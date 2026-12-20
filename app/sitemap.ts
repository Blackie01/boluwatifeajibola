import type { MetadataRoute } from "next";
import { poems } from "@/utils/poemData";
import { researchPapersData } from "@/utils/researchPapers";
import { reflections } from "@/utils/ricaReflectionsData";
import { SITE_URL } from "@/utils/seo";

const SITE_LAUNCH_DATE = "2026-12-17";
const RICA_UPDATED_DATE = "2026-12-20";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: RICA_UPDATED_DATE,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/rica-platform`,
      lastModified: RICA_UPDATED_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/rica-platform/ideas-forum`,
      lastModified: RICA_UPDATED_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [`${SITE_URL}/speak/rica-forum.jpg`],
    },
    {
      url: `${SITE_URL}/rica-platform/notebook`,
      lastModified: RICA_UPDATED_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/rica-platform/notebook/reflections`,
      lastModified: RICA_UPDATED_DATE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/research`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/publications`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/work-with-me`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/conference-papers`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/impact-and-engagement`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/research-and-development`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/protests-and-polls`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/speaking-and-events`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/creative-practice`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/creative-practice/poems`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  // Dynamic poem routes
  const poemRoutes: MetadataRoute.Sitemap = poems.map((poem) => ({
    url: `${SITE_URL}/creative-practice/poems/${poem.id}`,
    lastModified: SITE_LAUNCH_DATE,
    changeFrequency: "yearly" as const,
    priority: 0.55,
    images: [`${SITE_URL}${poem.image}`],
  }));

  // Dynamic conference paper routes
  const paperRoutes: MetadataRoute.Sitemap = researchPapersData.flatMap(
    (group) =>
      group.papers.map((paper) => ({
        url: `${SITE_URL}/conference-papers/${paper.id}`,
        lastModified: `${group.year}-01-01`,
        changeFrequency: "yearly" as const,
        priority: 0.65,
      })),
  );

  // Dynamic RICA Notebook reflection routes
  const reflectionRoutes: MetadataRoute.Sitemap = reflections.map(
    (reflection) => ({
      url: `${SITE_URL}/rica-platform/notebook/reflections/${reflection.id}`,
      lastModified: reflection.datePublished,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${SITE_URL}${reflection.image}`],
    }),
  );

  return [...staticRoutes, ...poemRoutes, ...paperRoutes, ...reflectionRoutes];
}
