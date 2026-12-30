import {
  CandyBoardShape,
  CandyColor,
  CandyDifficulty,
  CandyGoal,
  CandyLevelConfig,
  CandyProgress,
  CandyStageTheme,
} from './types';

export const CANDY_STORAGE_KEY = 'picture_perfect_candy_pop_v1';
export const TOTAL_CANDY_LEVELS = 50;

export const ALL_CANDY_COLORS: CandyColor[] = [
  'red',
  'orange',
  'yellow',
  'green',
  'blue',
  'purple',
];

export const CANDY_COLOR_NAMES: Record<CandyColor, string> = {
  red: 'Red Bean',
  orange: 'Orange Drop',
  yellow: 'Lemon Drop',
  green: 'Green Pillow',
  blue: 'Blue Sphere',
  purple: 'Purple Cluster',
};

export const CANDY_COLOR_HEX: Record<CandyColor, string> = {
  red: '#EE1C25',
  orange: '#F97316',
  yellow: '#EAB308',
  green: '#24B418',
  blue: '#1D84F5',
  purple: '#A826EE',
};

export const DEFAULT_CANDY_PROGRESS: CandyProgress = {
  completedLevels: {},
  currentLevelId: 1,
  hammers: 3,
  shuffles: 3,
  colorBombs: 2,
  coconutWheels: 2,
};

export function loadCandyProgress(): CandyProgress {
  try {
    const raw = localStorage.getItem(CANDY_STORAGE_KEY);
    if (!raw) return DEFAULT_CANDY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<CandyProgress>;
    return {
      ...DEFAULT_CANDY_PROGRESS,
      ...parsed,
      completedLevels: parsed.completedLevels ?? {},
      currentLevelId:
        typeof parsed.currentLevelId === 'number'
          ? Math.max(1, Math.min(TOTAL_CANDY_LEVELS, parsed.currentLevelId))
          : 1,
      hammers: typeof parsed.hammers === 'number' ? Math.max(0, parsed.hammers) : 3,
      shuffles: typeof parsed.shuffles === 'number' ? Math.max(0, parsed.shuffles) : 3,
      colorBombs: typeof parsed.colorBombs === 'number' ? Math.max(0, parsed.colorBombs) : 2,
      coconutWheels:
        typeof parsed.coconutWheels === 'number' ? Math.max(0, parsed.coconutWheels) : 2,
    };
  } catch {
    return DEFAULT_CANDY_PROGRESS;
  }
}

