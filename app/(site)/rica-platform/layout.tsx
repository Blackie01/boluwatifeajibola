import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RICA Platform",
  description:
    "Research, Impact, Creativity, and Activism — conversations, reflections, and practical resources on how ideas develop, interact, and become change.",
  alternates: {
    canonical: "/rica-platform",
  },
  openGraph: {
    title: "RICA Platform | Bolu Ajibola",
    description:
      "Research, Impact, Creativity, and Activism — conversations, reflections, and practical resources on how ideas develop, interact, and become change.",
    url: "/rica-platform",
  },
};

export default function RicaPlatformLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
