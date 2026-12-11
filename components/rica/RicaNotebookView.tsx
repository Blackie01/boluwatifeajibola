"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import ActionText from "@/components/ActionText";
import {
  FEATURED_REFLECTION,
  MORE_REFLECTIONS,
  NOTEBOOK_RESOURCES,
  RICA_LENSES,
  type NotebookResource,
  type RicaLensId,
} from "./ricaData";

const EASE = [0.16, 1, 0.3, 1] as const;

type ContentTypeFilter = "all" | "reflections" | "resources";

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

function CloseIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

export default function RicaNotebookView() {
  const prefersReducedMotion = useReducedMotion();

  const [typeFilter, setTypeFilter] = useState<ContentTypeFilter>("all");
  const [lensFilter, setLensFilter] = useState<RicaLensId | null>(null);

  const reflectionDialogRef = useRef<HTMLDialogElement>(null);
  const resourceDialogRef = useRef<HTMLDialogElement>(null);
  const [activeResource, setActiveResource] = useState<NotebookResource>(
    NOTEBOOK_RESOURCES[0],
  );

  // Inbox subscription state
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const showReflectionsSection = typeFilter !== "resources";
  const showResourcesSection = typeFilter !== "reflections";

  const showFeaturedReflection =
    showReflectionsSection &&
    (lensFilter === null || lensFilter === FEATURED_REFLECTION.lens);

  const filteredMoreReflections = MORE_REFLECTIONS.filter(
    (item) => lensFilter === null || item.lens === lensFilter,
  );

  const filteredResources = NOTEBOOK_RESOURCES.filter(
    (res) => lensFilter === null || res.lenses.includes(lensFilter),
  );

  const totalVisibleCount =
    (showFeaturedReflection ? 1 : 0) +
    (showReflectionsSection ? filteredMoreReflections.length : 0) +
    (showResourcesSection ? filteredResources.length : 0);

  const hasActiveFilter = typeFilter !== "all" || lensFilter !== null;

  const resetFilters = () => {
    setTypeFilter("all");
    setLensFilter(null);
  };

  const openReflectionDialog = () => {
    reflectionDialogRef.current?.showModal();
  };

  const closeReflectionDialog = () => {
    reflectionDialogRef.current?.close();
  };

  const openResourceDialog = (resource: NotebookResource) => {
    setActiveResource(resource);
    resourceDialogRef.current?.showModal();
  };

  const closeResourceDialog = () => {
    resourceDialogRef.current?.close();
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({
      top: y,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("submitting");
    setStatusMessage("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus("success");
      setStatusMessage("You're subscribed to The RICA Notebook.");
      setEmail("");
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "The RICA Notebook Subscription",
          email: email.trim(),
          message: `New RICA Notebook subscriber: ${email.trim()}`,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setStatusMessage("You're subscribed to The RICA Notebook.");
        setEmail("");
      } else {
        setStatus("error");
        setStatusMessage("Something went wrong. Please try again shortly.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Unable to submit right now. Please try again shortly.");
    }
  };

  const fadeUp = (delay = 0) => ({
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.75,
      delay,
      ease: EASE,
    },
  });

  const revealUp = (delay = 0) => ({
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-8% 0px" },
    transition: { duration: prefersReducedMotion ? 0 : 0.7, delay, ease: EASE },
  });

  return (
    <div className="w-full overflow-x-clip">
      {/* =====================================================================
          SECTION 1: HERO — THE RICA NOTEBOOK (DARK OBSIDIAN)
         ===================================================================== */}
      <section className="relative w-full bg-[#0C0C0C] text-white pt-32 md:pt-40 lg:pt-64 pb-20 md:pb-28 overflow-hidden">
        {/* Architectural hairline grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.032) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 30%, black 15%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 50% 30%, black 15%, transparent 80%)",
          }}
        />

        {/* Warm amber ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[5%] w-[460px] h-[460px] rounded-full blur-[130px] opacity-40"
          style={{ backgroundColor: "rgba(245, 178, 107, 0.24)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          {/* Breadcrumb */}
          {/* <motion.nav {...fadeUp(0)} aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2.5 font-mono text-xs text-[#8a8a8a]">
              <li>
                <Link
                  href="/rica-platform"
                  className="hover:text-white transition-colors underline decoration-white/25 underline-offset-4 hover:decoration-white/70 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white rounded-sm"
                >
                  RICA Platform
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/25">
                /
              </li>
              <li aria-current="page" className="text-white/85">
                Notebook
              </li>
            </ol>
          </motion.nav> */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Title & Subcopy */}
            <div className="lg:col-span-8 flex flex-col items-start">
              {/* <motion.div
                {...fadeUp(0.06)}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] mb-7"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#F5B26B]"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#b3b3b3]">
                  Reflections &amp; Resources
                </span>
              </motion.div> */}

              <motion.h1
                {...fadeUp(0.12)}
                className="text-[44px] sm:text-[60px] lg:text-[72px] font-medium leading-[1.03] tracking-[-0.036em] text-white mb-6"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                The RICA
                <br />
                Notebook
              </motion.h1>

              <motion.p
                {...fadeUp(0.2)}
                className="text-[#a0a0a0] text-base sm:text-lg font-light leading-relaxed max-w-xl mb-10"
              >
                Reflections, notes and practical tools for translating research
                into impact and ideas to change.
              </motion.p>

              <motion.div
                {...fadeUp(0.26)}
                className="flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={openReflectionDialog}
                  className="group inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-sm bg-white text-[#0C0C0C] text-sm font-medium tracking-[-0.01em] hover:bg-[#ededed] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  <span>Read latest reflection</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("practical-resources")}
                  className="inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-sm border border-white/15 bg-white/[0.03] text-white/90 text-sm font-normal hover:border-white/30 hover:bg-white/[0.07] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  <span>Practical resources</span>
                </button>
              </motion.div>
            </div>

            {/* Right Column: Compact Architectural Notebook Index Rail */}
            <motion.aside
              {...fadeUp(0.24)}
              aria-label="Notebook overview"
              className="lg:col-span-4 relative"
            >
              <div className="relative rounded-sm min-w-max border border-white/[0.08] bg-[#111111]/85 backdrop-blur-sm p-6 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.85)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 -left-2.5 text-white/25 font-mono text-xs select-none"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 text-white/25 font-mono text-xs select-none"
                >
                  +
                </span>

                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/[0.07]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                    Notebook Index
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e5c76b]">
                    Issue 01
                  </span>
                </div>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                      Cadence
                    </dt>
                    <dd className="text-white/90 font-light text-right">
                      Published when worth reading
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                      Formats
                    </dt>
                    <dd className="text-white/90 font-light text-right">
                      Reflections, Guides &amp; Tools
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 pt-4 border-t border-white/[0.07]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-3">
                    Filter by lens below
                  </p>
                  <ul className="flex flex-wrap gap-1.5" role="list">
                    {RICA_LENSES.map((lens) => (
                      <li
                        key={lens.id}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-white/[0.08] bg-white/[0.03] text-[11px] text-white/80 font-light"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: lens.accent }}
                        />
                        {lens.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: FILTER BAR + FEATURED REFLECTION + MORE REFLECTIONS (LIGHT)
         ===================================================================== */}
      <section className="w-full bg-[#FAFAFA] text-[#0a0a0a] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Dual-Axis Interactive Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-10 mb-12 border-b border-black/[0.08]">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Type Group */}
              <div
                role="group"
                aria-label="Filter by content type"
                className="flex flex-wrap items-center gap-2"
              >
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "reflections", label: "Reflections" },
                    { id: "resources", label: "Resources" },
                  ] as const
                ).map((item) => {
                  const isSelected = typeFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        setTypeFilter(item.id);
                        if (item.id === "all") setLensFilter(null);
                      }}
                      className={`min-h-[36px] px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a0a0a] ${
                        isSelected
                          ? "bg-[#0C0C0C] text-white"
                          : "bg-white text-[#444444] border border-black/12 hover:border-black/30 hover:text-[#0a0a0a]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Divider */}
              <span
                aria-hidden="true"
                className="hidden sm:inline-block w-[1px] h-5 bg-black/12 mx-1.5"
              />

              {/* RICA Lens Filter Group */}
              <div
                role="group"
                aria-label="Filter by RICA lens"
                className="flex flex-wrap items-center gap-2"
              >
                {RICA_LENSES.map((lens) => {
                  const isSelected = lensFilter === lens.id;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        setLensFilter((prev) =>
                          prev === lens.id ? null : lens.id,
                        )
                      }
                      className={`inline-flex items-center gap-2 min-h-[36px] px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a0a0a] ${
                        isSelected
                          ? "bg-[#0C0C0C] text-white border border-[#0C0C0C]"
                          : "bg-white text-[#333333] border border-black/12 hover:border-black/30"
                      }`}
                    >
                      {/* <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: lens.accent }}
                      /> */}
                      <span>{lens.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Count & Reset */}
            <div className="flex items-center gap-4 text-xs font-mono text-[#666666]">
              {/* <span aria-live="polite">
                {totalVisibleCount} {totalVisibleCount === 1 ? "item" : "items"}
              </span> */}
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[#0a0a0a] underline underline-offset-4 hover:opacity-70 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a0a0a] rounded-sm"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Featured Editorial Split Card */}
          {showFeaturedReflection && (
            <motion.article
              {...revealUp(0)}
              className="grid grid-cols-1 lg:grid-cols-12 rounded-sm overflow-hidden  shadow-[0_24px_64px_-28px_rgba(0,0,0,0.18)] mb-20"
            >
              {/* Left Editorial Panel (Warm Ivory/Amber Tint) */}
              <div
                className="lg:col-span-6 relative p-8 sm:p-11 lg:p-12 flex flex-col justify-between bg-[#FFF8EE]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 12% 10%, rgba(245, 178, 107, 0.28), transparent 68%)",
                }}
              >
                {/* Top Amber Accent Hairline */}
                {/* <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#F5B26B]"
                /> */}

                <div>
                  {/* Tags */}
                  {/* <div className="flex flex-wrap items-center gap-2 mb-7">
                    <span className="px-3 py-1 rounded-full bg-[#0C0C0C] text-white font-mono text-[10px] uppercase tracking-[0.18em]">
                      Reflection
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-black/10 text-[#0a0a0a] font-mono text-[10px] uppercase tracking-[0.18em]">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#F5B26B]"
                      />
                      {FEATURED_REFLECTION.lensLabel}
                    </span>
                  </div> */}

                  {/* Title */}
                  <h2
                    className="text-3xl sm:text-[36px] lg:text-[40px] leading-[1.08] tracking-[-0.03em] font-medium text-[#0a0a0a] mb-5"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    {FEATURED_REFLECTION.title}
                  </h2>

                  {/* Date + Read time */}
                  <p className="font-mono text-xs text-[#666666] mb-8">
                    {FEATURED_REFLECTION.dateLabel} ·{" "}
                    {FEATURED_REFLECTION.readTime}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={openReflectionDialog}
                    className="group inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-sm bg-[#0C0C0C] text-white text-sm font-medium hover:bg-[#222222] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0C0C0C]"
                  >
                    <span>Read the reflection</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Right Pull-Quote Canvas (Deep Obsidian) */}
              <div className="lg:col-span-6 relative bg-[#0C0C0C] text-white p-8 sm:p-11 lg:p-12 flex flex-col justify-between overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -right-16 w-72 h-72 rounded-full blur-[110px] opacity-30"
                  style={{ backgroundColor: "#F5B26B" }}
                />

                {/* <div className="relative z-10 flex items-center justify-between mb-10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                    Featured Excerpt
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5B26B]">
                    01 / Impact
                  </span>
                </div> */}

                <blockquote className="relative z-10 ">
                  <p
                    className="text-2xl sm:text-3xl lg:text-[34px] leading-[1.18] tracking-[-0.028em] font-medium text-[#fff]"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    &ldquo;{FEATURED_REFLECTION.pullQuote}&rdquo;
                  </p>
                </blockquote>

                {/* <div className="relative z-10 mt-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/45 font-mono">
                  <span>Bolu Ajibola</span>
                  <span>The RICA Notebook</span>
                </div> */}
              </div>
            </motion.article>
          )}

          {/* More Reflections Grid */}
          {showReflectionsSection && (
            <div>
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#666666] mb-2">
                    Archive &amp; Forthcoming
                  </p>
                  <h2
                    className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0a0a0a]"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    More reflections
                  </h2>
                </div>

                {lensFilter !== null && (
                  <button
                    type="button"
                    onClick={() => setLensFilter(null)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0a0a0a] hover:opacity-70 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0a0a0a] rounded-sm"
                  >
                    <span>View all</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {filteredMoreReflections.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
                  {filteredMoreReflections.map((item, idx) => (
                    <motion.article
                      key={item.id}
                      {...revealUp(idx * 0.06)}
                      className="group relative rounded-sm bg-white border border-black/[0.08] p-7 flex flex-col justify-between min-h-[240px] overflow-hidden transition-all duration-300 hover:border-black/20 hover:shadow-[0_18px_44px_-24px_rgba(0,0,0,0.12)]"
                    >
                      {/* Top Color-Coded Bar */}
                      {/* <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                        style={{ backgroundColor: item.accent }}
                      /> */}

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAFAFA] border border-black/[0.08] font-mono text-[10px] uppercase tracking-[0.18em] text-[#333333]">
                            {/* <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: item.accent }}
                            /> */}
                            {item.lensLabel}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888]">
                            {item.readTime}
                          </span>
                        </div>

                        <h3
                          className="text-xl leading-snug tracking-[-0.02em] font-medium text-[#0a0a0a] mb-3"
                          style={{
                            fontFamily: "var(--font-outfit), sans-serif",
                          }}
                        >
                          {item.title}
                        </h3>

                        <p className="text-sm text-[#555555] font-light leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-7 pt-4 border-t border-black/[0.06] flex items-center justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#777777]">
                          Coming soon
                        </span>
                        {/* <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full opacity-75"
                          style={{ backgroundColor: item.accent }}
                        /> */}
                      </div>
                    </motion.article>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-black/15 bg-white/70 p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-sm text-[#555555] font-light">
                    The featured Impact reflection is shown above. More
                    reflections across all four lenses are on the way.
                  </p>
                  <button
                    type="button"
                    onClick={() => setLensFilter(null)}
                    className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-[#0C0C0C] text-white text-xs font-medium hover:bg-[#222222] transition-colors cursor-pointer"
                  >
                    <span>Show all lenses</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* If Resources-only filter is active, hint gently down to resources */}
          {!showReflectionsSection && (
            <div className="flex items-center justify-between gap-4 text-sm text-[#555555] font-light">
              <p>
                Showing{" "}
                <span className="text-[#0a0a0a] font-medium">Resources</span>{" "}
                below.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#0a0a0a] underline underline-offset-4 cursor-pointer"
              >
                Show reflections too
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: TAKE AWAY AND USE — PRACTICAL RESOURCES (DARK OBSIDIAN)
         ===================================================================== */}
      {showResourcesSection && (
        <section
          id="practical-resources"
          className="w-full bg-[#0C0C0C] text-white py-24 md:py-32 border-t border-white/[0.08]"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            {/* Header */}
            <motion.div
              {...revealUp(0)}
              className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#fff] mb-3">
                  Take Away and Use
                </p>
                <h2
                  className="text-3xl sm:text-4xl md:text-[44px] leading-[1.08] tracking-[-0.03em] font-medium text-white"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  Practical resources
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#a0a0a0] font-light max-w-md">
                Concise guides, checklists, and curated reading lists built for
                immediate application in research, policy, and creative work.
              </p>
            </motion.div>

            {/* 3-Column Architectural Resource Cards */}
            {filteredResources.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
                {filteredResources.map((resource, idx) => (
                  <motion.article
                    key={resource.id}
                    {...revealUp(idx * 0.07)}
                    className="group relative rounded-2xl bg-[#121212] border border-white/[0.09] p-7 sm:p-8 flex flex-col justify-between min-h-[250px] overflow-hidden transition-all duration-400 hover:border-white/25 hover:bg-[#151515]"
                  >
                    {/* Top specular highlight */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-30 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent 5%, rgba(212,175,55,0.6) 50%, transparent 95%)",
                      }}
                    />

                    <div>
                      {/* Kind Badge + Status */}
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#fff]/30 bg-[#fff]/10 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                          {resource.kind}
                        </span>

                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
                          Coming soon
                        </span>
                      </div>

                      <h3
                        className="text-xl sm:text-[22px] leading-snug tracking-[-0.02em] font-medium text-white mb-3"
                        style={{
                          fontFamily: "var(--font-outfit), sans-serif",
                        }}
                      >
                        {resource.title}
                      </h3>

                      <p className="text-sm text-[#a0a0a0] font-light leading-relaxed">
                        {resource.summary}
                      </p>
                    </div>

                    {/* Footer Action */}
                    <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => openResourceDialog(resource)}
                        className="group/btn inline-flex items-center gap-2 min-h-[36px] text-sm font-medium text-white hover:text-[#e5c76b] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white rounded-sm"
                      >
                        <span className="underline decoration-white/30 underline-offset-4 group-hover/btn:decoration-[#e5c76b]">
                          {resource.actionLabel}
                        </span>
                        <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </button>

                      {/* Lens indicator dots */}
                      {/* <span
                        aria-hidden="true"
                        className="flex items-center gap-1.5"
                      >
                        {resource.lenses.map((lensId) => {
                          const lens = RICA_LENSES.find((l) => l.id === lensId);
                          if (!lens) return null;
                          return (
                            <span
                              key={lensId}
                              className="w-1.5 h-1.5 rounded-full opacity-75"
                              style={{ backgroundColor: lens.accent }}
                            />
                          );
                        })}
                      </span> */}
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-sm text-[#a0a0a0] font-light">
                  No resources match that lens filter yet.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-white text-[#0C0C0C] text-xs font-medium cursor-pointer"
                >
                  <span>Show all resources</span>
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* =====================================================================
          SECTION 4: FROM THE IDEAS FORUM CALLOUT BANNER (LIGHT #FAFAFA)
         ===================================================================== */}
      <section className="w-full bg-[#FAFAFA] text-[#0a0a0a] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            {...revealUp(0)}
            className="relative rounded-sm border border-[#C9A4FF]/45 bg-gradient-to-r from-[#F6F0FF] via-[#FAF7FF] to-[#F3ECFF] p-8 sm:p-10 lg:p-12 overflow-hidden shadow-[0_20px_50px_-28px_rgba(91,62,150,0.22)]"
          >
            {/* Subtle top violet accent rule */}
            {/* <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, #C9A4FF 0%, #93ADFF 50%, #FF8DA1 100%)",
              }}
            /> */}

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5B3E96] mb-3">
                  From the Ideas Forum
                </p>
                <h2
                  className="text-2xl sm:text-3xl md:text-[34px] leading-[1.14] tracking-[-0.026em] font-medium text-[#0a0a0a]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  Recording and highlights from our inaugural conversation
                </h2>
              </div>

              <div className="shrink-0">
                <Link
                  href="/rica-platform/ideas-forum"
                  className="group inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-sm bg-[#0C0C0C] text-white text-sm font-medium hover:bg-[#222222] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0C0C0C]"
                >
                  <span>Visit the Ideas Forum</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: CLOSING INBOX SUBSCRIPTION (CRISP WHITE)
         ===================================================================== */}
      <section
        id="forum-updates"
        className="w-full bg-[#0C0C0C] text-white pt-24 md:pt-32 border-t border-white/[0.08]"
      >
        <section
          id="platform-updates"
          className="w-full bg-[#0C0C0C] text-white pb-24 md:pb-28"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              {...revealUp(0)}
              className="relative rounded-2xl border border-white/[0.09] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-8 sm:p-12 lg:p-16 overflow-hidden"
            >
              {/* Subtle top hairline glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 10%, rgba(255,255,255,0.28) 50%, transparent 90%)",
                }}
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Copy */}
                <div className="lg:col-span-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#d4af37] mb-4">
                    Notebook Dispatch
                  </p>
                  <h2
                    className="text-3xl sm:text-4xl md:text-[42px] leading-[1.1] tracking-[-0.03em] font-medium text-white mb-4"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    New reflections and resources, in your inbox.
                  </h2>
                  <p className="text-[#a0a0a0] text-base font-light leading-relaxed max-w-lg">
                    No schedule pressure: you hear from me when there is
                    something worth reading.
                  </p>
                </div>

                {/* Right Updates Form */}
                <div className="lg:col-span-6">
                  <form
                    // onSubmit={handleUpdatesSubmit}
                    className="flex flex-col gap-3"
                  >
                    <label
                      htmlFor="rica-updates-email"
                      className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a0a0a0]"
                    >
                      Email address
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="rica-updates-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@organisation.org"
                        aria-describedby="rica-updates-status"
                        className="flex-1 min-h-[48px] rounded-sm bg-[#0C0C0C] border border-white/15 px-5 text-sm text-white placeholder:text-white/35 focus-visible:outline-0 transition-colors"
                      />
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-sm bg-white text-[#0C0C0C] text-sm font-medium hover:bg-[#eaeaea] disabled:opacity-60 transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-0"
                      >
                        <span>
                          {status === "submitting"
                            ? "Subscribing..."
                            : "Subscribe"}
                        </span>
                        <ArrowRightIcon className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="min-h-[20px] text-xs flex flex-wrap items-center gap-x-1.5 gap-y-1">
                      <span id="rica-updates-status" aria-live="polite">
                        {status === "success" && (
                          <span className="text-emerald-400">
                            {statusMessage}
                          </span>
                        )}
                        {status === "error" && (
                          <span className="text-rose-400">{statusMessage}</span>
                        )}
                        {status === "idle" && (
                          <span className="text-white/45 font-light">
                            Unsubscribe any time.
                          </span>
                        )}
                      </span>
                      {/* {status === "idle" && (
                            <span className="text-white/45 font-light">
                              Or{" "}
                              <ActionText
                                text="reach out directly"
                                href="/contact"
                                theme="dark"
                              />
                              .
                            </span>
                          )} */}
                    </div>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </section>

      {/* =====================================================================
          NATIVE ACCESSIBLE DIALOG: FEATURED REFLECTION READER PREVIEW
         ===================================================================== */}
      <dialog
        ref={reflectionDialogRef}
        aria-labelledby="reflection-reader-title"
        onClick={(e) => {
          if (e.target === reflectionDialogRef.current) {
            closeReflectionDialog();
          }
        }}
        className="m-auto w-[min(680px,calc(100vw-2rem))] max-h-[85vh] overflow-y-auto rounded-2xl bg-[#111111] text-white border border-white/15 p-0 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-md"
      >
        <div className="p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5B26B]">
                  Reflection · {FEATURED_REFLECTION.lensLabel}
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  {FEATURED_REFLECTION.dateLabel} ·{" "}
                  {FEATURED_REFLECTION.readTime}
                </span>
              </div>
              <h2
                id="reflection-reader-title"
                className="text-2xl sm:text-3xl font-medium tracking-tight text-white leading-tight"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                {FEATURED_REFLECTION.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={closeReflectionDialog}
              aria-label="Close reflection preview"
              className="min-w-[36px] min-h-[36px] shrink-0 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/10 text-white/75 hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <CloseIcon />
            </button>
          </div>

          <blockquote className="rounded-xl border border-[#F5B26B]/25 bg-[#F5B26B]/[0.06] px-5 py-4 mb-6">
            <p
              className="text-lg sm:text-xl text-[#F5B26B] font-medium leading-snug"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              &ldquo;{FEATURED_REFLECTION.pullQuote}&rdquo;
            </p>
          </blockquote>

          <div className="space-y-4 text-sm sm:text-[15px] text-[#b5b5b5] font-light leading-relaxed mb-8">
            {FEATURED_REFLECTION.previewParagraphs?.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-white/40">
              Full essay publishes with the platform launch.
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={closeReflectionDialog}
                className="min-h-[42px] px-4 py-2 rounded-full border border-white/15 text-sm text-white/80 hover:text-white hover:border-white/30 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  closeReflectionDialog();
                  scrollToSection("notebook-updates");
                }}
                className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-white text-[#0C0C0C] text-sm font-medium hover:bg-[#eaeaea] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Get notified</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </dialog>

      {/* =====================================================================
          NATIVE ACCESSIBLE DIALOG: RESOURCE PREVIEW
         ===================================================================== */}
      <dialog
        ref={resourceDialogRef}
        aria-labelledby="resource-preview-title"
        onClick={(e) => {
          if (e.target === resourceDialogRef.current) {
            closeResourceDialog();
          }
        }}
        className="m-auto w-[min(540px,calc(100vw-2rem))] rounded-2xl bg-[#111111] text-white border border-white/15 p-0 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-md"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#e5c76b] mb-2">
                {activeResource.kind} · Coming soon
              </span>
              <h2
                id="resource-preview-title"
                className="text-2xl font-medium tracking-tight text-white leading-snug"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                {activeResource.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={closeResourceDialog}
              aria-label="Close resource preview"
              className="min-w-[36px] min-h-[36px] shrink-0 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/10 text-white/75 hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <CloseIcon />
            </button>
          </div>

          <p className="text-sm sm:text-[15px] text-[#a0a0a0] font-light leading-relaxed mb-6">
            {activeResource.previewDetail}
          </p>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={closeResourceDialog}
              className="min-h-[42px] px-4 py-2 rounded-full border border-white/15 text-sm text-white/80 hover:text-white hover:border-white/30 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                closeResourceDialog();
                scrollToSection("notebook-updates");
              }}
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-white text-[#0C0C0C] text-sm font-medium hover:bg-[#eaeaea] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Notify me on release</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
