import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Impact & Engagement",
  description:
    "Explore Bolu Ajibola's work in research impact, public engagement, policy influence, and knowledge mobilisation across academic and civic domains.",
  path: "/impact-and-engagement",
});

export default function ImpactEngagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
