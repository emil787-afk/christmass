"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SantaAnimationProps {
  className?: string;
  duration?: number;
  delay?: number;
}

export function SantaAnimation({
  className = "top-16 sm:top-20",
  duration = 26,
  delay = 3,
}: SantaAnimationProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-10 overflow-hidden ${className}`}
    >
      <motion.div
        className="flex w-max items-center gap-2 opacity-80"
        initial={{ x: "-22vw", y: 20 }}
        animate={{
          x: ["-22vw", "115vw"],
          y: [20, -18, 10, -12],
        }}
        transition={{
          x: {
            duration,
            repeat: Infinity,
            repeatDelay: 8,
            delay,
            ease: "linear",
          },
          y: {
            duration: 6,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          },
        }}
      >
        {/* Golden stardust trail */}
        <div className="h-0.5 w-20 rounded-full bg-gradient-to-r from-transparent via-[#E7C778]/50 to-[#E7C778] blur-[1px] sm:w-32" />

        {/* Sleigh & Reindeer Silhouette */}
        <svg
          viewBox="0 0 220 56"
          className="h-9 w-36 drop-shadow-[0_0_12px_rgba(231,199,120,0.45)] sm:h-12 sm:w-48"
          fill="none"
        >
          {/* Sleigh runners & body */}
          <path
            d="M12 42 C24 48, 52 48, 66 40 L60 36 C48 42, 26 42, 16 37 Z"
            fill="#E7C778"
          />
          <path
            d="M18 35 L20 22 C28 22, 34 28, 44 28 L58 24 L56 36 Z"
            fill="#B42332"
          />
          {/* Santa silhouette */}
          <circle cx="34" cy="18" r="4.5" fill="#FFF4DE" />
          <path d="M29 15 L35 9 L39 15 Z" fill="#B42332" />
          <circle cx="35" cy="8.5" r="1.5" fill="#FFFFFF" />
          {/* Gift sack */}
          <ellipse cx="24" cy="24" rx="5" ry="6" fill="#124B36" />

          {/* Reins */}
          <path
            d="M56 26 Q100 32 184 22"
            stroke="#E7C778"
            strokeWidth="0.9"
            strokeOpacity="0.7"
          />

          {/* Reindeer 1 */}
          <g transform="translate(106, 14)">
            <ellipse cx="14" cy="16" rx="9" ry="4.5" fill="#E7C778" />
            <path d="M20 14 L25 7 L28 9 L23 16 Z" fill="#E7C778" />
            <path d="M25 7 L26 2 M25 4 L29 3" stroke="#E7C778" strokeWidth="1.2" />
            <path d="M8 19 L5 28 M11 19 L12 28 M18 19 L21 28 M20 19 L24 27" stroke="#E7C778" strokeWidth="1.5" />
          </g>

          {/* Reindeer 2 (Rudolph) */}
          <g transform="translate(156, 11)">
            <ellipse cx="14" cy="16" rx="9.5" ry="4.5" fill="#E7C778" />
            <path d="M20 14 L26 7 L29 9 L23 16 Z" fill="#E7C778" />
            <path d="M26 7 L27 2 M26 4 L30 3" stroke="#E7C778" strokeWidth="1.2" />
            <circle cx="30" cy="8.5" r="1.9" fill="#FF3B4E" />
            <path d="M8 19 L4 28 M11 19 L12 28 M18 19 L22 28 M20 19 L25 27" stroke="#E7C778" strokeWidth="1.5" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
