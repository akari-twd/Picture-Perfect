import { CandyColor, CandyGoal, CandyLevelConfig, CandyProgress } from './types';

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
  red: 'Ruby Heart',
  orange: 'Citrus Drop',
  yellow: 'Lemon Star',
  green: 'Mint Cushion',
  blue: 'Berry Orb',
  purple: 'Grape Gem',
};

export const CANDY_COLOR_HEX: Record<CandyColor, string> = {
  red: '#E11D48',
  orange: '#F97316',
  yellow: '#EAB308',
  green: '#16A34A',
  blue: '#2563EB',
  purple: '#9333EA',
};

export const DEFAULT_CANDY_PROGRESS: CandyProgress = {
  completedLevels: {},
  currentLevelId: 1,
  hammers: 3,
  shuffles: 3,
  colorBombs: 2,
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

function makeCornerCutouts(size: number): string[] {
  const last = size - 1;
  return [posKey(0, 0), posKey(0, last), posKey(last, 0), posKey(last, last)];
}

function makeFrostingPattern(
  pattern: 'center4' | 'centerRing' | 'bottomTwoRows' | 'checkerCenter' | 'cross' | 'doubleCore',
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
  }

  return map;
}

const LEVEL_TITLES = [
  'Sugar Meadow',
  'Strawberry Swirl',
  'Lemonade Pop',
  'Frosted Garden',
  'Tangerine Twist',
  'Berry Cascade',
  'Mint Macaron',
  'Glazed Courtyard',
  'Gumdrop Bridge',
  'Royal Confection',
  'Caramel Crossing',
  'Sherbet Terrace',
  'Honeycomb Plaza',
  'Crystal Parfait',
  'Rainbow Bakery',
  'Velvet Truffle',
  'Apricot Arcade',
  'Frosting Falls',
  'Starlight Sundae',
  'Grand Sugar Gala',
];

function buildCandyLevel(id: number): CandyLevelConfig {
  const rows = 8;
  const cols = 8;
  // Start friendly with 5 candy colors on Levels 1–6 so combos come fast, then 6 colors!
  const colorCount = id <= 6 ? 5 : 6;
  const colors = ALL_CANDY_COLORS.slice(0, colorCount);

  const hasCutouts = id >= 5 && id % 3 === 2;
  const blocked = hasCutouts ? makeCornerCutouts(rows) : [];
  const blockedSet = new Set(blocked);

  let frosting: Record<string, number> = {};
  let goals: CandyGoal[] = [];
  let moves = 20;
  let subtitle = 'Match 3 or more candies to score!';

  // Hand-tuned first 6 levels for an unforgettable Candy Crush onboarding curve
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
    subtitle = 'Collect Ruby Hearts and Lemon Stars! Match 4 for Striped Candies.';
  } else if (id === 3) {
    moves = 18;
    frosting = makeFrostingPattern('center4', rows, cols, blockedSet);
    goals = [{ type: 'frosting', target: Object.keys(frosting).length }];
    subtitle = 'Match candies on top of frosted squares to melt every tile!';
  } else if (id === 4) {
    moves = 20;
    goals = [
      { type: 'collect', color: 'blue', target: 18 },
      { type: 'collect', color: 'green', target: 18 },
    ];
    subtitle = 'Match 5 in a line to create a Color Bomb!';
  } else if (id === 5) {
    moves = 22;
    frosting = makeFrostingPattern('centerRing', rows, cols, blockedSet);
    goals = [{ type: 'frosting', target: Object.keys(frosting).length }];
    subtitle = 'Shaped board! Break all 12 frosted ring tiles before moves run out.';
  } else if (id === 6) {
    moves = 22;
    goals = [
      { type: 'collect', color: 'orange', target: 20 },
      { type: 'collect', color: 'red', target: 20 },
    ];
    subtitle = 'Combine Striped + Wrapped candies for a massive cross blast!';
  } else {
    // Rich rotating variety across levels 7–50
    const mode = id % 4;
    const tier = Math.floor((id - 1) / 5);

    if (mode === 1) {
      // Score challenge
      const target = 2400 + tier * 650 + (id % 5) * 180;
      moves = Math.max(16, 22 - Math.floor(tier / 3));
      goals = [{ type: 'score', target }];
      subtitle = `Score ${target.toLocaleString()} points with chain combos!`;
    } else if (mode === 2) {
      // Collect 2 or 3 candy orders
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
        subtitle = 'Fill both candy orders before running out of moves!';
      }
    } else if (mode === 3) {
      // Frosting / Jelly clear
      const patterns: Array<'centerRing' | 'bottomTwoRows' | 'checkerCenter' | 'cross' | 'doubleCore'> = [
        'centerRing',
        'bottomTwoRows',
        'checkerCenter',
        'cross',
        'doubleCore',
      ];
      const chosenPattern = patterns[tier % patterns.length];
      frosting = makeFrostingPattern(chosenPattern, rows, cols, blockedSet);
      const count = Object.keys(frosting).length;
      moves = Math.min(30, 21 + Math.ceil(count / 4));
      goals = [{ type: 'frosting', target: count }];
      subtitle = 'Double-frosted tiles take two matches to clear completely!';
    } else {
      // Hybrid: Frosting + Candy order
      frosting = makeFrostingPattern(
        tier % 2 === 0 ? 'center4' : 'bottomTwoRows',
        rows,
        cols,
        blockedSet
      );
      const c1 = colors[(id + 1) % colors.length];
      const qty = Math.min(30, 16 + tier * 2);
      moves = Math.min(30, 23 + Math.floor(tier / 2));
      goals = [
        { type: 'frosting', target: Object.keys(frosting).length },
        { type: 'collect', color: c1, target: qty },
      ];
      subtitle = 'Melt all frosting AND finish the candy order!';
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
  const rewardCoins = 25 + Math.min(50, Math.floor(id / 2) * 3);

  return {
    id,
    title: titleBase,
    subtitle,
    rows,
    cols,
    colors,
    moves,
    goals,
    starThresholds,
    rewardCoins,
    blocked,
    frosting,
  };
}

export const CANDY_LEVELS: CandyLevelConfig[] = Array.from(
  { length: TOTAL_CANDY_LEVELS },
  (_, idx) => buildCandyLevel(idx + 1)
);

export function getCandyLevelById(id: number): CandyLevelConfig {
  return CANDY_LEVELS.find((l) => l.id === id) ?? CANDY_LEVELS[0];
}
