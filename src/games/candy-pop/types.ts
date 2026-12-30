export type CandyColor = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple';

export type CandySpecial =
  | 'none'
  | 'striped-h'
  | 'striped-v'
  | 'wrapped'
  | 'fish'
  | 'color-bomb'
  | 'coconut-wheel';

export type CandyDifficulty = 'normal' | 'hard';

export type CandyStageTheme = 'meadow' | 'swirl' | 'twilight' | 'gala' | 'hard-plum';

export type CandyBoardShape =
  | 'full'
  | 'corners'
  | 'hourglass'
  | 'stepped'
  | 'diamond'
  | 'ice-fortress';

export interface CandyTile {
  id: number;
  color: CandyColor;
  special: CandySpecial;
  /** Number of rows this tile dropped during the latest gravity step (for smooth drop animation) */
  dropRows?: number;
  /** True right after being created as a special candy */
  justCreated?: boolean;
  /** True after a Wrapped Candy's first 3×3 blast so it detonates a second time after gravity */
  wrappedFuse?: boolean;
}

export interface GridPos {
  row: number;
  col: number;
}

export type CandyGoal =
  | { type: 'score'; target: number }
  | { type: 'frosting'; target: number }
  | { type: 'collect'; color: CandyColor; target: number };

export interface CandyLevelConfig {
  id: number;
  title: string;
  subtitle: string;
  stageNumber: number;
  stageName: string;
  stageTheme: CandyStageTheme;
  difficulty: CandyDifficulty;
  boardShape: CandyBoardShape;
  rows: number;
  cols: number;
  colors: CandyColor[];
  moves: number;
  goals: CandyGoal[];
  starThresholds: [number, number, number];
  rewardCoins: number;
  /** Blocked hole coordinates ("row,col") that hold no candy */
  blocked: string[];
  /** Frosting / Ice layer map ("row,col" -> 1 or 2 layers) */
  frosting: Record<string, number>;
  /** Licorice cage lock coordinates ("row,col") that lock candies until matched or blasted */
  locks: string[];
}

export interface CandyLevelRecord {
  bestScore: number;
  bestStars: number;
}

export interface CandyProgress {
  completedLevels: Record<number, CandyLevelRecord>;
  currentLevelId: number;
  hammers: number;
  shuffles: number;
  colorBombs: number;
  coconutWheels?: number;
}

export type CandyBoosterType = 'hammer' | 'shuffle' | 'colorBomb' | 'coconutWheel';

export interface FloatingScore {
  id: number;
  row: number;
  col: number;
  text: string;
  accent?: string;
}

export interface LineBeam {
  id: number;
  orientation: 'h' | 'v';
  index: number;
  color: CandyColor;
}

export interface FishFlight {
  id: number;
  fromRow: number;
  fromCol: number;
  toRow: number;
  toCol: number;
  color: CandyColor;
  payload?: 'none' | 'striped' | 'wrapped';
}
