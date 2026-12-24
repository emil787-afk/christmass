"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, Snowflake, Sparkles, Star } from "lucide-react";
import { THEME_BY_ID } from "@/data/christmas-cards";
import { CardItem } from "@/types/christmas-game";
import { ChristmasCardArtwork } from "@/components/christmas-game/ChristmasCardArtwork";

interface MemoryCardProps {
  card: CardItem;
  index: number;
  isMismatched: boolean;
  isDisabled: boolean;
  compact?: boolean;
  onFlip: (uid: string) => void;
}

export function MemoryCard({
  card,
  index,
  isMismatched,
  isDisabled,
  compact = false,
  onFlip,
}: MemoryCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const theme = THEME_BY_ID[card.themeId];
  const isRevealed = card.isFlipped || card.isMatched;
  const isCrimsonBack = index % 2 === 0;

  return (
    <motion.div
      animate={
        isMismatched && !prefersReducedMotion
          ? { x: [0, -7, 7, -5, 5, 0] }
          : { x: 0 }
      }
      transition={{ duration: 0.42, ease: "easeInOut" }}
      className="relative aspect-[4/5] w-full [perspective:1000px]"
    >
      <motion.button
        type="button"
        onClick={() => onFlip(card.uid)}
        disabled={isDisabled || isRevealed}
        aria-label={
          card.isMatched
            ? `${theme.label} — matched`
            : isRevealed
              ? `${theme.label} — revealed`
              : `Mystery Christmas card ${index + 1}`
        }
        aria-pressed={isRevealed}
        whileHover={
          !isRevealed && !isDisabled && !prefersReducedMotion
            ? { y: -4, scale: 1.03 }
            : undefined
        }
        whileTap={
          !isRevealed && !isDisabled && !prefersReducedMotion
            ? { scale: 0.96 }
            : undefined
        }
        className="group relative h-full w-full touch-manipulation cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C778] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071526] disabled:cursor-default"
      >
        {/* 3D Inner Flip Container */}
        <motion.div
          animate={{
            rotateY: isRevealed ? 180 : 0,
            scale: isRevealed && !card.isMatched && !prefersReducedMotion ? [1, 1.05, 1] : 1,
          }}
          transition={{
            rotateY: {
              duration: prefersReducedMotion ? 0.01 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            },
            scale: { duration: 0.45 },
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-full w-full rounded-2xl"
        >
          {/* Card Front (Face-down festive pattern) */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className={`absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-[#E7C778]/55 shadow-[0_14px_30px_rgba(0,0,0,0.5)] transition-shadow duration-300 group-hover:border-[#E7C778] group-hover:shadow-[0_14px_35px_rgba(231,199,120,0.28)] sm:rounded-2xl ${
              isCrimsonBack
                ? "bg-gradient-to-br from-[#B42332] via-[#8b1724] to-[#5e0f18]"
                : "bg-gradient-to-br from-[#16593f] via-[#124B36] to-[#0a2f22]"
            }`}
          >
            {/* Inner filigree frame */}
            <div className="pointer-events-none absolute inset-1 rounded-lg border border-[#E7C778]/35 sm:inset-1.5 sm:rounded-xl" />

            {/* Corner snowflakes */}
            <Snowflake
              aria-hidden="true"
              className="absolute left-1.5 top-1.5 h-2.5 w-2.5 text-[#FFF4DE]/45 sm:left-2.5 sm:top-2.5 sm:h-3 sm:w-3"
            />
            <Snowflake
              aria-hidden="true"
              className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 text-[#FFF4DE]/45 sm:bottom-2.5 sm:right-2.5 sm:h-3 sm:w-3"
            />

            {/* Central glowing star emblem */}
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#E7C778]/55 bg-[#071526]/45 text-[#E7C778] shadow-[0_0_18px_rgba(231,199,120,0.3)] sm:h-14 sm:w-14">
              <Star className="h-4 w-4 fill-[#E7C778]/30 sm:h-6 sm:w-6" />
            </div>
          </div>

          {/* Card Back (Revealed Christmas Illustration) */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className={`absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-xl border-2 bg-gradient-to-b p-1.5 shadow-[0_16px_34px_rgba(0,0,0,0.55)] sm:rounded-2xl sm:p-2 ${
              theme.bgGradient
            } ${
              card.isMatched
                ? "border-[#E7C778] shadow-[0_0_26px_rgba(231,199,120,0.48)]"
                : isMismatched
                  ? "border-[#f87171]/80"
                  : "border-[#E7C778]/50"
            }`}
          >
            {/* Matched indicator badge (accessible beyond color alone) */}
            {card.isMatched && (
              <span
                aria-label="Matched"
                className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#E7C778] text-[#071526] shadow sm:right-2 sm:top-2 sm:h-5 sm:w-5"
              >
                <Check className="h-2.5 w-2.5 stroke-[3] sm:h-3 sm:w-3" />
              </span>
            )}

            {card.isMatched && !prefersReducedMotion && (
              <Sparkles
                aria-hidden="true"
                className="absolute left-1.5 top-1.5 h-3 w-3 animate-pulse text-[#E7C778] sm:left-2 sm:top-2 sm:h-3.5 sm:w-3.5"
              />
            )}

            <ChristmasCardArtwork
              themeId={card.themeId}
              className={
                compact
                  ? "h-8 w-8 sm:h-12 sm:w-12"
                  : "h-10 w-10 sm:h-16 sm:w-16"
              }
            />

            <span
              className={`mt-1 line-clamp-1 max-w-full px-0.5 text-center font-medium tracking-wide text-[#FFF4DE] sm:mt-1.5 ${
                compact ? "text-[9px] sm:text-xs" : "text-[10px] sm:text-xs"
              }`}
            >
              {theme.label}
            </span>
          </div>
        </motion.div>
      </motion.button>
    </motion.div>
  );
}
