"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ActionText from "@/components/ActionText";
import {
  AFTER_EVENT_ARTIFACTS,
  FORUM_LENS_SUMMARIES,
  FORUM_TENSIONS,
  INAUGURAL_CONVERSATION,
  RICA_FORUM_VOICES,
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

function PlayIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
    >
      <path d="M4.5 3.25a.75.75 0 0 1 1.14-.64l7.5 4.75a.75.75 0 0 1 0 1.28l-7.5 4.75A.75.75 0 0 1 4.5 12.75v-9.5Z" />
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

export default function RicaIdeasForumView() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedQualifierId, setSelectedQualifierId] = useState<string>(
    INAUGURAL_CONVERSATION.qualifiers[0].id,
  );
  const recordingDialogRef = useRef<HTMLDialogElement>(null);

  // Forum updates signup state
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const activeQualifier =
    INAUGURAL_CONVERSATION.qualifiers.find(
      (q) => q.id === selectedQualifierId,
    ) ?? INAUGURAL_CONVERSATION.qualifiers[0];

  const openRecordingDialog = () => {
    recordingDialogRef.current?.showModal();
  };

  const closeRecordingDialog = () => {
    recordingDialogRef.current?.close();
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

  const handleForumSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("submitting");
    setStatusMessage("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus("success");
      setStatusMessage("You're signed up for RICA Ideas Forum updates.");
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
          subject: "RICA Ideas Forum Updates Subscription",
          email: email.trim(),
          message: `New RICA Ideas Forum updates subscriber: ${email.trim()}`,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setStatusMessage("You're signed up for RICA Ideas Forum updates.");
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
          SECTION 1: HERO — THE RICA IDEAS FORUM (DARK OBSIDIAN)
         ===================================================================== */}
      <section className="relative w-full bg-[#0C0C0C] text-white pt-32 md:pt-40 lg:pt-64 pb-20 md:pb-28 overflow-hidden">
        {/* Subtle architectural hairline grid */}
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

        {/* Subtle ambient spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[5%] w-[460px] h-[460px] rounded-full blur-[130px] opacity-40"
          style={{ backgroundColor: "rgba(147, 173, 255, 0.24)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          {/* Breadcrumb */}
          {/* <motion.nav
            {...fadeUp(0)}
            aria-label="Breadcrumb"
            className="mb-10"
          >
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
                Ideas Forum
              </li>
            </ol>
          </motion.nav> */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            {/* Left Column: Headline & CTAs */}
            <div className="lg:col-span-8 flex flex-col items-start">
              {/* Eyebrow */}
              {/* <motion.div
                {...fadeUp(0.06)}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] mb-7"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#b3b3b3]">
                  Conversations &amp; Exchange
                </span>
              </motion.div> */}

              {/* Main Heading */}
              <motion.h1
                {...fadeUp(0.12)}
                className="text-[44px] sm:text-[60px] lg:text-[72px] font-medium leading-[1.03] tracking-[-0.036em] text-white mb-6"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                The RICA
                <br />
                Ideas Forum
              </motion.h1>

              {/* Subcopy */}
              <motion.p
                {...fadeUp(0.2)}
                className="text-[#a0a0a0] text-base sm:text-lg font-light leading-relaxed max-w-xl mb-10"
              >
                Conversations across research, policy, practice and the arts.
                Ideating and creating the world that we want.
              </motion.p>

              {/* Actions */}
              <motion.div
                {...fadeUp(0.26)}
                className="flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection("forum-updates")}
                  className="group inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-sm bg-white text-[#0C0C0C] text-sm font-medium tracking-[-0.01em] hover:bg-[#ededed] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  <span>Get forum updates</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("inaugural-conversation")}
                  className="inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-sm border border-white/15 bg-white/[0.03] text-white/90 text-sm font-normal hover:border-white/30 hover:bg-white/[0.07] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  <span>Inaugural conversation</span>
                </button>
              </motion.div>
            </div>

            {/* Right Column: Compact Architectural Forum Metadata Rail */}
            <motion.aside
              {...fadeUp(0.24)}
              aria-label="Forum overview"
              className="lg:col-span-4 relative"
            >
              <div className="min-w-min relative rounded-sm border border-white/[0.08] bg-[#111111]/85 backdrop-blur-sm p-6 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.85)]">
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
                    Forum Index
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#e5c76b]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#d4af37]" />
                    </span>
                    Live &amp; Recorded
                  </span>
                </div>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                      Inaugural
                    </dt>
                    <dd className="text-white/90 font-light text-right">
                      {INAUGURAL_CONVERSATION.dateLabel}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                      Access
                    </dt>
                    <dd className="text-white/90 font-light text-right">
                      Open cross-sector dialogue
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 pt-4 border-t border-white/[0.07]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-3">
                    Voices in the room
                  </p>
                  <ul className="flex flex-wrap gap-1.5" role="list">
                    {RICA_FORUM_VOICES.map((voice) => (
                      <li
                        key={voice.label}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-white/[0.08] bg-white/[0.03] text-[11px] text-white/80 font-light"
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
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: EDITORIAL INTRO + INAUGURAL CONVERSATION SPOTLIGHT (LIGHT)
         ===================================================================== */}
      <section className="w-full bg-[#FAFAFA] text-[#0a0a0a] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Editorial Brand Lockup + Manifesto Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start lg:items-center mb-16 md:mb-24">
            <motion.div
              {...revealUp(0)}
              className="lg:col-span-5 flex items-center"
            >
              <Image
                src="/speak/rica-idea-forum-logo.png"
                alt="The RICA Ideas Forum — Research, Impact, Creativity, Activism"
                width={1136}
                height={743}
                sizes="(max-width: 640px) 220px, (max-width: 1024px) 260px, 290px"
                className="w-[210px] sm:w-[250px] lg:w-[290px] h-auto block select-none"
              />
            </motion.div>

            <motion.div {...revealUp(0.08)} className="lg:col-span-7">
              <div className="h-[1.5px] w-full bg-[#0a0a0a]/85 mb-6" />
              <p
                className="text-2xl sm:text-[28px] leading-[1.24] tracking-[-0.024em] font-medium text-[#0a0a0a] mb-6"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                This moment and the future it precedes demand fresh
                conversations across disciplines, sectors, and ideologies.
              </p>
              <p className="text-base sm:text-[17px] text-[#444444] leading-[1.75] font-light">
                What happens when different ways of knowing, thinking and doing
                come into conversation? The Forum engages and hosts researchers,
                practitioners, policymakers, creatives, civic actors, and entrepreneurs to
                explore knowledge creation, the evolution of ideas, and what it
                takes for these to create change.
              </p>
            </motion.div>
          </div>

          {/* Featured Dark Obsidian Card: Inaugural Conversation + Banner */}
          <motion.article
            id="inaugural-conversation"
            {...revealUp(0.12)}
            className="relative rounded-sm bg-[#0C0C0C] text-white border border-black/10 overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)]"
          >
            <h2 className="sr-only">{INAUGURAL_CONVERSATION.title}</h2>

            {/* Soft ambient glow matching RICA Platform dark cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-25 blur-[90px]"
              style={{ backgroundColor: "#F5B26B" }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Side: Event Banner Graphic (full 4:5 poster, zero cropping) */}
              <div className="lg:col-span-5 bg-[#160824] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/[0.08]">
                <Image
                  src="/speak/rica-forum.jpg"
                  alt="The Inaugural RICA Ideas Forum — Beyond Ideas: Turning Knowledge into Change in an Uncertain World, 17th December 2026, 12PM to 1:15PM GMT"
                  width={1280}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full h-auto block object-contain"
                />
              </div>

              {/* Right Side: Focused Editorial Copy & Actions */}
              <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-center">
                {/* Guiding Question */}
                <p
                  className="text-2xl sm:text-[28px] lg:text-[32px] leading-[1.2] tracking-[-0.025em] font-medium text-white mb-8"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  {INAUGURAL_CONVERSATION.question}
                </p>

                {/* 5 Interactive Qualifiers */}
                <div className="mb-8">
                  <div
                    role="group"
                    aria-label="What promising ideas need to become change"
                    className="flex flex-wrap gap-2 mb-3.5"
                  >
                    {INAUGURAL_CONVERSATION.qualifiers.map((q) => {
                      const isSelected = q.id === selectedQualifierId;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelectedQualifierId(q.id)}
                          onMouseEnter={() => setSelectedQualifierId(q.id)}
                          className={`min-h-[34px] px-3.5 py-1.5 rounded-sm text-xs sm:text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                            isSelected
                              ? "bg-white text-[#0C0C0C]"
                              : "bg-white/[0.04] text-white/75 border border-white/15 hover:bg-white/[0.09] hover:text-white"
                          }`}
                        >
                          {q.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Concise Contextual Note for Active Qualifier */}
                  <div className="min-h-[24px] flex items-center">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={activeQualifier.id}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 3 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: -3 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.18,
                        }}
                        className="text-xs text-white/55"
                      >
                        {/* <span className="text-white/90">{activeQualifier.label}:</span>{" "} */}
                        {activeQualifier.note}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Follow-up Body */}
                <p className="text-sm sm:text-base text-[#a0a0a0] font-light leading-relaxed mb-10">
                  {INAUGURAL_CONVERSATION.body}
                </p>

                {/* CTA Row */}
                <div className="flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={openRecordingDialog}
                    className="group inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-sm bg-white text-[#0C0C0C] text-sm font-medium tracking-[-0.01em] hover:bg-[#ededed] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                  >
                    <PlayIcon className="w-3.5 h-3.5" />
                    <span>Watch the recording</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection("after-the-event")}
                    className="group relative pb-1 text-sm text-[#a0a0a0] hover:text-white transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                  >
                    <span>See post-event outputs</span>
                    <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#a0a0a0]" />
                    <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-white transition-all duration-300 ease-out group-hover:w-full" />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: THE TENSION — WHO SAYS THE PATH FROM IDEA TO CHANGE IS STRAIGHT?
         ===================================================================== */}
      <section className="w-full bg-white text-[#0a0a0a] py-24 md:py-32 border-t border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <motion.div {...revealUp(0)} className="max-w-2xl mb-14 md:mb-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#666666] mb-4">
              The Reality
            </p>
            <h2
              className="text-[32px] sm:text-[42px] md:text-[48px] leading-[1.08] tracking-[-0.032em] font-medium text-[#0a0a0a] mb-5"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              Who says the path from idea to change is straight?
            </h2>
            <p className="text-base sm:text-lg text-[#555555] font-light leading-relaxed">
              We live in uncertain times involving challenges that cross over
              sectors and generations.
            </p>
          </motion.div>

          {/* 3-Column Architectural Tension Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mb-14 md:mb-16">
            {FORUM_TENSIONS.map((item, idx) => (
              <motion.article
                key={item.index}
                {...revealUp(idx * 0.08)}
                className="group relative rounded-sm bg-[#FAFAFA] border border-black/[0.08] p-7 sm:p-8 flex flex-col justify-between min-h-[215px] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-black/20 hover:bg-white hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.12)]"
              >
                {/* Hover ambient color wash */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 12% 10%, ${item.tintBg}, transparent 72%)`,
                  }}
                />

                {/* Top color hairline */}
                {/* <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  style={{ backgroundColor: item.accent }}
                /> */}

                <div className="relative z-10 flex items-center justify-end mb-8 gap-4">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-[#666666]">
                    {item.index}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#777777]">
                    {item.tag}
                  </span>
                </div>

                <h3
                  className="relative z-10 text-xl sm:text-[22px] leading-[1.28] tracking-[-0.02em] font-medium text-[#0a0a0a]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  {item.title}
                </h3>
              </motion.article>
            ))}
          </div>

          {/* Closing Editorial Manifesto */}
          <motion.div
            {...revealUp(0.14)}
            className="max-w-2xl"
          >
                         <div className="p-5 rounded-none bg-black/[0.03]  border-black/80 flex flex-col gap-1.5">
                <p className="text-sm md:text-[15px] font-medium text-[#222] leading-relaxed">
              Our ideas and attempts to shape the world should begin to speak to
              each other. They should begin to escape from the archives and the
              recycle bins, and get the credits that they deserve.
            </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: WHAT BRINGS US TOGETHER + AFTER THE EVENT (LIGHT #FAFAFA)
         ===================================================================== */}
      <section className="w-full bg-[#FAFAFA] text-[#0a0a0a] py-24 md:py-32 border-t border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24">
          {/* Block A: What Brings Us Together */}
          {/* <div>
            <motion.div
              {...revealUp(0)}
              className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#666666] mb-3">
                  What Brings Us Together
                </p>
                <h2
                  className="text-2xl sm:text-3xl md:text-[34px] leading-[1.15] tracking-[-0.025em] font-medium text-[#0a0a0a]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  Four shared commitments across every session.
                </h2>
              </div>

              <ActionText
                text="Explore the RICA framework"
                href="/rica-platform"
                theme="light"
              />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {FORUM_LENS_SUMMARIES.map((lens, idx) => (
                <motion.article
                  key={lens.id}
                  {...revealUp(idx * 0.06)}
                  className="group relative rounded-2xl bg-white border border-black/[0.08] p-6 sm:p-7 overflow-hidden transition-all duration-300 hover:border-black/20 hover:shadow-[0_14px_36px_-20px_rgba(0,0,0,0.12)]"
                >
        
                  <div
                    aria-hidden="true"
                    className="h-[2px] w-8 mb-6 origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-150"
                    style={{ backgroundColor: lens.accent }}
                  />

                  <div className="flex items-center justify-between mb-3">
                    <h3
                      className="text-xl font-medium tracking-tight text-[#0a0a0a]"
                      style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                    >
                      {lens.name}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full border border-black/[0.07] bg-[#FAFAFA] flex items-center justify-center font-mono text-[11px] font-medium text-[#555555]"
                    >
                      {lens.letter}
                    </span>
                  </div>

                  <p className="text-sm text-[#555555] font-light leading-relaxed">
                    {lens.shortDesc}
                  </p>
                </motion.article>
              ))}
            </div>
          </div> */}

          {/* Block B: After The Event — Recordings, Highlights & Resources */}
          <div id="after-the-event">
            <motion.div
              {...revealUp(0)}
              className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#666666] mb-3">
                  After The Event
                </p>
                <h2
                  className="text-2xl sm:text-3xl md:text-[36px] leading-[1.12] tracking-[-0.028em] font-medium text-[#0a0a0a]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  Recordings, highlights and resources
                </h2>
              </div>
              <p className="text-sm text-[#666666] font-light max-w-sm">
                Every Forum conversation leaves behind open, reusable outputs
                for those who could not be in the room.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {AFTER_EVENT_ARTIFACTS.map((artifact, idx) => (
                <motion.article
                  key={artifact.id}
                  {...revealUp(idx * 0.06)}
                  className="rounded-2xl border border-dashed border-black/15 bg-white/75 p-6 flex flex-col justify-between min-h-[168px] transition-colors duration-300 hover:border-black/30 hover:bg-white"
                >
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-[#888888]">
                      {artifact.index}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/[0.04] font-mono text-[10px] uppercase tracking-[0.16em] text-[#666666]">
                      {artifact.status}
                    </span>
                  </div>

                  <div>
                    <h3
                      className="text-lg font-medium tracking-tight text-[#0a0a0a] mb-1.5"
                      style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                    >
                      {artifact.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#666666] font-light leading-relaxed">
                      {artifact.detail}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: WE ARE GETTING STARTED + FORUM UPDATES SIGNUP (DARK)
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
                    Idea Forum Updates
                  </p>
                  <h2
                    className="text-3xl sm:text-4xl md:text-[42px] leading-[1.1] tracking-[-0.03em] font-medium text-white mb-4"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    We are getting started.
                  </h2>
                  <p className="text-[#a0a0a0] text-base font-light leading-relaxed max-w-lg">
                    We will continue to take up questions from research,
                    practice, policy, creative expression and public life,
                    shaped by the people who take part. Researchers, students,
                    practitioners, policymakers, creatives, community
                    organisers, and entrepreneurs are all welcome.
                  </p>
                </div>

                {/* Right Updates Form */}
                <div className="lg:col-span-6">
                  <h3
                    className="text-xl sm:text-2xl font-medium tracking-tight text-[#fff] mb-2"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    Get forum updates
                  </h3>
                  <p className="text-sm text-[#a0a0a0] font-light leading-relaxed mb-6">
                    Updates on upcoming discussions, ways to contribute, and
                    selected resources.
                  </p>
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
                            ? "Joining..."
                            : "Get forum updates"}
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
      </section>

      {/* =====================================================================
          NATIVE ACCESSIBLE DIALOG: INAUGURAL CONVERSATION RECORDING
         ===================================================================== */}
      <dialog
        ref={recordingDialogRef}
        aria-labelledby="forum-recording-dialog-title"
        onClick={(e) => {
          if (e.target === recordingDialogRef.current) {
            closeRecordingDialog();
          }
        }}
        className="m-auto w-[min(560px,calc(100vw-2rem))] rounded-2xl bg-[#111111] text-white border border-white/15 p-0 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-md"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#e5c76b] mb-2">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"
                />
                {INAUGURAL_CONVERSATION.eyebrow} ·{" "}
                {INAUGURAL_CONVERSATION.dateLabel}
              </span>
              <h2
                id="forum-recording-dialog-title"
                className="text-2xl font-medium tracking-tight text-white leading-snug"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                {INAUGURAL_CONVERSATION.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={closeRecordingDialog}
              aria-label="Close recording details"
              className="min-w-[36px] min-h-[36px] rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/10 text-white/75 hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <CloseIcon />
            </button>
          </div>

          <p className="text-sm sm:text-[15px] text-[#a0a0a0] font-light leading-relaxed mb-6">
            {INAUGURAL_CONVERSATION.question}
          </p>

          <div className="rounded-xl border border-white/[0.08] bg-[#0C0C0C] p-4 mb-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 mb-1.5">
              Recording Status
            </p>
            <p className="text-sm text-white/80 font-light leading-relaxed">
              The recording and discussion highlights will be published here
              shortly after the inaugural session. Sign up for Forum updates to
              receive the link as soon as it goes live.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={closeRecordingDialog}
              className="min-h-[42px] px-4 py-2 rounded-full border border-white/15 text-sm text-white/80 hover:text-white hover:border-white/30 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                closeRecordingDialog();
                scrollToSection("forum-updates");
              }}
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-white text-[#0C0C0C] text-sm font-medium hover:bg-[#eaeaea] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Get forum updates</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
