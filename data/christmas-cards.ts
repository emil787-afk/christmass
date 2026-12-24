import {
  ChristmasCardTheme,
  Difficulty,
  DifficultyConfig,
} from "@/types/christmas-game";

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  easy: {
    id: "easy",
    label: "Easy",
    pairs: 6,
    cols: 4,
    rows: 3,
    description: "4 × 3 grid • 6 pairs",
  },
  medium: {
    id: "medium",
    label: "Medium",
    pairs: 8,
    cols: 4,
    rows: 4,
    description: "4 × 4 grid • 8 pairs",
  },
  hard: {
    id: "hard",
    label: "Hard",
    pairs: 12,
    cols: 6,
    rows: 4,
    description: "6 × 4 grid • 12 pairs",
  },
};

export const CHRISTMAS_CARD_THEMES: ChristmasCardTheme[] = [
  {
    id: "tree",
    label: "Christmas Tree",
    accentColor: "#2FB37E",
    bgGradient: "from-[#0e3929] to-[#081f1a]",
  },
  {
    id: "santa",
    label: "Santa Claus",
    accentColor: "#E14B5A",
    bgGradient: "from-[#41121e] to-[#1e0c16]",
  },
  {
    id: "snowman",
    label: "Snowman",
    accentColor: "#93C5FD",
    bgGradient: "from-[#132c4c] to-[#09182b]",
  },
  {
    id: "reindeer",
    label: "Reindeer",
    accentColor: "#E7C778",
    bgGradient: "from-[#3a2614] to-[#1a1312]",
  },
  {
    id: "gift",
    label: "Christmas Gift",
    accentColor: "#F472B6",
    bgGradient: "from-[#3e1424] to-[#1b0c18]",
  },
  {
    id: "gingerbread",
    label: "Gingerbread Man",
    accentColor: "#F59E0B",
    bgGradient: "from-[#3d2312] to-[#1c110d]",
  },
  {
    id: "bell",
    label: "Christmas Bell",
    accentColor: "#E7C778",
    bgGradient: "from-[#332911] to-[#161515]",
  },
  {
    id: "candy-cane",
    label: "Candy Cane",
    accentColor: "#FB7185",
    bgGradient: "from-[#3c1420] to-[#170f1b]",
  },
  {
    id: "snowflake",
    label: "Snowflake",
    accentColor: "#BAE6FD",
    bgGradient: "from-[#0f2b46] to-[#071526]",
  },
  {
    id: "stocking",
    label: "Christmas Stocking",
    accentColor: "#B42332",
    bgGradient: "from-[#38141c] to-[#141724]",
  },
  {
    id: "star",
    label: "Golden Star",
    accentColor: "#FDE047",
    bgGradient: "from-[#2f2812] to-[#121626]",
  },
  {
    id: "wreath",
    label: "Christmas Wreath",
    accentColor: "#34D399",
    bgGradient: "from-[#103828] to-[#091c1b]",
  },
];

export const THEME_BY_ID = Object.fromEntries(
  CHRISTMAS_CARD_THEMES.map((t) => [t.id, t])
) as Record<ChristmasCardTheme["id"], ChristmasCardTheme>;
