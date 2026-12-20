"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useAnimate, useInView } from "framer-motion";
import ActionText from "./ActionText";

const phrases = [
  "Researcher of the Development-Democracy Nexus",
  "Social Change Researcher",
  "Research Impact Specialist",
  "£20M+ Research Funding Supported",
  "ESRC WRDTP Scholar",
  "LSE Firoz & Najma Lalji Scholar",
  "Award-Winning Creative",
  "Speaker & Facilitator",
  "Convener, RICA Ideas Forum",
];

function RevealText() {
  const [index, setIndex] = useState(0);
  const [scope, animate] = useAnimate();
  const isInView = useInView(scope);

  useEffect(() => {
    if (!isInView) return;
    let isMounted = true;

    const runAnimation = async () => {
      while (isMounted) {
        // Reveal text from left to right (GPU-composited clip-path + translateX)
        animate(
          ".text-overlay",
          { clipPath: "inset(0% 0% 0% 0%)" },
          { duration: 1.2, ease: "easeInOut" },
        );
        await animate(
          ".caret-track",
          { x: "100%" },
          { duration: 1.2, ease: "easeInOut" },
        );

        // Pause to read
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (!isMounted) break;

        // Hide text from right to left
        animate(
          ".text-overlay",
          { clipPath: "inset(0% 100% 0% 0%)" },
          { duration: 0.8, ease: "easeInOut" },
        );
        await animate(
          ".caret-track",
          { x: "0%" },
          { duration: 0.8, ease: "easeInOut" },
        );

        if (!isMounted) break;

        // Next phrase
        setIndex((prev) => (prev + 1) % phrases.length);

        // Small pause before revealing the next word
        await new Promise((resolve) => setTimeout(resolve, 200));
      }
    };

    runAnimation();

    return () => {
      isMounted = false;
    };
  }, [animate, isInView]);

  return (
    <span ref={scope} className="relative inline-block pr-[4px]">
      {/* Invisible placeholder to establish dimensions properly including wrap if any */}
      <span className="opacity-0">{phrases[index]}</span>

      {/* Animated overlay with actual text */}
      <motion.span
        className="text-overlay absolute top-0 left-0 w-full h-full text-white"
        initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
      >
        {phrases[index]}
      </motion.span>

      {/* GPU-composited reveal bar */}
      <motion.span
        className="caret-track pointer-events-none absolute inset-0"
        initial={{ x: "0%" }}
      >
        <span
          className="absolute top-1/2 left-0 -translate-y-1/2 w-[3px] md:w-[4px] bg-white"
          style={{ height: "calc(100% + 12px)" }}
        />
      </motion.span>
    </span>
  );
}

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[100svh] bg-[#0C0C0C] flex items-center overflow-hidden">
      {/* Background Image Container for the right side (painted immediately for optimal LCP) */}
      <div className="absolute inset-0 w-full h-full flex justify-end pointer-events-none">
        <div className="relative w-full h-full translate-x-[15%] md:translate-x-16 lg:translate-x-10 scale-[1.4] md:scale-110 lg:scale-100 origin-[75%_35%] md:origin-bottom-right">
          <Image
            src="/heroImage-nobg.png"
            alt="Bolu Ajibola — Researcher, Creative Practitioner & R&D Professional"
            fill
            priority
            fetchPriority="high"
            quality={85}
            sizes="(max-width: 768px) 100vw, 75vw"
            className="object-contain object-right md:object-right-bottom"
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-12 md:pb-16 flex flex-col justify-end md:justify-center min-h-[100svh]">
        <div className="max-w-2xl lg:max-w-3xl text-left">
          <h1
            className="text-white text-[28px] md:text-5xl font-medium leading-[1.1] tracking-tight mb-3 md:mb-6 min-h-[68px] md:min-h-[110px] flex flex-col justify-end"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            <span className="sr-only">
              Bolu Ajibola — Researcher, Creative &amp; Research Development
              Professional
            </span>
            <div aria-hidden="true">
              <RevealText />
            </div>
          </h1>

          <p className="text-[#a0a0a0] text-base font-light leading-[1.3] md:leading-relaxed max-w-[85%] md:max-w-xl mb-6 md:mb-10">
            …creating real-world impact through research, strategy, creativity and public engagement.
          </p>

          <div className="flex flex-wrap items-center gap-4 md:gap-8">
            <ActionText text="Work with me" href="/work-with-me" />
          </div>
        </div>
      </div>
    </section>
  );
}
