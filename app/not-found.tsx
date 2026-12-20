import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for could not be found on Bolu Ajibola's website.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] text-white flex items-center justify-center px-6 md:px-12 py-32">
      <div className="max-w-xl w-full text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d4af37] mb-4">
          404 · Page Not Found
        </p>
        <h1
          className="text-4xl sm:text-5xl font-medium tracking-tight text-white mb-6"
          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
        >
          This page doesn&apos;t exist.
        </h1>
        <p className="text-[#a0a0a0] text-base font-light leading-relaxed mb-10">
          The link may be outdated or the page may have moved. Explore the main
          sections of the site below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-sm bg-white text-[#0C0C0C] text-sm font-medium hover:bg-[#ededed] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/rica-platform"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-sm border border-white/15 text-sm text-white/90 hover:border-white/35 hover:bg-white/[0.06] transition-colors"
          >
            RICA Platform
          </Link>
          <Link
            href="/publications"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-sm border border-white/15 text-sm text-white/90 hover:border-white/35 hover:bg-white/[0.06] transition-colors"
          >
            Publications
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-sm border border-white/15 text-sm text-white/90 hover:border-white/35 hover:bg-white/[0.06] transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
