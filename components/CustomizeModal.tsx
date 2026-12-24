"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X, Copy, Check, RotateCcw } from "lucide-react";
import { usePersonalization } from "@/context/PersonalizationContext";

export function CustomizeModal() {
  const { data, updatePersonalization, resetPersonalization, buildShareUrl } =
    usePersonalization();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const [recipientName, setRecipientName] = useState(data.recipientName);
  const [senderName, setSenderName] = useState(data.senderName);
  const [letterText, setLetterText] = useState(data.letterParagraphs.join("\n\n"));
  const [wishTexts, setWishTexts] = useState(
    data.wishes.map((w) => w.message)
  );

  const openModal = () => {
    setRecipientName(data.recipientName);
    setSenderName(data.senderName);
    setLetterText(data.letterParagraphs.join("\n\n"));
    setWishTexts(data.wishes.map((w) => w.message));
    setIsOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const paragraphs = letterText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    updatePersonalization({
      recipientName: recipientName.trim() || "Friend",
      senderName: senderName.trim() || "Someone Who Cares",
      wishes: data.wishes.map((w, idx) => ({
        ...w,
        message: wishTexts[idx]?.trim() || w.message,
      })),
      letterParagraphs:
        paragraphs.length > 0 ? paragraphs : data.letterParagraphs,
    });
    setIsOpen(false);
  };

  const handleCopyLink = async () => {
    const url = buildShareUrl();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const handleReset = () => {
    resetPersonalization();
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        aria-label="Personalize Christmas greetings"
        className="fixed right-3 top-11 z-40 inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E7C778]/35 bg-[#071526]/80 px-3 py-2 text-xs font-medium text-[#E7C778] shadow-lg backdrop-blur-md transition hover:border-[#E7C778] hover:bg-[#0d223b] sm:right-6 sm:top-14 sm:px-3.5"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Personalize</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              className="glass-panel max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-3xl p-5 text-[#FFF4DE] sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                    Personalize This Card
                  </h3>
                  <p className="text-xs text-[#FFF4DE]/70">
                    Customize names, wishes, or the secret letter for a friend.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close personalization modal"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-[#FFF4DE] hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-medium text-[#E7C778]">
                    Friend&apos;s Name
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#071526]/80 px-3.5 py-2.5 text-base text-[#FFFFFF] focus:border-[#E7C778] focus:outline-none sm:py-2 sm:text-sm"
                      placeholder="Friend"
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#E7C778]">
                    Your Name
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#071526]/80 px-3.5 py-2.5 text-base text-[#FFFFFF] focus:border-[#E7C778] focus:outline-none sm:py-2 sm:text-sm"
                      placeholder="Your Name"
                    />
                  </label>
                </div>

                <div className="space-y-2.5">
                  <span className="block text-xs font-medium text-[#E7C778]">
                    Greeting Cards
                  </span>
                  {wishTexts.map((text, idx) => (
                    <textarea
                      key={idx}
                      rows={2}
                      value={text}
                      onChange={(e) => {
                        const next = [...wishTexts];
                        next[idx] = e.target.value;
                        setWishTexts(next);
                      }}
                      className="w-full rounded-xl border border-white/15 bg-[#071526]/80 px-3.5 py-2 text-base text-[#FFFFFF] focus:border-[#E7C778] focus:outline-none sm:text-xs"
                    />
                  ))}
                </div>

                <label className="block text-xs font-medium text-[#E7C778]">
                  Secret Letter (separate paragraphs with a blank line)
                  <textarea
                    rows={5}
                    value={letterText}
                    onChange={(e) => setLetterText(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#071526]/80 px-3.5 py-2 text-base leading-relaxed text-[#FFFFFF] focus:border-[#E7C778] focus:outline-none sm:text-xs"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E7C778]/40 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#E7C778] hover:bg-white/10"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copied ? "Link Copied!" : "Copy Share Link"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 px-3 py-2 text-xs text-[#FFF4DE]/75 hover:bg-white/10"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset</span>
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-[#E7C778] px-5 py-2 text-xs font-semibold text-[#071526] shadow hover:bg-[#f2d896]"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
