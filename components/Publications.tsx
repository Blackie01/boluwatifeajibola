"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import ActionText from "./ActionText";

const IDEAS_SLIDES = [
  {
    src: "/gallery/ideas-1.jpg",
    alt: "Bolu Ajibola speaking on a university research panel discussion",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/Slider1.jpg",
    alt: "Bolu Ajibola with policing and community partners at Charter Walk",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/ideas-2.jpg",
    alt: "Bolu Ajibola facilitating a conference roundtable discussion",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/Slider2.jpg",
    alt: "Bolu Ajibola with project collaborators at a civic engagement meeting",
    objectPosition: "object-[center_48%]",
  },
  {
    src: "/gallery/ideas-3.jpg",
    alt: "Bolu Ajibola featured on the LSE Student Education Panel",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/Slider3.jpeg",
    alt: "Bolu Ajibola with community and policing partners at a White Ribbon event",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/ideas-4.jpg",
    alt: "Bolu Ajibola presenting research at the Governance and Local Development Institute",
    objectPosition: "object-center",
  },
];

export default function Publications() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { margin: "200px 0px" });
  const prefersReducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isInView || isPaused || isHovered || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % IDEAS_SLIDES.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [isInView, isPaused, isHovered, prefersReducedMotion]);

  const goPrev = () => {
    setActiveSlide((prev) => (prev - 1 + IDEAS_SLIDES.length) % IDEAS_SLIDES.length);
  };

  const goNext = () => {
    setActiveSlide((prev) => (prev + 1) % IDEAS_SLIDES.length);
  };

  // Track scroll over this section to drive the cascading circuit border animation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 55%", "end end"],
  });

  // Circuit flow sequence mapping 0 -> 1 progress to distinct sequential phases
  const p1 = useTransform(scrollYProgress, [0.0, 0.15], [0, 1]); // Top border outward from center
  const p2 = useTransform(scrollYProgress, [0.15, 0.3], [0, 1]); // Row 1 vertical drop down
  const p3 = useTransform(scrollYProgress, [0.3, 0.45], [0, 1]); // Row 1 bottom horizontal spread
  const p4 = useTransform(scrollYProgress, [0.45, 0.6], [0, 1]); // Row 2 vertical drop down
  const p5 = useTransform(scrollYProgress, [0.6, 0.7], [0, 1]); // Row 2 bottom horizontal spread
  const p6 = useTransform(scrollYProgress, [0.7, 0.85], [0, 1]); // Row 3 vertical drops
  const p7 = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]); // Row 3 bottom horizontal spread
  const p8 = useTransform(scrollYProgress, [0.95, 1.0], [0, 1]); // Row 4 vertical drops

  return (
    <section
      ref={containerRef}
      className="bg-[#050505] text-white w-full relative flex flex-col"
      data-nav-theme="dark"
    >
      {/* Top Border Flow (Catches the river from the previous section at exactly 50vw) */}
      <div className="hidden lg:block absolute top-0 left-0 w-full h-[1px] bg-white/10" />
      <motion.div
        style={{ scaleX: p1 }}
        className="hidden lg:block absolute top-0 right-1/2 w-1/2 h-[1px] bg-white origin-right z-10"
      />
      <motion.div
        style={{ scaleX: p1 }}
        className="hidden lg:block absolute top-0 left-1/2 w-1/2 h-[1px] bg-white origin-left z-10"
      />

      {/* ROW 1: 75% | 25% */}
      <div className="flex flex-col lg:flex-row relative group">
        {/* Left 3/4 */}
        <div className="w-full lg:w-3/4 p-10 lg:p-24 relative border-b lg:border-b-0 border-white/10 lg:border-r">
          <h2 className="text-5xl lg:text-7xl  leading-tight font-outfit">
            Ideas 
            <br />
            In Action
          </h2>
          {/* Animated vertical drop (at 75vw) */}
          <motion.div
            style={{ scaleY: p2 }}
            className="hidden lg:block absolute top-0 right-0 w-[1px] h-full bg-white origin-top z-10"
          />
          {/* Animated bottom horizontal (spreads left from 75vw) */}
          <motion.div
            style={{ scaleX: p3 }}
            className="hidden lg:block absolute bottom-0 left-0 w-full h-[1px] bg-white origin-right z-10"
          />
        </div>

        {/* Right 1/4 */}
        <div className="w-full lg:w-1/4 p-10 lg:p-16 flex items-start lg:items-center justify-start lg:justify-center relative border-b border-white/10 lg:border-b-0">
          <p className="text-xl lg:text-3xl font-light text-[#999] leading-snug">
            Ideas are only the beginning. What matters is where they lead. 
          </p>
          {/* Animated bottom horizontal (spreads right from 75vw) */}
          <motion.div
            style={{ scaleX: p3 }} 
            className="hidden lg:block absolute bottom-0 left-0 w-full h-[1px] bg-white origin-left z-10"
          />
        </div>

        {/* Base horizontal bottom line */}
        <div className="hidden lg:block absolute bottom-0 left-0 w-full h-[1px] bg-white/10" />
      </div>

      {/* ROW 2: 66% | 33% */}
      <div className="flex flex-col xl:flex-row relative">
        {/* Left 2/3 (Image Slider) */}
        <div
          className="w-full xl:w-2/3 relative border-b xl:border-b-0 border-white/10 xl:border-r aspect-video xl:aspect-auto xl:min-h-[600px] bg-[#111] overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Ideas in Action photo highlights"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={IDEAS_SLIDES[activeSlide].src}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.03 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1 }
              }
              exit={{ opacity: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.85,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-0 grayscale"
            >
              <Image
                src={IDEAS_SLIDES[activeSlide].src}
                alt={IDEAS_SLIDES[activeSlide].alt}
                fill
                sizes="(max-width: 1280px) 100vw, 66vw"
                loading="lazy"
                className={`object-cover ${IDEAS_SLIDES[activeSlide].objectPosition} opacity-80`}
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle bottom gradient for control legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent z-10"
          />

          {/* Minimal Slider Controls */}
          <div className="absolute inset-x-0 bottom-0 z-20 px-5 sm:px-6 pb-4 sm:pb-5 flex items-center justify-between gap-4">
            {/* Slide Indicators */}
            <div className="flex items-center gap-1.5">
              {IDEAS_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show slide ${idx + 1} of ${IDEAS_SLIDES.length}`}
                    aria-current={isActive ? "true" : undefined}
                    className="py-2 px-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
                  >
                    <span
                      className={`block h-[2px] transition-all duration-300 ${
                        isActive ? "w-7 bg-white" : "w-3.5 bg-white/35 hover:bg-white/60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Playback & Prev/Next Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
                className="min-w-[32px] min-h-[32px] px-2.5 rounded-sm bg-black/55 backdrop-blur-sm border border-white/15 text-[11px] font-mono uppercase tracking-[0.14em] text-white/80 hover:text-white hover:border-white/35 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {isPaused ? "Play" : "Pause"}
              </button>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="min-w-[32px] min-h-[32px] rounded-sm bg-black/55 backdrop-blur-sm border border-white/15 text-white/80 hover:text-white hover:border-white/35 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  aria-hidden="true"
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 3.5 5.5 8 10 12.5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="min-w-[32px] min-h-[32px] rounded-sm bg-black/55 backdrop-blur-sm border border-white/15 text-white/80 hover:text-white hover:border-white/35 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  aria-hidden="true"
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 3.5 10.5 8 6 12.5" />
                </svg>
              </button>
            </div>
          </div>

          {/* Animated vertical drop (at 66vw) */}
          <motion.div
            style={{ scaleY: p4 }}
            className="hidden xl:block absolute top-0 right-0 w-[1px] h-full bg-white origin-top z-30"
          />
          {/* Animated bottom horizontal (spreads left from 66vw) */}
          <motion.div
            style={{ scaleX: p5 }}
            className="hidden xl:block absolute bottom-0 left-0 w-full h-[1px] bg-white origin-right z-30"
          />
        </div>

        {/* Right 1/3 (Publication) */}
        <div className="w-full xl:w-1/3 p-10 xl:p-20 flex flex-col justify-center relative border-b border-white/10 xl:border-b-0 group cursor-pointer hover:bg-white/5 transition-colors duration-500">
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold mb-4">
            Journal Article
          </span>
          <h3 className="text-3xl xl:text-4xl font-bold mb-6 leading-tight">
            From COVID-19 to Fuel Subsidy Removal in Nigeria
          </h3>
          <p className="text-gray-400 leading-relaxed mb-12">
            Assessing the political opportunities for local grievance.
          </p>
          <div>
            <ActionText
              href="https://doi.org/10.1016/j.ugj.2024.12.007"
              text="Read Article"
              target="_blank"
            />
          </div>

          {/* Animated bottom horizontal (spreads right from 66vw) */}
          <motion.div
            style={{ scaleX: p5 }}
            className="hidden xl:block absolute bottom-0 left-0 w-full h-[1px] bg-white origin-left z-10"
          />
        </div>

        {/* Base horizontal bottom line */}
        <div className="hidden xl:block absolute bottom-0 left-0 w-full h-[1px] bg-white/10" />
      </div>

      {/* ROW 3: 25% | 50% | 25% */}
      <div className="flex flex-col lg:flex-row relative">
        {/* Left 1/4 (Empty) */}
        <div className="hidden lg:block lg:w-1/4 relative border-white/10 lg:border-r lg:min-h-[400px]">
          {/* Animated vertical drop (at 25vw) */}
          <motion.div
            style={{ scaleY: p6 }}
            className="hidden lg:block absolute top-0 right-0 w-[1px] h-full bg-white origin-top z-10"
          />
          {/* Animated bottom horizontal (spreads left from 25vw) */}
          <motion.div
            style={{ scaleX: p7 }}
            className="hidden lg:block absolute bottom-0 left-0 w-full h-[1px] bg-white origin-right z-10"
          />
        </div>

        {/* Mid 1/2 (Publication) */}
        <div className="w-full lg:w-1/2 p-10 lg:p-20 flex flex-col justify-center relative border-b lg:border-b-0 border-white/10 lg:border-r min-h-[300px] lg:min-h-[400px] group cursor-pointer hover:bg-white/5 transition-colors duration-500">
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold mb-4">
            Journal Article
          </span>
          <h3 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
            Legislative Responses in Times of Crisis{" "}
          </h3>
          <p className="text-gray-400 leading-relaxed mb-10 max-w-lg">
            The legislature as target and mediator of ensuing outcomes during
            social emergencies: Revisiting Nigeria’s #EndSARS protest.
          </p>
          <div>
            <ActionText
              href="https://www.tandfonline.com/doi/full/10.1080/20508840.2022.2093496"
              text="Read Article"
              target="_blank"
            />
          </div>

          {/* Animated vertical drop (at 75vw) */}
          <motion.div
            style={{ scaleY: p6 }}
            className="hidden lg:block absolute top-0 right-0 w-[1px] h-full bg-white origin-top z-10"
          />
          {/* Animated bottom horizontal (spreads right from 25vw) */}
          <motion.div
            style={{ scaleX: p7 }}
            className="hidden lg:block absolute bottom-0 left-0 w-full h-[1px] bg-white origin-left z-10"
          />
        </div>

        {/* Right 1/4 (Video Placeholder) */}
        <div className="hidden lg:block lg:w-1/4 relative border-white/10 lg:border-b-0 lg:min-h-[400px]">
          {/* <video
            src="/ORBIT-5-01-LITE.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen"
          /> */}
          {/* Animated bottom horizontal (spreads right from 75vw) */}
          <motion.div
            style={{ scaleX: p7 }}
            className="hidden lg:block absolute bottom-0 left-0 w-full h-[1px] bg-white origin-left z-10"
          />
        </div>

        {/* Base horizontal bottom line */}
        <div className="hidden lg:block absolute bottom-0 left-0 w-full h-[1px] bg-white/10" />
      </div>

      {/* ROW 4: 33% | 33% | 33% */}
      <div className="flex flex-col lg:flex-row relative">
        <div className="w-full lg:w-1/3 p-10 lg:p-16 flex flex-col relative border-b lg:border-b-0 border-white/10 lg:border-r min-h-[350px] group cursor-pointer hover:bg-white/5 transition-colors duration-500">
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold mb-4">
            Journal Article
          </span>
          <h4 className="text-2xl font-bold mb-4 leading-tight">
            Turning Public Engagement into Standard Practice
          </h4>
          <p className="text-gray-400 leading-relaxed mb-10 max-w-lg">
            Institutionalisation in the work of the South African Parliament.
          </p>
          <div>
            <ActionText
              href="https://doi.org/10.1080/13572334.2023.2195147"
              text="Read Article"
              target="_blank"
            />
          </div>
          <motion.div
            style={{ scaleY: p8 }}
            className="hidden lg:block absolute top-0 right-0 w-[1px] h-full bg-white origin-top z-10"
          />
        </div>

        <div className="w-full lg:w-1/3 p-10 lg:p-16 flex flex-col relative border-b lg:border-b-0 border-white/10 lg:border-r min-h-[350px] bg-[#0a0a0a]/50 group cursor-pointer hover:bg-white/5 transition-colors duration-500">
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold mb-4">
            Report
          </span>
          <h4 className="text-2xl font-bold mb-4 leading-tight">
            Digital Identity in Humanitarian Contexts{" "}
          </h4>
          <p className="text-gray-400 leading-relaxed mb-10 max-w-lg">
            Developed to initiate the co-development of the IFRC’s Digital ID
            strategy.
          </p>

          <div>
            <ActionText
              href="https://solferinoacademy.com/wp-content/uploads/2021/09/Report-Initiating-the-co-development-of-IFRCs-Digital-ID-strategy1.pdf"
              text="Read Report"
              target="_blank"
            />
          </div>

          <motion.div
            style={{ scaleY: p8 }}
            className="hidden lg:block absolute top-0 right-0 w-[1px] h-full bg-white origin-top z-10"
          />
        </div>

        <div className="w-full lg:w-1/3 p-10 lg:p-16 flex flex-col relative border-b border-white/10 lg:border-b-0 min-h-[350px] group cursor-pointer hover:bg-white/5 transition-colors duration-500">
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold mb-4">
            Policy Brief
          </span>
          <h4 className="text-2xl font-bold mb-4 leading-tight">
            Nigeria’s Just Transition
          </h4>
          <p className="text-gray-400 leading-relaxed mb-10 max-w-lg">
            Climate Ambition, Labour Agency, and Uneven Participation
          </p>
          <div>
            <ActionText
              href="https://justtransition.leeds.ac.uk/wp-content/uploads/sites/169/2026/08/UOL_JT_POLICY-BRIEF_NIGERIA_v2a.pdf"
              text="Read Document"
              target="_blank"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
