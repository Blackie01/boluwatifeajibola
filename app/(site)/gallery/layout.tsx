import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Gallery",
  description:
    "A visual gallery of Bolu Ajibola's professional and creative journey — research events, speaking engagements, performances, and collaborations.",
  path: "/gallery",
});

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
