export type Difficulty = "easy" | "medium" | "hard";

export interface DifficultyConfig {
  id: Difficulty;
  label: string;
  pairs: number;
  cols: number;
  rows: number;
  description: string;
}

export type ChristmasThemeId =
  | "tree"
  | "santa"
  | "snowman"
  | "reindeer"
  | "gift"
  | "gingerbread"
  | "bell"
  | "candy-cane"
  | "snowflake"
  | "stocking"
  | "star"
  | "wreath";

export interface ChristmasCardTheme {
  id: ChristmasThemeId;
  label: string;
  accentColor: string;
  bgGradient: string;
}

export interface CardItem {
  uid: string;
  themeId: ChristmasThemeId;
  isFlipped: boolean;
  isMatched: boolean;
}

export type GameStatus = "intro" | "playing" | "paused" | "won";
