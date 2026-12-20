import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Work With Me",
  description:
    "Discover how Bolu Ajibola supports researchers, organisations, and civic actors through research development, impact strategy, creative communication, speaking, and facilitation.",
  path: "/work-with-me",
});

export default function WorkWithMeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
