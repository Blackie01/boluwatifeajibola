"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface HeroDotSwarmProps {
  /** Whether the user is hovering/interacting with the hero (draws dots inward). */
  converged: boolean;
  /** Optional RICA accent hex when hovering a specific pillar word. */
  accentHex?: string | null;
}

interface SwarmDot {
  /** Base polar angle (radians) */
  angle: number;
  /** Spread radius multiplier (0..1 of outer ellipse) */
  spreadFactor: number;
  /** Converged radius multiplier (0..1 of tight inner circle) */
  convergedFactor: number;
  /** Slight angular swirl when converging inward */
  swirlOffset: number;
  /** Dot radius in CSS pixels */
  radius: number;
  /** Base opacity when spread */
  baseAlpha: number;
  /** Individual natural frequency (rad/s) for unhurried, frame-rate-independent glide */
  omega: number;
  /** Subtle ambient phase & speed */
  phase: number;
  driftSpeed: number;
  driftAmp: number;
  /** Subtle tint index (0 = pure white, 1..4 = subtle RICA hues) */
  tintIndex: number;
  /** Scalar transition progress 0 (spread) -> 1 (converged) and its velocity (per second) */
  p: number;
  vp: number;
}

const RICA_RGB: [number, number, number][] = [
  [255, 255, 255], // crisp neutral white
  [147, 173, 255], // Research
  [245, 178, 107], // Impact
  [201, 164, 255], // Creativity
  [255, 141, 161], // Activism
];

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

// Deterministic PRNG (Mulberry32) so constellation layout is balanced & repeatable
function createRng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildDots(count: number, initialP: number): SwarmDot[] {
  const rand = createRng(20261217);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const dots: SwarmDot[] = [];

  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    // Golden-angle distribution with light organic jitter for an airy, non-clumping constellation
    const angle = i * goldenAngle + (rand() - 0.5) * 0.42;

    // Spread state: widely dispersed around the viewport, keeping the immediate center airy
    const spreadFactor = 0.42 + Math.pow(t, 0.72) * 0.58 + (rand() - 0.5) * 0.08;

    // Converged state: pulls inward into a tighter circular/elliptical halo hugging the centered copy
    const convergedFactor = 0.32 + Math.pow(t, 0.85) * 0.68 + (rand() - 0.5) * 0.06;

    // Most dots are crisp monochrome white/silver like Vercel; ~35% carry whisper-soft RICA hues
    const tintRoll = rand();
    const tintIndex = tintRoll < 0.65 ? 0 : 1 + (i % 4);

    dots.push({
      angle,
      spreadFactor: Math.max(0.32, Math.min(1.04, spreadFactor)),
      convergedFactor: Math.max(0.26, Math.min(1.02, convergedFactor)),
      swirlOffset: (rand() - 0.5) * 0.16,
      radius: 1.35 + rand() * 1.55,
      baseAlpha: 0.22 + rand() * 0.58,
      // 3.5–4.9 rad/s => ~1.0–1.3s smooth glide with soft spring cushion, identical on 60Hz & 120Hz
      omega: 3.5 + rand() * 1.4,
      phase: rand() * Math.PI * 2,
      driftSpeed: 0.14 + rand() * 0.2,
      driftAmp: 1.2 + rand() * 1.8,
      tintIndex,
      p: initialP,
      vp: 0,
    });
  }

  return dots;
}

