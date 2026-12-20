import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Reflections — The RICA Notebook",
  description:
    "Published reflections and essays from The RICA Notebook on research, impact, creativity, and activism.",
  path: "/rica-platform/notebook/reflections",
  image: {
    url: "/rica/research-impact-uncertain-times.jpg",
    width: 1024,
    height: 682,
    alt: "Reflections — The RICA Notebook by Bolu Ajibola",
  },
});

export default function ReflectionsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
