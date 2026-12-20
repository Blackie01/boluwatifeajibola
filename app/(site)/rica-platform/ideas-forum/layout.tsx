import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "The RICA Ideas Forum",
  description:
    "Conversations across research, policy, practice and the arts — bringing researchers, practitioners, policymakers, creatives and civic actors together.",
  path: "/rica-platform/ideas-forum",
  image: {
    url: "/rica/rica-ideas-forum-og.jpg",
    width: 1200,
    height: 630,
    alt: "The RICA Ideas Forum — Research, Impact, Creativity, Activism",
  },
  keywords: [
    "RICA Ideas Forum",
    "Beyond Ideas",
    "turning knowledge into change",
    "research and policy dialogue",
    "Bolu Ajibola",
  ],
});

export default function RicaIdeasForumLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
