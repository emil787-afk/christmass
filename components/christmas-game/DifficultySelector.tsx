"use client";

import { DIFFICULTY_CONFIGS } from "@/data/christmas-cards";
import { Difficulty } from "@/types/christmas-game";

interface DifficultySelectorProps {
  selected: Difficulty;
  onSelect: (difficulty: Difficulty) => void;
  compact?: boolean;
}

const ORDER: Difficulty[] = ["easy", "medium", "hard"];

export function DifficultySelector({
  selected,
  onSelect,
  compact = false,
}: DifficultySelectorProps) {
  return (
    <div
      role="group"
      aria-label="Select game difficulty"
      className={
        compact
          ? "grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center"
          : "grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-center sm:gap-3"
      }
    >
      {ORDER.map((id) => {
        const cfg = DIFFICULTY_CONFIGS[id];
        const isActive = selected === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            aria-pressed={isActive}
            className={`cursor-pointer rounded-2xl border text-center transition-all ${
              compact
                ? "min-h-[38px] px-2.5 py-1.5 text-xs sm:px-3"
                : "min-h-[48px] px-2 py-2.5 text-xs sm:min-w-[125px] sm:px-4 sm:py-3 sm:text-sm"
            } ${
              isActive
                ? "border-[#E7C778] bg-[#E7C778] text-[#071526] shadow-[0_0_22px_rgba(231,199,120,0.4)]"
                : "border-white/15 bg-white/5 text-[#FFF4DE] hover:border-[#E7C778]/55 hover:bg-white/10"
            }`}
          >
            <div className="font-semibold">{cfg.label}</div>
            {!compact && (
              <div
                className={`mt-0.5 text-[10px] sm:text-[11px] ${
                  isActive ? "text-[#071526]/80" : "text-[#FFF4DE]/65"
                }`}
              >
                {cfg.cols}×{cfg.rows} • {cfg.pairs}p
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
