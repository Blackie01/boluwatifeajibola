"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

type Props = {
  text: string;
  styles?: string;
  textClassName?: string;
  activeColor?: string;
  inactiveColor?: string;
};

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  activeColor: string;
  inactiveColor: string;
}

function LightUpWord({
  word,
  progress,
  range,
  activeColor,
  inactiveColor,
}: WordProps) {
  const color = useTransform(progress, range, [inactiveColor, activeColor]);
  return (
    <motion.span className="about-word" style={{ color }}>
      {word}{" "}
    </motion.span>
  );
}

export default function LightUpText({
  text,
  styles = "",
  textClassName = "text-4xl md:text-5xl lg:text-6xl leading-tight sticky top-[20vh]",
  activeColor = "#ffffff",
  inactiveColor = "#323435",
}: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 80%"],
  });

  const words = text.split(" ");
  const total = words.length;

  return (
    <div ref={sectionRef} className={`relative ${styles}`}>
      <p className={textClassName}>
        {words.map((word, i) => {
          const start = i / total;
          const end = Math.min(1, start + 1 / total);
          return (
            <LightUpWord
              key={i}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
              activeColor={activeColor}
              inactiveColor={inactiveColor}
            />
          );
        })}
      </p>
    </div>
  );
}
