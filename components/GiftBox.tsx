"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Gift, Sparkles, RotateCcw } from "lucide-react";
import { christmasConfig } from "@/config/christmas";
import { usePersonalization } from "@/context/PersonalizationContext";

interface GiftBoxProps {
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
  onPlayBell: () => void;
}

const BURST_PARTICLES = Array.from({ length: 32 }, (_, i) => {
  const angle = (i / 32) * Math.PI * 2;
  const distance = 95 + (i % 4) * 40;
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 50,
    size: 4 + (i % 4) * 2,
    delay: (i % 5) * 0.025,
    color: i % 3 === 0 ? "#FFF4DE" : i % 2 === 0 ? "#E7C778" : "#F8D57E",
  };
});

const ORBIT_SPARKLES = [
  { top: "-12%", left: "12%", delay: 0 },
  { top: "14%", right: "-14%", delay: 0.5 },
  { bottom: "8%", left: "-10%", delay: 1.0 },
  { bottom: "-10%", right: "15%", delay: 1.4 },
  { top: "-18%", right: "26%", delay: 0.8 },
];

export function GiftBox({
  isOpen,
  onToggleOpen,
  onPlayBell,
}: GiftBoxProps) {
  const prefersReducedMotion = useReducedMotion();
  const { data } = usePersonalization();
  const [isOpening, setIsOpening] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const phase: "closed" | "opening" | "revealed" = isOpen
    ? "revealed"
    : isOpening
      ? "opening"
      : "closed";

  const handleOpenGift = () => {
    if (phase !== "closed") return;
    onPlayBell();
    setBurstKey((k) => k + 1);

    if (prefersReducedMotion) {
      onToggleOpen(true);
      return;
    }

    setIsOpening(true);
    setTimeout(() => {
      setIsOpening(false);
      onToggleOpen(true);
    }, 780);
  };

  const handleReset = () => {
    setIsOpening(false);
    onToggleOpen(false);
  };

  return (
    <section
      id="gift-box"
      className="relative flex min-h-[76vh] w-full flex-col items-center justify-center overflow-hidden px-4 py-16 sm:min-h-[85vh] sm:px-6 sm:py-24"
    >
      {/* Warm ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(231,199,120,0.12),transparent_60%)]"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center"
      >
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E7C778]/30 bg-[#124B36]/40 px-4 py-1 text-xs font-medium tracking-widest text-[#E7C778] uppercase">
          <Gift className="h-3.5 w-3.5" />
          <span>Interactive Surprise</span>
        </span>

        <h2 className="gold-glow-text font-display text-3xl font-semibold text-[#FFFFFF] sm:text-5xl">
          {christmasConfig.giftBox.promptTitle}
        </h2>
        <p className="mt-3 max-w-lg text-base text-[#FFF4DE]/80 sm:text-lg">
          {phase === "revealed"
            ? `Unwrapped with love for ${data.recipientName || "you"}`
            : christmasConfig.giftBox.promptSubtitle}
        </p>

        {/* Interactive 3D Gift Box Stage */}
        <div className="relative mt-10 flex min-h-[260px] w-full items-center justify-center sm:mt-14 sm:min-h-[340px]">
          {/* Golden particle burst during opening & reveal */}
          <AnimatePresence>
            {(phase === "opening" || phase === "revealed") &&
              !prefersReducedMotion && (
                <div
                  key={burstKey}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  {BURST_PARTICLES.map((p) => (
                    <motion.span
                      key={p.id}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                      animate={{
                        x: p.x,
                        y: p.y,
                        scale: [0, 1.45, 0.3],
                        opacity: [1, 1, 0],
                      }}
                      transition={{
                        duration: 1.4,
                        delay: p.delay,
                        ease: "easeOut",
                      }}
                      className="absolute rounded-full shadow-[0_0_12px_#E7C778]"
                      style={{
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        backgroundColor: p.color,
                      }}
                    />
                  ))}
                </div>
              )}
          </AnimatePresence>

          {phase !== "revealed" ? (
            <motion.button
              type="button"
              onClick={handleOpenGift}
              aria-label="Click the gift box to open your Christmas surprise"
              className="group relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C778] focus-visible:ring-offset-4 focus-visible:ring-offset-[#071526]"
              animate={
                prefersReducedMotion || phase === "opening"
                  ? undefined
                  : {
                      y: [0, -12, 0],
                      rotateZ: [-1.5, 1.5, -1.5],
                    }
              }
              transition={{
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={
                prefersReducedMotion || phase === "opening"
                  ? undefined
                  : { scale: 1.07, rotateZ: 0 }
              }
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            >
              {/* Orbiting glowing particles */}
              {ORBIT_SPARKLES.map((sp, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  className="pointer-events-none absolute h-2.5 w-2.5 rounded-full bg-[#E7C778] shadow-[0_0_14px_#E7C778]"
                  style={sp}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.3, 1, 0.3], scale: [0.8, 1.35, 0.8] }
                  }
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: sp.delay,
                  }}
                />
              ))}

              {/* Box shadow glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(231,199,120,0.32),transparent_70%)] blur-xl transition duration-500 group-hover:bg-[radial-gradient(circle,rgba(231,199,120,0.55),transparent_70%)]"
              />

              {/* Upward golden beam when lid opens */}
              {phase === "opening" && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0.2 }}
                  animate={{ opacity: 0.95, scaleY: 1.3 }}
                  transition={{ duration: 0.5 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-28 left-1/2 h-40 w-36 -translate-x-1/2 origin-bottom bg-gradient-to-t from-[#E7C778]/75 via-[#FFF4DE]/35 to-transparent blur-md"
                />
              )}

              {/* 3D Gift Box Assembly */}
              <div className="relative h-40 w-40 [perspective:900px] sm:h-56 sm:w-56">
                {/* Lid + Ribbon Bow (animates open!) */}
                <motion.div
                  animate={
                    phase === "opening"
                      ? {
                          y: -58,
                          x: 18,
                          rotateZ: 18,
                          rotateX: 28,
                          opacity: 0.15,
                        }
                      : { y: 0, x: 0, rotateZ: 0, rotateX: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.65, ease: "easeOut" }}
                  className="relative z-20 mx-auto -ml-[4%] h-12 w-[108%] rounded-xl border border-[#E7C778]/50 bg-gradient-to-b from-[#d42d3e] to-[#9e1c29] shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
                  whileHover={
                    prefersReducedMotion || phase === "opening"
                      ? undefined
                      : { y: -6 }
                  }
                >
                  {/* Gold horizontal lid ribbon */}
                  <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#d2ae57] via-[#f6de9c] to-[#d2ae57]" />

                  {/* 3D Ribbon Bow */}
                  <motion.div
                    animate={
                      phase === "opening"
                        ? { scale: 1.25, opacity: 0 }
                        : { scale: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.35 }}
                    className="absolute -top-7 left-1/2 flex -translate-x-1/2 items-end justify-center"
                  >
                    <div className="h-8 w-10 -rotate-12 rounded-full border-4 border-[#E7C778] bg-[#E7C778]/20 shadow-[0_0_15px_rgba(231,199,120,0.5)]" />
                    <div className="z-10 -mx-2 h-5 w-5 rounded-full border-2 border-[#FFF4DE] bg-[#E7C778]" />
                    <div className="h-8 w-10 rotate-12 rounded-full border-4 border-[#E7C778] bg-[#E7C778]/20 shadow-[0_0_15px_rgba(231,199,120,0.5)]" />
                  </motion.div>
                </motion.div>

                {/* Gift Box Body */}
                <div className="relative z-10 -mt-1 h-28 w-full overflow-hidden rounded-b-2xl border border-[#E7C778]/35 bg-gradient-to-br from-[#B42332] via-[#9b1b28] to-[#6e111b] shadow-[0_24px_50px_rgba(0,0,0,0.6)] sm:h-44">
                  <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/25 to-transparent" />
                  <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#cca64e] via-[#f5dc98] to-[#cca64e] shadow-md" />
                  <div className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-gradient-to-b from-[#f5dc98] via-[#E7C778] to-[#b9923d] opacity-90" />
                  <div className="absolute bottom-4 right-4 rotate-[-6deg] rounded-md border border-[#E7C778]/60 bg-[#FFF4DE] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#071526] uppercase shadow">
                    For {data.recipientName || "You"}
                  </div>
                </div>
              </div>

              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E7C778]/40 bg-[#0d223b]/80 px-5 py-2 text-xs font-medium tracking-wider text-[#E7C778] uppercase transition group-hover:bg-[#E7C778] group-hover:text-[#071526]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{phase === "opening" ? "Unwrapping..." : "Tap to Unwrap"}</span>
              </span>
            </motion.button>
          ) : (
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.78, y: 24 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, type: "spring", bounce: 0.35 }}
              className="glass-panel relative w-full max-w-xl rounded-3xl p-6 text-center sm:p-10"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E7C778]/50 bg-gradient-to-br from-[#B42332] to-[#7e1520] text-[#E7C778] shadow-[0_0_24px_rgba(231,199,120,0.4)]">
                <Sparkles className="h-7 w-7" />
              </div>

              <p className="text-xs font-semibold tracking-[0.22em] text-[#E7C778] uppercase">
                {christmasConfig.giftBox.revealedHeading}
              </p>

              <h3 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF] sm:text-4xl">
                Merry Christmas, {data.recipientName || "Friend"}!
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#FFF4DE]/90 sm:text-lg">
                {christmasConfig.giftBox.revealedMessage}
              </p>

              <p className="mt-5 font-script text-2xl text-[#E7C778]">
                — {christmasConfig.giftBox.revealedSignOff}, {data.senderName}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#wishes"
                  className="rounded-full bg-[#E7C778] px-6 py-2.5 text-sm font-semibold text-[#071526] shadow-lg transition hover:bg-[#f2d896]"
                >
                  Read Warm Wishes
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#FFF4DE]/20 bg-white/5 px-4 py-2.5 text-sm text-[#FFF4DE]/85 transition hover:border-[#E7C778]/50 hover:text-[#FFFFFF]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Wrap Again</span>
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
