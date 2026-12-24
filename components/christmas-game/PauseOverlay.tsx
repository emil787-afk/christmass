"use client";

import { motion } from "framer-motion";
import { Play, RotateCcw, Snowflake } from "lucide-react";

interface PauseOverlayProps {
  onResume: () => void;
  onRestart: () => void;
}

export function PauseOverlay({ onResume, onRestart }: PauseOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-20 flex items-center justify-center rounded-3xl bg-[#071526]/85 p-6 backdrop-blur-md"
    >
      <div className="glass-panel max-w-sm rounded-3xl p-7 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#E7C778]/40 bg-[#124B36]/50 text-[#E7C778]">
          <Snowflake className="h-6 w-6" />
        </div>
        <h3 className="text-2xl font-semibold text-[#FFFFFF]">
          Workshop Paused
        </h3>
        <p className="mt-2 text-sm text-[#FFF4DE]/80">
          Take a cozy sip of cocoa — your timer and cards are safely saved.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onResume}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E7C778] px-6 py-2.5 text-sm font-semibold text-[#071526] shadow-lg transition hover:bg-[#f2d896]"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Resume</span>
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-[#FFF4DE] transition hover:border-[#E7C778]/50"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Restart</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
