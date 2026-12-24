"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Sparkles, ChevronDown } from "lucide-react";
import { christmasConfig } from "@/config/christmas";
import { ChristmasLights } from "@/components/ChristmasLights";
import { SantaAnimation } from "@/components/SantaAnimation";
import { usePersonalization } from "@/context/PersonalizationContext";

const ThreeMagicBackdrop = dynamic(
  () =>
    import("@/components/ThreeMagicBackdrop").then(
      (mod) => mod.ThreeMagicBackdrop
    ),
  { ssr: false }
);

interface ChristmasHeroProps {
  hasOpenedExperience: boolean;
  onOpenSurprise: () => void;
}

const STARS = [
  { top: "10%", left: "8%", size: 2, delay: "0s", duration: "3.2s" },
  { top: "16%", left: "24%", size: 3, delay: "0.7s", duration: "4.1s" },
  { top: "9%", left: "42%", size: 2, delay: "1.3s", duration: "3.6s" },
  { top: "14%", left: "61%", size: 3.5, delay: "0.4s", duration: "4.4s" },
  { top: "11%", left: "79%", size: 2, delay: "1.9s", duration: "3.1s" },
  { top: "22%", left: "90%", size: 2.5, delay: "0.9s", duration: "3.9s" },
  { top: "28%", left: "14%", size: 2.5, delay: "1.5s", duration: "4.2s" },
  { top: "32%", left: "73%", size: 2, delay: "0.2s", duration: "3.5s" },
  { top: "40%", left: "86%", size: 3, delay: "1.1s", duration: "4.6s" },
  { top: "45%", left: "6%", size: 2, delay: "2.1s", duration: "3.7s" },
  { top: "55%", left: "19%", size: 2.5, delay: "0.5s", duration: "3.3s" },
  { top: "52%", left: "82%", size: 2, delay: "1.7s", duration: "4.0s" },
];

const TREE_LIGHTS = [
  { cx: 160, cy: 96, color: "#E7C778", delay: 0 },
  { cx: 144, cy: 122, color: "#B42332", delay: 0.3 },
  { cx: 177, cy: 128, color: "#FFF4DE", delay: 0.6 },
  { cx: 128, cy: 162, color: "#E7C778", delay: 0.9 },
  { cx: 160, cy: 158, color: "#2FB37E", delay: 0.2 },
  { cx: 192, cy: 168, color: "#B42332", delay: 0.7 },
  { cx: 112, cy: 205, color: "#FFF4DE", delay: 0.4 },
  { cx: 145, cy: 202, color: "#E7C778", delay: 1.0 },
  { cx: 178, cy: 208, color: "#B42332", delay: 0.1 },
  { cx: 210, cy: 214, color: "#E7C778", delay: 0.8 },
  { cx: 95, cy: 256, color: "#B42332", delay: 0.5 },
  { cx: 132, cy: 252, color: "#2FB37E", delay: 1.1 },
  { cx: 168, cy: 258, color: "#FFF4DE", delay: 0.3 },
  { cx: 204, cy: 254, color: "#E7C778", delay: 0.7 },
  { cx: 228, cy: 262, color: "#B42332", delay: 0.2 },
  { cx: 82, cy: 306, color: "#E7C778", delay: 0.9 },
  { cx: 122, cy: 302, color: "#B42332", delay: 0.4 },
  { cx: 160, cy: 308, color: "#E7C778", delay: 0.6 },
  { cx: 198, cy: 303, color: "#FFF4DE", delay: 1.2 },
  { cx: 238, cy: 308, color: "#2FB37E", delay: 0.1 },
];

