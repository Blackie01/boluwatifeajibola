import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Creative Practice",
  description:
    "Discover Bolu Ajibola's creative practice — spoken word poetry, music, satire, and artistic collaborations exploring identity, migration, and social change.",
  path: "/creative-practice",
  image: {
    url: "/bsharp-creative-hero.jpg",
    alt: "Bolu Ajibola — Creative Practice",
  },
});

export default function CreativePracticeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
