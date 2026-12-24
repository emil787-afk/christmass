"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Howl } from "howler";
import { christmasConfig } from "@/config/christmas";

export function useGameSound() {
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const sfxEnabledRef = useRef(sfxEnabled);
  const bellRef = useRef<Howl | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    sfxEnabledRef.current = sfxEnabled;
  }, [sfxEnabled]);

  useEffect(() => {
    const bell = new Howl({
      src: christmasConfig.audio.bellEffect,
      volume: 0.45,
      preload: true,
      onloaderror: () => {
        bellRef.current = null;
      },
    });
    bellRef.current = bell;

    return () => {
      bell.unload();
      bellRef.current = null;
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  const getCtx = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    try {
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return null;
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  const playTone = useCallback(
    (
      freq: number,
      duration: number,
      type: OscillatorType = "sine",
      gainPeak = 0.12,
      delaySec = 0
    ) => {
      if (!sfxEnabledRef.current) return;
      const ctx = getCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + delaySec;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch {
        // Ignore audio context restriction
      }
    },
    [getCtx]
  );

  const playButton = useCallback(() => {
    playTone(660, 0.1, "triangle", 0.08);
  }, [playTone]);

  const playFlip = useCallback(() => {
    playTone(520, 0.09, "sine", 0.07);
    playTone(740, 0.09, "sine", 0.05, 0.03);
  }, [playTone]);

  const playMatch = useCallback(() => {
    if (!sfxEnabledRef.current) return;
    if (bellRef.current && bellRef.current.state() === "loaded") {
      bellRef.current.volume(0.42);
      bellRef.current.play();
    } else {
      playTone(784, 0.25, "sine", 0.11, 0);
      playTone(988, 0.25, "sine", 0.11, 0.08);
      playTone(1175, 0.35, "sine", 0.12, 0.16);
    }
  }, [playTone]);

  const playMismatch = useCallback(() => {
    playTone(260, 0.16, "triangle", 0.08, 0);
    playTone(210, 0.22, "triangle", 0.07, 0.09);
  }, [playTone]);

  const playVictory = useCallback(() => {
    if (!sfxEnabledRef.current) return;
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    fanfare.forEach((f, idx) => {
      playTone(f, 0.45, "sine", 0.12, idx * 0.09);
    });
    if (bellRef.current && bellRef.current.state() === "loaded") {
      bellRef.current.volume(0.55);
      bellRef.current.play();
    }
  }, [playTone]);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => !prev);
  }, []);

  return {
    sfxEnabled,
    toggleSfx,
    playButton,
    playFlip,
    playMatch,
    playMismatch,
    playVictory,
  };
}
