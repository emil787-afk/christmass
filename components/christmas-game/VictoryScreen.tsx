"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, Clock, Gift, Layers, RotateCcw, Sparkles } from "lucide-react";
import { VictoryParticlesCanvas } from "@/components/christmas-game/ChristmasParticles";

interface VictoryScreenProps {
  moves: number;
  formattedTime: string;
  accuracy: number;
  difficultyLabel: string;
  onPlayAgain: () => void;
  onOpenGift: () => void;
}

export function VictoryScreen({
  moves,
  formattedTime,
  accuracy,
  difficultyLabel,
  onPlayAgain,
  onOpenGift,
}: VictoryScreenProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.28 }}
      className="glass-panel relative mx-auto w-full max-w-3xl overflow-hidden rounded-3xl p-5 text-center sm:p-11"
    >
      {/* Fireworks & Golden Confetti */}
      <VictoryParticlesCanvas />

      <div className="relative z-10 flex flex-col items-center">
        {/* Mini Festive Tree & Glowing Gifts Emblem */}
        <div className="mb-5 flex items-end justify-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7C778]/50 bg-[#B42332] text-[#E7C778] shadow-[0_0_20px_rgba(180,35,50,0.45)]">
            <Gift className="h-5 w-5" />
          </div>

          <svg viewBox="0 0 80 90" className="h-20 w-20 drop-shadow-[0_0_18px_rgba(231,199,120,0.35)]" aria-hidden="true">
            <polygon points="40,5 43,13 51,13 44,18 47,26 40,21 33,26 36,18 29,13 37,13" fill="#E7C778" />
            <polygon points="40,20 20,48 60,48" fill="#176146" />
            <polygon points="40,35 14,68 66,68" fill="#124B36" />
            <rect x="35" y="68" width="10" height="12" rx="2" fill="#5a3625" />
            <circle cx="36" cy="41" r="2.4" fill="#E7C778" />
            <circle cx="46" cy="54" r="2.4" fill="#B42332" />
            <circle cx="30" cy="60" r="2.4" fill="#FFF4DE" />
          </svg>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7C778]/50 bg-[#124B36] text-[#E7C778] shadow-[0_0_20px_rgba(231,199,120,0.35)]">
            <Sparkles className="h-5 w-5" />
          </div>
        </div>

        <h3 className="gold-glow-text text-2xl font-bold text-[#FFFFFF] sm:text-5xl">
          Congratulations! 🎉
        </h3>
        <p className="mt-2 text-base font-medium text-[#E7C778] sm:text-lg">
          You discovered all the Christmas magic!
        </p>

        {/* Final Statistics */}
        <div className="mt-7 grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-white/15 bg-[#071526]/70 p-3.5">
            <div className="flex items-center justify-center gap-1 text-[11px] text-[#E7C778] uppercase">
              <Layers className="h-3 w-3" />
              <span>Total Moves</span>
            </div>
            <div className="mt-1 text-xl font-bold text-[#FFFFFF]">{moves}</div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-[#071526]/70 p-3.5">
            <div className="flex items-center justify-center gap-1 text-[11px] text-[#E7C778] uppercase">
              <Clock className="h-3 w-3" />
              <span>Time</span>
            </div>
            <div className="mt-1 text-xl font-bold text-[#FFFFFF]">
              {formattedTime}
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-[#071526]/70 p-3.5">
            <div className="flex items-center justify-center gap-1 text-[11px] text-[#E7C778] uppercase">
              <Sparkles className="h-3 w-3" />
              <span>Accuracy</span>
            </div>
            <div className="mt-1 text-xl font-bold text-[#FFFFFF]">
              {accuracy}%
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-[#071526]/70 p-3.5">
            <div className="flex items-center justify-center gap-1 text-[11px] text-[#E7C778] uppercase">
              <Award className="h-3 w-3" />
              <span>Difficulty</span>
            </div>
            <div className="mt-1 text-xl font-bold text-[#FFFFFF]">
              {difficultyLabel}
            </div>
          </div>
        </div>

        <p className="mt-7 max-w-xl text-sm leading-relaxed text-[#FFF4DE]/90 sm:text-base">
          May your Christmas be filled with happiness, laughter, love, and
          unforgettable memories. Thank you for being part of this special
          journey!
        </p>

        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] transition hover:border-[#E7C778] hover:bg-white/15 sm:w-auto sm:max-w-none sm:text-base"
          >
            <RotateCcw className="h-4 w-4 text-[#E7C778]" />
            <span>Play Again 🎮</span>
          </button>

          <button
            type="button"
            onClick={onOpenGift}
            className="inline-flex w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E7C778]/75 bg-gradient-to-r from-[#B42332] to-[#981b28] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_0_28px_rgba(231,199,120,0.4)] transition hover:shadow-[0_0_40px_rgba(231,199,120,0.65)] sm:w-auto sm:max-w-none sm:text-base"
          >
            <span>Open Your Christmas Gift 🎁</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
