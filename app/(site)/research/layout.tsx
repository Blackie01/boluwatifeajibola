import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Research",
  description:
    "Explore Bolu Ajibola's research on governance, democracy, youth activism, development, and social change across Africa and the Global South.",
  path: "/research",
});

export default function ResearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
