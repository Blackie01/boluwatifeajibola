import type { Metadata } from "next";
import { createPageMetadata } from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Protests and Polls",
  description:
    "Explore Bolu Ajibola's ESRC-funded doctoral research on elections, social movements, youth activism, and governance in Africa — from street protests to electoral participation.",
  path: "/protests-and-polls",
  image: {
    url: "/abstract-polls.jpg",
    alt: "Protests and Polls — Doctoral Research by Bolu Ajibola",
  },
});

export default function ProtestsPollsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
