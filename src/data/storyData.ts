import { PuzzleLevel, ScenarioTheme } from '../types/game';

export interface StoryDialogueBeat {
  speaker: string;
  role: string;
  accentHex: string;
  text: string;
}

export interface StoryChapterPuzzle {
  prompt: string;
  memoryTitle: string;
  successNote: string;
  level: PuzzleLevel;
}

export interface StoryEndingChoice {
  id: 'gallery' | 'guardian' | 'voyage';
  title: string;
  subtitle: string;
  endingBadge: string;
  epilogue: string[];
  rewardMessage: string;
}

export interface StoryChapter {
  id: number;
  label: string;
  title: string;
  location: string;
  image: string;
  imageAlt: string;
  musicTheme: ScenarioTheme;
  wallpaperClass: string;
  beats: StoryDialogueBeat[];
  puzzle?: StoryChapterPuzzle;
  endingChoices?: StoryEndingChoice[];
}

export interface StoryProgress {
  highestChapter: number; // 1..6
  chapterStars: Record<number, number>; // chapterId -> best stars (1..3)
  unlockedEndings: Array<StoryEndingChoice['id']>;
  lastEndingId: StoryEndingChoice['id'] | null;
}

export const STORY_STORAGE_KEY = 'picture_perfect_story_v1';

export const DEFAULT_STORY_PROGRESS: StoryProgress = {
  highestChapter: 1,
  chapterStars: {},
  unlockedEndings: [],
  lastEndingId: null,
};

export function loadStoryProgress(): StoryProgress {
  try {
    const raw = localStorage.getItem(STORY_STORAGE_KEY);
    if (!raw) return DEFAULT_STORY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoryProgress>;
    return {
      highestChapter:
        typeof parsed.highestChapter === 'number' && parsed.highestChapter >= 1
          ? Math.min(6, parsed.highestChapter)
          : 1,
      chapterStars: parsed.chapterStars ?? {},
      unlockedEndings: Array.isArray(parsed.unlockedEndings) ? parsed.unlockedEndings : [],
      lastEndingId: parsed.lastEndingId ?? null,
    };
  } catch {
    return DEFAULT_STORY_PROGRESS;
  }
}

