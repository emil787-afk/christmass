"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Gamepad2 } from "lucide-react";
import { useMemoryGame } from "@/hooks/useMemoryGame";
import { GameIntro } from "@/components/christmas-game/GameIntro";
import { GameDashboard } from "@/components/christmas-game/GameDashboard";
import { GameControls } from "@/components/christmas-game/GameControls";
import { GameBoard } from "@/components/christmas-game/GameBoard";
import { VictoryScreen } from "@/components/christmas-game/VictoryScreen";

interface ChristmasMemoryGameProps {
  musicMuted: boolean;
  onToggleMusicMute: () => void;
  onOpenGiftSection: () => void;
}

const WORKSHOP_LIGHTS = [
  "#E7C778",
  "#B42332",
  "#FFF4DE",
  "#2FB37E",
  "#E7C778",
  "#B42332",
  "#FFF4DE",
  "#2FB37E",
  "#E7C778",
  "#B42332",
];

function SnowmanMascot() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      animate={prefersReducedMotion ? undefined : { y: [0, -5, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
      className="shrink-0"
    >
      <svg viewBox="0 0 64 64" className="h-12 w-12 drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] sm:h-14 sm:w-14">
        <rect x="23" y="8" width="18" height="10" rx="2" fill="#1e293b" />
        <rect x="18" y="16" width="28" height="3.5" rx="1.5" fill="#B42332" />
        <circle cx="32" cy="27" r="9.5" fill="#FFFFFF" />
        <circle cx="32" cy="45" r="13.5" fill="#FFF4DE" />
        <rect x="22" y="34" width="20" height="4.5" rx="2" fill="#B42332" />
        <rect x="35" y="37" width="4.5" height="9" rx="2" fill="#B42332" />
        <circle cx="28.5" cy="25" r="1.5" fill="#071526" />
        <circle cx="35.5" cy="25" r="1.5" fill="#071526" />
        <polygon points="32,27 40,28.5 32,30" fill="#f97316" />
        <circle cx="32" cy="44" r="1.6" fill="#071526" />
        <circle cx="32" cy="50" r="1.6" fill="#071526" />
      </svg>
    </motion.div>
  );
}

export function ChristmasMemoryGame({
  musicMuted,
  onToggleMusicMute,
  onOpenGiftSection,
}: ChristmasMemoryGameProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const game = useMemoryGame();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      ref={sectionRef}
      id="memory-game"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#071526] via-[#0a1d34] to-[#071526] px-3 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Parallax Workshop Starry Sky & Warm Glow */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: bgParallaxY }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(231,199,120,0.12),transparent_42%),radial-gradient(circle_at_80%_28%,rgba(180,35,50,0.12),transparent_42%),radial-gradient(circle_at_50%_65%,rgba(18,75,54,0.18),transparent_55%)]"
      />

      {/* Workshop Top Blinking Lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mb-8 flex max-w-4xl items-center justify-between px-4 opacity-80"
      >
        {WORKSHOP_LIGHTS.map((color, idx) => (
          <motion.span
            key={idx}
            className="h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3"
            style={{
              backgroundColor: color,
              boxShadow: `0 0 12px ${color}`,
            }}
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.4, 1, 0.45, 1, 0.4] }
            }
            transition={{
              duration: 2.3,
              repeat: Infinity,
              delay: idx * 0.2,
            }}
          />
        ))}
      </div>

      {/* Surrounding Workshop Trees & Presents Backdrop (non-interfering) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden"
      >
        {/* Snow-covered ground */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-16 w-full sm:h-24">
          <path
            d="M0,55 Q360,15 720,52 T1440,42 L1440,120 L0,120 Z"
            fill="rgba(255,244,222,0.08)"
          />
          <path
            d="M0,78 Q420,46 880,78 T1440,65 L1440,120 L0,120 Z"
            fill="rgba(255,255,255,0.12)"
          />
        </svg>

        {/* Left decorated tree & presents (desktop/tablet) */}
        <svg
          viewBox="0 0 140 170"
          className="absolute bottom-2 left-2 hidden h-36 w-28 opacity-85 md:block lg:left-8 lg:h-44 lg:w-36"
        >
          <polygon points="70,12 36,68 104,68" fill="#175e44" />
          <polygon points="70,42 26,108 114,108" fill="#124B36" />
          <polygon points="70,74 18,142 122,142" fill="#0d3a29" />
          <rect x="62" y="142" width="16" height="22" fill="#4a2e1f" />
          <circle cx="70" cy="10" r="5" fill="#E7C778" />
          <circle cx="58" cy="54" r="3" fill="#B42332" />
          <circle cx="82" cy="84" r="3" fill="#E7C778" />
          <circle cx="48" cy="116" r="3" fill="#FFF4DE" />
          <rect x="16" y="138" width="24" height="22" rx="3" fill="#B42332" />
          <rect x="26" y="138" width="4" height="22" fill="#E7C778" />
          <rect x="96" y="142" width="22" height="18" rx="3" fill="#E7C778" />
          <rect x="105" y="142" width="4" height="18" fill="#B42332" />
        </svg>

        {/* Right decorated tree & presents (desktop/tablet) */}
        <svg
          viewBox="0 0 140 170"
          className="absolute bottom-2 right-2 hidden h-36 w-28 opacity-85 md:block lg:right-8 lg:h-44 lg:w-36"
        >
          <polygon points="70,12 36,68 104,68" fill="#175e44" />
          <polygon points="70,42 26,108 114,108" fill="#124B36" />
          <polygon points="70,74 18,142 122,142" fill="#0d3a29" />
          <rect x="62" y="142" width="16" height="22" fill="#4a2e1f" />
          <circle cx="70" cy="10" r="5" fill="#E7C778" />
          <circle cx="80" cy="58" r="3" fill="#E7C778" />
          <circle cx="56" cy="88" r="3" fill="#B42332" />
          <circle cx="86" cy="120" r="3" fill="#FFF4DE" />
          <rect x="20" y="142" width="22" height="18" rx="3" fill="#E7C778" />
          <rect x="29" y="142" width="4" height="18" fill="#B42332" />
          <rect x="98" y="138" width="24" height="22" rx="3" fill="#B42332" />
          <rect x="108" y="138" width="4" height="22" fill="#E7C778" />
        </svg>
      </div>

      {/* Main Workshop Content */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E7C778]/30 bg-white/5 px-4 py-1 text-xs font-medium tracking-widest text-[#E7C778] uppercase">
          <Gamepad2 className="h-3.5 w-3.5" />
          <span>Christmas Toy Workshop</span>
        </span>

        {/* Title + Animated Snowman Mascot */}
        <div className="mt-4 flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-3">
          <SnowmanMascot />
          <h2 className="gold-glow-text font-display text-2xl font-semibold text-[#FFFFFF] sm:text-5xl">
            Christmas Memory Match
          </h2>
        </div>

        <p className="mt-3 max-w-xl text-center text-base text-[#FFF4DE]/80 sm:text-lg">
          Test your memory and discover the magic of Christmas!
        </p>

        {/* Game Stage */}
        <div className="mt-10 flex w-full flex-col items-center gap-5">
          {game.status === "intro" && (
            <GameIntro
              difficulty={game.difficulty}
              onSelectDifficulty={game.selectDifficulty}
              onStart={() => game.startGame(game.difficulty)}
            />
          )}

          {(game.status === "playing" || game.status === "paused") && (
            <>
              <GameDashboard
                moves={game.moves}
                matches={game.matches}
                totalPairs={game.totalPairs}
                remainingPairs={game.remainingPairs}
                formattedTime={game.formattedTime}
                difficultyLabel={game.difficultyConfig.label}
                progressPercent={game.progressPercent}
              />

              <GameControls
                isPaused={game.status === "paused"}
                difficulty={game.difficulty}
                sfxEnabled={game.sound.sfxEnabled}
                musicMuted={musicMuted}
                onPause={game.pauseGame}
                onResume={game.resumeGame}
                onRestart={game.restartGame}
                onSelectDifficulty={game.selectDifficulty}
                onToggleSfx={game.sound.toggleSfx}
                onToggleMusicMute={onToggleMusicMute}
              />

              <GameBoard
                cards={game.cards}
                difficulty={game.difficulty}
                mismatchedIds={game.mismatchedIds}
                isLocked={game.isLocked}
                isPaused={game.status === "paused"}
                lastMatchTheme={game.lastMatchTheme}
                matchBannerKey={game.matchBannerKey}
                onFlip={game.flipCard}
                onResume={game.resumeGame}
                onRestart={game.restartGame}
              />
            </>
          )}

          {game.status === "won" && (
            <VictoryScreen
              moves={game.moves}
              formattedTime={game.formattedTime}
              accuracy={game.accuracy}
              difficultyLabel={game.difficultyConfig.label}
              onPlayAgain={() => game.startGame(game.difficulty)}
              onOpenGift={onOpenGiftSection}
            />
          )}
        </div>
      </motion.div>
    </section>
  );
}
