"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Howl } from "howler";
import { christmasConfig } from "@/config/christmas";

export interface UseMusicReturn {
  isMuted: boolean;
  toggleMute: () => void;
  startExperienceAudio: () => void;
  playBell: () => void;
}

const DEFAULT_VOLUME = 0.55;

/**
 * Fallback Web Audio bell/chime synthesizer in case bell audio fails to load.
 */
function playFallbackBellChime(vol: number) {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const freqs = [783.99, 987.77, 1174.66, 1567.98];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, ctx.currentTime + idx * 0.09);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(
        Math.max(0.01, vol * 0.14),
        ctx.currentTime + idx * 0.09 + 0.02
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + idx * 0.09 + 1.1
      );
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.09);
      osc.stop(ctx.currentTime + idx * 0.09 + 1.2);
    });
    setTimeout(() => ctx.close().catch(() => {}), 2000);
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export function useMusic(): UseMusicReturn {
  const mainTrack = christmasConfig.audio.tracks[0];
  const [isMuted, setIsMuted] = useState(false);
  const musicHowlRef = useRef<Howl | null>(null);
  const bellHowlRef = useRef<Howl | null>(null);
  const isMutedRef = useRef(isMuted);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  // Initialize bell sound effect and auto-playing main background track
  useEffect(() => {
    const bell = new Howl({
      src: christmasConfig.audio.bellEffect,
      volume: 0.6,
      preload: true,
      onloaderror: () => {
        bellHowlRef.current = null;
      },
    });
    bellHowlRef.current = bell;

    let unlockListenerAttached = false;

    const unlockOnGesture = () => {
      const howl = musicHowlRef.current;
      if (howl && !howl.playing() && !isMutedRef.current) {
        howl.play();
      }
      detachUnlockListeners();
    };

    const attachUnlockListeners = () => {
      if (unlockListenerAttached) return;
      unlockListenerAttached = true;
      window.addEventListener("pointerdown", unlockOnGesture, { once: true });
      window.addEventListener("keydown", unlockOnGesture, { once: true });
      window.addEventListener("touchstart", unlockOnGesture, { once: true });
    };

    const detachUnlockListeners = () => {
      if (!unlockListenerAttached) return;
      unlockListenerAttached = false;
      window.removeEventListener("pointerdown", unlockOnGesture);
      window.removeEventListener("keydown", unlockOnGesture);
      window.removeEventListener("touchstart", unlockOnGesture);
    };

    const musicHowl = new Howl({
      src: mainTrack.src,
      loop: true,
      volume: DEFAULT_VOLUME,
      html5: true,
      autoplay: true,
      onplay: () => {
        detachUnlockListeners();
      },
      onplayerror: () => {
        attachUnlockListeners();
        musicHowl.once("unlock", () => {
          if (!musicHowl.playing() && !isMutedRef.current) {
            musicHowl.play();
          }
        });
      },
    });

    musicHowlRef.current = musicHowl;

    const autoplayCheckTimer = setTimeout(() => {
      if (!musicHowl.playing()) {
        attachUnlockListeners();
      }
    }, 500);

    return () => {
      clearTimeout(autoplayCheckTimer);
      detachUnlockListeners();
      musicHowl.stop();
      musicHowl.unload();
      musicHowlRef.current = null;
      bell.unload();
      bellHowlRef.current = null;
    };
  }, [mainTrack]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      if (musicHowlRef.current) {
        musicHowlRef.current.mute(next);
      }
      if (bellHowlRef.current) {
        bellHowlRef.current.mute(next);
      }
      return next;
    });
  }, []);

  const playBell = useCallback(() => {
    if (isMutedRef.current) return;
    if (bellHowlRef.current && bellHowlRef.current.state() === "loaded") {
      bellHowlRef.current.volume(0.6);
      bellHowlRef.current.play();
    } else {
      playFallbackBellChime(DEFAULT_VOLUME);
    }
  }, []);

  const startExperienceAudio = useCallback(() => {
    playBell();
    if (
      musicHowlRef.current &&
      !musicHowlRef.current.playing() &&
      !isMutedRef.current
    ) {
      musicHowlRef.current.play();
    }
  }, [playBell]);

  return {
    isMuted,
    toggleMute,
    startExperienceAudio,
    playBell,
  };
}
