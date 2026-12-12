"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { RICA_LENSES, type RicaLensId } from "./ricaData";

const EASE = [0.16, 1, 0.3, 1] as const;

const SNAPSHOT_LENS_COLORS: Record<RicaLensId, string> = {
  research: "#ba8852",
  impact: "#ba8852",
  creativity: "#ba8852",
  activism: "#ba8852",
};

function ArrowRightIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 8h9" />
      <path d="M8.5 3.75 12.75 8 8.5 12.25" />
    </svg>
  );
}

const SNAPSHOT_LINKS = [
  {
    eyebrow: "",
    title: "RICA Ideas Forum",
    description:
      "Live and recorded discussions bringing researchers, practitioners, policymakers and creatives together.",
    href: "/rica-platform/ideas-forum",
    accent: "#93ADFF",
  },
  {
    eyebrow: "",
    title: "The RICA Notebook",
    description:
      "Reflections, notes and practical tools for translating research into impact and ideas to change.",
    href: "/rica-platform/notebook",
    accent: "#F5B26B",
  },
];

export default function RicaPlatformSnapshot() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="w-full bg-[#FAFAFA] text-[#0a0a0a] py-24 md:py-32 relative overflow-hidden"
      data-nav-theme="light"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: EASE }}
          className="relative rounded-sm bg-[#0C0C0C] text-white border border-black/10 overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)]"
        >
          {/* Subtle ambient glow matching RICA Platform dark cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 w-80 h-80 rounded-full opacity-20 blur-[100px]"
            style={{ backgroundColor: "#F5B26B" }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Platform Snapshot Intro & Primary CTA */}
            <div className="lg:col-span-7 p-8 sm:p-11 lg:p-14 flex flex-col justify-between">
              <div>
                <h2
                  className="text-3xl sm:text-4xl lg:text-[46px] leading-[1.06] tracking-[-0.032em] font-medium text-white mb-4"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  The RICA Platform
                </h2>

                {/* Four Lenses Horizontal Sub-line */}
                <p
                  className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-base font-medium tracking-[0.01em] mb-6"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  {RICA_LENSES.map((lens, idx) => (
                    <React.Fragment key={lens.id}>
                      {idx > 0 && (
                        <span
                          aria-hidden="true"
                          className="text-white/25 select-none"
                        >
                          ·
                        </span>
                      )}
                      <span style={{ color: SNAPSHOT_LENS_COLORS[lens.id] }}>
                        {lens.name}
                      </span>
                    </React.Fragment>
                  ))}
                </p>

                <p className="text-[#a0a0a0] text-base sm:text-[17px] font-light leading-relaxed max-w-xl mb-10">
                  The RICA Platform brings together conversations, reflections
                  and practical resources at the intersection of Research,
                  Impact, Creativity and Activism.
                </p>
                <p className="text-[#a0a0a0] text-base sm:text-[17px] font-light leading-relaxed max-w-xl mb-10">
                  It is a growing space for exploring how ideas develop, how the
                  convergence of multidisciplinary knowledge can create
                  possibilities, and how these ideas can translate to change.
                </p>
              </div>

              <div>
                <Link
                  href="/rica-platform"
                  className="group inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-sm bg-white text-[#0C0C0C] text-sm font-medium tracking-[-0.01em] hover:bg-[#ededed] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  <span>Launch the RICA Platform</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Two Direct Gateways into the Platform */}
            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/[0.08] flex flex-col divide-y divide-white/[0.08]">
              {SNAPSHOT_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex-1 p-8 sm:p-10 flex flex-col justify-center hover:bg-white/[0.03] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white"
                >
                  {/* <span
                    className="font-mono text-[10px] uppercase tracking-[0.2em] mb-3"
                    style={{ color: item.accent }}
                  >
                    {item.eyebrow}
                  </span> */}

                  <div className="flex items-center justify-between gap-4 mb-2.5">
                    <h3
                      className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-white"
                      style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                    >
                      {item.title}
                    </h3>
                    <ArrowRightIcon className="w-4 h-4 shrink-0 text-white/45 group-hover:text-white transition-all duration-300 group-hover:translate-x-1" />
                  </div>

                  <p className="text-sm text-[#a0a0a0] font-light leading-relaxed">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
