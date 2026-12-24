"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Clock, Layers, Sparkles, Trophy } from "lucide-react";

interface GameDashboardProps {
  moves: number;
  matches: number;
  totalPairs: number;
  remainingPairs: number;
  formattedTime: string;
  difficultyLabel: string;
  progressPercent: number;
}

function AnimatedStat({ value }: { value: string | number }) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={String(value)}
        initial={prefersReducedMotion ? false : { y: 8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { y: -8, opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="inline-block tabular-nums"
      >
        {value}
      </motion.span>
    </AnimatePresence>
  );
}

export function GameDashboard({
  moves,
  matches,
  totalPairs,
  remainingPairs,
  formattedTime,
  difficultyLabel,
  progressPercent,
}: GameDashboardProps) {
  return (
    <div className="glass-panel w-full rounded-2xl p-4 sm:rounded-3xl sm:p-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
        <div className="rounded-xl border border-white/10 bg-[#071526]/60 px-3 py-2.5 text-center">
          <div className="flex items-center justify-center gap-1 text-[11px] font-medium tracking-wider text-[#E7C778] uppercase">
            <Layers className="h-3 w-3" />
            <span>Moves</span>
          </div>
          <div className="mt-1 text-lg font-bold text-[#FFFFFF] sm:text-xl">
            <AnimatedStat value={moves} />
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#071526]/60 px-3 py-2.5 text-center">
          <div className="flex items-center justify-center gap-1 text-[11px] font-medium tracking-wider text-[#E7C778] uppercase">
            <Sparkles className="h-3 w-3" />
            <span>Matches</span>
          </div>
          <div className="mt-1 text-lg font-bold text-[#FFFFFF] sm:text-xl">
            <AnimatedStat value={matches} /> / {totalPairs}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#071526]/60 px-3 py-2.5 text-center">
          <div className="flex items-center justify-center gap-1 text-[11px] font-medium tracking-wider text-[#E7C778] uppercase">
            <Clock className="h-3 w-3" />
            <span>Time</span>
          </div>
          <div className="mt-1 text-lg font-bold text-[#FFFFFF] sm:text-xl">
            {formattedTime}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#071526]/60 px-3 py-2.5 text-center">
          <div className="text-[11px] font-medium tracking-wider text-[#E7C778] uppercase">
            Remaining
          </div>
          <div className="mt-1 text-lg font-bold text-[#FFFFFF] sm:text-xl">
            <AnimatedStat value={remainingPairs} />{" "}
            <span className="text-xs font-normal text-[#FFF4DE]/70">
              {remainingPairs === 1 ? "pair" : "pairs"}
            </span>
          </div>
        </div>

        <div className="col-span-2 rounded-xl border border-white/10 bg-[#071526]/60 px-3 py-2.5 text-center sm:col-span-1">
          <div className="flex items-center justify-center gap-1 text-[11px] font-medium tracking-wider text-[#E7C778] uppercase">
            <Trophy className="h-3 w-3" />
            <span>Mode</span>
          </div>
          <div className="mt-1 text-base font-semibold text-[#FFF4DE] sm:text-lg">
            {difficultyLabel}
          </div>
        </div>
      </div>

      {/* Glowing progress bar */}
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs text-[#FFF4DE]/75">
          <span>Workshop Magic Progress</span>
          <span className="font-semibold text-[#E7C778]">
            {progressPercent}%
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#071526] ring-1 ring-[#E7C778]/25">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-[#B42332] via-[#E7C778] to-[#FFF4DE] shadow-[0_0_16px_rgba(231,199,120,0.65)]"
          />
        </div>
      </div>
    </div>
  );
}