export function ChristmasHero({
  hasOpenedExperience,
  onOpenSurprise,
}: ChristmasHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const { data } = usePersonalization();
  const [triggerFlash, setTriggerFlash] = useState(false);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, 90]);
  const treeParallaxY = useTransform(scrollY, [0, 600], [0, 45]);

  const handleClick = () => {
    setTriggerFlash(true);
    onOpenSurprise();
    setTimeout(() => setTriggerFlash(false), 1100);
  };

  return (
    <section
      id="welcome"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#071526] px-4 pb-16 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:py-24"
    >
      {/* Night sky atmospheric gradients */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.35, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(231,199,120,0.14),transparent_48%),radial-gradient(circle_at_80%_15%,rgba(18,75,54,0.34),transparent_45%),linear-gradient(180deg,#050e1a_0%,#071526_55%,#0b2038_100%)]"
      />

      {/* Initial deep dark cinematic veil that slowly lifts */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.96 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 z-0 bg-[#02060d]"
        />
      )}

      {/* Dynamically loaded Three.js subtle 3D starfield */}
      <ThreeMagicBackdrop />

      {/* Festive top string lights (fade in softly after tree reveal) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, delay: 1.85, ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20"
      >
        <ChristmasLights />
      </motion.div>

      {/* Twinkling stars — appear first on the dark screen */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
      >
        {STARS.map((star, idx) => (
          <motion.span
            key={idx}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.85,
              delay: 0.1 + idx * 0.06,
              ease: "easeOut",
            }}
            className="animate-twinkle absolute rounded-full bg-[#FFF4DE] shadow-[0_0_12px_#E7C778]"
            style={
              {
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                "--twinkle-delay": star.delay,
                "--twinkle-duration": star.duration,
              } as React.CSSProperties
            }
          />
        ))}
      </motion.div>

      {/* Santa's sleigh occasionally flying across the sky */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, delay: 2.4 }}
        className="pointer-events-none absolute inset-x-0 top-0 z-10"
      >
        <SantaAnimation className="top-20 sm:top-24" duration={28} delay={2} />
      </motion.div>

      {/* Golden transition burst when button is clicked */}
      {triggerFlash && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: [0, 0.85, 0], scale: [0.4, 2.4, 3.2] }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="pointer-events-none fixed inset-0 z-40 m-auto h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(231,199,120,0.75)_0%,rgba(255,244,222,0.25)_45%,transparent_75%)] blur-xl"
        />
      )}

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-5 lg:grid-cols-12 lg:gap-8">
        {/* Left / Center Copy (reveals smoothly after the tree illuminates) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 2.05, ease: "easeOut" }}
          className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E7C778]/35 bg-[#0d223b]/70 px-4 py-1.5 text-xs font-medium tracking-widest text-[#E7C778] uppercase shadow-lg backdrop-blur-md sm:mb-4 sm:text-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {data.recipientName && data.recipientName !== "Friend"
                ? `Especially for ${data.recipientName}`
                : christmasConfig.hero.badgeText}
            </span>
          </div>

          <h1 className="gold-glow-text font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-7xl">
            {christmasConfig.hero.heading}
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#FFF4DE]/85 sm:mt-4 sm:text-base lg:text-xl">
            {christmasConfig.hero.subheading}
          </p>

          <div className="mt-5 flex w-full flex-col items-center gap-3 sm:mt-7 sm:w-auto sm:flex-row lg:items-start">
            <motion.button
              type="button"
              onClick={handleClick}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="group relative inline-flex w-full max-w-xs cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border border-[#E7C778]/70 bg-gradient-to-r from-[#B42332] via-[#c92a3b] to-[#981b28] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_0_32px_rgba(180,35,50,0.55),0_0_18px_rgba(231,199,120,0.3)] transition-all duration-300 hover:shadow-[0_0_45px_rgba(231,199,120,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C778] sm:w-auto sm:max-w-none sm:gap-3 sm:px-8 sm:py-4 sm:text-lg"
            >
              {/* Animated sheen */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
              />
              <span className="relative z-10">
                {christmasConfig.hero.ctaLabel}
              </span>
            </motion.button>

            {hasOpenedExperience && (
              <a
                href="#gift-box"
                className="inline-flex items-center gap-2 rounded-full border border-[#FFF4DE]/20 bg-white/5 px-5 py-3.5 text-sm font-medium text-[#FFF4DE] transition hover:border-[#E7C778]/50 hover:bg-white/10"
              >
                <span>Jump to Gift</span>
                <ChevronDown className="h-4 w-4" />
              </a>
            )}
          </div>

          <p className="mt-4 text-xs text-[#FFF4DE]/55 sm:text-sm">
            {hasOpenedExperience
              ? "Jingle Bells is playing • Scroll gently to explore every surprise"
              : "Jingle Bells plays softly as you open your winter wonderland"}
          </p>
        </motion.div>

        {/* Right: Large Illuminated Christmas Tree — gradual reveal */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: treeParallaxY }}
          initial={
            prefersReducedMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.94,
                  clipPath: "inset(0% 0% 100% 0%)",
                }
          }
          animate={{
            opacity: 1,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
          }}
          transition={{
            opacity: { duration: 1.35, delay: 0.85, ease: "easeOut" },
            scale: { duration: 1.45, delay: 0.85, ease: "easeOut" },
            clipPath: { duration: 1.45, delay: 0.85, ease: "easeInOut" },
          }}
          className="order-1 relative flex items-center justify-center lg:order-2 lg:col-span-5"
        >
          {/* Ambient golden aura behind the tree */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.75, ease: "easeOut" }}
            className="absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(231,199,120,0.28)_0%,rgba(18,75,54,0.22)_45%,transparent_72%)] blur-2xl sm:h-96 sm:w-96"
          />

          <svg
            viewBox="0 0 320 400"
            className="relative z-10 h-[185px] w-[155px] drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)] sm:h-[250px] sm:w-[210px] lg:h-[410px] lg:w-[330px]"
            role="img"
            aria-label="Illuminated snow-covered Christmas tree with glowing golden star and ornaments"
          >
            <defs>
              <linearGradient id="treeGrad1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1b6b4c" />
                <stop offset="100%" stopColor="#0d3828" />
              </linearGradient>
              <linearGradient id="treeGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#165c41" />
                <stop offset="100%" stopColor="#0a2e20" />
              </linearGradient>
              <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF4DE" />
                <stop offset="50%" stopColor="#E7C778" />
                <stop offset="100%" stopColor="#E7C778" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Snow mound base */}
            <ellipse
              cx="160"
              cy="368"
              rx="105"
              ry="16"
              fill="rgba(255,255,255,0.14)"
            />
            <ellipse
              cx="160"
              cy="365"
              rx="86"
              ry="11"
              fill="rgba(255,244,222,0.25)"
            />

            {/* Tree trunk */}
            <rect
              x="144"
              y="322"
              width="32"
              height="42"
              rx="4"
              fill="#4a2e1f"
            />

            {/* Bottom tier */}
            <path
              d="M160 205 L54 328 Q160 342 266 328 Z"
              fill="url(#treeGrad2)"
            />
            <path
              d="M62 321 Q110 315 160 326 Q210 315 258 321"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Middle-lower tier */}
            <path
              d="M160 155 L72 272 Q160 285 248 272 Z"
              fill="url(#treeGrad1)"
            />
            <path
              d="M80 266 Q120 260 160 270 Q200 260 240 266"
              fill="none"
              stroke="rgba(255,255,255,0.42)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Middle-upper tier */}
            <path
              d="M160 110 L90 218 Q160 230 230 218 Z"
              fill="url(#treeGrad2)"
            />
            <path
              d="M97 212 Q128 206 160 216 Q192 206 223 212"
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Top tier */}
            <path
              d="M160 64 L112 162 Q160 172 208 162 Z"
              fill="url(#treeGrad1)"
            />
            <path
              d="M118 157 Q140 152 160 160 Q180 152 202 157"
              fill="none"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Golden garlands */}
            <path
              d="M124 142 Q160 160 196 142"
              fill="none"
              stroke="#E7C778"
              strokeWidth="2"
              strokeOpacity="0.65"
              strokeDasharray="4 4"
            />
            <path
              d="M100 198 Q160 222 220 198"
              fill="none"
              stroke="#E7C778"
              strokeWidth="2.2"
              strokeOpacity="0.65"
              strokeDasharray="4 4"
            />
            <path
              d="M80 256 Q160 284 240 256"
              fill="none"
              stroke="#E7C778"
              strokeWidth="2.5"
              strokeOpacity="0.65"
              strokeDasharray="5 5"
            />
            <path
              d="M66 312 Q160 340 254 312"
              fill="none"
              stroke="#E7C778"
              strokeWidth="2.5"
              strokeOpacity="0.65"
              strokeDasharray="5 5"
            />

            {/* Small gifts under the tree */}
            <g transform="translate(88, 336)">
              <rect width="28" height="24" rx="3" fill="#B42332" />
              <rect x="12" width="4" height="24" fill="#E7C778" />
              <rect y="10" width="28" height="4" fill="#E7C778" />
            </g>
            <g transform="translate(202, 339)">
              <rect width="24" height="21" rx="3" fill="#E7C778" />
              <rect x="10" width="4" height="21" fill="#B42332" />
              <rect y="8" width="24" height="4" fill="#B42332" />
            </g>

            {/* Glowing pulsing lights & ornaments */}
            {TREE_LIGHTS.map((light, i) => (
              <g key={i}>
                <circle
                  cx={light.cx}
                  cy={light.cy}
                  r="8"
                  fill={light.color}
                  opacity="0.2"
                />
                <motion.circle
                  cx={light.cx}
                  cy={light.cy}
                  r="4"
                  fill={light.color}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          opacity: [0.45, 1, 0.55, 1, 0.45],
                          r: [3.5, 4.7, 3.8, 4.5, 3.5],
                        }
                  }
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    delay: light.delay,
                    ease: "easeInOut",
                  }}
                />
              </g>
            ))}

            {/* Golden Star Topper */}
            <circle cx="160" cy="48" r="28" fill="url(#starGlow)" />
            <polygon
              points="160,22 167,40 186,40 171,51 177,69 160,58 143,69 149,51 134,40 153,40"
              fill="#E7C778"
              stroke="#FFF4DE"
              strokeWidth="1.5"
            />
          </svg>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      {hasOpenedExperience && (
        <motion.a
          href="#gift-box"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute bottom-6 z-10 flex flex-col items-center gap-1 text-xs tracking-widest text-[#E7C778]/75 uppercase"
        >
          <span>Scroll Down</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.a>
      )}
    </section>
  );
}
