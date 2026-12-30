import { ScenarioTheme } from '../types/game';

export interface StoryDialogueBeat {
  speaker: string;
  role: string;
  accentHex: string;
  text: string;
}

export interface StoryDeductionOption {
  id: string;
  label: string;
  detail: string;
  wrongHint: string;
}

export interface StoryDeductionChallenge {
  prompt: string;
  clues: string[];
  options: StoryDeductionOption[];
  correctOptionId: string;
  successNote: string;
  memoryTitle: string;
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
  deduction?: StoryDeductionChallenge;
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
        text: 'The Golden Camera is still warm! Whoever took the five Polaroids left behind a torn paper note, a pinch of toasted spice, and a faint smudge of pink frosting on the desk drawer.',
      },
      {
        speaker: 'Narrator',
        role: 'First Clue',
        accentHex: '#0D6E6E',
        text: 'Check the three clues left in the studio to deduce which Lenshaven landmark Mina should investigate first.',
      },
    ],
    deduction: {
      prompt: 'Where did the visitor go right after leaving the studio?',
      clues: [
        'A paper lantern tag with "Open at Twilight" fell under the magnifying glass.',
        'The drawer smells of smoky street skewers and sweet strawberry frosting.',
        'The studio cat stares straight toward the lantern-lit market road.',
      ],
      options: [
        {
          id: 'harbor',
          label: 'The Quiet Boat Pier',
          detail: 'Fishing boats & salty breeze',
          wrongHint: 'Close, but the lantern tag and sweet frosting smell point to lively stalls, not the quiet pier.',
        },
        {
          id: 'market',
          label: 'The Twilight Night Market',
          detail: 'Lantern kiosks, cakes & gem stands',
          wrongHint: '',
        },
        {
          id: 'lighthouse',
          label: 'The Cliffside Lighthouse',
          detail: 'Tall stone tower above the bay',
          wrongHint: 'No food skewers or pink bakery stalls operate up at the lighthouse.',
        },
      ],
      correctOptionId: 'market',
      successNote: 'Spot on! Mina slips the Golden Camera over her shoulder and dashes toward the glowing Night Market.',
      memoryTitle: 'Memory I · Studio Spark',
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
        text: 'Paper lanterns sway overhead as sizzling skewers, pink tiered cakes, and velvet jewelry trays fill the cobblestone lane with warmth.',
      },
      {
        speaker: 'Chef Marco',
        role: 'Kiosk Vendor',
        accentHex: '#C2410C',
        text: 'A traveler in a navy coat hurried past my grill five minutes ago! They bought a snack, traded a sparkling ring box, and dropped a glowing Polaroid corner by one of the three stalls.',
      },
      {
        speaker: 'Mina',
        role: 'Photo-Detective',
        accentHex: '#D94A4A',
        text: 'Wait—each vendor saw a different detail. If I match their clues carefully, I’ll know which stall holds the next hidden Polaroid!',
      },
    ],
    deduction: {
      prompt: 'Which Night Market stall is holding the glowing Polaroid?',
      clues: [
        'The Polaroid was NOT left near the smoky skewer grill.',
        'The Pink Bakery owner says the traveler only waved as they walked past.',
        'A purple velvet tray sparkled brightly right after the traveler stopped to trade a ring stamp.',
      ],
      options: [
        {
          id: 'skewer',
          label: 'Savory Skewer Kiosk',
          detail: 'Orange-and-blue striped grill',
          wrongHint: 'Chef Marco confirmed the Polaroid wasn’t left near the smoky grill.',
        },
        {
          id: 'bakery',
          label: 'Pink Cake Bakery',
          detail: 'Tiered cakes & macarons',
          wrongHint: 'The baker mentioned the traveler only waved without stopping at the counter.',
        },
        {
          id: 'rings',
          label: 'Velvet Ring Boutique',
          detail: 'Midnight-blue canopy & gem rings',
          wrongHint: '',
        },
      ],
      correctOptionId: 'rings',
      successNote: 'Found it! Tucked inside a velvet ring box is Memory II—and a wax-stamped receipt from the Clocktower Café!',
      memoryTitle: 'Memory II · Lantern Promise',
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
        text: 'Inside the Clocktower Café, golden sunset clouds drift past tall arched windows. On the wooden bar rests a cream envelope sealed with a crimson ring stamp beside a fresh croissant and latte.',
      },
      {
        speaker: 'Claire',
        role: 'Head Barista',
        accentHex: '#8C5230',
        text: 'Oh, you’re looking for the mysterious regular! They left this sealed note for whoever carries the Golden Camera—and whispered that the next stop opens only after the clock strikes dusk.',
      },
      {
        speaker: 'Mina',
        role: 'Photo-Detective',
        accentHex: '#D94A4A',
        text: 'Inside the envelope is a riddle sketch: a starry glass dome, three glowing pedestals, and tiny golden pawprints!',
      },
    ],
    deduction: {
      prompt: 'Decode the sealed envelope: where does the trail lead next?',
      clues: [
        'The note reads: "Beneath the glass constellations where crowns and meteors sleep."',
        'A complimentary night-pass ticket is tucked behind the wax seal.',
        'The café clock chimes 8:00 PM—the exact hour the Starlight Hall switches on its spotlights.',
      ],
      options: [
        {
          id: 'museum',
          label: 'The Starlight Museum',
          detail: 'Glass dome, crown & meteor exhibits',
          wrongHint: '',
        },
        {
          id: 'station',
          label: 'The Harbor Train Station',
          detail: 'Nightly express platform',
          wrongHint: 'The note mentions crowns, meteors, and a starry glass dome—not train tracks.',
        },
        {
          id: 'company',
          label: 'Skyline Office Tower',
          detail: 'Modern business headquarters',
          wrongHint: 'No ancient crowns or glowing meteors are displayed in the office tower.',
        },
      ],
      correctOptionId: 'museum',
      successNote: 'Memory III shimmers back into the Golden Album! Mina hurries up the hill to the moonlit Starlight Museum.',
      memoryTitle: 'Memory III · Clocktower Letter',
    },
  },
  {
    id: 4,
    label: 'Chapter 4',
    title: 'Midnight in the Starlight Museum',
    location: 'Grand Dome · Starlight Museum',
    image: '/src/assets/images/story_ch4_museum_1798606490426.jpg',
    imageAlt: 'Moonlit museum hall under a starry glass dome with three glowing pedestals holding a crown, ancient vase, and crystal meteor, and glowing pawprints leading to an observatory',
    musicTheme: 'museum',
    wallpaperClass: 'museum-wallpaper',
    beats: [
      {
        speaker: 'Narrator',
        role: 'Starlit Hall',
        accentHex: '#155E75',
        text: 'The museum is silent beneath its celestial glass dome. Three illuminated pedestals stand in the center—a Golden Crown, an Ancient Vase, and a glowing Sky Meteor—while bright golden pawprints curve across the marble floor.',
      },
      {
        speaker: 'Mina',
        role: 'Photo-Detective',
        accentHex: '#D94A4A',
        text: 'Glowing pawprints! That must be Pip, Grandfather’s clever fox companion. Wait—one of the three glass pedestals is humming in sync with my Golden Camera, unlocking the spiral stairs to the Observatory!',
      },
    ],
    deduction: {
      prompt: 'Which glowing exhibit holds Memory IV and opens the Observatory?',
      clues: [
        'The Golden Crown stays quiet when Mina holds the Golden Camera near it.',
        'The Ancient Vase has zero stardust on its glass case.',
        'The third exhibit radiates blue celestial light that matches the constellations on the Observatory stairs.',
      ],
      options: [
        {
          id: 'crown',
          label: 'The Golden Crown',
          detail: 'Left pedestal · Royal era',
          wrongHint: 'The Golden Crown didn’t react to the camera at all—check the glowing celestial clue!',
        },
        {
          id: 'vase',
          label: 'The Ancient Vase',
          detail: 'Center pedestal · Painted clay',
          wrongHint: 'The vase case had no stardust on it. Look for the object shining with starlight!',
        },
        {
          id: 'meteor',
          label: 'The Crystal Sky Meteor',
          detail: 'Right pedestal · Radiant blue glow',
          wrongHint: '',
        },
      ],
      correctOptionId: 'meteor',
      successNote: 'Click! Memory IV snaps into focus and the wrought-iron gate to the Observatory swings wide open!',
      memoryTitle: 'Memory IV · Starlit Pawprints',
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
        text: 'At the top of the spiral staircase, a breathtaking violet portal swirls beneath the Milky Way. Orbiting its shimmering ring are glowing snapshots of every world, while a retro red rocket rests on a cloud pier.',
      },
      {
        speaker: 'Captain Orion',
        role: 'Grandfather’s Old Friend',
        accentHex: '#2563EB',
        text: 'Mina! You followed every single clue—just like your grandfather said you would! I didn’t steal the Golden Album’s photos. Their magic was fading after fifty years, so Pip and I brought them here to recharge in pure starlight!',
      },
      {
        speaker: 'Mina',
        role: 'Photo-Detective',
        accentHex: '#D94A4A',
        text: 'So the whole trail across Lenshaven was a test to see if I was ready to restore the final snapshot! Just one rune lock stands between us and the final memory.',
      },
    ],
    deduction: {
      prompt: 'Align the Portal’s final keystone to capture Memory V:',
      clues: [
        'Captain Orion says: "The keystone at the very crown of the arch shines like dawn—not night."',
        'Both the Moon Rune and Bolt Rune stay dim while the Golden Camera charges.',
        'When the golden sun emblem aligns with the lens, all five Polaroids lock back into the album!',
      ],
      options: [
        {
          id: 'moon',
          label: 'The Silver Moon Rune',
          detail: 'Crescent night emblem',
          wrongHint: 'The Moon Rune stayed dim—Captain Orion hinted at the emblem that shines like dawn!',
        },
        {
          id: 'sun',
          label: 'The Golden Sun Rune',
          detail: 'Crown emblem at the top of the arch',
          wrongHint: '',
        },
        {
          id: 'bolt',
          label: 'The Storm Bolt Rune',
          detail: 'Electric side pillar glyph',
          wrongHint: 'The Bolt Rune didn’t charge with the camera. Look to the golden crown of the arch!',
        },
      ],
      correctOptionId: 'sun',
      successNote: 'FLASH! All five Polaroid memories soar back into the Golden Album in a cascade of rainbow starlight!',
      memoryTitle: 'Memory V · Astral Reunion',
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
          'Bakers from the Pink Bakery trade recipes with astronauts, curious wild animals stroll past museum lanterns, and every sunset ends with neighbors snapping brand-new memories together.',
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
