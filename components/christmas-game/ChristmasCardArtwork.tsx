"use client";

import { ChristmasThemeId } from "@/types/christmas-game";

interface ArtworkProps {
  themeId: ChristmasThemeId;
  className?: string;
}

export function ChristmasCardArtwork({
  themeId,
  className = "h-12 w-12 sm:h-16 sm:w-16",
}: ArtworkProps) {
  switch (themeId) {
    case "tree":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="32,6 34.5,12 41,12 36,16 38,22 32,18 26,22 28,16 23,12 29.5,12" fill="#E7C778" />
          <polygon points="32,18 18,36 46,36" fill="#1b6b4c" />
          <polygon points="32,27 14,48 50,48" fill="#124B36" />
          <rect x="28" y="48" width="8" height="10" rx="2" fill="#6b3e26" />
          <circle cx="29" cy="30" r="2.3" fill="#B42332" />
          <circle cx="37" cy="34" r="2.3" fill="#E7C778" />
          <circle cx="24" cy="43" r="2.3" fill="#FFF4DE" />
          <circle cx="38" cy="43" r="2.3" fill="#B42332" />
        </svg>
      );

    case "santa":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Hat */}
          <path d="M18 26 C20 12, 42 10, 48 22 L46 26 Z" fill="#B42332" />
          <circle cx="49" cy="21" r="4.5" fill="#FFFFFF" />
          <rect x="16" y="23" width="32" height="6" rx="3" fill="#FFFFFF" />
          {/* Face */}
          <circle cx="32" cy="35" r="12" fill="#fbd3b6" />
          <circle cx="27.5" cy="33" r="1.8" fill="#1f2937" />
          <circle cx="36.5" cy="33" r="1.8" fill="#1f2937" />
          <circle cx="32" cy="37" r="2.5" fill="#e06d70" />
          {/* Beard */}
          <path d="M19 36 C19 52, 45 52, 45 36 C41 40, 23 40, 19 36 Z" fill="#FFFFFF" />
          <path d="M25 40 Q32 45 39 40" fill="none" stroke="#e5e7eb" strokeWidth="1.5" />
        </svg>
      );

    case "snowman":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Hat */}
          <rect x="23" y="8" width="18" height="10" rx="2" fill="#1e293b" />
          <rect x="18" y="16" width="28" height="3.5" rx="1.5" fill="#B42332" />
          {/* Head & Body */}
          <circle cx="32" cy="27" r="9.5" fill="#FFFFFF" />
          <circle cx="32" cy="45" r="13.5" fill="#FFF4DE" />
          {/* Scarf */}
          <rect x="22" y="34" width="20" height="4.5" rx="2" fill="#B42332" />
          <rect x="35" y="37" width="4.5" height="9" rx="2" fill="#B42332" />
          {/* Eyes & Carrot Nose */}
          <circle cx="28.5" cy="25" r="1.5" fill="#071526" />
          <circle cx="35.5" cy="25" r="1.5" fill="#071526" />
          <polygon points="32,27 40,28.5 32,30" fill="#f97316" />
          {/* Buttons */}
          <circle cx="32" cy="44" r="1.6" fill="#071526" />
          <circle cx="32" cy="50" r="1.6" fill="#071526" />
        </svg>
      );

    case "reindeer":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Antlers */}
          <path d="M24 22 L17 10 M20 15 L14 14 M22 18 L25 11" stroke="#E7C778" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M40 22 L47 10 M44 15 L50 14 M42 18 L39 11" stroke="#E7C778" strokeWidth="2.8" strokeLinecap="round" />
          {/* Ears */}
          <ellipse cx="18" cy="26" rx="5" ry="3" transform="rotate(-20 18 26)" fill="#9a643b" />
          <ellipse cx="46" cy="26" rx="5" ry="3" transform="rotate(20 46 26)" fill="#9a643b" />
          {/* Head */}
          <ellipse cx="32" cy="36" rx="14" ry="15" fill="#a86f43" />
          <ellipse cx="32" cy="42" rx="9" ry="7" fill="#d9b38c" />
          {/* Eyes & Red Nose */}
          <circle cx="26.5" cy="32" r="2" fill="#071526" />
          <circle cx="37.5" cy="32" r="2" fill="#071526" />
          <circle cx="32" cy="40" r="4" fill="#B42332" />
          <circle cx="30.8" cy="38.8" r="1.1" fill="#FFF4DE" />
        </svg>
      );

    case "gift":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Ribbon bow */}
          <ellipse cx="25" cy="16" rx="7" ry="4.5" transform="rotate(-20 25 16)" fill="none" stroke="#E7C778" strokeWidth="3" />
          <ellipse cx="39" cy="16" rx="7" ry="4.5" transform="rotate(20 39 16)" fill="none" stroke="#E7C778" strokeWidth="3" />
          {/* Lid */}
          <rect x="12" y="20" width="40" height="8" rx="2.5" fill="#d12a3b" />
          {/* Box */}
          <rect x="15" y="28" width="34" height="26" rx="3" fill="#B42332" />
          {/* Ribbons */}
          <rect x="29" y="20" width="6" height="34" fill="#E7C778" />
          <rect x="15" y="38" width="34" height="5.5" fill="#E7C778" />
        </svg>
      );

    case "gingerbread":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="19" r="9.5" fill="#b46b35" />
          <path d="M16 32 C14 32, 14 38, 18 38 L24 38 L22 53 C22 56, 28 56, 29 52 L31 45 L33 45 L35 52 C36 56, 42 56, 42 53 L40 38 L46 38 C50 38, 50 32, 48 32 L38 30 L26 30 Z" fill="#b46b35" />
          {/* Icing */}
          <circle cx="28.5" cy="17.5" r="1.5" fill="#FFFFFF" />
          <circle cx="35.5" cy="17.5" r="1.5" fill="#FFFFFF" />
          <path d="M28 22 Q32 25.5 36 22" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="32" cy="35" r="2.2" fill="#B42332" />
          <circle cx="32" cy="41.5" r="2.2" fill="#1F8A5B" />
        </svg>
      );

    case "bell":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Holly accent */}
          <ellipse cx="26" cy="14" rx="6" ry="3" transform="rotate(-25 26 14)" fill="#1F8A5B" />
          <ellipse cx="38" cy="14" rx="6" ry="3" transform="rotate(25 38 14)" fill="#1F8A5B" />
          <circle cx="32" cy="15" r="3" fill="#B42332" />
          {/* Bell body */}
          <path d="M32 17 C22 17, 18 27, 16 39 L12 46 L52 46 L48 39 C46 27, 42 17, 32 17 Z" fill="#E7C778" />
          <path d="M24 23 C22 28, 21 34, 19 41" fill="none" stroke="#FFF4DE" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          {/* Clapper */}
          <circle cx="32" cy="49" r="4.5" fill="#b88d32" />
        </svg>
      );

    case "candy-cane":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M24 24 C24 13, 40 13, 40 24 L40 50"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M24 24 C24 13, 40 13, 40 24 L40 50"
            fill="none"
            stroke="#B42332"
            strokeWidth="9"
            strokeDasharray="6 7"
            strokeLinecap="butt"
          />
        </svg>
      );

    case "snowflake":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round">
            <line x1="32" y1="8" x2="32" y2="56" />
            <line x1="11" y1="20" x2="53" y2="44" />
            <line x1="53" y1="20" x2="11" y2="44" />
            <path d="M26 14 L32 20 L38 14" fill="none" />
            <path d="M26 50 L32 44 L38 50" fill="none" />
            <path d="M14 27 L21 25 L19 18" fill="none" />
            <path d="M45 46 L43 39 L50 37" fill="none" />
            <path d="M50 27 L43 25 L45 18" fill="none" />
            <path d="M19 46 L21 39 L14 37" fill="none" />
          </g>
          <circle cx="32" cy="32" r="4" fill="#FFFFFF" />
        </svg>
      );

    case "stocking":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M22 18 L40 18 L40 38 C40 46, 48 47, 48 52 C48 56, 38 56, 28 53 C22 51, 22 44, 22 38 Z" fill="#B42332" />
          <path d="M36 43 C42 44, 47 47, 48 52 C44 53, 39 50, 36 43 Z" fill="#E7C778" opacity="0.85" />
          <rect x="19" y="12" width="24" height="9" rx="4" fill="#FFF4DE" />
        </svg>
      );

    case "star":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="20" fill="#E7C778" opacity="0.18" />
          <polygon
            points="32,8 38.5,22.5 54,24 42,34.5 45.5,50 32,42 18.5,50 22,34.5 10,24 25.5,22.5"
            fill="#E7C778"
            stroke="#FFF4DE"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "wreath":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="33" r="16" fill="none" stroke="#166547" strokeWidth="10" />
          <circle cx="32" cy="33" r="16" fill="none" stroke="#2FB37E" strokeWidth="4" strokeDasharray="6 8" />
          {/* Berries */}
          <circle cx="20" cy="24" r="2.5" fill="#B42332" />
          <circle cx="44" cy="24" r="2.5" fill="#B42332" />
          <circle cx="22" cy="43" r="2.5" fill="#E7C778" />
          <circle cx="42" cy="43" r="2.5" fill="#E7C778" />
          {/* Top bow */}
          <ellipse cx="27" cy="17" rx="5.5" ry="3.5" transform="rotate(-18 27 17)" fill="#B42332" />
          <ellipse cx="37" cy="17" rx="5.5" ry="3.5" transform="rotate(18 37 17)" fill="#B42332" />
          <circle cx="32" cy="18" r="2.8" fill="#E7C778" />
        </svg>
      );
  }
}