export function saveStoryProgress(progress: StoryProgress): void {
  try {
    localStorage.setItem(STORY_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

const STORY_LEVEL_1: PuzzleLevel = {
  id: 1,
  theme: 'drawer',
  themeLabel: 'Grandfather’s Studio',
  title: 'The Empty Golden Album',
  subtitle: 'Chapter 1 · Studio Workbench Investigation',
  difficulty: 'Warmup',
  columnNames: ['Workbench', 'Oak Desk', 'Photo Shelf'],
  rows: ['desk', 'drawerItem', 'deskGadget'],
  options: {
    desk: ['ivory', 'oak', 'walnut'],
    drawerItem: ['stamp', 'keys', 'notebook'],
    deskGadget: ['mug', 'lamp', 'clock'],
  },
  solution: {
    desk: ['oak', 'walnut', 'ivory'],
    drawerItem: ['keys', 'notebook', 'stamp'],
    deskGadget: ['lamp', 'clock', 'mug'],
  },
  initialRevealed: ['desk:0', 'drawerItem:2'],
  locks: { 'deskGadget:2': 4 },
  maxHearts: 3,
  rewardCoins: 60,
  clues: [
    {
      id: 'st1-c1',
      tokens: [
        { type: 'text', value: 'Mina’s ' },
        { type: 'item', row: 'deskGadget', id: 'lamp' },
        { type: 'text', value: ' shines over Grandfather’s ' },
        { type: 'item', row: 'desk', id: 'oak' },
        { type: 'text', value: ' studio bench.' },
      ],
      helpsCells: ['desk:0', 'deskGadget:0'],
    },
    {
      id: 'st1-c2',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'drawerItem', id: 'keys' },
        { type: 'text', value: ' beside the Golden Camera sit under the ' },
        { type: 'item', row: 'deskGadget', id: 'lamp' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['drawerItem:0', 'deskGadget:0'],
    },
    {
      id: 'st1-c3',
      tokens: [
        { type: 'text', value: 'Grandfather’s clue ' },
        { type: 'item', row: 'drawerItem', id: 'notebook' },
        { type: 'text', value: ' lies right between ' },
        { type: 'item', row: 'drawerItem', id: 'keys' },
        { type: 'text', value: ' and ' },
        { type: 'item', row: 'drawerItem', id: 'stamp' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['drawerItem:0', 'drawerItem:1', 'drawerItem:2'],
    },
    {
      id: 'st1-c4',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'desk', id: 'walnut' },
        { type: 'text', value: ' desk holds Grandfather’s ' },
        { type: 'item', row: 'drawerItem', id: 'notebook' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['desk:1', 'drawerItem:1'],
    },
    {
      id: 'st1-c5',
      tokens: [
        { type: 'text', value: 'The ticking ' },
        { type: 'item', row: 'deskGadget', id: 'clock' },
        { type: 'text', value: ' sits immediately right of the ' },
        { type: 'item', row: 'deskGadget', id: 'lamp' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['deskGadget:0', 'deskGadget:1'],
    },
  ],
};

const STORY_LEVEL_2: PuzzleLevel = {
  id: 2,
  theme: 'kiosk',
  themeLabel: 'Lantern Street Night Market',
  title: 'Whispers at the Night Kiosk',
  subtitle: 'Chapter 2 · Night Market Trail',
  difficulty: 'Standard',
  columnNames: ["Marco's Grill", 'Lantern Cart', 'Velvet Stand', 'Bakery Booth'],
  rows: ['kioskCanopy', 'kioskStick', 'kioskDrink', 'kioskZone'],
  options: {
    kioskCanopy: ['purple', 'blue', 'red', 'yellow'],
    kioskStick: ['corndog', 'bbqStick', 'waffleStick', 'yakitori'],
    kioskDrink: ['icedCoffee', 'mangoShake', 'lemonade', 'milkTea'],
    kioskZone: ['parkGate', 'boardwalkSpot', 'nightMarket', 'plazaSpot'],
  },
  solution: {
    kioskCanopy: ['red', 'yellow', 'purple', 'blue'],
    kioskStick: ['bbqStick', 'yakitori', 'waffleStick', 'corndog'],
    kioskDrink: ['lemonade', 'milkTea', 'mangoShake', 'icedCoffee'],
    kioskZone: ['nightMarket', 'plazaSpot', 'parkGate', 'boardwalkSpot'],
  },
  initialRevealed: ['kioskCanopy:0', 'kioskZone:3'],
  locks: { 'kioskStick:2': 6, 'kioskDrink:3': 10 },
  maxHearts: 3,
  rewardCoins: 65,
  clues: [
    {
      id: 'st2-c1',
      tokens: [
        { type: 'text', value: 'Chef Marco grills smoky ' },
        { type: 'item', row: 'kioskStick', id: 'bbqStick' },
        { type: 'text', value: ' under the ' },
        { type: 'item', row: 'kioskCanopy', id: 'red' },
        { type: 'text', value: ' canopy.' },
      ],
      helpsCells: ['kioskCanopy:0', 'kioskStick:0'],
    },
    {
      id: 'st2-c2',
      tokens: [
        { type: 'text', value: 'The glowing ' },
        { type: 'item', row: 'kioskZone', id: 'nightMarket' },
        { type: 'text', value: ' sign hangs right over ' },
        { type: 'item', row: 'kioskStick', id: 'bbqStick' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['kioskStick:0', 'kioskZone:0'],
    },
    {
      id: 'st2-c3',
      tokens: [
        { type: 'text', value: 'The navy-coated traveler bought ' },
        { type: 'item', row: 'kioskDrink', id: 'lemonade' },
        { type: 'text', value: ' at the ' },
        { type: 'item', row: 'kioskZone', id: 'nightMarket' },
        { type: 'text', value: ' grill.' },
      ],
      helpsCells: ['kioskZone:0', 'kioskDrink:0'],
    },
    {
      id: 'st2-c4',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'kioskCanopy', id: 'yellow' },
        { type: 'text', value: ' lantern cart stands immediately right of ' },
        { type: 'item', row: 'kioskCanopy', id: 'red' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['kioskCanopy:0', 'kioskCanopy:1'],
    },
    {
      id: 'st2-c5',
      tokens: [
        { type: 'text', value: 'Sweet ' },
        { type: 'item', row: 'kioskDrink', id: 'milkTea' },
        { type: 'text', value: ' is poured under the ' },
        { type: 'item', row: 'kioskCanopy', id: 'yellow' },
        { type: 'text', value: ' awning.' },
      ],
      helpsCells: ['kioskCanopy:1', 'kioskDrink:1'],
    },
    {
      id: 'st2-c6',
      tokens: [
        { type: 'item', row: 'kioskStick', id: 'yakitori' },
        { type: 'text', value: ' sizzles right beside ' },
        { type: 'item', row: 'kioskDrink', id: 'milkTea' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['kioskDrink:1', 'kioskStick:1'],
    },
    {
      id: 'st2-c7',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'kioskZone', id: 'plazaSpot' },
        { type: 'text', value: ' lantern post lights up the ' },
        { type: 'item', row: 'kioskStick', id: 'yakitori' },
        { type: 'text', value: ' cart.' },
      ],
      helpsCells: ['kioskStick:1', 'kioskZone:1'],
    },
    {
      id: 'st2-c8',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'kioskCanopy', id: 'purple' },
        { type: 'text', value: ' velvet stand where the Polaroid fell is immediately right of ' },
        { type: 'item', row: 'kioskZone', id: 'plazaSpot' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['kioskZone:1', 'kioskCanopy:2'],
    },
    {
      id: 'st2-c9',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'kioskZone', id: 'parkGate' },
        { type: 'text', value: ' archway stands behind the ' },
        { type: 'item', row: 'kioskCanopy', id: 'purple' },
        { type: 'text', value: ' canopy.' },
      ],
      helpsCells: ['kioskCanopy:2', 'kioskZone:2'],
    },
    {
      id: 'st2-c10',
      tokens: [
        { type: 'text', value: 'The traveler sipped ' },
        { type: 'item', row: 'kioskDrink', id: 'mangoShake' },
        { type: 'text', value: ' near ' },
        { type: 'item', row: 'kioskZone', id: 'parkGate' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['kioskZone:2', 'kioskDrink:2'],
    },
    {
      id: 'st2-c11',
      tokens: [
        { type: 'text', value: 'Crispy ' },
        { type: 'item', row: 'kioskStick', id: 'corndog' },
        { type: 'text', value: ' is served with ' },
        { type: 'item', row: 'kioskDrink', id: 'icedCoffee' },
        { type: 'text', value: ' at the Bakery Booth.' },
      ],
      helpsCells: ['kioskDrink:3', 'kioskStick:3'],
    },
  ],
};

const STORY_LEVEL_3: PuzzleLevel = {
  id: 3,
  theme: 'cafe',
  themeLabel: 'Clocktower Café',
  title: 'The Espresso Cipher',
  subtitle: 'Chapter 3 · Sealed Café Order Chart',
  difficulty: 'Standard',
  columnNames: ['Window Bar', 'Clock Counter', 'Sunset Table', 'Pastry Case'],
  rows: ['barista', 'apron', 'drink', 'pastry'],
  options: {
    barista: ['hana', 'devon', 'claire', 'mateo'],
    apron: ['blue', 'red', 'yellow', 'green'],
    drink: ['mocha', 'latte', 'matcha', 'espresso'],
    pastry: ['tart', 'donut', 'croissant', 'muffin'],
  },
  solution: {
    barista: ['claire', 'mateo', 'hana', 'devon'],
    apron: ['red', 'green', 'yellow', 'blue'],
    drink: ['latte', 'espresso', 'matcha', 'mocha'],
    pastry: ['croissant', 'muffin', 'tart', 'donut'],
  },
  initialRevealed: ['barista:0', 'drink:3'],
  locks: { 'pastry:0': 5, 'barista:3': 9 },
  maxHearts: 3,
  rewardCoins: 70,
  clues: [
    {
      id: 'st3-c1',
      tokens: [
        { type: 'text', value: 'Head Barista ' },
        { type: 'item', row: 'barista', id: 'claire' },
        { type: 'text', value: ' wears a crimson ' },
        { type: 'item', row: 'apron', id: 'red' },
        { type: 'text', value: ' apron matching the wax seal.' },
      ],
      helpsCells: ['barista:0', 'apron:0'],
    },
    {
      id: 'st3-c2',
      tokens: [
        { type: 'text', value: 'The mysterious regular ordered a warm ' },
        { type: 'item', row: 'drink', id: 'latte' },
        { type: 'text', value: ' from ' },
        { type: 'item', row: 'barista', id: 'claire' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['barista:0', 'drink:0'],
    },
    {
      id: 'st3-c3',
      tokens: [
        { type: 'item', row: 'barista', id: 'mateo' },
        { type: 'text', value: ' works immediately right of ' },
        { type: 'item', row: 'barista', id: 'claire' },
        { type: 'text', value: ' beneath the clock.' },
      ],
      helpsCells: ['barista:0', 'barista:1'],
    },
    {
      id: 'st3-c4',
      tokens: [
        { type: 'item', row: 'barista', id: 'mateo' },
        { type: 'text', value: ' wears the ' },
        { type: 'item', row: 'apron', id: 'green' },
        { type: 'text', value: ' apron at the Clock Counter.' },
      ],
      helpsCells: ['barista:1', 'apron:1'],
    },
    {
      id: 'st3-c5',
      tokens: [
        { type: 'text', value: 'The 8:00 PM cipher ' },
        { type: 'item', row: 'drink', id: 'espresso' },
        { type: 'text', value: ' is pulled by the barista in ' },
        { type: 'item', row: 'apron', id: 'green' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['apron:1', 'drink:1'],
    },
    {
      id: 'st3-c6',
      tokens: [
        { type: 'text', value: 'A golden ' },
        { type: 'item', row: 'pastry', id: 'croissant' },
        { type: 'text', value: ' sits beside the sealed envelope and ' },
        { type: 'item', row: 'drink', id: 'latte' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['drink:0', 'pastry:0'],
    },
    {
      id: 'st3-c7',
      tokens: [
        { type: 'text', value: 'Sunset ' },
        { type: 'item', row: 'drink', id: 'matcha' },
        { type: 'text', value: ' is poured in a bright ' },
        { type: 'item', row: 'apron', id: 'yellow' },
        { type: 'text', value: ' apron.' },
      ],
      helpsCells: ['drink:2', 'apron:2'],
    },
    {
      id: 'st3-c8',
      tokens: [
        { type: 'item', row: 'barista', id: 'hana' },
        { type: 'text', value: ' whisks the ' },
        { type: 'item', row: 'drink', id: 'matcha' },
        { type: 'text', value: ' at Sunset Table.' },
      ],
      helpsCells: ['drink:2', 'barista:2'],
    },
    {
      id: 'st3-c9',
      tokens: [
        { type: 'text', value: 'A berry ' },
        { type: 'item', row: 'pastry', id: 'tart' },
        { type: 'text', value: ' is plated at ' },
        { type: 'item', row: 'barista', id: 'hana' },
        { type: 'text', value: '’s table.' },
      ],
      helpsCells: ['barista:2', 'pastry:2'],
    },
    {
      id: 'st3-c10',
      tokens: [
        { type: 'text', value: 'A glazed ' },
        { type: 'item', row: 'pastry', id: 'donut' },
        { type: 'text', value: ' pairs with ' },
        { type: 'item', row: 'barista', id: 'devon' },
        { type: 'text', value: '’s ' },
        { type: 'item', row: 'drink', id: 'mocha' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['barista:3', 'drink:3', 'pastry:3'],
    },
  ],
};

const STORY_LEVEL_4: PuzzleLevel = {
  id: 4,
  theme: 'museum',
  themeLabel: 'Starlight Museum',
  title: 'Midnight in the Starlight Museum',
  subtitle: 'Chapter 4 · Starlit Pedestal Exhibits',
  difficulty: 'Tricky',
  columnNames: ['West Case', 'Center Dome', 'East Case', 'Stair Arch'],
  rows: ['galleryColor', 'artifact', 'era', 'displayCase'],
  options: {
    galleryColor: ['blue', 'yellow', 'purple', 'red'],
    artifact: ['meteor', 'fossil', 'relicCrown', 'vase'],
    era: ['prehistoric', 'future', 'medieval', 'ancient'],
    displayCase: ['dome', 'velvet', 'frame', 'pedestal'],
  },
  solution: {
    galleryColor: ['yellow', 'red', 'purple', 'blue'],
    artifact: ['relicCrown', 'vase', 'fossil', 'meteor'],
    era: ['medieval', 'ancient', 'prehistoric', 'future'],
    displayCase: ['velvet', 'pedestal', 'frame', 'dome'],
  },
  initialRevealed: ['artifact:0', 'galleryColor:3'],
  locks: { 'artifact:3': 6, 'displayCase:3': 10 },
  maxHearts: 3,
  rewardCoins: 75,
  clues: [
    {
      id: 'st4-c1',
      tokens: [
        { type: 'text', value: 'The quiet ' },
        { type: 'item', row: 'artifact', id: 'relicCrown' },
        { type: 'text', value: ' stands under the ' },
        { type: 'item', row: 'galleryColor', id: 'yellow' },
        { type: 'text', value: ' spotlight.' },
      ],
      helpsCells: ['artifact:0', 'galleryColor:0'],
    },
    {
      id: 'st4-c2',
      tokens: [
        { type: 'text', value: 'The royal ' },
        { type: 'item', row: 'artifact', id: 'relicCrown' },
        { type: 'text', value: ' belongs to the ' },
        { type: 'item', row: 'era', id: 'medieval' },
        { type: 'text', value: ' era.' },
      ],
      helpsCells: ['artifact:0', 'era:0'],
    },
    {
      id: 'st4-c3',
      tokens: [
        { type: 'text', value: 'Plush ' },
        { type: 'item', row: 'displayCase', id: 'velvet' },
        { type: 'text', value: ' lines the ' },
        { type: 'item', row: 'era', id: 'medieval' },
        { type: 'text', value: ' showcase.' },
      ],
      helpsCells: ['era:0', 'displayCase:0'],
    },
    {
      id: 'st4-c4',
      tokens: [
        { type: 'text', value: 'The spotless ' },
        { type: 'item', row: 'artifact', id: 'vase' },
        { type: 'text', value: ' sits immediately right of the ' },
        { type: 'item', row: 'artifact', id: 'relicCrown' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['artifact:0', 'artifact:1'],
    },
    {
      id: 'st4-c5',
      tokens: [
        { type: 'text', value: 'Painted clay on the ' },
        { type: 'item', row: 'artifact', id: 'vase' },
        { type: 'text', value: ' dates to the ' },
        { type: 'item', row: 'era', id: 'ancient' },
        { type: 'text', value: ' era.' },
      ],
      helpsCells: ['artifact:1', 'era:1'],
    },
    {
      id: 'st4-c6',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'era', id: 'ancient' },
        { type: 'text', value: ' exhibit glows ' },
        { type: 'item', row: 'galleryColor', id: 'red' },
        { type: 'text', value: ' under the center dome.' },
      ],
      helpsCells: ['era:1', 'galleryColor:1'],
    },
    {
      id: 'st4-c7',
      tokens: [
        { type: 'text', value: 'Pip’s pawprints pass the ' },
        { type: 'item', row: 'artifact', id: 'vase' },
        { type: 'text', value: ' resting on a marble ' },
        { type: 'item', row: 'displayCase', id: 'pedestal' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['artifact:1', 'displayCase:1'],
    },
    {
      id: 'st4-c8',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'artifact', id: 'fossil' },
        { type: 'text', value: ' rests in the ' },
        { type: 'item', row: 'galleryColor', id: 'purple' },
        { type: 'text', value: ' wing.' },
      ],
      helpsCells: ['galleryColor:2', 'artifact:2'],
    },
    {
      id: 'st4-c9',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'artifact', id: 'fossil' },
        { type: 'text', value: ' comes from the ' },
        { type: 'item', row: 'era', id: 'prehistoric' },
        { type: 'text', value: ' era.' },
      ],
      helpsCells: ['artifact:2', 'era:2'],
    },
    {
      id: 'st4-c10',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'era', id: 'prehistoric' },
        { type: 'text', value: ' find is sealed inside a ' },
        { type: 'item', row: 'displayCase', id: 'frame' },
        { type: 'text', value: ' case.' },
      ],
      helpsCells: ['era:2', 'displayCase:2'],
    },
  ],
};

const STORY_LEVEL_5: PuzzleLevel = {
  id: 5,
  theme: 'portal',
  themeLabel: 'Sky Observatory',
  title: 'Beyond the Astral Portal',
  subtitle: 'Chapter 5 · Recharge the Golden Album',
  difficulty: 'Tricky',
  columnNames: ['Cloud Pier', 'Star Arch', 'Crown Rift', 'Nebula Gate'],
  rows: ['portalGlow', 'realm', 'rune', 'guardian'],
  options: {
    portalGlow: ['purple', 'yellow', 'red', 'blue'],
    realm: ['crystals', 'skyisles', 'starforge', 'deepsea'],
    rune: ['sunRune', 'spiralRune', 'boltRune', 'moonRune'],
    guardian: ['dragon', 'griffin', 'phoenix', 'sprite'],
  },
  solution: {
    portalGlow: ['red', 'blue', 'yellow', 'purple'],
    realm: ['skyisles', 'deepsea', 'starforge', 'crystals'],
    rune: ['boltRune', 'moonRune', 'sunRune', 'spiralRune'],
    guardian: ['griffin', 'sprite', 'phoenix', 'dragon'],
  },
  initialRevealed: ['portalGlow:0', 'guardian:3'],
  locks: { 'rune:2': 7, 'realm:2': 10 },
  maxHearts: 3,
  rewardCoins: 90,
  clues: [
    {
      id: 'st5-c1',
      tokens: [
        { type: 'text', value: 'Orion’s ' },
        { type: 'item', row: 'portalGlow', id: 'red' },
        { type: 'text', value: ' Cloud Pier opens directly to ' },
        { type: 'item', row: 'realm', id: 'skyisles' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['portalGlow:0', 'realm:0'],
    },
    {
      id: 'st5-c2',
      tokens: [
        { type: 'text', value: 'A winged ' },
        { type: 'item', row: 'guardian', id: 'griffin' },
        { type: 'text', value: ' soars above ' },
        { type: 'item', row: 'realm', id: 'skyisles' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['realm:0', 'guardian:0'],
    },
    {
      id: 'st5-c3',
      tokens: [
        { type: 'text', value: 'The dim ' },
        { type: 'item', row: 'rune', id: 'boltRune' },
        { type: 'text', value: ' flickers beside the ' },
        { type: 'item', row: 'guardian', id: 'griffin' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['guardian:0', 'rune:0'],
    },
    {
      id: 'st5-c4',
      tokens: [
        { type: 'text', value: 'The silver ' },
        { type: 'item', row: 'rune', id: 'moonRune' },
        { type: 'text', value: ' sits immediately right of ' },
        { type: 'item', row: 'rune', id: 'boltRune' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['rune:0', 'rune:1'],
    },
    {
      id: 'st5-c5',
      tokens: [
        { type: 'text', value: 'Cool ' },
        { type: 'item', row: 'portalGlow', id: 'blue' },
        { type: 'text', value: ' mist surrounds the ' },
        { type: 'item', row: 'rune', id: 'moonRune' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['rune:1', 'portalGlow:1'],
    },
    {
      id: 'st5-c6',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'portalGlow', id: 'blue' },
        { type: 'text', value: ' arch opens into ' },
        { type: 'item', row: 'realm', id: 'deepsea' },
        { type: 'text', value: '.' },
      ],
      helpsCells: ['portalGlow:1', 'realm:1'],
    },
    {
      id: 'st5-c7',
      tokens: [
        { type: 'text', value: 'A glowing ' },
        { type: 'item', row: 'guardian', id: 'sprite' },
        { type: 'text', value: ' guards the ' },
        { type: 'item', row: 'realm', id: 'deepsea' },
        { type: 'text', value: ' portal.' },
      ],
      helpsCells: ['realm:1', 'guardian:1'],
    },
    {
      id: 'st5-c8',
      tokens: [
        { type: 'text', value: 'The ' },
        { type: 'item', row: 'guardian', id: 'dragon' },
        { type: 'text', value: ' coils around the swirling ' },
        { type: 'item', row: 'portalGlow', id: 'purple' },
        { type: 'text', value: ' Nebula Gate.' },
      ],
      helpsCells: ['guardian:3', 'portalGlow:3'],
    },
    {
      id: 'st5-c9',
      tokens: [
        { type: 'item', row: 'realm', id: 'crystals' },
        { type: 'text', value: ' shimmers behind the ' },
        { type: 'item', row: 'guardian', id: 'dragon' },
        { type: 'text', value: '’s arch.' },
      ],
      helpsCells: ['guardian:3', 'realm:3'],
    },
    {
      id: 'st5-c10',
      tokens: [
        { type: 'text', value: 'Orion’s dawn ' },
        { type: 'item', row: 'rune', id: 'sunRune' },
        { type: 'text', value: ' locks into the golden ' },
        { type: 'item', row: 'portalGlow', id: 'yellow' },
        { type: 'text', value: ' Crown Rift!' },
      ],
      helpsCells: ['portalGlow:2', 'rune:2'],
    },
  ],
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 1,
    label: 'Chapter 1',
    title: 'The Empty Golden Album',
    location: 'Grandfather’s Studio · Lenshaven',
    image: '/src/assets/images/story_ch1_studio_1798606488484.jpg',
    imageAlt: 'Sunlit coastal photography studio with a glowing golden camera and open empty album on an oak workbench',
    musicTheme: 'drawer',
    wallpaperClass: 'drawer-wallpaper',
    beats: [
      {
        speaker: 'Narrator',
        role: 'Lenshaven Morning',
        accentHex: '#0D6E6E',
        text: 'Sunlight pours over the harbor town of Lenshaven. On Grandfather’s oak workbench, the legendary Golden Album lies wide open—every one of its five magical memory photos has vanished.',
      },
      {
        speaker: 'Mina',
        role: 'Photo-Detective',
        accentHex: '#D94A4A',
        text: 'The Golden Camera is still warm! Whoever took the five Polaroids left behind Grandfather’s keys, his clue notebook, a wax stamp, and clues scattered across the studio benches.',
      },
      {
        speaker: 'Narrator',
        role: 'Studio Clue Board',
        accentHex: '#0D6E6E',
        text: 'Use the parchment clues from Grandfather’s studio to place every object on the Workbench, Oak Desk, and Photo Shelf—and restore Memory I!',
      },
    ],
    puzzle: {
      prompt: 'Match Grandfather’s Workbench, Oak Desk, and Photo Shelf using the story clues!',
      memoryTitle: 'Memory I · Studio Spark',
      successNote: 'Spot on! Memory I glows back into the Golden Album—and Grandfather’s notebook points straight toward the Twilight Night Market!',
      level: STORY_LEVEL_1,
    },
  },
  {
    id: 2,
    label: 'Chapter 2',
    title: 'Whispers at the Night Kiosk',
    location: 'Lantern Street · Night Market',
    image: '/src/assets/images/story_ch2_market_1798606489532.jpg',
    imageAlt: 'Bustling twilight street night market with skewer kiosk, pink bakery stall, and velvet ring stand under glowing lanterns',
    musicTheme: 'kiosk',
    wallpaperClass: 'kiosk-wallpaper',
    beats: [
      {
        speaker: 'Narrator',
        role: 'Twilight Street',
        accentHex: '#B45309',
        text: 'Paper lanterns sway overhead as sizzling skewers, sweet drinks, and velvet jewelry trays fill Lantern Street with warmth.',
      },
      {
        speaker: 'Chef Marco',
        role: 'Kiosk Vendor',
        accentHex: '#C2410C',
        text: 'A traveler in a navy coat hurried past my grill five minutes ago! They bought lemonade, stopped at the purple velvet stand, and dropped a glowing Polaroid corner.',
      },
      {
        speaker: 'Mina',
        role: 'Photo-Detective',
        accentHex: '#D94A4A',
        text: 'Let’s piece together Marco’s Grill, the Lantern Cart, the Velvet Stand, and the Bakery Booth from everyone’s clues to recover Memory II!',
      },
    ],
    puzzle: {
      prompt: 'Trace the traveler across Marco’s Grill, Lantern Cart, Velvet Stand, and Bakery Booth!',
      memoryTitle: 'Memory II · Lantern Promise',
      successNote: 'Found it! Tucked beside the Purple Velvet Stand is Memory II—and a wax-stamped receipt from the Clocktower Café!',
      level: STORY_LEVEL_2,
    },
  },
  {
    id: 3,
    label: 'Chapter 3',
    title: 'The Espresso Cipher',
    location: 'Clocktower Café · Sunset',
    image: '/src/assets/images/story_ch3_cafe_1798606490076.jpg',
    imageAlt: 'Warm sunlit clocktower cafe with steaming latte art, golden croissant, and a wax-sealed envelope on a wooden counter',
    musicTheme: 'cafe',
    wallpaperClass: 'cafe-wallpaper',
    beats: [
      {
        speaker: 'Narrator',
        role: 'Golden Hour',
        accentHex: '#A65E38',
        text: 'Inside the Clocktower Café, golden sunset clouds drift past tall arched windows. On the wooden bar rests a cream envelope sealed with a crimson stamp beside a fresh croissant and latte.',
      },
      {
        speaker: 'Claire',
        role: 'Head Barista',
        accentHex: '#8C5230',
        text: 'Oh, you’re looking for the mysterious regular! They left this sealed order chart for whoever carries the Golden Camera—and whispered that the next stop opens at 8:00 PM sharp.',
      },
      {
        speaker: 'Mina',
        role: 'Photo-Detective',
        accentHex: '#D94A4A',
        text: 'If we match Claire, Mateo, Hana, and Devon’s aprons, drinks, and pastries using the café clues, the secret destination will appear!',
      },
    ],
    puzzle: {
      prompt: 'Decode Claire’s sealed order chart for the Clocktower Café counters!',
      memoryTitle: 'Memory III · Clocktower Letter',
      successNote: 'Memory III shimmers back into the Golden Album! The decoded cipher reveals a night pass to the Starlight Museum!',
      level: STORY_LEVEL_3,
    },
  },
  {
    id: 4,
    label: 'Chapter 4',
    title: 'Midnight in the Starlight Museum',
    location: 'Grand Dome · Starlight Museum',
    image: '/src/assets/images/story_ch4_museum_1798606490426.jpg',
    imageAlt: 'Moonlit museum hall under a starry glass dome with glowing pedestals holding a crown, ancient vase, and crystal meteor, and glowing pawprints leading to an observatory',
    musicTheme: 'museum',
    wallpaperClass: 'museum-wallpaper',
    beats: [
      {
        speaker: 'Narrator',
        role: 'Starlit Hall',
        accentHex: '#155E75',
        text: 'The museum is silent beneath its celestial glass dome. Illuminated exhibits—the Royal Crown, Ancient Vase, Prehistoric Fossil, and glowing Sky Meteor—line the moonlit floor.',
      },
      {
        speaker: 'Mina',
        role: 'Photo-Detective',
        accentHex: '#D94A4A',
        text: 'Glowing pawprints—that’s Pip, Grandfather’s clever fox! Let’s match every gallery spotlight, artifact, era, and display case to open the Observatory stairs!',
      },
    ],
    puzzle: {
      prompt: 'Follow Pip’s trail across the Starlight Museum exhibits to open the Observatory!',
      memoryTitle: 'Memory IV · Starlit Pawprints',
      successNote: 'Click! The glowing Sky Meteor resonates with the Golden Camera—Memory IV snaps into focus and the Observatory gate swings open!',
      level: STORY_LEVEL_4,
    },
  },
  {
    id: 5,
    label: 'Chapter 5',
    title: 'Beyond the Astral Portal',
    location: 'Sky Observatory · Cloud Pier',
    image: '/src/assets/images/story_ch5_portal_1798606492445.jpg',
    imageAlt: 'Swirling violet and turquoise astral portal atop a stone observatory surrounded by orbiting glowing Polaroids and a red explorer rocket docked on a cloud pier',
    musicTheme: 'portal',
    wallpaperClass: 'portal-wallpaper',
    beats: [
      {
        speaker: 'Narrator',
        role: 'Above the Clouds',
        accentHex: '#4338CA',
        text: 'At the top of the spiral staircase, four shimmering astral portals swirl beneath the Milky Way while a retro red Explorer rocket rests on the Cloud Pier.',
      },
      {
        speaker: 'Captain Orion',
        role: 'Grandfather’s Old Friend',
        accentHex: '#2563EB',
        text: 'Mina! You followed every single clue—just like your grandfather said you would! I didn’t steal the Golden Album’s photos. Pip and I brought them here to recharge in pure starlight!',
      },
      {
        speaker: 'Mina',
        role: 'Photo-Detective',
        accentHex: '#D94A4A',
        text: 'Let’s align all four portals—Cloud Pier, Star Arch, Crown Rift, and Nebula Gate—with their runes and guardians to lock the Golden Sun Rune into place!',
      },
    ],
    puzzle: {
      prompt: 'Align Captain Orion’s four Astral Portals to recharge Memory V!',
      memoryTitle: 'Memory V · Astral Reunion',
      successNote: 'FLASH! The Golden Sun Rune ignites and all five Polaroid memories soar back into the Golden Album in rainbow starlight!',
      level: STORY_LEVEL_5,
    },
  },
  {
    id: 6,
    label: 'Grand Finale',
    title: 'The Picture Perfect Ending',
    location: 'Sunrise Over Lenshaven',
    image: '/src/assets/images/story_ch6_ending_1798606492981.jpg',
    imageAlt: 'Radiant golden sunrise over Lenshaven with a glowing floating photo album connecting colorful floating worlds of cafes, rockets, castles, and gardens',
    musicTheme: 'rocket',
    wallpaperClass: 'sky-wallpaper',
    beats: [
      {
        speaker: 'Narrator',
        role: 'Golden Sunrise',
        accentHex: '#D97706',
        text: 'Dawn breaks in warm gold over Lenshaven Bay. Above the harbor, the restored Golden Album opens in the sky, weaving glowing rainbow bridges between the Sunny Café, Star Rockets, Royal Castles, Lush Gardens, and the Harbor.',
      },
      {
        speaker: 'Captain Orion',
        role: 'Sky Explorer',
        accentHex: '#2563EB',
        text: 'You solved every mystery and brought every world back into focus, Mina. The Golden Camera is officially yours now—how will you write the final page of our story?',
      },
    ],
    endingChoices: [
      {
        id: 'gallery',
        title: 'Open the Town Square Gallery',
        subtitle: 'Share the album so all of Lenshaven can celebrate together',
        endingBadge: 'Ending I · The Open Gallery',
        epilogue: [
          'Mina hangs the glowing Golden Album beneath the harbor archway, turning Lenshaven’s waterfront into an everlasting festival of worlds.',
          'Bakers from the Night Market trade recipes with astronauts, curious animals stroll past museum lanterns, and every sunset ends with neighbors snapping brand-new memories together.',
          'The Golden Album is never empty again—because the whole town keeps adding new pages every single day.',
        ],
        rewardMessage: 'Story Complete! You unlocked the Heartwarming Community Ending.',
      },
      {
        id: 'guardian',
        title: 'Become Lenshaven’s Photo-Detective',
        subtitle: 'Protect the Golden Studio and solve mysteries across all 16 worlds',
        endingBadge: 'Ending II · Keeper of the Shutter',
        epilogue: [
          'Mina takes her place behind Grandfather’s sunlit oak workbench with Pip curled happily on the velvet cushion beside her.',
          'Whenever a ring vanishes in the Night Market, a cipher appears in the Clocktower Café, or a new portal shimmers awake, a golden Polaroid drifts straight to her desk.',
          'With sharp eyes and a steady shutter, Mina becomes the most beloved detective across all sixteen realms.',
        ],
        rewardMessage: 'Story Complete! You unlocked the Master Detective Ending.',
      },
      {
        id: 'voyage',
        title: 'Launch the Starlight Expedition',
        subtitle: 'Board the red Explorer rocket with Captain Orion for uncharted worlds',
        endingBadge: 'Ending III · Beyond the Horizon',
        epilogue: [
          'With a joyful cheer from the harbor crowd below, Mina and Captain Orion climb aboard the red Explorer rocket docked in the morning clouds.',
          'The Golden Camera clicks as the engines ignite in warm golden sparks, charting a brand-new course past the sixteen known worlds toward galaxies waiting to be discovered.',
          'A blank second volume of the Golden Album rests on the dashboard—ready for their next grand adventure!',
        ],
        rewardMessage: 'Story Complete! You unlocked the Cosmic Explorer Ending.',
      },
    ],
  },
];
