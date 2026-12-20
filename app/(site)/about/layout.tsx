import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Learn about Bolu Ajibola — researcher, creative practitioner, and R&D professional exploring governance, democracy, and public engagement.",
  path: "/about",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
