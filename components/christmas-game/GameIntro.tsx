"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Difficulty } from "@/types/christmas-game";
import { DifficultySelector } from "@/components/christmas-game/DifficultySelector";

interface GameIntroProps {
  difficulty: Difficulty;
  onSelectDifficulty: (difficulty: Difficulty) => void;
  onStart: () => void;
}

export function GameIntro({
  difficulty,
  onSelectDifficulty,
  onStart,
}: GameIntroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-panel mx-auto w-full max-w-2xl rounded-3xl p-5 text-center sm:p-10"
    >
      <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#E7C778]/35 bg-[#124B36]/45 px-4 py-1 text-xs font-medium tracking-widest text-[#E7C778] uppercase">
        <Sparkles className="h-3.5 w-3.5" />
        <span>Santa&apos;s Toy Workshop</span>
      </div>

      <h3 className="gold-glow-text text-2xl font-semibold text-[#FFFFFF] sm:text-4xl">
        Welcome to Christmas Memory Match! 🎄
      </h3>

      <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FFF4DE]/80 sm:text-base">
        Find all the matching Christmas cards and unlock a magical surprise.
      </p>

      <div className="mt-7">
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#E7C778] uppercase">
          Choose Your Difficulty
        </p>
        <DifficultySelector
          selected={difficulty}
          onSelect={onSelectDifficulty}
        />
      </div>

      <motion.button
        type="button"
        onClick={onStart}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        className="mt-7 inline-flex w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E7C778]/70 bg-gradient-to-r from-[#B42332] via-[#c92a3b] to-[#981b28] px-7 py-3.5 text-base font-semibold text-[#FFFFFF] shadow-[0_0_28px_rgba(180,35,50,0.5),0_0_16px_rgba(231,199,120,0.3)] transition hover:shadow-[0_0_40px_rgba(231,199,120,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C778] sm:mt-8 sm:w-auto sm:max-w-none sm:px-8 sm:py-4"
      >
        <span>Start Playing 🎮</span>
      </motion.button>
    </motion.div>
  );
}
