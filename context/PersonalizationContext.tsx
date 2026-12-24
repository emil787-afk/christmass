"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { christmasConfig, WishCard } from "@/config/christmas";

export interface PersonalizationData {
  recipientName: string;
  senderName: string;
  wishes: WishCard[];
  letterParagraphs: string[];
  letterSignature: string;
}

interface PersonalizationContextValue {
  data: PersonalizationData;
  updatePersonalization: (next: Partial<PersonalizationData>) => void;
  resetPersonalization: () => void;
  buildShareUrl: () => string;
}

const defaultData: PersonalizationData = {
  recipientName: christmasConfig.recipientName,
  senderName: christmasConfig.senderName,
  wishes: christmasConfig.wishes.cards,
  letterParagraphs: christmasConfig.secretLetter.paragraphs,
  letterSignature: christmasConfig.secretLetter.signature,
};

const PersonalizationContext = createContext<PersonalizationContextValue>({
  data: defaultData,
  updatePersonalization: () => {},
  resetPersonalization: () => {},
  buildShareUrl: () => "",
});

const STORAGE_KEY = "christmas-magic-personalization-v1";

export function PersonalizationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [data, setData] = useState<PersonalizationData>(defaultData);

  // Hydrate from URL query params (?to=Name&from=Sender) or localStorage
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const urlTo = params.get("to")?.trim();
        const urlFrom = params.get("from")?.trim();

        const savedRaw = window.localStorage.getItem(STORAGE_KEY);
        const saved = savedRaw
          ? (JSON.parse(savedRaw) as Partial<PersonalizationData>)
          : {};

        setData({
          ...defaultData,
          ...saved,
          recipientName: urlTo || saved.recipientName || defaultData.recipientName,
          senderName: urlFrom || saved.senderName || defaultData.senderName,
        });
      } catch {
        // Fall back to defaults cleanly
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updatePersonalization = (next: Partial<PersonalizationData>) => {
    setData((prev) => {
      const updated = { ...prev, ...next };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  };

  const resetPersonalization = () => {
    setData(defaultData);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const buildShareUrl = () => {
    if (typeof window === "undefined") return "";
    const url = new URL(window.location.href);
    url.searchParams.set("to", data.recipientName || "Friend");
    url.searchParams.set("from", data.senderName || "Someone Who Cares");
    return url.toString();
  };

  return (
    <PersonalizationContext.Provider
      value={{
        data,
        updatePersonalization,
        resetPersonalization,
        buildShareUrl,
      }}
    >
      {children}
    </PersonalizationContext.Provider>
  );
}

export function usePersonalization() {
  return useContext(PersonalizationContext);
}
