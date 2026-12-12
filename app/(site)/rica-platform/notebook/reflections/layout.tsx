import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reflections — The RICA Notebook",
  description:
    "Published reflections and essays from The RICA Notebook on research, impact, creativity, and activism.",
  alternates: {
    canonical: "/rica-platform/notebook/reflections",
  },
};

export default function ReflectionsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
