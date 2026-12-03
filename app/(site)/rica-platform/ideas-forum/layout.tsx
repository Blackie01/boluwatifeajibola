import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The RICA Ideas Forum",
  description:
    "Conversations across research, policy, practice and the arts — bringing researchers, practitioners, policymakers, creatives and civic actors together.",
  alternates: {
    canonical: "/rica-platform/ideas-forum",
  },
  openGraph: {
    title: "The RICA Ideas Forum | Bolu Ajibola",
    description:
      "Conversations across research, policy, practice and the arts — bringing researchers, practitioners, policymakers, creatives and civic actors together.",
    url: "/rica-platform/ideas-forum",
  },
};

export default function RicaIdeasForumLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
