import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Research & Development",
  description:
    "Learn about Bolu Ajibola's professional experience in research and development, including grant development, research impact strategy, and partnership building.",
  path: "/research-and-development",
});

export default function ResearchDevLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
