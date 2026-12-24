"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";
import { christmasConfig } from "@/config/christmas";
import { usePersonalization } from "@/context/PersonalizationContext";

interface FinalSurpriseProps {
  onRestart: () => void;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
}

const FW_COLORS = ["#E7C778", "#FFF4DE", "#B42332", "#4ADE80", "#FDE047"];

export function FinalSurprise({ onRestart }: FinalSurpriseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const { data } = usePersonalization();

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = section.clientWidth);
    let height = (canvas.height = section.clientHeight);
    let particles: FireworkParticle[] = [];
    let animId = 0;

    const spawnBurst = () => {
      const cx = width * (0.18 + Math.random() * 0.64);
      const cy = height * (0.15 + Math.random() * 0.4);
      const color = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
      const count = width < 768 ? 28 : 44;

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.15;
        const speed = 1.4 + Math.random() * 3.1;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color,
          size: Math.random() * 2 + 1.4,
        });
      }
    };

    const handleResize = () => {
      if (!section || !canvas) return;
      width = canvas.width = section.clientWidth;
      height = canvas.height = section.clientHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });
    spawnBurst();
    const burstInterval = setInterval(spawnBurst, 1500);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles = particles.filter((p) => p.alpha > 0.02);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.032; // gentle gravity
        p.vx *= 0.985;
        p.alpha *= 0.97;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(burstInterval);
      window.removeEventListener("resize", handleResize);
    };
  }, [isInView, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="final-surprise"
      className="relative flex min-h-[75vh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#071526] via-[#091b31] to-[#040c17] px-4 py-20 text-center sm:min-h-[85vh] sm:px-6 sm:py-28"
    >
      {/* Fireworks canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />

      {/* Ambient radial gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(231,199,120,0.16),transparent_62%)]"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center"
      >
        {/* Glowing Mini Christmas Tree Emblem */}
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#E7C778]/40 bg-[#0d223b]/70 shadow-[0_0_40px_rgba(231,199,120,0.28)]">
          <svg viewBox="0 0 80 90" className="h-16 w-16" aria-hidden="true">
            <polygon points="40,6 43,14 51,14 44,19 47,27 40,22 33,27 36,19 29,14 37,14" fill="#E7C778" />
            <polygon points="40,22 22,48 58,48" fill="#176146" />
            <polygon points="40,36 16,68 64,68" fill="#124B36" />
            <rect x="35" y="68" width="10" height="12" rx="2" fill="#5a3625" />
            <circle cx="36" cy="42" r="2.2" fill="#E7C778" />
            <circle cx="46" cy="54" r="2.2" fill="#B42332" />
            <circle cx="31" cy="60" r="2.2" fill="#FFF4DE" />
          </svg>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-[#E7C778]/35 bg-white/5 px-4 py-1 text-xs font-medium tracking-widest text-[#E7C778] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Warmest Holiday Blessing</span>
        </span>

        <h2 className="gold-glow-text mt-5 font-display text-3xl font-semibold leading-tight text-[#FFFFFF] sm:text-5xl lg:text-6xl">
          {christmasConfig.finalSurprise.heading}
        </h2>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FFF4DE]/85 sm:text-xl">
          {christmasConfig.finalSurprise.subheading}
        </p>

        {data.recipientName && (
          <p className="mt-4 font-script text-2xl text-[#E7C778] sm:text-3xl">
            Sent with love to {data.recipientName} — from {data.senderName}
          </p>
        )}

        <motion.button
          type="button"
          onClick={onRestart}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          className="mt-8 inline-flex w-full max-w-xs cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#E7C778]/70 bg-gradient-to-r from-[#E7C778] to-[#f4dc9c] px-7 py-3.5 text-sm font-semibold text-[#071526] shadow-[0_0_32px_rgba(231,199,120,0.45)] transition hover:shadow-[0_0_46px_rgba(231,199,120,0.7)] sm:mt-10 sm:w-auto sm:max-w-none sm:px-8 sm:py-4 sm:text-base"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{christmasConfig.finalSurprise.buttonLabel}</span>
        </motion.button>
      </motion.div>
    </section>
  );
}
