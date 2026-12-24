"use client";

import {
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Music,
} from "lucide-react";
import { Difficulty } from "@/types/christmas-game";
import { DifficultySelector } from "@/components/christmas-game/DifficultySelector";

interface GameControlsProps {
  isPaused: boolean;
  difficulty: Difficulty;
  sfxEnabled: boolean;
  musicMuted: boolean;
  onPause: () => void;
  onResume: () => void;
  onRestart: () => void;
  onSelectDifficulty: (d: Difficulty) => void;
  onToggleSfx: () => void;
  onToggleMusicMute: () => void;
}

export function GameControls({
  isPaused,
  difficulty,
  sfxEnabled,
  musicMuted,
  onPause,
  onResume,
  onRestart,
  onSelectDifficulty,
  onToggleSfx,
  onToggleMusicMute,
}: GameControlsProps) {
  return (
    <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
      {/* Mobile Row 1: Pause/Restart + Audio Toggles */}
      <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-start">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={isPaused ? onResume : onPause}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#E7C778]/45 bg-[#0d223b]/80 px-3.5 py-2 text-xs font-semibold text-[#FFF4DE] transition hover:border-[#E7C778] hover:bg-[#133052] sm:px-4"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5 fill-current text-[#E7C778]" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#E7C778]" />
                <span>Pause</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#FFF4DE] transition hover:border-[#E7C778]/60 hover:bg-white/10 sm:px-4"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#E7C778]" />
            <span>Restart</span>
          </button>
        </div>

        {/* Mobile Audio Toggles (duplicated cleanly on right on mobile, hidden on sm+) */}
        <div className="flex items-center gap-1.5 sm:hidden">
          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={sfxEnabled ? "Mute game sound effects" : "Enable game sound effects"}
            className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border px-3 py-2 text-xs font-medium transition ${
              sfxEnabled
                ? "border-[#E7C778]/40 bg-white/5 text-[#E7C778]"
                : "border-white/15 bg-white/5 text-[#FFF4DE]/50"
            }`}
          >
            {sfxEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span>SFX</span>
          </button>

          <button
            type="button"
            onClick={onToggleMusicMute}
            aria-label={musicMuted ? "Unmute background music" : "Mute background music"}
            className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border px-3 py-2 text-xs font-medium transition ${
              !musicMuted
                ? "border-[#E7C778]/40 bg-white/5 text-[#E7C778]"
                : "border-white/15 bg-white/5 text-[#FFF4DE]/50"
            }`}
          >
            <Music className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Center: Difficulty quick switch */}
      <DifficultySelector
        selected={difficulty}
        onSelect={onSelectDifficulty}
        compact
      />

      {/* Desktop Right: SFX & Shared Music Mute Toggles */}
      <div className="hidden items-center gap-2 sm:flex">
        <button
          type="button"
          onClick={onToggleSfx}
          aria-label={sfxEnabled ? "Mute game sound effects" : "Enable game sound effects"}
          className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
            sfxEnabled
              ? "border-[#E7C778]/40 bg-white/5 text-[#E7C778]"
              : "border-white/15 bg-white/5 text-[#FFF4DE]/50"
          }`}
        >
          {sfxEnabled ? (
            <Volume2 className="h-3.5 w-3.5" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
          <span>SFX</span>
        </button>

        <button
          type="button"
          onClick={onToggleMusicMute}
          aria-label={musicMuted ? "Unmute background music" : "Mute background music"}
          className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
            !musicMuted
              ? "border-[#E7C778]/40 bg-white/5 text-[#E7C778]"
              : "border-white/15 bg-white/5 text-[#FFF4DE]/50"
          }`}
        >
          <Music className="h-3.5 w-3.5" />
          <span>{musicMuted ? "Music Off" : "Music On"}</span>
        </button>
      </div>
    </div>
  );
}
