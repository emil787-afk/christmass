"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { THEME_BY_ID } from "@/data/christmas-cards";
import { ChristmasThemeId } from "@/types/christmas-game";

interface PerfectMatchBannerProps {
  matchKey: number;
  themeId: ChristmasThemeId | null;
}

export function PerfectMatchBanner({
  matchKey,
  themeId,
}: PerfectMatchBannerProps) {
  const prefersReducedMotion = useReducedMotion();
  const label = themeId ? THEME_BY_ID[themeId]?.label : null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none flex min-h-[32px] items-center justify-center"
    >
      <AnimatePresence mode="wait">
        {matchKey > 0 && label && (
          <motion.div
            key={matchKey}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 10, scale: 0.9 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#E7C778]/70 bg-[#124B36]/85 px-4 py-1 text-xs font-semibold text-[#E7C778] shadow-[0_0_24px_rgba(231,199,120,0.4)] backdrop-blur-md sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFF4DE]" />
            <span>Perfect Match! ({label})</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
  isConfetti: boolean;
}

const CELEBRATION_COLORS = [
  "#E7C778",
  "#FFF4DE",
  "#B42332",
  "#34D399",
  "#FDE047",
];

export function VictoryParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = parent.clientWidth);
    let height = (canvas.height = parent.clientHeight);
    let particles: Particle[] = [];
    let animId = 0;

    const spawnFirework = () => {
      const cx = width * (0.15 + Math.random() * 0.7);
      const cy = height * (0.14 + Math.random() * 0.35);
      const color =
        CELEBRATION_COLORS[
          Math.floor(Math.random() * CELEBRATION_COLORS.length)
        ];
      const count = width < 640 ? 22 : 34;

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.2;
        const speed = 1.2 + Math.random() * 2.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color,
          size: Math.random() * 2.2 + 1.4,
          isConfetti: false,
        });
      }
    };

    const spawnConfetti = () => {
      for (let i = 0; i < 6; i++) {
        particles.push({
          x: Math.random() * width,
          y: -10,
          vx: (Math.random() - 0.5) * 1.4,
          vy: 1.4 + Math.random() * 1.8,
          alpha: 0.9,
          color:
            CELEBRATION_COLORS[
              Math.floor(Math.random() * CELEBRATION_COLORS.length)
            ],
          size: Math.random() * 3 + 2.5,
          isConfetti: true,
        });
      }
    };

    const onResize = () => {
      if (!parent || !canvas) return;
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
    };

    window.addEventListener("resize", onResize, { passive: true });
    spawnFirework();
    const fwTimer = setInterval(spawnFirework, 1400);
    const confTimer = setInterval(spawnConfetti, 280);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles = particles.filter(
        (p) => p.alpha > 0.03 && p.y < height + 20
      );

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (!p.isConfetti) {
          p.vy += 0.03;
          p.vx *= 0.985;
          p.alpha *= 0.972;
        } else {
          p.vx += Math.sin(p.y * 0.04) * 0.04;
          p.alpha *= 0.994;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = p.isConfetti ? 4 : 10;
        ctx.shadowColor = p.color;
        if (p.isConfetti) {
          ctx.fillRect(p.x, p.y, p.size * 1.6, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(fwTimer);
      clearInterval(confTimer);
      window.removeEventListener("resize", onResize);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
