"use client";

import { motion, useReducedMotion } from "framer-motion";

const BULBS = [
  { color: "#E7C778", glow: "rgba(231, 199, 120, 0.85)", delay: 0 },
  { color: "#B42332", glow: "rgba(180, 35, 50, 0.85)", delay: 0.35 },
  { color: "#FFF4DE", glow: "rgba(255, 244, 222, 0.85)", delay: 0.7 },
  { color: "#1F8A5B", glow: "rgba(31, 138, 91, 0.85)", delay: 1.05 },
  { color: "#E7C778", glow: "rgba(231, 199, 120, 0.85)", delay: 0.2 },
  { color: "#B42332", glow: "rgba(180, 35, 50, 0.85)", delay: 0.55 },
  { color: "#FFF4DE", glow: "rgba(255, 244, 222, 0.85)", delay: 0.9 },
  { color: "#1F8A5B", glow: "rgba(31, 138, 91, 0.85)", delay: 1.25 },
  { color: "#E7C778", glow: "rgba(231, 199, 120, 0.85)", delay: 0.4 },
  { color: "#B42332", glow: "rgba(180, 35, 50, 0.85)", delay: 0.75 },
  { color: "#FFF4DE", glow: "rgba(255, 244, 222, 0.85)", delay: 1.1 },
  { color: "#1F8A5B", glow: "rgba(31, 138, 91, 0.85)", delay: 0.15 },
  { color: "#E7C778", glow: "rgba(231, 199, 120, 0.85)", delay: 0.6 },
  { color: "#B42332", glow: "rgba(180, 35, 50, 0.85)", delay: 0.95 },
  { color: "#FFF4DE", glow: "rgba(255, 244, 222, 0.85)", delay: 0.3 },
  { color: "#1F8A5B", glow: "rgba(31, 138, 91, 0.85)", delay: 0.8 },
];

export function ChristmasLights() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-20 overflow-hidden"
    >
      {/* Draped wire */}
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="h-8 w-full sm:h-11"
      >
        <path
          d="M0,6 Q180,34 360,8 T720,8 T1080,8 T1440,6"
          fill="none"
          stroke="rgba(231, 199, 120, 0.25)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Hanging glowing bulbs */}
      <div className="mx-auto -mt-6 flex max-w-7xl items-start justify-between px-3 sm:-mt-8 sm:px-8">
        {BULBS.map((bulb, index) => {
          const dropOffset =
            index % 4 === 1 || index % 4 === 2 ? "mt-2 sm:mt-3" : "mt-0";
          const hideOnMobile = index % 2 === 1 ? "hidden sm:flex" : "flex";

          return (
            <div
              key={index}
              className={`${hideOnMobile} ${dropOffset} flex-col items-center`}
            >
              <span className="h-2 w-1.5 rounded-t-sm bg-[#1f2937]" />
              <motion.span
                className="h-3.5 w-2.5 rounded-full sm:h-4 sm:w-3"
                style={{
                  backgroundColor: bulb.color,
                  boxShadow: `0 0 12px 2px ${bulb.glow}, 0 0 24px 4px ${bulb.glow}`,
                }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        opacity: [0.45, 1, 0.6, 1, 0.45],
                        scale: [0.92, 1.08, 0.96, 1.05, 0.92],
                      }
                }
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: bulb.delay,
                  ease: "easeInOut",
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
