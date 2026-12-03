import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The RICA Notebook",
  description:
    "Reflections, notes and practical tools for translating research into impact and ideas to change.",
  alternates: {
    canonical: "/rica-platform/notebook",
  },
  openGraph: {
    title: "The RICA Notebook | Bolu Ajibola",
    description:
      "Reflections, notes and practical tools for translating research into impact and ideas to change.",
    url: "/rica-platform/notebook",
  },
};

export default function RicaNotebookLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
