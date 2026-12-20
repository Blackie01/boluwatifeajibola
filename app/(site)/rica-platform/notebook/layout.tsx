import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "The RICA Notebook",
  description:
    "Reflections, notes and practical tools for translating research into impact and ideas to change.",
  path: "/rica-platform/notebook",
  keywords: [
    "The RICA Notebook",
    "research impact tools",
    "RICA Idea Launchpad",
    "research reflections",
    "Bolu Ajibola",
  ],
});

export default function RicaNotebookLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
