export type ScenarioTheme = 'rocket' | 'architect' | 'cafe' | 'potion';

export type RowId =
  // Rocket scenario
  | 'color'
  | 'astronaut'
  | 'destination'
  | 'duration'
  // Architect scenario
  | 'person'
  | 'expression'
  | 'experience'
  | 'building'
  | 'problem'
  // Cafe scenario
  | 'barista'
  | 'apron'
  | 'drink'
  | 'pastry'
  // Potion scenario
  | 'alchemist'
  | 'flask'
  | 'ingredient'
  | 'effect';

export type ColorId = 'white' | 'red' | 'blue' | 'purple' | 'yellow' | 'green';

export type AstronautId =
  | 'maya'
  | 'sophia'
  | 'chloe'
  | 'emma'
  | 'leo'
  | 'noah'
  | 'zara';

export type DestinationId = 'vera' | 'cindral' | 'rosalia' | 'pyros' | 'solis';

export type DurationId = '1d' | '2d' | '3d' | '4d' | '5d' | '6d' | '9d' | '12d';

// Architect scenario items
export type ArchitectPersonId = 'marco' | 'haruto' | 'elena' | 'mei' | 'owen' | 'kai';
export type ExpressionId = 'happy' | 'confused' | 'bored' | 'focused' | 'excited';
export type ExperienceId = 'intern' | 'junior' | 'mid' | 'senior' | 'master';
export type BuildingId = 'school' | 'hospital' | 'museum' | 'tower' | 'library';
export type ProblemId = 'crack' | 'budget' | 'approval' | 'weather';

// Cafe scenario items
export type BaristaId = 'claire' | 'mateo' | 'hana' | 'devon';
export type DrinkId = 'espresso' | 'matcha' | 'latte' | 'mocha';
export type PastryId = 'croissant' | 'donut' | 'muffin' | 'tart';

// Potion scenario items
export type AlchemistId = 'rowan' | 'lyra' | 'bram' | 'ivy' | 'orion';
export type IngredientId = 'feather' | 'mushroom' | 'crystal' | 'herb' | 'starlight';
export type EffectId = 'flight' | 'heal' | 'invis' | 'luck' | 'glow';

export type CellValue =
  | ColorId
  | AstronautId
  | DestinationId
  | DurationId
  | ArchitectPersonId
  | ExpressionId
  | ExperienceId
  | BuildingId
  | ProblemId
  | BaristaId
  | DrinkId
  | PastryId
  | AlchemistId
  | IngredientId
  | EffectId;

/** Single-object cell or diagonally split 2-object duo cell */
export type CellSolution = CellValue | [CellValue, CellValue];

export type CellKey = `${RowId}:${number}`;

export type GameState =
  | 'TITLE_MENU'
  | 'PLAYING'
  | 'LEVEL_COMPLETE'
  | 'OUT_OF_HEARTS';

export type ClueToken =
  | { type: 'text'; value: string }
  | { type: 'item'; row: RowId; id: CellValue; label?: string }
  | { type: 'column'; colIndex: number; label: string };

export interface ClueDefinition {
  id: string;
  tokens: ClueToken[];
  /** Optional cells this clue directly helps deduce (used for Smart Hint spotlighting & auto-check) */
  helpsCells?: CellKey[];
  /** Optional specific item placements that satisfy this clue (ideal for 1-half split-square clues) */
  helpsItems?: Array<{ key: CellKey; value: CellValue }>;
}

export interface PuzzleLevel {
  id: number;
  theme: ScenarioTheme;
  themeLabel: string;
  title: string;
  subtitle: string;
  difficulty: 'Warmup' | 'Standard' | 'Tricky' | 'Hard';
  isHardLevel?: boolean;
  columnNames: string[];
  rows: RowId[];
  /** Available choices in the picker tray for each row */
  options: Partial<Record<RowId, CellValue[]>>;
  /** Exact solution for every cell: single CellValue or [CellValue, CellValue] for diagonally split 2-object cells */
  solution: Partial<Record<RowId, CellSolution[]>>;
  /** Cells already fully revealed at start */
  initialRevealed: CellKey[];
  /** Cells locked behind a padlock countdown (number of correct placements required to unlock) */
  locks: Partial<Record<CellKey, number>>;
  /** Maximum hearts for this level */
  maxHearts: number;
  /** Reward coins for completing this level */
  rewardCoins: number;
  /** List of clues shown on the wooden clue board */
  clues: ClueDefinition[];
}

export interface LevelSaveState {
  /** Placed items per cell (1 item for single cells; up to 2 items for diagonally split duo cells) */
  revealedItems: Partial<Record<CellKey, CellValue[]>>;
  checkedClues: string[];
  eliminated: Partial<Record<CellKey, CellValue[]>>;
  hearts: number;
  correctPlacements: number;
  unlockedOverrides: CellKey[];
  mistakes: number;
}

export function getSolutionValues(sol: CellSolution | undefined): CellValue[] {
  if (!sol) return [];
  return Array.isArray(sol) ? sol : [sol];
}

export function isSplitSolution(sol: CellSolution | undefined): sol is [CellValue, CellValue] {
  return Array.isArray(sol);
}

export interface PlayerProgress {
  coins: number;
  freeHints: number;
  erasers: number;
  completedLevels: Record<number, { bestHearts: number; maxHearts: number }>;
  currentLevelId: number;
  soundEnabled: boolean;
  levelSaves: Record<number, LevelSaveState>;
}

export function makeCellKey(row: RowId, col: number): CellKey {
  return `${row}:${col}`;
}

export function parseCellKey(key: CellKey): { row: RowId; col: number } {
  const [row, colStr] = key.split(':');
  return { row: row as RowId, col: Number(colStr) };
}
