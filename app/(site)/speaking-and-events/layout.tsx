import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Speaking & Events",
  description:
    "Learn about Bolu Ajibola's speaking engagements, event hosting as MC BSharp, panel moderation, and facilitation across academic, civic, and cultural spaces.",
  path: "/speaking-and-events",
  image: {
    url: "/bsharp-events-hero.jpg",
    alt: "Bolu Ajibola — Speaking & Events",
  },
});

export default function SpeakingEventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
