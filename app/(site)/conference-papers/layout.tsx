import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Conference Papers",
  description:
    "Explore Bolu Ajibola's conference papers and academic presentations on governance, democracy, youth movements, and social change.",
  path: "/conference-papers",
});

export default function ConferencePapersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
