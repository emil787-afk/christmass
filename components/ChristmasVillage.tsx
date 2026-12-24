"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Home, Sparkles } from "lucide-react";
import { christmasConfig } from "@/config/christmas";
import { SantaAnimation } from "@/components/SantaAnimation";

const COTTAGE_NOTES = [
  "Warm cocoa & cinnamon by the hearth",
  "Carols echoing through snowy lanes",
  "Lanterns lit for joyful homecomings",
];

const VILLAGE_LIGHTS = [
  { cx: 92, cy: 235, color: "#E7C778" },
  { cx: 105, cy: 250, color: "#B42332" },
  { cx: 82, cy: 258, color: "#FFF4DE" },
  { cx: 392, cy: 226, color: "#E7C778" },
  { cx: 408, cy: 242, color: "#2FB37E" },
  { cx: 382, cy: 252, color: "#B42332" },
  { cx: 690, cy: 232, color: "#E7C778" },
  { cx: 705, cy: 248, color: "#B42332" },
  { cx: 680, cy: 258, color: "#FFF4DE" },
  { cx: 940, cy: 224, color: "#E7C778" },
  { cx: 954, cy: 242, color: "#2FB37E" },
  { cx: 928, cy: 252, color: "#B42332" },
];

export function ChristmasVillage() {
  const prefersReducedMotion = useReducedMotion();
  const [litHouses, setLitHouses] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
  });
  const [activeNote, setActiveNote] = useState<string | null>(null);

  const toggleHouse = (idx: number) => {
    setLitHouses((prev) => ({ ...prev, [idx]: !prev[idx] }));
    setActiveNote(COTTAGE_NOTES[idx] ?? null);
  };

  return (
    <section
      id="village"
      className="relative w-full overflow-hidden py-16 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E7C778]/30 bg-white/5 px-4 py-1 text-xs font-medium tracking-widest text-[#E7C778] uppercase">
            <Home className="h-3.5 w-3.5" />
            <span>Winter Wonderland</span>
          </span>
          <h2 className="gold-glow-text mt-4 font-display text-3xl font-semibold text-[#FFFFFF] sm:text-5xl">
            {christmasConfig.village.heading}
          </h2>
          <p className="mt-4 text-base text-[#FFF4DE]/80 sm:text-lg">
            {christmasConfig.village.subheading}
          </p>
        </motion.div>

        {/* Interactive Village Scene Container */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.85 }}
          className="relative mt-8 overflow-hidden rounded-3xl border border-[#E7C778]/25 bg-gradient-to-b from-[#061120] via-[#0b1f36] to-[#0e2a45] shadow-[0_24px_70px_rgba(0,0,0,0.6)] sm:mt-12"
        >
          {/* Distant Santa sleigh */}
          <SantaAnimation
            className="top-6 opacity-65 sm:top-10"
            duration={34}
            delay={1}
          />

          {/* Interactive cottage note toast */}
          {activeNote && (
            <div className="pointer-events-none absolute left-1/2 top-3 z-20 w-max max-w-[90%] -translate-x-1/2 rounded-full border border-[#E7C778]/40 bg-[#071526]/85 px-3.5 py-1.5 text-center text-xs font-medium text-[#E7C778] shadow-lg backdrop-blur-md sm:top-4 sm:px-4 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>{activeNote}</span>
              </span>
            </div>
          )}

          {/* SVG Moonlit Christmas Village */}
          <svg
            viewBox="0 0 1100 380"
            preserveAspectRatio="xMidYMid slice"
            className="block h-[220px] w-full select-none sm:h-auto"
            role="img"
            aria-label="Animated snow-covered Christmas village under a moonlit winter sky"
          >
            <defs>
              <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF4DE" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#E7C778" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#E7C778" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#16324f" />
                <stop offset="100%" stopColor="#0b1d33" />
              </linearGradient>
              <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8f1fa" />
                <stop offset="100%" stopColor="#b7cde3" />
              </linearGradient>
              <radialGradient id="windowWarm" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#FFF4DE" />
                <stop offset="65%" stopColor="#E7C778" />
                <stop offset="100%" stopColor="#c98a2c" />
              </radialGradient>
            </defs>

            {/* Moon + Halo */}
            <circle cx="910" cy="78" r="76" fill="url(#moonHalo)" />
            <circle cx="910" cy="78" r="28" fill="#FFF4DE" />

            {/* Background stars */}
            {[
              [80, 50],
              [190, 88],
              [310, 42],
              [460, 74],
              [580, 38],
              [720, 66],
              [800, 110],
              [1020, 54],
            ].map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={i % 2 === 0 ? 1.8 : 1.2}
                fill="#FFF4DE"
                opacity="0.75"
              />
            ))}

            {/* Distant mountain / alpine silhouette */}
            <path
              d="M0 280 Q180 185 370 255 T760 235 T1100 265 L1100 380 L0 380 Z"
              fill="url(#hillBack)"
            />

            {/* Distant pine treeline */}
            {[150, 290, 470, 620, 770, 1015].map((x, idx) => (
              <g key={idx} transform={`translate(${x}, 205)`}>
                <polygon points="18,0 0,48 36,48" fill="#0d3b2b" />
                <polygon points="18,16 -4,64 40,64" fill="#0a2e22" />
              </g>
            ))}

            {/* Cottage 1 (Left) */}
            <g
              onClick={() => toggleHouse(0)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Toggle cottage 1 warm lights"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") toggleHouse(0);
              }}
            >
              {/* Chimney & Smoke */}
              <rect x="235" y="182" width="16" height="36" fill="#6e2932" />
              {!prefersReducedMotion && (
                <g>
                  <circle
                    cx="243"
                    cy="176"
                    r="6"
                    fill="rgba(255,244,222,0.45)"
                    className="animate-smoke"
                  />
                  <circle
                    cx="246"
                    cy="172"
                    r="8"
                    fill="rgba(255,244,222,0.35)"
                    className="animate-smoke"
                    style={{ animationDelay: "1.6s" }}
                  />
                  <circle
                    cx="242"
                    cy="174"
                    r="7"
                    fill="rgba(255,244,222,0.3)"
                    className="animate-smoke"
                    style={{ animationDelay: "3.2s" }}
                  />
                </g>
              )}
              {/* House walls */}
              <rect
                x="150"
                y="222"
                width="118"
                height="84"
                rx="4"
                fill="#5c262d"
              />
              {/* Snow roof */}
              <polygon points="138,225 209,176 280,225" fill="#9c2230" />
              <path
                d="M136 225 L209 174 L282 225"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Door */}
              <rect
                x="198"
                y="262"
                width="22"
                height="44"
                rx="11"
                fill="#3b1d17"
              />
              {/* Windows */}
              <rect
                x="164"
                y="244"
                width="22"
                height="24"
                rx="3"
                fill={litHouses[0] ? "url(#windowWarm)" : "#1f2e42"}
              />
              <rect
                x="232"
                y="244"
                width="22"
                height="24"
                rx="3"
                fill={litHouses[0] ? "url(#windowWarm)" : "#1f2e42"}
              />
            </g>

            {/* Cottage 2 (Center Village Chapel / Cozy Lodge) */}
            <g
              onClick={() => toggleHouse(1)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Toggle cottage 2 warm lights"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") toggleHouse(1);
              }}
            >
              {/* Chimney & Smoke */}
              <rect x="588" y="164" width="18" height="42" fill="#4f2d27" />
              {!prefersReducedMotion && (
                <g>
                  <circle
                    cx="597"
                    cy="158"
                    r="7"
                    fill="rgba(255,244,222,0.45)"
                    className="animate-smoke"
                  />
                  <circle
                    cx="599"
                    cy="155"
                    r="9"
                    fill="rgba(255,244,222,0.3)"
                    className="animate-smoke"
                    style={{ animationDelay: "2.2s" }}
                  />
                </g>
              )}
              {/* Lodge walls */}
              <rect
                x="478"
                y="206"
                width="148"
                height="100"
                rx="4"
                fill="#164636"
              />
              {/* Roof */}
              <polygon points="464,210 552,150 640,210" fill="#10362a" />
              <path
                d="M462 210 L552 148 L642 210"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Door + Wreath */}
              <rect
                x="539"
                y="256"
                width="26"
                height="50"
                rx="4"
                fill="#4a281d"
              />
              <circle
                cx="552"
                cy="274"
                r="6"
                fill="none"
                stroke="#2FB37E"
                strokeWidth="3"
              />
              {/* Glowing Windows */}
              <rect
                x="496"
                y="234"
                width="28"
                height="28"
                rx="4"
                fill={litHouses[1] ? "url(#windowWarm)" : "#1f2e42"}
              />
              <rect
                x="580"
                y="234"
                width="28"
                height="28"
                rx="4"
                fill={litHouses[1] ? "url(#windowWarm)" : "#1f2e42"}
              />
              <circle
                cx="552"
                cy="188"
                r="10"
                fill={litHouses[1] ? "url(#windowWarm)" : "#1f2e42"}
              />
            </g>

            {/* Cottage 3 (Right) */}
            <g
              onClick={() => toggleHouse(2)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Toggle cottage 3 warm lights"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") toggleHouse(2);
              }}
            >
              <rect x="850" y="188" width="16" height="36" fill="#5e2a30" />
              {!prefersReducedMotion && (
                <circle
                  cx="858"
                  cy="182"
                  r="6"
                  fill="rgba(255,244,222,0.45)"
                  className="animate-smoke"
                  style={{ animationDelay: "1.1s" }}
                />
              )}
              <rect
                x="764"
                y="224"
                width="118"
                height="82"
                rx="4"
                fill="#223754"
              />
              <polygon points="752,227 823,178 894,227" fill="#B42332" />
              <path
                d="M750 227 L823 176 L896 227"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="812"
                y="262"
                width="22"
                height="44"
                rx="4"
                fill="#4a281d"
              />
              <rect
                x="778"
                y="244"
                width="22"
                height="24"
                rx="3"
                fill={litHouses[2] ? "url(#windowWarm)" : "#1f2e42"}
              />
              <rect
                x="846"
                y="244"
                width="22"
                height="24"
                rx="3"
                fill={litHouses[2] ? "url(#windowWarm)" : "#1f2e42"}
              />
            </g>

            {/* Decorated Village Christmas Trees */}
            {[94, 394, 692, 942].map((tx, i) => (
              <g key={i} transform={`translate(${tx - 32}, 205)`}>
                <rect x="27" y="78" width="10" height="22" fill="#4a2e1f" />
                <polygon points="32,12 4,82 60,82" fill="#124B36" />
                <polygon points="32,0 10,54 54,54" fill="#175e44" />
                <circle cx="32" cy="-2" r="4" fill="#E7C778" />
              </g>
            ))}

            {/* Blinking colorful village tree lights */}
            {VILLAGE_LIGHTS.map((l, idx) => (
              <motion.circle
                key={idx}
                cx={l.cx}
                cy={l.cy}
                r="3.4"
                fill={l.color}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: [0.35, 1, 0.35] }
                }
                transition={{
                  duration: 1.9,
                  repeat: Infinity,
                  delay: idx * 0.22,
                }}
              />
            ))}

            {/* Foreground Snow Hills */}
            <path
              d="M0 302 Q240 278 520 305 T1100 296 L1100 380 L0 380 Z"
              fill="url(#hillFront)"
              opacity="0.92"
            />
            <path
              d="M0 330 Q360 308 700 334 T1100 322 L1100 380 L0 380 Z"
              fill="#FFFFFF"
              opacity="0.96"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
