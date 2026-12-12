"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import ActionText from "@/components/ActionText";
import HeroDotSwarm from "./HeroDotSwarm";
import {
  RICA_FORUM_VOICES,
  RICA_LAUNCH_EVENT,
  RICA_LENSES,
  type RicaLensId,
} from "./ricaData";

const EASE = [0.16, 1, 0.3, 1] as const;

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

export default function RicaPlatformView() {
  const prefersReducedMotion = useReducedMotion();
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [hoveredLens, setHoveredLens] = useState<RicaLensId | null>(null);

  const launchDialogRef = useRef<HTMLDialogElement>(null);

  // Updates form state
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const activeLens = hoveredLens
    ? (RICA_LENSES.find((lens) => lens.id === hoveredLens) ?? null)
    : null;

  const openLaunchDialog = () => {
    launchDialogRef.current?.showModal();
  };

  const closeLaunchDialog = () => {
    launchDialogRef.current?.close();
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

  const handleUpdatesSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("submitting");
    setStatusMessage("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus("success");
      setStatusMessage("You're on the list for RICA Platform updates.");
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
          subject: "RICA Platform Updates Subscription",
          email: email.trim(),
          message: `New RICA Platform updates subscriber: ${email.trim()}`,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setStatusMessage("You're subscribed to RICA Platform updates.");
        setEmail("");
      } else {
        setStatus("error");
        setStatusMessage("Something went wrong. Please try again or reach out via Contact.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Unable to submit right now. Please try again shortly.");
    }
  };

  const fadeUp = (delay = 0) => ({
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: prefersReducedMotion ? 0 : 0.75, delay, ease: EASE },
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
          SECTION 1: HERO — CENTRALIZED HORIZONTAL HEADLINE & MAGNETIC DOT SWARM
         ===================================================================== */}
      <section

        className="relative w-full min-h-[78svh] sm:min-h-[84svh] bg-[#0C0C0C] text-white pt-32 sm:pt-36 md:pt-44 pb-24 md:pb-32 flex items-center justify-center overflow-hidden"
      >
        {/* Subtle centered radial ambient glow (warms to soft #F5B26B amber when swarm triggers) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[520px] md:w-[680px] h-[340px] sm:h-[420px] rounded-full blur-[130px] transition-all duration-700"
          style={{
            backgroundColor: activeLens
              ? activeLens.glow
              : isHeroHovered
                ? "rgba(245, 178, 107, 0.22)"
                : "rgba(255, 255, 255, 0.05)",
            opacity: isHeroHovered || activeLens ? 1 : 0.45,
          }}
        />

        {/* Responsive Magnetic Swarm of Dots: spread at rest, converges inward on hero hover */}
        <HeroDotSwarm
          converged={isHeroHovered}
          accentHex={activeLens?.accent ?? (isHeroHovered ? "#F5B26B" : null)}
        />

        <div 
                onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => {
          setIsHeroHovered(false);
          setHoveredLens(null);
        }}
        onFocus={() => setIsHeroHovered(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsHeroHovered(false);
          }
        }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col items-center text-center pt-8">
            {/* Eyebrow Pill */}
            {/* <motion.div
              {...fadeUp(0.05)}
              className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/10 bg-[#0C0C0C]/70 backdrop-blur-sm mb-7 sm:mb-8"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#b3b3b3]">
                The RICA Platform
              </span>
            </motion.div> */}

            {/* Main White Display Heading */}
            <motion.h1
              {...fadeUp(0.1)}
              className="text-[44px] sm:text-[60px] lg:text-[72px] font-medium leading-[1.04] tracking-[-0.036em] text-white mb-4 sm:mb-5"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              The RICA Platform
            </motion.h1>

            {/* Four Lenses Sub-line */}
            {/* <motion.p
              {...fadeUp(0.16)}
              className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-1 text-sm sm:text-base md:text-lg font-medium tracking-[0.01em] mb-7 sm:mb-8"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              {RICA_LENSES.map((lens, idx) => {
                const isDimmed = hoveredLens !== null && hoveredLens !== lens.id;
                const isFocused = hoveredLens === lens.id;
                return (
                  <React.Fragment key={lens.id}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-white/25 select-none">
                        ·
                      </span>
                    )}
                    <span
                      onMouseEnter={() => setHoveredLens(lens.id)}
                      onMouseLeave={() => setHoveredLens(null)}
                      className="inline-block whitespace-nowrap cursor-default transition-all duration-300"
                      style={{
                        color: lens.accent,
                        opacity: isDimmed ? 0.38 : 1,
                        transform:
                          isFocused && !prefersReducedMotion
                            ? "translateY(-2px)"
                            : "translateY(0px)",
                      }}
                    >
                      {lens.name}
                    </span>
                  </React.Fragment>
                );
              })}
            </motion.p> */}

            {/* Value Proposition Copy */}
            <motion.p
              {...fadeUp(0.2)}
              className="text-[#a0a0a0] text-base sm:text-lg font-light leading-relaxed max-w-2xl mb-9 sm:mb-10"
            >
              Conversations, reflections and practical resources on how ideas
              develop, what happens when different kinds of knowledge interact,
              and how ideas become change.
            </motion.p>

            {/* Primary + Secondary CTAs */}
            <motion.div
              {...fadeUp(0.28)}
              className="flex flex-wrap items-center justify-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection("two-ways-in")}
                className="group inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-sm bg-white text-[#0C0C0C] text-sm font-medium tracking-[-0.01em] hover:bg-[#ededed] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
              >
                <span>Explore the RICA Platform</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>

              {/* <button
                type="button"
                onClick={openLaunchDialog}
                className="inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-full border border-white/15 bg-[#0C0C0C]/70 backdrop-blur-sm text-white/90 text-sm font-normal hover:border-white/30 hover:bg-white/[0.08] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
              >
                <span>Join the launch event</span>
              </button> */}
              {/* <ActionText text="Join the launch event"/> */}
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: LAUNCH EVENT ANNOUNCEMENT STRIP
         ===================================================================== */}
      <section
        id="launch-event"
        aria-label="Launch event announcement"
        className="relative w-full bg-[#111111] text-white"
      >
        {/* Top subtle accent shimmer */}
        {/* <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 5%, rgba(212,175,55,0.45) 35%, rgba(147,173,255,0.35) 65%, transparent 95%)",
          }}
        /> */}

        <div className="max-w-7xl mx-auto w-max px-6 md:px-12 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center gap-12">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-sm text-[#a0a0a0]">
            {/* <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 font-mono text-[10px] uppercase tracking-[0.2em] text-[#e5c76b]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#d4af37]" />
              </span>
              {RICA_LAUNCH_EVENT.badge}
            </span> */}

            <p className="font-normal">
              <span className="underline cursor-pointer">
              Watch the launch event:
              </span>
              <span className="font-medium">
                {" "}{RICA_LAUNCH_EVENT.title}
              </span>
            </p>

            <span aria-hidden="true" className="hidden md:inline text-white/25">
              ·
            </span>

            <span className="font-mono text-xs">
              {RICA_LAUNCH_EVENT.dateLabel}
            </span>
          </div>

          {/* <button
            type="button"
            onClick={openLaunchDialog}
            className="group inline-flex items-center gap-2 self-start sm:self-auto min-h-[36px] text-sm font-medium text-white hover:text-[#e5c76b] transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            <span>Watch event recording</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button> */}
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: TWO WAYS IN — GATEWAYS TO IDEAS FORUM & NOTEBOOK (LIGHT)
         ===================================================================== */}
      <section
        id="two-ways-in"
        className="w-full bg-[#FAFAFA] text-[#0a0a0a] py-24 md:py-32"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <motion.div {...revealUp(0)} className="max-w-3xl mb-14 md:mb-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#666666] mb-4">
              Two Ways In
            </p>
            <h2
              className="text-[34px] sm:text-[42px] md:text-[50px] leading-[1.08] tracking-[-0.032em] font-medium text-[#0a0a0a] mb-6"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              Join the conversation.
            </h2>
            <div className="h-[1px] w-16 bg-[#0a0a0a]/25" />
          </motion.div>

          {/* Two High-Contrast Architectural Gateway Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Gateway 1: RICA Ideas Forum (Dark Obsidian Card) */}
            <motion.article
              {...revealUp(0.06)}
              className="group relative rounded-sm bg-[#0C0C0C] text-white border border-black/10 p-8 sm:p-10 lg:p-11 flex flex-col justify-between overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
            >
              {/* Subtle top ambient light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-25 group-hover:opacity-45 transition-opacity duration-700 blur-[90px]"
                style={{ backgroundColor: "#F5B26B" }}
              />

              <div className="relative z-10">
                {/* Eyebrow Row */}
                <div className="flex items-center justify-between gap-4 mb-8">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a0a0a0]">
                    Conversations &amp; Exchange
                  </span>
                  {/* <span className="font-mono text-[11px] tracking-[0.16em] text-white/35">
                    01 / FORUM
                  </span> */}
                </div>

                {/* Title & Copy */}
                <h3
                  className="text-3xl sm:text-[34px] leading-[1.12] tracking-[-0.025em] font-medium text-white mb-4"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  RICA Ideas Forum
                </h3>
                <p className="text-[#a0a0a0] text-base leading-relaxed font-light max-w-md mb-8">
                  Live and recorded discussions that bring researchers,
                  practitioners, policymakers and creatives together.
                </p>

                {/* Architectural Dialogue Visual Inset */}
                {/* <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5 mb-10">
                  <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/[0.07]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                      Convening Across Perspectives
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#e5c76b]">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"
                      />
                      Live &amp; Recorded
                    </span>
                  </div>

                  <ul className="flex flex-wrap gap-2" role="list">
                    {RICA_FORUM_VOICES.map((voice) => (
                      <li
                        key={voice.label}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.08] bg-[#141414] text-xs text-white/80 font-light"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: voice.color }}
                        />
                        {voice.label}
                      </li>
                    ))}
                  </ul>
                </div> */}
              </div>

              {/* Footer Action Row */}
              <div className="relative z-10 flex items-center justify-between gap-4 pt-2">
                {/* <Link
                  href="/rica-platform/ideas-forum"
                  className="inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-full bg-white text-[#0C0C0C] text-sm font-medium hover:bg-[#eaeaea] transition-colors duration-200 after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  <span>Enter the Ideas Forum</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link> */}
                {/* <ActionText text="Enter the Ideas Forum" href="/rica-platform/ideas-forum"/> */}
                <Link
                href={"/rica-platform/ideas-forum"}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-sm bg-white text-[#0C0C0C] text-sm font-medium hover:bg-[#eaeaea] disabled:opacity-60 transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-0"
                    >
                      <span>
                        Enter the Ideas Forum
                      </span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </Link>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline font-mono text-[11px] text-white/30"
                >
                  /ideas-forum
                </span>
              </div>
            </motion.article>

            {/* Gateway 2: The RICA Notebook (Dark Obsidian Card) */}
            <motion.article
              {...revealUp(0.14)}
              className="group relative rounded-sm bg-[#0C0C0C] text-white border border-black/10 p-8 sm:p-10 lg:p-11 flex flex-col justify-between overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
            >
              {/* Subtle top ambient light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-25 group-hover:opacity-45 transition-opacity duration-700 blur-[90px]"
                style={{ backgroundColor: "#F5B26B" }}
              />

              <div className="relative z-10">
                {/* Eyebrow Row */}
                <div className="flex items-center justify-between gap-4 mb-8">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a0a0a0]">
                    Reflections &amp; Resources
                  </span>
                  {/* <span className="font-mono text-[11px] tracking-[0.16em] text-white/35">
                    02 / NOTEBOOK
                  </span> */}
                </div>

                {/* Title & Copy */}
                <h3
                  className="text-3xl sm:text-[34px] leading-[1.12] tracking-[-0.025em] font-medium text-white mb-4"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  The RICA Notebook
                </h3>
                <p className="text-[#a0a0a0] text-base leading-relaxed font-light max-w-md mb-8">
                  Reflections, notes and practical tools for researchers,
                  practitioners and changemakers working across boundaries.
                </p>

                {/* Latest Entry Editorial Preview Inset */}
                {/* <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5 mb-10 transition-colors duration-300 group-hover:border-white/15">
                  <div className="flex items-center justify-between gap-3 mb-3 pb-3 border-b border-white/[0.07]">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#e5c76b]">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"
                      />
                      Latest Entry
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                      Essay · Tool
                    </span>
                  </div>
                  <p
                    className="text-lg sm:text-[19px] leading-snug text-white/95 font-medium italic"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    &ldquo;How do you create research impact in uncertain
                    times?&rdquo;
                  </p>
                </div> */}
              </div>

              {/* Footer Action Row */}
              <div className="relative z-10 flex items-center justify-between gap-4 pt-2">
                {/* <Link
                  href="/rica-platform/notebook"
                  className="inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-full bg-white text-[#0C0C0C] text-sm font-medium hover:bg-[#eaeaea] transition-colors duration-200 after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  <span>Open the Notebook</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link> */}
                {/* <ActionText text="Open the Notebook" href="/rica-platform/notebook"/> */}
                 <Link
                href={"/rica-platform/notebook"}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-sm bg-white text-[#0C0C0C] text-sm font-medium hover:bg-[#eaeaea] disabled:opacity-60 transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-0"
                    >
                      <span>
                        Open the Notebook
                      </span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </Link>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline font-mono text-[11px] text-white/30"
                >
                  /notebook
                </span>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: FOUR LENSES ON ONE QUESTION (DARK BENTO)
         ===================================================================== */}
      <section className="w-full bg-[#0C0C0C] text-white py-24 md:py-32 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Split Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 md:mb-20">
            <motion.div {...revealUp(0)} className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#a0a0a0] mb-4">
                The RICA Framework
              </p>
              <h2
                className="text-[32px] sm:text-[42px] md:text-[48px] leading-[1.08] tracking-[-0.032em] font-medium text-white"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                Four lenses on one question: how do ideas become change?
              </h2>
            </motion.div>

            {/* <motion.p
              {...revealUp(0.08)}
              className="lg:col-span-5 text-[#a0a0a0] text-base font-light leading-relaxed lg:pb-1"
            >
              Each lens offers a distinct way of seeing and acting. Together,
              they form a shared language for moving between scholarship,
              practice, imagination and public life.
            </motion.p> */}
          </div>

          {/* 4-Column Linear Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {RICA_LENSES.map((lens, idx) => (
              <motion.article
                key={lens.id}
                {...revealUp(idx * 0.07)}
                className="group relative rounded-2xl bg-[#111111] border border-white/[0.08] p-7 lg:p-8 flex flex-col justify-between min-h-[290px] overflow-hidden transition-colors duration-500 hover:border-white/20"
              >
                {/* Hover top color hairline */}
                {/* <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(90deg, ${lens.accent} 0%, transparent 85%)`,
                  }}
                /> */}

                {/* Hover radial spotlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
                  style={{ backgroundColor: lens.glow }}
                />

                {/* Giant subtle watermark monogram (echoing PrinciplesSection) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 right-4 text-[128px] leading-none font-bold text-white/[0.025] group-hover:text-white/[0.05] transition-colors duration-500 select-none"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  {lens.letter}
                </span>

                <div className="relative z-10">
                  {/* Expanding accent bar */}
                  <div
                    aria-hidden="true"
                    className="h-[2px] w-10 mb-7 origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-150"
                    style={{ backgroundColor: lens.accent }}
                  />

                  <p
                    className="font-mono text-[11px] uppercase tracking-[0.2em] mb-2"
                    style={{ color: lens.accent }}
                  >
                    {lens.index} · {lens.name}
                  </p>

                  <h3
                    className="text-xl font-medium text-white tracking-tight mb-4"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    {lens.verb}
                  </h3>

                  <p className="text-sm md:text-[15px] text-[#a0a0a0] font-light leading-relaxed">
                    {lens.description}
                  </p>
                </div>

                {/* Footer domain tag */}
                {/* <div className="relative z-10 mt-8 pt-4 border-t border-white/[0.07] flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                    {lens.domain}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full opacity-70"
                    style={{ backgroundColor: lens.accent }}
                  />
                </div> */}
              </motion.article>
            ))}
          </div>

          {/* Subtle Convergence Strip */}
          <motion.div
            {...revealUp(0.16)}
            className="mt-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            {/* <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
              {RICA_LENSES.map((lens, idx) => (
                <React.Fragment key={lens.id}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-white/25">
                      →
                    </span>
                  )}
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: lens.accent }}
                    />
                    {lens.name}
                  </span>
                </React.Fragment>
              ))}
            </div> */}
            <p className="text-xs sm:text-[13px] text-[#8a8a8a] font-light">
              Turning ideas into public value and social change.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: CLOSING CTA — THE CONVERSATION IS ONLY BEGINNING
         ===================================================================== */}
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
                  RICA Platform Updates
                </p>
                <h2
                  className="text-3xl sm:text-4xl md:text-[42px] leading-[1.1] tracking-[-0.03em] font-medium text-white mb-4"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  The conversation is only beginning.
                </h2>
                <p className="text-[#a0a0a0] text-base font-light leading-relaxed max-w-lg">
                  Receive invitations to upcoming RICA Ideas Forum sessions, new
                  Notebook reflections, and practical resources as they launch.
                </p>
              </div>

              {/* Right Updates Form */}
              <div className="lg:col-span-6">
                <form
                  onSubmit={handleUpdatesSubmit}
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
                          ? "Joining..."
                          : "Get platform updates"}
                      </span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="min-h-[20px] text-xs flex flex-wrap items-center gap-x-1.5 gap-y-1">
                    <span id="rica-updates-status" aria-live="polite">
                      {status === "success" && (
                        <span className="text-emerald-400">{statusMessage}</span>
                      )}
                      {status === "error" && (
                        <span className="text-rose-400">{statusMessage}</span>
                      )}
                      {status === "idle" && (
                        <span className="text-white/45 font-light">
                          Occasional updates only.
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

      {/* =====================================================================
          NATIVE ACCESSIBLE DIALOG: LAUNCH EVENT DETAILS
         ===================================================================== */}
      <dialog
        ref={launchDialogRef}
        aria-labelledby="rica-launch-dialog-title"
        onClick={(e) => {
          if (e.target === launchDialogRef.current) {
            closeLaunchDialog();
          }
        }}
        className="m-auto w-[min(560px,calc(100vw-2rem))] rounded-2xl bg-[#111111] text-white border border-white/15 p-0 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-md"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#e5c76b] mb-2">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"
                />
                {RICA_LAUNCH_EVENT.badge} · {RICA_LAUNCH_EVENT.dateLabel}
              </span>
              <h2
                id="rica-launch-dialog-title"
                className="text-2xl sm:text-[26px] font-medium tracking-tight text-white"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                {RICA_LAUNCH_EVENT.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={closeLaunchDialog}
              aria-label="Close launch event details"
              className="min-w-[36px] min-h-[36px] rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/10 text-white/75 hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <CloseIcon />
            </button>
          </div>

          <p className="text-sm sm:text-[15px] text-[#a0a0a0] font-light leading-relaxed mb-6">
            {RICA_LAUNCH_EVENT.summary}
          </p>

          <div className="rounded-xl border border-white/[0.08] bg-[#0C0C0C] p-4 mb-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 mb-1.5">
              Recording &amp; Attendance
            </p>
            <p className="text-sm text-white/80 font-light leading-relaxed">
              The event recording will be published here right after the launch
              session. Subscribe below to receive the invitation link and
              recording as soon as it goes live.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={closeLaunchDialog}
              className="min-h-[42px] px-4 py-2 rounded-full border border-white/15 text-sm text-white/80 hover:text-white hover:border-white/30 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                closeLaunchDialog();
                scrollToSection("platform-updates");
              }}
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-white text-[#0C0C0C] text-sm font-medium hover:bg-[#eaeaea] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Get notified</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