export function saveCandyProgress(progress: CandyProgress): void {
  try {
    localStorage.setItem(CANDY_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function getHighestUnlockedCandyLevel(
  completedLevels: CandyProgress['completedLevels']
): number {
  let highest = 1;
  for (let id = 1; id <= TOTAL_CANDY_LEVELS; id++) {
    if (id === 1 || completedLevels[id - 1] || completedLevels[id]) {
      highest = id;
    }
  }
  return highest;
}

export function isCandyLevelUnlocked(
  levelId: number,
  completedLevels: CandyProgress['completedLevels']
): boolean {
  if (levelId <= 1) return true;
  return Boolean(completedLevels[levelId - 1]) || Boolean(completedLevels[levelId]);
}

function posKey(r: number, c: number): string {
  return `${r},${c}`;
}

export interface CandyStageMeta {
  number: number;
  name: string;
  rangeLabel: string;
  theme: Exclude<CandyStageTheme, 'hard-plum'>;
  accentHex: string;
}

export const CANDY_STAGES: CandyStageMeta[] = [
  { number: 1, name: 'Sugar Meadow', rangeLabel: 'Levels 1–10', theme: 'meadow', accentHex: '#22C55E' },
  { number: 2, name: 'Rainbow Swirl', rangeLabel: 'Levels 11–20', theme: 'swirl', accentHex: '#F97316' },
  { number: 3, name: 'Berry Twilight', rangeLabel: 'Levels 21–35', theme: 'twilight', accentHex: '#A855F7' },
  { number: 4, name: 'Royal Gala', rangeLabel: 'Levels 36–50', theme: 'gala', accentHex: '#E11D48' },
];

function getStageForLevel(id: number): CandyStageMeta {
  if (id <= 10) return CANDY_STAGES[0];
  if (id <= 20) return CANDY_STAGES[1];
  if (id <= 35) return CANDY_STAGES[2];
  return CANDY_STAGES[3];
}

function makeBlockedShape(shape: CandyBoardShape, size: number): string[] {
  const last = size - 1;
  if (shape === 'corners') {
    return [posKey(0, 0), posKey(0, last), posKey(last, 0), posKey(last, last)];
  }
  if (shape === 'hourglass') {
    // Pinched waist silhouette inspired by image_bee429e6.png
    return [
      posKey(0, 0),
      posKey(0, last),
      posKey(3, 0),
      posKey(4, 0),
      posKey(3, last),
      posKey(4, last),
      posKey(last, 0),
      posKey(last, last),
    ];
  }
  if (shape === 'stepped') {
    // Diagonal stepped corners inspired by image_d2686d63.png
    return [
      posKey(0, 0),
      posKey(0, 1),
      posKey(1, 0),
      posKey(last, last),
      posKey(last, last - 1),
      posKey(last - 1, last),
    ];
  }
  if (shape === 'diamond') {
    return [
      posKey(0, 0),
      posKey(0, 1),
      posKey(1, 0),
      posKey(0, last - 1),
      posKey(0, last),
      posKey(1, last),
      posKey(last - 1, 0),
      posKey(last, 0),
      posKey(last, 1),
      posKey(last - 1, last),
      posKey(last, last - 1),
      posKey(last, last),
    ];
  }
  return [];
}

function makeFrostingPattern(
  pattern:
    | 'center4'
    | 'centerRing'
    | 'bottomTwoRows'
    | 'checkerCenter'
    | 'cross'
    | 'doubleCore'
    | 'iceBorder',
  rows: number,
  cols: number,
  blockedSet: Set<string>
): Record<string, number> {
  const map: Record<string, number> = {};
  const setCell = (r: number, c: number, layers: number) => {
    const k = posKey(r, c);
    if (r >= 0 && r < rows && c >= 0 && c < cols && !blockedSet.has(k)) {
      map[k] = layers;
    }
  };

  if (pattern === 'center4') {
    for (let r = 3; r <= 4; r++) {
      for (let c = 3; c <= 4; c++) setCell(r, c, 1);
    }
  } else if (pattern === 'centerRing') {
    for (let r = 2; r <= 5; r++) {
      for (let c = 2; c <= 5; c++) {
        if (r === 2 || r === 5 || c === 2 || c === 5) setCell(r, c, 1);
      }
    }
  } else if (pattern === 'bottomTwoRows') {
    for (let r = rows - 2; r < rows; r++) {
      for (let c = 1; c < cols - 1; c++) {
        setCell(r, c, r === rows - 1 ? 2 : 1);
      }
    }
  } else if (pattern === 'checkerCenter') {
    for (let r = 1; r < rows - 1; r++) {
      for (let c = 1; c < cols - 1; c++) {
        if ((r + c) % 2 === 0) setCell(r, c, 1);
      }
    }
  } else if (pattern === 'cross') {
    for (let i = 1; i < rows - 1; i++) {
      setCell(3, i, 1);
      setCell(4, i, 1);
      setCell(i, 3, 1);
      setCell(i, 4, 1);
    }
    setCell(3, 3, 2);
    setCell(3, 4, 2);
    setCell(4, 3, 2);
    setCell(4, 4, 2);
  } else if (pattern === 'doubleCore') {
    for (let r = 2; r <= 5; r++) {
      for (let c = 2; c <= 5; c++) {
        const isInner = r >= 3 && r <= 4 && c >= 3 && c <= 4;
        setCell(r, c, isInner ? 2 : 1);
      }
    }
  } else if (pattern === 'iceBorder') {
    // Hard level perimeter ice fortress inspired by image_f5fa9d20.png
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const isEdge = r === 0 || r === rows - 1 || c === 0 || c === cols - 1;
        if (isEdge) {
          setCell(r, c, r === 0 || r === rows - 1 ? 2 : 1);
        }
      }
    }
  }

  return map;
}

function makeLicoriceLocks(
  pattern: 'corners' | 'innerRing' | 'diamond' | 'cross',
  blockedSet: Set<string>
): string[] {
  const candidates: Array<[number, number]> =
    pattern === 'corners'
      ? [
          [0, 0],
          [0, 7],
          [7, 0],
          [7, 7],
        ]
      : pattern === 'innerRing'
      ? [
          [2, 2],
          [2, 5],
          [5, 2],
          [5, 5],
          [3, 3],
          [4, 4],
        ]
      : pattern === 'diamond'
      ? [
          [2, 3],
          [2, 4],
          [3, 2],
          [4, 2],
          [3, 5],
          [4, 5],
          [5, 3],
          [5, 4],
        ]
      : [
          [3, 2],
          [3, 5],
          [4, 2],
          [4, 5],
          [2, 3],
          [5, 4],
        ];

  return candidates
    .map(([r, c]) => posKey(r, c))
    .filter((k) => !blockedSet.has(k));
}

const LEVEL_TITLES = [
  'Sugar Meadow',
  'Jellybean Lane',
  'Lemonade Drop',
  'Frosted Garden',
  'Licorice Citadel',
  'Berry Cascade',
  'Mint Pillow',
  'Glazed Courtyard',
  'Gumdrop Bridge',
  'Midnight Fortress',
  'Rainbow Swirl',
  'Citrus Arcade',
  'Sherbet Terrace',
  'Honeycomb Plaza',
  'Crimson Vault',
  'Velvet Truffle',
  'Twirl Pavilion',
  'Frosting Falls',
  'Starlight Sundae',
  'Plum Citadel',
];

function buildCandyLevel(id: number): CandyLevelConfig {
  const rows = 8;
  const cols = 8;
  const stage = getStageForLevel(id);
  const difficulty: CandyDifficulty = id % 5 === 0 ? 'hard' : 'normal';
  const stageTheme: CandyStageTheme = difficulty === 'hard' ? 'hard-plum' : stage.theme;

  // Start friendly with 5 colors on Levels 1–6, then all 6 iconic colors!
  const colorCount = id <= 6 ? 5 : 6;
  const colors = ALL_CANDY_COLORS.slice(0, colorCount);

  // Diverse stage shapes across the 50 levels
  const boardShape: CandyBoardShape =
    difficulty === 'hard'
      ? 'ice-fortress'
      : id <= 2
      ? 'full'
      : id % 7 === 3
      ? 'hourglass'
      : id % 7 === 6
      ? 'stepped'
      : id % 7 === 4
      ? 'diamond'
      : id % 3 === 2
      ? 'corners'
      : 'full';

  const blocked = makeBlockedShape(boardShape, rows);
  const blockedSet = new Set(blocked);

  let frosting: Record<string, number> = {};
  let locks: string[] = [];
  let goals: CandyGoal[] = [];
  let moves = 20;
  let subtitle = 'Match 3 or more candies to score!';

  // Hand-tuned Levels 1–5 including Level 5's dramatic Hard Level showcase!
  if (id === 1) {
    moves = 16;
    goals = [{ type: 'score', target: 1200 }];
    subtitle = 'Swap adjacent candies to match 3 or more and hit 1,200 points!';
  } else if (id === 2) {
    moves = 18;
    goals = [
      { type: 'collect', color: 'red', target: 14 },
      { type: 'collect', color: 'yellow', target: 14 },
    ];
    subtitle = 'Collect Red Beans & Lemon Drops! Match 4 for Striped Candies.';
  } else if (id === 3) {
    moves = 18;
    frosting = makeFrostingPattern('center4', rows, cols, blockedSet);
    goals = [{ type: 'frosting', target: Object.keys(frosting).length }];
    subtitle = 'Hourglass stage! Break all frosted squares before moves run out.';
  } else if (id === 4) {
    moves = 20;
    goals = [
      { type: 'collect', color: 'blue', target: 18 },
      { type: 'collect', color: 'green', target: 18 },
    ];
    subtitle = 'Diamond stage! Match 2×2 for a Candy Fish or 5 for a Color Bomb.';
  } else if (id === 5) {
    moves = 24;
    frosting = makeFrostingPattern('iceBorder', rows, cols, blockedSet);
    locks = makeLicoriceLocks('diamond', blockedSet);
    goals = [{ type: 'frosting', target: Object.keys(frosting).length }];
    subtitle = 'HARD LEVEL! Shatter the Licorice Cages and clear the Ice Border!';
  } else if (difficulty === 'hard') {
    // Signature Hard Levels every 5th level with Ice Border + Licorice Cages
    const tier = Math.floor(id / 5);
    frosting = makeFrostingPattern(
      tier % 2 === 0 ? 'iceBorder' : 'doubleCore',
      rows,
      cols,
      blockedSet
    );
    locks = makeLicoriceLocks(
      tier % 3 === 0 ? 'innerRing' : tier % 3 === 1 ? 'diamond' : 'cross',
      blockedSet
    );
    const frostCount = Object.keys(frosting).length;
    const c1 = colors[id % colors.length];
    const orderQty = Math.min(34, 18 + tier * 2);
    moves = Math.min(30, 22 + Math.floor(tier / 2) + (frostCount > 20 ? 3 : 0));
    goals = [
      { type: 'frosting', target: frostCount },
      { type: 'collect', color: c1, target: orderQty },
    ];
    subtitle = 'HARD LEVEL! Break the Licorice Cages, clear Ice, and fill the order!';
  } else {
    const mode = id % 4;
    const tier = Math.floor((id - 1) / 5);

    if (mode === 1) {
      const target = 2500 + tier * 650 + (id % 5) * 180;
      moves = Math.max(16, 22 - Math.floor(tier / 3));
      goals = [{ type: 'score', target }];
      subtitle = `${stage.name}: Score ${target.toLocaleString()} points with chain combos!`;
    } else if (mode === 2) {
      const c1 = colors[id % colors.length];
      const c2 = colors[(id + 2) % colors.length];
      const qty = Math.min(34, 18 + tier * 2);
      moves = Math.min(28, 21 + Math.floor(tier / 2));
      if (id >= 18 && id % 8 === 2) {
        const c3 = colors[(id + 4) % colors.length];
        const qty3 = Math.max(14, qty - 4);
        goals = [
          { type: 'collect', color: c1, target: qty3 },
          { type: 'collect', color: c2, target: qty3 },
          { type: 'collect', color: c3, target: qty3 },
        ];
        subtitle = 'Triple candy order — unleash Color Bombs to clear fast!';
      } else {
        goals = [
          { type: 'collect', color: c1, target: qty },
          { type: 'collect', color: c2, target: qty },
        ];
        subtitle = `Fill both ${stage.name} candy orders before moves run out!`;
      }
    } else if (mode === 3) {
      const patterns: Array<'centerRing' | 'bottomTwoRows' | 'checkerCenter' | 'cross' | 'doubleCore'> = [
        'centerRing',
        'bottomTwoRows',
        'checkerCenter',
        'cross',
        'doubleCore',
      ];
      const chosenPattern = patterns[tier % patterns.length];
      frosting = makeFrostingPattern(chosenPattern, rows, cols, blockedSet);
      if (id >= 12) {
        locks = makeLicoriceLocks('corners', blockedSet);
      }
      const count = Object.keys(frosting).length;
      moves = Math.min(30, 21 + Math.ceil(count / 4));
      goals = [{ type: 'frosting', target: count }];
      subtitle = 'Double-frosted ice takes two matches to clear completely!';
    } else {
      frosting = makeFrostingPattern(
        tier % 2 === 0 ? 'center4' : 'bottomTwoRows',
        rows,
        cols,
        blockedSet
      );
      if (id >= 16) {
        locks = makeLicoriceLocks('cross', blockedSet);
      }
      const c1 = colors[(id + 1) % colors.length];
      const qty = Math.min(30, 16 + tier * 2);
      moves = Math.min(30, 23 + Math.floor(tier / 2));
      goals = [
        { type: 'frosting', target: Object.keys(frosting).length },
        { type: 'collect', color: c1, target: qty },
      ];
      subtitle = 'Clear all Ice tiles AND complete the candy order!';
    }
  }

  const baseStar1 =
    goals[0]?.type === 'score' ? goals[0].target : Math.max(1200, moves * 90 + id * 60);
  const starThresholds: [number, number, number] = [
    baseStar1,
    Math.round(baseStar1 * 1.55),
    Math.round(baseStar1 * 2.25),
  ];

  const titleBase = LEVEL_TITLES[(id - 1) % LEVEL_TITLES.length];
  const rewardCoins = 25 + Math.min(50, Math.floor(id / 2) * 3) + (difficulty === 'hard' ? 20 : 0);

  return {
    id,
    title: titleBase,
    subtitle,
    stageNumber: stage.number,
    stageName: stage.name,
    stageTheme,
    difficulty,
    boardShape,
    rows,
    cols,
    colors,
    moves,
    goals,
    starThresholds,
    rewardCoins,
    blocked,
    frosting,
    locks,
  };
}

export const CANDY_LEVELS: CandyLevelConfig[] = Array.from(
  { length: TOTAL_CANDY_LEVELS },
  (_, idx) => buildCandyLevel(idx + 1)
);

export function getCandyLevelById(id: number): CandyLevelConfig {
  return CANDY_LEVELS.find((l) => l.id === id) ?? CANDY_LEVELS[0];
}
