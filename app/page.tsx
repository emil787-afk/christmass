"use client";

import { useState } from "react";
import { PersonalizationProvider } from "@/context/PersonalizationContext";
import { useMusic } from "@/hooks/useMusic";
import { Snowfall } from "@/components/Snowfall";
import { SparkleCursor } from "@/components/SparkleCursor";
import { ChristmasHero } from "@/components/ChristmasHero";
import { GiftBox } from "@/components/GiftBox";
import { WishesSection } from "@/components/WishesSection";
import { ChristmasVillage } from "@/components/ChristmasVillage";
import { ChristmasMemoryGame } from "@/components/christmas-game/ChristmasMemoryGame";
import { SecretLetter } from "@/components/SecretLetter";
import { FinalSurprise } from "@/components/FinalSurprise";
import { CustomizeModal } from "@/components/CustomizeModal";

function ChristmasExperience() {
  const music = useMusic();
  const [introKey, setIntroKey] = useState(0);
  const [hasOpenedExperience, setHasOpenedExperience] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);

  const handleOpenSurprise = () => {
    setHasOpenedExperience(true);
    music.startExperienceAudio();

    setTimeout(() => {
      const el = document.getElementById("gift-box");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 350);
  };

  const handleRestartExperience = () => {
    music.playBell();
    setGiftOpen(false);
    setLetterOpen(false);
    setIntroKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenGameGift = () => {
    music.playBell();
    const el = document.getElementById("secret-letter");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#071526]">
      {/* Global atmospheric effects */}
      <Snowfall />
      <SparkleCursor />

      {/* Owner personalization modal trigger */}
      <CustomizeModal />

      <main className="relative z-10 flex flex-col">
        {/* Section 1: Magical Welcome Screen */}
        <ChristmasHero
          key={introKey}
          hasOpenedExperience={hasOpenedExperience}
          onOpenSurprise={handleOpenSurprise}
        />

        {/* Section 2: Interactive Christmas Gift Box */}
        <GiftBox
          isOpen={giftOpen}
          onToggleOpen={setGiftOpen}
          onPlayBell={music.playBell}
        />

        {/* Section 3: Personalized Christmas Wishes */}
        <WishesSection />

        {/* Section 4: Animated Christmas Village */}
        <ChristmasVillage />

        {/* Section 5: Christmas Memory Match Workshop Game */}
        <ChristmasMemoryGame
          musicMuted={music.isMuted}
          onToggleMusicMute={music.toggleMute}
          onOpenGiftSection={handleOpenGameGift}
        />

        {/* Section 7: Secret Christmas Letter */}
        <SecretLetter
          isOpen={letterOpen}
          onToggleOpen={setLetterOpen}
          onPlayBell={music.playBell}
        />

        {/* Section 8: Final Christmas Surprise */}
        <FinalSurprise onRestart={handleRestartExperience} />
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <PersonalizationProvider>
      <ChristmasExperience />
    </PersonalizationProvider>
  );
}
