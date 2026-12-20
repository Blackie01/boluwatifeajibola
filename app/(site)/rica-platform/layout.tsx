import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "RICA Platform",
  description:
    "Research, Impact, Creativity, and Activism — conversations, reflections, and practical resources on how ideas develop, interact, and become change.",
  path: "/rica-platform",
  keywords: [
    "RICA Platform",
    "Research Impact Creativity Activism",
    "RICA Ideas Forum",
    "RICA Notebook",
    "research impact",
    "Bolu Ajibola",
  ],
});

export default function RicaPlatformLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
