"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CardItem, ChristmasThemeId, Difficulty } from "@/types/christmas-game";
import { MemoryCard } from "@/components/christmas-game/MemoryCard";
import { PauseOverlay } from "@/components/christmas-game/PauseOverlay";
import { PerfectMatchBanner } from "@/components/christmas-game/ChristmasParticles";

interface GameBoardProps {
  cards: CardItem[];
  difficulty: Difficulty;
  mismatchedIds: string[];
  isLocked: boolean;
  isPaused: boolean;
  lastMatchTheme: ChristmasThemeId | null;
  matchBannerKey: number;
  onFlip: (uid: string) => void;
  onResume: () => void;
  onRestart: () => void;
}

export function GameBoard({
  cards,
  difficulty,
  mismatchedIds,
  isLocked,
  isPaused,
  lastMatchTheme,
  matchBannerKey,
  onFlip,
  onResume,
  onRestart,
}: GameBoardProps) {
  const prefersReducedMotion = useReducedMotion();

  const gridClass =
    difficulty === "hard"
      ? "grid-cols-4 sm:grid-cols-6 max-w-4xl"
      : difficulty === "medium"
        ? "grid-cols-4 max-w-2xl"
        : "grid-cols-3 sm:grid-cols-4 max-w-2xl";

  return (
    <div className="w-full space-y-3">
      <PerfectMatchBanner matchKey={matchBannerKey} themeId={lastMatchTheme} />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className={`glass-panel relative mx-auto w-full rounded-2xl p-2.5 sm:rounded-3xl sm:p-6 ${
          difficulty === "hard" ? "max-w-4xl" : "max-w-2xl"
        }`}
      >
        <div
          className={`mx-auto grid gap-2 sm:gap-3.5 ${gridClass}`}
          role="grid"
          aria-label="Christmas memory cards grid"
        >
          {cards.map((card, index) => (
            <MemoryCard
              key={card.uid}
              card={card}
              index={index}
              compact={difficulty === "hard"}
              isMismatched={mismatchedIds.includes(card.uid)}
              isDisabled={isLocked || isPaused}
              onFlip={onFlip}
            />
          ))}
        </div>

        <AnimatePresence>
          {isPaused && (
            <PauseOverlay onResume={onResume} onRestart={onRestart} />
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