export default function HeroDotSwarm({
  converged,
  accentHex = null,
}: HeroDotSwarmProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Keep latest reactive props in refs so the rAF loop never restarts on hover toggles
  const convergedRef = useRef(converged);
  const accentRef = useRef<[number, number, number] | null>(
    accentHex ? hexToRgb(accentHex) : null,
  );
  const reducedMotionRef = useRef(prefersReducedMotion);

  useEffect(() => {
    convergedRef.current = converged;
  }, [converged]);

  useEffect(() => {
    accentRef.current = accentHex ? hexToRgb(accentHex) : null;
  }, [accentHex]);

  useEffect(() => {
    reducedMotionRef.current = prefersReducedMotion;
  }, [prefersReducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let cssWidth = 0;
    let cssHeight = 0;
    let dpr = 1;
    let dots: SwarmDot[] = [];

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      cssWidth = rect.width || container.clientWidth || 1200;
      cssHeight = rect.height || container.clientHeight || 640;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Scale dot count cleanly for mobile vs desktop
      const targetCount = cssWidth < 640 ? 34 : cssWidth < 1024 ? 46 : 58;
      if (dots.length !== targetCount) {
        dots = buildDots(targetCount, convergedRef.current ? 1 : 0);
      }
    };

    syncSize();

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      if (reducedMotionRef.current) {
        drawFrame(performance.now());
      }
    });
    resizeObserver.observe(container);

    const startTime = performance.now();
    let lastTime = startTime;
    const zeta = 0.76; // Gentle spring cushion at the end without abrupt snap

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      const elapsed = (now - startTime) * 0.001;
      const targetP = convergedRef.current ? 1 : 0;
      const isReduced = Boolean(reducedMotionRef.current);
      const accent = accentRef.current;

      ctx.clearRect(0, 0, cssWidth, cssHeight);

      const cx = cssWidth / 2;
      const cy = cssHeight / 2;

      // Spread field: wide panoramic constellation matching the dispersed state
      const spreadRx = Math.min(cssWidth * 0.45, 590);
      const spreadRy = Math.min(cssHeight * 0.44, 300);

      // Converged halo: tight circular/oval cluster drawn inward around the centered copy
      const convergedRx = Math.min(cssWidth * 0.27, 305);
      const convergedRy = Math.min(cssHeight * 0.35, 225);

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        if (isReduced) {
          dot.p = targetP;
          dot.vp = 0;
        } else if (dt > 0) {
          // Real-time damped harmonic spring on scalar progress p (0 -> 1)
          const accel =
            (targetP - dot.p) * dot.omega * dot.omega -
            2 * zeta * dot.omega * dot.vp;
          dot.vp += accel * dt;
          dot.p += dot.vp * dt;
        }

        const p = dot.p;
        const clampedP = Math.max(0, Math.min(1, p));

        // Interpolate smoothly from spread constellation to converged halo
        const angle = dot.angle + dot.swirlOffset * p;
        const rx =
          spreadRx * dot.spreadFactor +
          (convergedRx * dot.convergedFactor - spreadRx * dot.spreadFactor) * p;
        const ry =
          spreadRy * dot.spreadFactor +
          (convergedRy * dot.convergedFactor - spreadRy * dot.spreadFactor) * p;

        const baseX = Math.cos(angle) * rx;
        const baseY = Math.sin(angle) * ry;

        // Whisper-subtle organic float when motion is allowed
        const driftX = isReduced
          ? 0
          : Math.cos(elapsed * dot.driftSpeed + dot.phase) *
            dot.driftAmp *
            (1 - clampedP * 0.45);
        const driftY = isReduced
          ? 0
          : Math.sin(elapsed * dot.driftSpeed * 0.85 + dot.phase) *
            dot.driftAmp *
            (1 - clampedP * 0.45);

        const px = cx + baseX + driftX;
        const py = cy + baseY + driftY;

        // Soften opacity slightly if a dot passes right behind the center headline
        const normCenterX = Math.abs(baseX) / Math.max(cssWidth * 0.24, 140);
        const normCenterY = Math.abs(baseY) / Math.max(cssHeight * 0.16, 68);
        const centerDist = Math.hypot(normCenterX, normCenterY);
        const centerFade = Math.min(1, Math.max(0.28, (centerDist - 0.35) / 0.75));

        const alpha =
          Math.min(1, dot.baseAlpha + clampedP * 0.18) * centerFade;

        // Color blending: base dot color, nudged softly toward hovered RICA word accent
        const baseColor = RICA_RGB[dot.tintIndex];
        let r = baseColor[0];
        let g = baseColor[1];
        let b = baseColor[2];

        if (accent) {
          const mix = dot.tintIndex === 0 ? 0.32 : 0.65;
          r = Math.round(r + (accent[0] - r) * mix);
          g = Math.round(g + (accent[1] - g) * mix);
          b = Math.round(b + (accent[2] - b) * mix);
        }

        const radius = dot.radius * (1 + clampedP * 0.08);

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      drawFrame(now);
      if (!reducedMotionRef.current) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (reducedMotionRef.current) {
      drawFrame(performance.now());
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      resizeObserver.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
