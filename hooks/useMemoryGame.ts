"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CHRISTMAS_CARD_THEMES,
  DIFFICULTY_CONFIGS,
} from "@/data/christmas-cards";
import {
  CardItem,
  ChristmasThemeId,
  Difficulty,
  GameStatus,
} from "@/types/christmas-game";
import { useGameTimer } from "@/hooks/useGameTimer";
import { useGameSound } from "@/hooks/useGameSound";

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDeck(difficulty: Difficulty): CardItem[] {
  const { pairs } = DIFFICULTY_CONFIGS[difficulty];
  const selectedThemes = shuffleArray(CHRISTMAS_CARD_THEMES).slice(0, pairs);
  const deck: CardItem[] = [];

  selectedThemes.forEach((theme) => {
    deck.push(
      {
        uid: `${theme.id}-a-${Math.random().toString(36).slice(2, 7)}`,
        themeId: theme.id,
        isFlipped: false,
        isMatched: false,
      },
      {
        uid: `${theme.id}-b-${Math.random().toString(36).slice(2, 7)}`,
        themeId: theme.id,
        isFlipped: false,
        isMatched: false,
      }
    );
  });

  return shuffleArray(deck);
}

export function useMemoryGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [status, setStatus] = useState<GameStatus>("intro");
  // Starts empty because shuffling during render breaks prerendering; startGame deals the deck.
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [mismatchedIds, setMismatchedIds] = useState<string[]>([]);
  const [lastMatchTheme, setLastMatchTheme] =
    useState<ChristmasThemeId | null>(null);
  const [matchBannerKey, setMatchBannerKey] = useState(0);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const mismatchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const matchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const winTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { elapsedSeconds, formattedTime, resetTimer } = useGameTimer(
    status === "playing"
  );
  const sound = useGameSound();

  const clearPendingTimers = useCallback(() => {
    if (mismatchTimerRef.current) {
      clearTimeout(mismatchTimerRef.current);
      mismatchTimerRef.current = null;
    }
    if (matchTimerRef.current) {
      clearTimeout(matchTimerRef.current);
      matchTimerRef.current = null;
    }
    if (winTimerRef.current) {
      clearTimeout(winTimerRef.current);
      winTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTimers();
  }, [clearPendingTimers]);

  const totalPairs = DIFFICULTY_CONFIGS[difficulty].pairs;
  const remainingPairs = Math.max(0, totalPairs - matches);
  const progressPercent =
    totalPairs > 0 ? Math.round((matches / totalPairs) * 100) : 0;
  const accuracy =
    moves > 0 ? Math.min(100, Math.round((matches / moves) * 100)) : 100;

  const startGame = useCallback(
    (nextDifficulty: Difficulty = difficulty) => {
      clearPendingTimers();
      sound.playButton();
      setDifficulty(nextDifficulty);
      setCards(buildDeck(nextDifficulty));
      setFlippedIds([]);
      setMismatchedIds([]);
      setLastMatchTheme(null);
      setMoves(0);
      setMatches(0);
      setIsLocked(false);
      resetTimer();
      setStatus("playing");
    },
    [clearPendingTimers, difficulty, resetTimer, sound]
  );

  const selectDifficulty = useCallback(
    (nextDifficulty: Difficulty) => {
      sound.playButton();
      setDifficulty(nextDifficulty);
      if (status !== "intro") {
        startGame(nextDifficulty);
      } else {
        setCards(buildDeck(nextDifficulty));
      }
    },
    [sound, startGame, status]
  );

  const pauseGame = useCallback(() => {
    if (status !== "playing") return;
    sound.playButton();
    setStatus("paused");
  }, [sound, status]);

  const resumeGame = useCallback(() => {
    if (status !== "paused") return;
    sound.playButton();
    setStatus("playing");
  }, [sound, status]);

  const restartGame = useCallback(() => {
    startGame(difficulty);
  }, [difficulty, startGame]);

  const goToIntro = useCallback(() => {
    clearPendingTimers();
    sound.playButton();
    setFlippedIds([]);
    setMismatchedIds([]);
    setLastMatchTheme(null);
    setMoves(0);
    setMatches(0);
    setIsLocked(false);
    resetTimer();
    setStatus("intro");
  }, [clearPendingTimers, resetTimer, sound]);

  const flipCard = useCallback(
    (uid: string) => {
      if (status !== "playing" || isLocked) return;
      if (flippedIds.includes(uid)) return;

      const target = cards.find((c) => c.uid === uid);
      if (!target || target.isMatched || target.isFlipped) return;

      sound.playFlip();

      const nextFlipped = [...flippedIds, uid];
      setFlippedIds(nextFlipped);
      setCards((prev) =>
        prev.map((c) => (c.uid === uid ? { ...c, isFlipped: true } : c))
      );

      if (nextFlipped.length < 2) {
        return;
      }

      // Two cards selected
      setMoves((m) => m + 1);
      setIsLocked(true);

      const [firstId, secondId] = nextFlipped;
      const firstCard = cards.find((c) => c.uid === firstId);
      const secondCard = target;

      if (firstCard && firstCard.themeId === secondCard.themeId) {
        // Match found
        const nextMatches = matches + 1;
        sound.playMatch();
        setMatches(nextMatches);
        setLastMatchTheme(secondCard.themeId);
        setMatchBannerKey((k) => k + 1);

        setCards((prev) =>
          prev.map((c) =>
            c.uid === firstId || c.uid === secondId
              ? { ...c, isMatched: true, isFlipped: true }
              : c
          )
        );
        setFlippedIds([]);

        matchTimerRef.current = setTimeout(() => {
          setIsLocked(false);
        }, 280);

        if (nextMatches >= totalPairs) {
          winTimerRef.current = setTimeout(() => {
            setStatus("won");
            sound.playVictory();
          }, 560);
        }
      } else {
        // Mismatch: shake and flip back after 900ms
        setMismatchedIds([firstId, secondId]);
        sound.playMismatch();

        mismatchTimerRef.current = setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.uid === firstId || c.uid === secondId
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlippedIds([]);
          setMismatchedIds([]);
          setIsLocked(false);
        }, 900);
      }
    },
    [cards, flippedIds, isLocked, matches, sound, status, totalPairs]
  );

  return {
    difficulty,
    difficultyConfig: DIFFICULTY_CONFIGS[difficulty],
    status,
    cards,
    mismatchedIds,
    lastMatchTheme,
    matchBannerKey,
    moves,
    matches,
    totalPairs,
    remainingPairs,
    progressPercent,
    accuracy,
    elapsedSeconds,
    formattedTime,
    isLocked,
    sound,
    startGame,
    selectDifficulty,
    pauseGame,
    resumeGame,
    restartGame,
    goToIntro,
    flipCard,
  };
}
