"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import ActionText from "./ActionText";

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Research", href: "/research" },
  { name: "Publications", href: "/publications" },
  { name: "Conference Papers", href: "/conference-papers" },
  { name: "Creative Practice", href: "/creative-practice" },
  { name: "Poetry", href: "/creative-practice/poems" },
  { name: "Research & Development", href: "/research-and-development" },
  { name: "Impact & Engagement", href: "/impact-and-engagement" },
  { name: "Speaking & Events", href: "/speaking-and-events" },
  { name: "RICA Platform", href: "/rica-platform" },
  { name: "RICA Ideas Forum", href: "/rica-platform/ideas-forum" },
  { name: "The RICA Notebook", href: "/rica-platform/notebook" },
  { name: "Work With Me", href: "/work-with-me" },
];

const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/boluajibola/" },
];

const pageContentMap: Record<
  string,
  { title: string; subtitle: string; actionCopy: string; actionLink: string }
> = {
  "/": {
    title: "Let’s work together ",
    subtitle:
      "Have a question about my research or would like to collaborate?",
    actionCopy: "Get in touch",
    actionLink: "/contact",
  },
  "/about": {
    title: "Let's Connect",
    subtitle:
      "Interested in my background or exploring potential synergies? Let's talk.",
    actionCopy: "Say hello",
    actionLink: "/contact",
  },
  "/research": {
    title: "Let’s connect ",
    subtitle:
      "Interested in collaborating? Let’s turn shared questions into meaningful research.",
    actionCopy: "Get in touch",
    actionLink: "/contact",
  },
   "/protests-and-polls": {
    title: "Let’s work together",
    subtitle:
      "If this work resonates with your research, activism, or practice",
    actionCopy: "Let's connect",
    actionLink: "/contact",
  },
  "/research-and-development": {
    title: "Get in touch",
    subtitle:
      "Building a proposal, partnership, or research strategy?",
    actionCopy: "Let's talk",
    actionLink: "/contact",
  },
  "/publications": {
    title: "Get in touch",
    subtitle:
      "Have a question about my writing or research?",
    actionCopy: "Get in touch",
    actionLink: "/contact",
  },
  "/impact-and-engagement": {
    title: "Drive Real Impact",
    subtitle:
      "Interested in collaboration, impact strategy, stakeholder engagement, policy engagement, training, or knowledge mobilisation?",
    actionCopy: "Start a conversation",
    actionLink: "/contact",
  },
  "/speaking-and-events": {
    title: "Book Me",
    subtitle:
      "Need a speaker, facilitator, moderator, or MC?",
    actionCopy: "Send an invite",
    actionLink: "/contact",
  },
  "/creative-practice": {
    title: "Create Together",
    subtitle:
      "Looking to weave storytelling, poetry, or music into your next project?",
    actionCopy: "Get in touch",
    actionLink: "/contact",
  },
  "/creative-practice/poems": {
    title: "Commission A Poem",
    subtitle:
      "Interested in a bespoke poem, spoken word performance, or creative collaboration?",
    actionCopy: "Commission a piece",
    actionLink: "/contact",
  },
  "/work-with-me": {
    title: "Have an idea, project, event or challenge in mind? ",
    subtitle:
      "Let’s explore how research, strategy and creativity can help move it forward. ",
    actionCopy: "Start a conversation",
    actionLink: "/contact",
  },
};

const pathsWithPrefooterDisabled = [
  "/contact",
  "/rica-platform",
  "/rica-platform/ideas-forum",
  "/rica-platform/notebook",
]

export default function Footer() {
  const pathname = usePathname() || "/";
  const content = pageContentMap[pathname] || pageContentMap["/"];

  const isPrefooterDisabled = pathsWithPrefooterDisabled.includes(pathname)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section className={` ${!isPrefooterDisabled && "py-20 border-t border-[#0a0a0a]/10"} w-full bg-white text-[#0a0a0a] px-6 md:px-12 lg:px-24 relative z-10 `}>
        {!isPrefooterDisabled && 
          <div className="max-w-7xl mx-auto">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                className="text-[32px] md:text-[40px] leading-[1.2] font-medium tracking-tight uppercase mb-8"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                {content.title}
              </h2>
              <p className="text-lg md:text-xl text-[#666666] leading-relaxed mb-12 max-w-2xl font-light">
                {content.subtitle}
              </p>

              <div className="flex flex-col md:flex-row flex-wrap gap-12 md:gap-20">
                <div
                  className="text-2xl md:text-3xl font-light"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  <ActionText
                    text={content.actionCopy}
                    href={content.actionLink}
                    theme="light"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        }
      </section>
      <footer className="w-full bg-[#0C0C0C] text-white pt-24 pb-8 px-6 md:px-12 xl:px-24 border-t border-white/10 relative z-50 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">
          {/* Top Section */}
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 xl:gap-20">
            <div className="flex flex-col gap-6 max-w-sm lg:max-w-xs xl:max-w-sm">
              <Link href="/" className="inline-block">
                <h3
                  className="text-2xl md:text-3xl font-medium tracking-tight"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  Bolu Ajibola
                </h3>
              </Link>
              <p className="text-[#a0a0a0] font-light leading-relaxed">
                Researcher, creative, and research and development (R&D) professional committed to bridging research, strategy, and creativity to reimagine possibilities.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="mailto:hello@boluajibola.com"
                  className="text-white hover:text-[#d4af37] transition-colors duration-300 font-light text-base w-max"
                >
                  hello@boluajibola.com
                </a>
                <span className="text-[#666] hidden sm:block">•</span>
                <Link
                  href="/contact"
                  className="text-white hover:text-[#d4af37] transition-colors duration-300 font-light text-base w-max"
                >
                  Contact
                </Link>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-12 sm:gap-16 xl:gap-24 w-full lg:w-auto lg:shrink-0">
              {/* Links Column (Split into 2 columns) */}
              <div className="flex flex-col gap-4">
                <h4
                  className="text-xs uppercase tracking-widest text-[#666] mb-2"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  Explore
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-[repeat(2,minmax(max-content,1fr))] gap-x-8 xl:gap-x-12 gap-y-3.5">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="text-[#a0a0a0] hover:text-white transition-colors duration-300 font-light whitespace-nowrap"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Socials Column */}
              <div className="flex flex-col gap-4">
                <h4
                  className="text-xs uppercase tracking-widest text-[#666] mb-2"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  Connect
                </h4>
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a0a0a0] hover:text-white transition-colors duration-300 font-light"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col items-center gap-12 w-full overflow-hidden">
            {/* Big Typography */}
            <div className="w-full flex justify-center items-center pointer-events-none">
              <span
                className="text-[14vw] md:text-[11vw] lg:text-[10vw] leading-[0.8] font-bold text-white/5 uppercase select-none "
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Bolu Ajibola
              </span>
            </div>

            {/* Copyright & Back to Top */}
            <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-white/10">
              <p className="text-[#666] text-sm font-light text-center sm:text-left">
                © {new Date().getFullYear()} Bolu Ajibola. All rights reserved.
              </p>

              <button
                onClick={scrollToTop}
                className="group flex items-center gap-2 text-[#a0a0a0] hover:text-white transition-colors duration-300 text-sm uppercase tracking-widest"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Back to Top
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transform group-hover:-translate-y-1 transition-transform duration-300"
                >
                  <path d="m18 15-6-6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
