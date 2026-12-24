"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles, Star, TreePine } from "lucide-react";
import { christmasConfig, WishCard } from "@/config/christmas";
import { usePersonalization } from "@/context/PersonalizationContext";

const THEME_STYLES: Record<
  WishCard["theme"],
  {
    cardBg: string;
    borderGlow: string;
    badgeBg: string;
    accentColor: string;
    icon: typeof Star;
  }
> = {
  gold: {
    cardBg:
      "from-[#162b47]/90 via-[#0d2038]/95 to-[#071526]/95 hover:shadow-[0_18px_50px_rgba(231,199,120,0.22)]",
    borderGlow: "border-[#E7C778]/40 hover:border-[#E7C778]/80",
    badgeBg: "bg-[#E7C778]/15 text-[#E7C778] border-[#E7C778]/35",
    accentColor: "text-[#E7C778]",
    icon: Star,
  },
  crimson: {
    cardBg:
      "from-[#3a1220]/90 via-[#1f1325]/95 to-[#071526]/95 hover:shadow-[0_18px_50px_rgba(180,35,50,0.28)]",
    borderGlow: "border-[#B42332]/45 hover:border-[#E7C778]/75",
    badgeBg: "bg-[#B42332]/25 text-[#FFD5D9] border-[#B42332]/50",
    accentColor: "text-[#f27c88]",
    icon: Heart,
  },
  evergreen: {
    cardBg:
      "from-[#0e3628]/90 via-[#0a232a]/95 to-[#071526]/95 hover:shadow-[0_18px_50px_rgba(18,75,54,0.35)]",
    borderGlow: "border-[#2a8a64]/45 hover:border-[#E7C778]/75",
    badgeBg: "bg-[#124B36]/45 text-[#b5f0d6] border-[#2a8a64]/50",
    accentColor: "text-[#6ee7b7]",
    icon: TreePine,
  },
};

export function WishesSection() {
  const prefersReducedMotion = useReducedMotion();
  const { data } = usePersonalization();
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="wishes"
      className="relative w-full overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E7C778]/30 bg-white/5 px-4 py-1 text-xs font-medium tracking-widest text-[#E7C778] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              Holiday Greetings for {data.recipientName || "You"}
            </span>
          </span>

          <h2 className="gold-glow-text mt-4 font-display text-3xl font-semibold text-[#FFFFFF] sm:text-5xl">
            {christmasConfig.wishes.heading}
          </h2>
          <p className="mt-4 text-base text-[#FFF4DE]/80 sm:text-lg">
            {christmasConfig.wishes.subheading}
          </p>
        </motion.div>

        {/* Wishes Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-3 sm:mt-14 sm:gap-6 lg:gap-8">
          {data.wishes.map((card, index) => {
            const style = THEME_STYLES[card.theme] ?? THEME_STYLES.gold;
            const ThemeIcon = style.icon;
            const isLiked = Boolean(likedIds[card.id]);

            return (
              <motion.article
                key={card.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 32 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.7, delay: index * 0.14 }}
                whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-gradient-to-br p-6 backdrop-blur-xl transition-all duration-300 sm:p-8 ${style.cardBg} ${style.borderGlow}`}
              >
                {/* Decorative corner snowflakes */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#E7C778]/10 blur-2xl transition duration-500 group-hover:bg-[#E7C778]/20"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${style.badgeBg}`}
                    >
                      <ThemeIcon className="h-3.5 w-3.5" />
                      <span>{card.tag}</span>
                    </span>
                    <span className="font-mono text-xs text-[#FFF4DE]/40">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-semibold text-[#FFFFFF]">
                    {card.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#FFF4DE]/85">
                    &ldquo;{card.message}&rdquo;
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs tracking-wide text-[#E7C778]/80">
                    For {data.recipientName || "Friend"}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleLike(card.id)}
                    aria-label={
                      isLiked ? "Remove favorite wish" : "Favorite this wish"
                    }
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                      isLiked
                        ? "border-[#B42332] bg-[#B42332]/30 text-[#FFFFFF]"
                        : "border-white/15 bg-white/5 text-[#FFF4DE]/75 hover:border-[#E7C778]/50"
                    }`}
                  >
                    <Heart
                      className={`h-3.5 w-3.5 transition-transform ${
                        isLiked ? "scale-110 fill-[#ff4d61] text-[#ff4d61]" : ""
                      }`}
                    />
                    <span>{isLiked ? "Saved" : "Keep Wish"}</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
