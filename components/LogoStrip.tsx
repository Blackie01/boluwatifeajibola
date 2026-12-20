"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { useAnimate, useInView } from "framer-motion";

const orgLogos = [
  { src: "/org-logos/university-of-leeds.png", alt: "University of Leeds" },
  { src: "/org-logos/University of York logo.png", alt: "University of York" },
  {
    src: "/org-logos/London School of Economics LSE.png",
    alt: "London School of Economics and Political Science (LSE)",
  },
  {
    src: "/org-logos/Governance and Local Development Institute GLD.svg",
    alt: "Governance and Local Development Institute (GLD)",
  },
  {
    src: "/org-logos/Economic and Social Research Council ESRC.png",
    alt: "Economic and Social Research Council (ESRC)",
  },
  {
    src: "/org-logos/white-rose.png",
    alt: "White Rose Doctoral Training Partnership",
  },
  {
    src: "/org-logos/new-ifrc.png",
    alt: "International Federation of Red Cross and Red Crescent Societies (IFRC)",
  },
  {
    src: "/org-logos/ICVA2.png",
    alt: "International Council of Voluntary Agencies (ICVA)",
  },
  { src: "/org-logos/yiaga.png", alt: "Yiaga Africa" },
  { src: "/org-logos/hans.jpeg", alt: "Hans Böckler Foundation" },
  {
    src: "/org-logos/Taiwan Foundation for Democracy TFD.png",
    alt: "Taiwan Foundation for Democracy",
  },
  {
    src: "/org-logos/Political Studies Association Early Career Network PSA ECN.webp",
    alt: "Political Studies Association Early Career Network",
  },
  {
    src: "/org-logos/NPCC.png",
    alt: "National Police Chiefs' Council (NPCC)",
  },
];

// 2 copies (26 items) is enough for seamless looping across 6 visible desktop slots
// while halving DOM nodes and image elements compared to 4 copies.
const duplicatedLogos = [...orgLogos, ...orgLogos];
const TOTAL_ITEMS = duplicatedLogos.length;
const UNIQUE_COUNT = orgLogos.length;

export default function LogoStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scope, animate] = useAnimate();
  const isInView = useInView(sectionRef);

  useEffect(() => {
    if (!isInView) return;
    let isMounted = true;

    const runAnimation = async () => {
      const steps = [2, 4, 6, 8, 10, 12, UNIQUE_COUNT];
      while (isMounted) {
        for (const count of steps) {
          await new Promise((r) => setTimeout(r, 2500));
          if (!isMounted || !scope.current) return;
          await animate(
            scope.current,
            { x: `-${(count / TOTAL_ITEMS) * 100}%` },
            { duration: 0.8, ease: "easeInOut" },
          );
        }
        if (!isMounted || !scope.current) return;
        await animate(scope.current, { x: "0%" }, { duration: 0 });
      }
    };

    runAnimation();
    return () => {
      isMounted = false;
    };
  }, [animate, isInView, scope]);

  return (
    <section
      ref={sectionRef}
      className="w-full md:w-[90%] mx-auto bg-[#0C0C0C] py-8 pb-16 relative overflow-hidden"
    >
      <div ref={scope} className="flex items-center w-max">
        {duplicatedLogos.map((logo, index) => {
          const isDuplicate = index >= UNIQUE_COUNT;
          return (
            <div
              key={index}
              aria-hidden={isDuplicate || undefined}
              className="w-[calc(100vw/2)] md:w-[calc(90vw/6)] h-[80px] md:h-[100px] flex-shrink-0 flex items-center justify-center px-4 md:px-6"
            >
              <Image
                src={logo.src}
                alt={isDuplicate ? "" : logo.alt}
                width={200}
                height={100}
                sizes="(max-width: 768px) 50vw, 15vw"
                loading="lazy"
                className="max-w-full max-h-full object-contain grayscale invert mix-blend-screen opacity-90 transition-all duration-300"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
