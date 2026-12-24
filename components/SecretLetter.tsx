"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail, RotateCcw, Sparkles, FastForward } from "lucide-react";
import { christmasConfig } from "@/config/christmas";
import { usePersonalization } from "@/context/PersonalizationContext";

interface SecretLetterProps {
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
  onPlayBell: () => void;
}

export function SecretLetter({
  isOpen,
  onToggleOpen,
  onPlayBell,
}: SecretLetterProps) {
  const prefersReducedMotion = useReducedMotion();
  const { data } = usePersonalization();
  const [typedLength, setTypedLength] = useState(0);
  const [skipTyping, setSkipTyping] = useState(false);

  const fullText = useMemo(() => {
    const name = data.recipientName || "Friend";
    return data.letterParagraphs
      .map((p) => p.replaceAll("{name}", name))
      .join("\n\n");
  }, [data.letterParagraphs, data.recipientName]);

  useEffect(() => {
    if (!isOpen || prefersReducedMotion || skipTyping) {
      return;
    }

    const interval = setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= fullText.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 24);

    return () => clearInterval(interval);
  }, [fullText, isOpen, prefersReducedMotion, skipTyping]);

  const effectiveTypedLength =
    !isOpen
      ? 0
      : prefersReducedMotion || skipTyping
        ? fullText.length
        : typedLength;

  const isFinishedTyping = effectiveTypedLength >= fullText.length;
  const visibleText = fullText.slice(0, effectiveTypedLength);

  const handleOpenEnvelope = () => {
    setSkipTyping(false);
    setTypedLength(0);
    onPlayBell();
    onToggleOpen(true);
  };

  return (
    <section
      id="secret-letter"
      className="relative flex w-full flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(231,199,120,0.11),transparent_60%)]"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E7C778]/30 bg-white/5 px-4 py-1 text-xs font-medium tracking-widest text-[#E7C778] uppercase">
          <Mail className="h-3.5 w-3.5" />
          <span>Personal Note</span>
        </span>

        <h2 className="gold-glow-text mt-4 font-display text-3xl font-semibold text-[#FFFFFF] sm:text-5xl">
          {christmasConfig.secretLetter.heading}
        </h2>
        <p className="mt-3 text-base text-[#FFF4DE]/80 sm:text-lg">
          {christmasConfig.secretLetter.subheading}
        </p>

        <div className="mt-12 w-full">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="closed-envelope"
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.94, y: -12 }
                }
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                <motion.div
                  animate={
                    prefersReducedMotion ? undefined : { y: [0, -10, 0] }
                  }
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex w-full flex-col items-center"
                >
                  <button
                    type="button"
                    onClick={handleOpenEnvelope}
                    aria-label="Open secret Christmas envelope"
                    className="group relative w-full max-w-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C778]"
                  >
                    {/* Ambient halo */}
                    <div
                      aria-hidden="true"
                      className="absolute -inset-4 rounded-3xl bg-[radial-gradient(circle,rgba(231,199,120,0.28),transparent_70%)] blur-xl transition group-hover:bg-[radial-gradient(circle,rgba(231,199,120,0.45),transparent_70%)]"
                    />

                    {/* Envelope Body */}
                    <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E7C778]/50 bg-gradient-to-br from-[#FFF4DE] via-[#f5e5c4] to-[#e9d2a4] shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-[1.03]">
                      {/* Envelope Flap Lines */}
                      <svg
                        viewBox="0 0 400 250"
                        className="h-full w-full"
                        preserveAspectRatio="none"
                      >
                        <polygon
                          points="0,0 200,140 400,0"
                          fill="#ebd5aa"
                          stroke="#cfb079"
                          strokeWidth="1.5"
                        />
                        <line
                          x1="0"
                          y1="250"
                          x2="155"
                          y2="112"
                          stroke="#cfb079"
                          strokeWidth="1.5"
                        />
                        <line
                          x1="400"
                          y1="250"
                          x2="245"
                          y2="112"
                          stroke="#cfb079"
                          strokeWidth="1.5"
                        />
                      </svg>

                      {/* Crimson Wax Seal */}
                      <div className="absolute left-1/2 top-[54%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#E7C778]/70 bg-gradient-to-br from-[#c92838] via-[#B42332] to-[#79111b] text-[#E7C778] shadow-[0_6px_18px_rgba(121,17,27,0.65)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                        <Sparkles className="h-7 w-7" />
                      </div>

                      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 font-script text-lg text-[#5a2b20] sm:text-xl">
                        For {data.recipientName || "Friend"}
                      </span>
                    </div>

                    <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E7C778]/45 bg-[#0d223b]/85 px-6 py-2.5 text-xs font-semibold tracking-wider text-[#E7C778] uppercase shadow-lg transition group-hover:bg-[#E7C778] group-hover:text-[#071526]">
                      {christmasConfig.secretLetter.envelopeLabel}
                    </span>
                  </button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="opened-letter"
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 40, scale: 0.94 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#E7C778]/60 bg-gradient-to-b from-[#FFF4DE] to-[#f4e3c0] p-5 text-left text-[#1d2330] shadow-[0_30px_80px_rgba(0,0,0,0.65)] sm:p-11"
              >
                {/* Decorative top wax seal badge */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#b9923d]/25 pb-4 sm:mb-6">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#B42332] text-[#E7C778] shadow sm:h-8 sm:w-8">
                      <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#7a4b25] uppercase sm:text-xs sm:tracking-[0.2em]">
                      North Pole Post • Dec 2026
                    </span>
                  </div>

                  {!isFinishedTyping && (
                    <button
                      type="button"
                      onClick={() => setSkipTyping(true)}
                      className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full bg-[#7a4b25]/10 px-3 py-1.5 text-xs font-medium text-[#7a4b25] transition hover:bg-[#7a4b25]/20"
                    >
                      <FastForward className="h-3 w-3" />
                      <span>Reveal All</span>
                    </button>
                  )}
                </div>

                {/* Handwritten letter with typing animation */}
                <div className="min-h-[180px] whitespace-pre-line font-script text-xl leading-relaxed text-[#24201c] sm:min-h-[220px] sm:text-3xl sm:leading-relaxed">
                  {visibleText}
                  {!isFinishedTyping && (
                    <span className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-[#B42332] align-middle" />
                  )}
                </div>

                {isFinishedTyping && (
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="mt-6 border-t border-[#b9923d]/25 pt-5"
                  >
                    <p className="font-script text-xl text-[#7a4b25] sm:text-2xl">
                      {data.letterSignature}, {data.senderName}
                    </p>
                  </motion.div>
                )}

                <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSkipTyping(false);
                      setTypedLength(0);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7a4b25]/25 px-4 py-2 text-xs font-semibold text-[#5a3a1e] transition hover:bg-[#7a4b25]/10"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Replay Letter</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleOpen(false)}
                    className="cursor-pointer rounded-full bg-[#B42332] px-5 py-2 text-xs font-semibold text-[#FFFFFF] shadow transition hover:bg-[#991b28]"
                  >
                    Fold Envelope
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
