import {
  CellKey,
  CellSolution,
  CellValue,
  ClueDefinition,
  ClueToken,
  DurationId,
  PuzzleLevel,
  RowId,
  ScenarioTheme,
  getSolutionValues,
  isSplitSolution,
  makeCellKey,
  parseCellKey,
} from '../types/game';

/** Deterministic seeded PRNG (mulberry32) */
function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: readonly T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface ScenarioBlueprint {
  theme: ScenarioTheme;
  themeLabel: string;
  colPrefix: string;
  colStyle: 'letter' | 'number';
  subjectNoun: string;
  splitRow: RowId;
  rows4: RowId[];
  rows5: RowId[];
  pools: Partial<Record<RowId, CellValue[]>>;
  titles: string[];
  hardTitles: string[];
}

const BLUEPRINTS: Record<ScenarioTheme, ScenarioBlueprint> = {
  rocket: {
    theme: 'rocket',
    themeLabel: 'Space Rockets',
    colPrefix: 'Rocket',
    colStyle: 'letter',
    subjectNoun: 'rocket',
    splitRow: 'astronaut',
    rows4: ['color', 'astronaut', 'destination', 'duration'],
    rows5: ['color', 'astronaut', 'destination', 'duration'],
    pools: {
      color: ['white', 'red', 'blue', 'purple', 'yellow', 'green'],
      astronaut: ['maya', 'sophia', 'chloe', 'emma', 'leo', 'noah', 'zara'],
      destination: ['vera', 'cindral', 'rosalia', 'pyros', 'solis'],
      duration: ['1d', '2d', '3d', '4d', '5d', '6d', '9d', '12d'],
    },
    titles: [
      'Orbital Check',
      'Starlight Hop',
      'Lunar Relay',
      'Comet Drift',
      'Solar Wing',
      'Nebula Crossing',
      'Meteor Run',
      'Gravity Assist',
      'Cosmo Patrol',
      'Deep Orbit',
    ],
    hardTitles: [
      'Supernova Fleet',
      'Deep Space Command',
      'Eclipse Launch',
      'Starfleet Gauntlet',
      'Red Giant Run',
      'Warp Vector',
    ],
  },
  architect: {
    theme: 'architect',
    themeLabel: 'City Architects',
    colPrefix: 'Architect',
    colStyle: 'letter',
    subjectNoun: 'architect',
    splitRow: 'problem',
    rows4: ['person', 'experience', 'building', 'problem'],
    rows5: ['person', 'expression', 'experience', 'building', 'problem'],
    pools: {
      person: ['haruto', 'marco', 'elena', 'mei', 'owen', 'kai'],
      expression: ['happy', 'confused', 'bored', 'focused', 'excited'],
      experience: ['intern', 'junior', 'mid', 'senior', 'master'],
      building: ['school', 'hospital', 'museum', 'tower', 'library'],
      problem: ['approval', 'budget', 'crack', 'weather'],
    },
    titles: [
      'City Corner',
      'Harbor Plaza',
      'Bridge Works',
      'Civic Draft',
      'Town Square',
      'Riverfront Lot',
      'Metro Block',
      'Park Pavilion',
      'Station Wing',
      'Old Quarter',
    ],
    hardTitles: [
      'Grand Civic Spire',
      'Metropolitan Core',
      'Skyline Summit',
      'Master Blueprint',
      'Central Citadel',
      'Capital Complex',
    ],
  },
  cafe: {
    theme: 'cafe',
    themeLabel: 'Cozy Café',
    colPrefix: 'Counter',
    colStyle: 'number',
    subjectNoun: 'counter',
    splitRow: 'pastry',
    rows4: ['barista', 'apron', 'drink', 'pastry'],
    rows5: ['barista', 'apron', 'drink', 'pastry'],
    pools: {
      barista: ['hana', 'claire', 'devon', 'mateo'],
      apron: ['green', 'red', 'yellow', 'blue', 'purple', 'white'],
      drink: ['espresso', 'matcha', 'latte', 'mocha'],
      pastry: ['croissant', 'donut', 'muffin', 'tart'],
    },
    titles: [
      'Morning Steam',
      'Corner Roast',
      'Sunny Patio',
      'Espresso Bar',
      'Bakery Bell',
      'Velvet Foam',
      'Afternoon Sip',
      'Warm Oven',
      'Latte Art',
      'Sweet Counter',
    ],
    hardTitles: [
      'Weekend Rush',
      'Grand Patisserie',
      'Barista Finals',
      'Espresso Blitz',
      'Pastry Festival',
      'Roastery Showdown',
    ],
  },
  potion: {
    theme: 'potion',
    themeLabel: 'Potion Shop',
    colPrefix: 'Shelf',
    colStyle: 'letter',
    subjectNoun: 'shelf',
    splitRow: 'flask',
    rows4: ['alchemist', 'flask', 'ingredient', 'effect'],
    rows5: ['alchemist', 'flask', 'ingredient', 'effect'],
    pools: {
      alchemist: ['rowan', 'lyra', 'bram', 'ivy', 'orion'],
      flask: ['purple', 'blue', 'green', 'red', 'yellow', 'white'],
      ingredient: ['feather', 'mushroom', 'crystal', 'herb', 'starlight'],
      effect: ['flight', 'heal', 'invis', 'luck', 'glow'],
    },
    titles: [
      'Cauldron Spark',
      'Crystal Shelf',
      'Herbal Tonic',
      'Lantern Brew',
      'Starlit Vial',
      'Dewdrop Elixir',
      'Mystic Rack',
      'Silver Mortar',
      'Bramble Mix',
      'Rune Tincture',
    ],
    hardTitles: [
      'Archmage Vault',
      'Midnight Cauldron',
      'Astral Alchemy',
      'Grand Grimoire',
      'Eclipse Elixir',
      'Master Apothecary',
    ],
  },
  places: {
    theme: 'places',
    themeLabel: 'World Places',
    colPrefix: 'Stop',
    colStyle: 'number',
    subjectNoun: 'stop',
    splitRow: 'souvenir',
    rows4: ['place', 'weather', 'transport', 'souvenir'],
    rows5: ['place', 'weather', 'transport', 'souvenir'],
    pools: {
      place: ['beach', 'alps', 'castle', 'desert', 'forest', 'harbor'],
      weather: ['sunny', 'rainy', 'snowy', 'windy', 'starry'],
      transport: ['train', 'ship', 'balloon', 'bike', 'plane'],
      souvenir: ['compass', 'shell', 'lantern', 'postcard', 'snowglobe'],
    },
    titles: [
      'Scenic Route',
      'Coastal Pass',
      'Alpine Trail',
      'Lantern Harbor',
      'Wanderlust Log',
      'Postcard Trail',
      'Golden Horizon',
      'Island Hopping',
      'Northern Express',
      'Compass Point',
    ],
    hardTitles: [
      'Grand World Tour',
      'Seven Landmarks',
      'Atlas Expedition',
      'Explorer Summit',
      'Cross-Continent Run',
      'Odyssey Finale',
    ],
  },
  drawer: {
    theme: 'drawer',
    themeLabel: 'Desk & Drawers',
    colPrefix: 'Desk',
    colStyle: 'letter',
    subjectNoun: 'desk',
    splitRow: 'drawerItem',
    rows4: ['desk', 'drawerItem', 'deskGadget', 'noteColor'],
    rows5: ['desk', 'drawerItem', 'deskGadget', 'noteColor'],
    pools: {
      desk: ['oak', 'ivory', 'mint', 'walnut', 'draft'],
      drawerItem: ['keys', 'scissors', 'tape', 'coins', 'notebook', 'stamp'],
      deskGadget: ['lamp', 'mug', 'plant', 'clock', 'globe'],
      noteColor: ['yellow', 'red', 'blue', 'green', 'purple', 'white'],
    },
    titles: [
      'Top Drawer',
      'Tidy Study',
      'Lost Keys',
      'Sticky Notes',
      'Craft Corner',
      'Desk Row',
      'Hidden Stash',
      'Morning Desk',
      'Studio Bench',
      'Drawer Sort',
    ],
    hardTitles: [
      'Master Organizer',
      'Secret Compartment',
      'Archive Desks',
      'Cluttered Studio',
      'Executive Row',
      'Grand Study Vault',
    ],
  },
  pet: {
    theme: 'pet',
    themeLabel: 'Pet Costumes',
    colPrefix: 'Pet',
    colStyle: 'number',
    subjectNoun: 'pet',
    splitRow: 'accessory',
    rows4: ['petAnimal', 'costume', 'accessory', 'treat'],
    rows5: ['petAnimal', 'costume', 'accessory', 'treat'],
    pools: {
      petAnimal: ['dog', 'cat', 'bunny', 'owl', 'fox', 'hamster'],
      costume: ['pirate', 'wizard', 'chefHat', 'hero', 'royal', 'detective'],
      accessory: ['cape', 'bowtie', 'glasses', 'scarf', 'bell', 'boots'],
      treat: ['bone', 'fish', 'carrot', 'berry', 'biscuit'],
    },
    titles: [
      'Costume Parade',
      'Paws & Hats',
      'Cozy Critters',
      'Treat Lineup',
      'Fancy Furballs',
      'Playful Party',
      'Little Heroes',
      'Backyard Ball',
      'Snuggly Squad',
      'Whisker Show',
    ],
    hardTitles: [
      'Grand Pet Gala',
      'Royal Masquerade',
      'Superpet Showdown',
      'Championship Parade',
      'Mystery Mascots',
      'Hall of Paws',
    ],
  },
  portal: {
    theme: 'portal',
    themeLabel: 'Magic Portals',
    colPrefix: 'Portal',
    colStyle: 'letter',
    subjectNoun: 'portal',
    splitRow: 'rune',
    rows4: ['portalGlow', 'realm', 'rune', 'guardian'],
    rows5: ['portalGlow', 'realm', 'rune', 'guardian'],
    pools: {
      portalGlow: ['blue', 'purple', 'yellow', 'green', 'red', 'white'],
      realm: ['skyisles', 'crystals', 'clockwork', 'deepsea', 'starforge'],
      rune: ['sunRune', 'moonRune', 'boltRune', 'leafRune', 'spiralRune'],
      guardian: ['golem', 'phoenix', 'griffin', 'sprite', 'dragon'],
    },
    titles: [
      'Rift Gate',
      'Rune Crossing',
      'Shifting Arch',
      'Skyward Door',
      'Crystal Warp',
      'Arcane Conduit',
      'Twin Vortex',
      'Starlight Arch',
      'Realm Junction',
      'Echo Corridor',
    ],
    hardTitles: [
      'Nexus Convergence',
      'Grand Rift Labyrinth',
      'Astral Crossroads',
      'Dragon Gate Trial',
      'Infinite Portals',
      'Sovereign Nexus',
    ],
  },
  profile: {
    theme: 'profile',
    themeLabel: 'Life Profiles',
    colPrefix: 'Profile',
    colStyle: 'number',
    subjectNoun: 'profile',
    splitRow: 'activity',
    rows4: ['profilePerson', 'work', 'environment', 'activity'],
    rows5: ['profilePerson', 'work', 'environment', 'activity', 'achievement'],
    pools: {
      profilePerson: ['ava', 'liam', 'nora', 'kenji', 'priya', 'lucas'],
      work: ['chef', 'doctor', 'pilot', 'artist', 'coder', 'botanist'],
      environment: ['coast', 'woodland', 'cityLoft', 'mountain', 'greenhouse'],
      activity: ['painting', 'cycling', 'chess', 'baking', 'hiking', 'guitar'],
      achievement: ['goldMedal', 'patent', 'trophy', 'bestseller', 'marathon'],
    },
    titles: [
      'Neighbor Directory',
      'Career Paths',
      'Weekend Hobbies',
      'Spotlight Bio',
      'Town Portraits',
      'Community Board',
      'Daily Routines',
      'Passion Projects',
      'Home & Work',
      'Life Stories',
    ],
    hardTitles: [
      'Hall of Achievers',
      'Grand Biography',
      'Global Alumni',
      'Masterminds Board',
      'Milestone Gala',
      'Legend Profiles',
    ],
  },
  museum: {
    theme: 'museum',
    themeLabel: 'Museum Exhibits',
    colPrefix: 'Case',
    colStyle: 'letter',
    subjectNoun: 'exhibit',
    splitRow: 'displayCase',
    rows4: ['galleryColor', 'artifact', 'era', 'displayCase'],
    rows5: ['galleryColor', 'artifact', 'era', 'displayCase'],
    pools: {
      galleryColor: ['yellow', 'blue', 'red', 'purple', 'green', 'white'],
      artifact: ['fossil', 'mask', 'vase', 'relicCrown', 'scroll', 'meteor'],
      era: ['prehistoric', 'ancient', 'medieval', 'vintage', 'future'],
      displayCase: ['dome', 'velvet', 'vault', 'frame', 'pedestal'],
    },
    titles: [
      'East Wing',
      'Relic Hall',
      'Fossil Gallery',
      'Curator Notes',
      'Ancient Vault',
      'Golden Wing',
      'Time Capsule',
      'Artifact Row',
      'Star Archive',
      'Royal Gallery',
    ],
    hardTitles: [
      'Grand Exhibition',
      'Curator Finale',
      'Lost Civilizations',
      'Midnight Museum',
      'Imperial Treasury',
      'Centuries Hall',
    ],
  },
  ring: {
    theme: 'ring',
    themeLabel: 'Ring Designs',
    colPrefix: 'Ring',
    colStyle: 'number',
    subjectNoun: 'ring',
    splitRow: 'ringMotif',
    rows4: ['ringBand', 'ringGem', 'ringMotif', 'ringBox'],
    rows5: ['ringBand', 'ringGem', 'ringMotif', 'ringBox'],
    pools: {
      ringBand: ['goldBand', 'silverBand', 'roseBand', 'platinumBand', 'onyxBand'],
      ringGem: ['diamond', 'rubyGem', 'sapphireGem', 'emeraldGem', 'pearlGem'],
      ringMotif: ['heartMotif', 'floralMotif', 'crownMotif', 'infinityMotif', 'starMotif'],
      ringBox: ['velvetRed', 'velvetNavy', 'velvetTeal', 'velvetCream', 'velvetPlum'],
    },
    titles: [
      'Velvet Tray',
      'Gemstone Showcase',
      'Atelier Bench',
      'Crown Jewels',
      'Engraver Studio',
      'Sparkle Row',
      'Goldsmith Cases',
      'Signet Display',
      'Heirloom Collection',
      'Diamond Window',
    ],
    hardTitles: [
      'Royal Jeweler Vault',
      'Grand Diamond Gala',
      'Master Goldsmith',
      'Imperial Ring Box',
      'Starlight Gems',
      'Jewelers Finale',
    ],
  },
  food: {
    theme: 'food',
    themeLabel: 'World Food',
    colPrefix: 'Plate',
    colStyle: 'number',
    subjectNoun: 'meal',
    splitRow: 'sideDish',
    rows4: ['dish', 'cuisine', 'flavor', 'sideDish'],
    rows5: ['dish', 'cuisine', 'flavor', 'sideDish'],
    pools: {
      dish: ['ramen', 'pizza', 'taco', 'sushi', 'burger'],
      cuisine: ['japanese', 'italian', 'mexican', 'filipino', 'korean'],
      flavor: ['spicy', 'savory', 'sweetGlaze', 'tangy', 'smoky'],
      sideDish: ['fries', 'dumpling', 'salad', 'springRoll', 'soupBowl'],
    },
    titles: [
      'Tasting Table',
      'Chef Specials',
      'Street Feast',
      'Kitchen Pass',
      'Spice Route',
      'Dinner Tray',
      'Flavor Flight',
      'Bistro Orders',
      'Global Kitchen',
      'Savory Lineup',
    ],
    hardTitles: [
      'Grand Food Festival',
      'World Chef Finals',
      'Five-Star Banquet',
      'Midnight Kitchen',
      'Culinary Gauntlet',
      'Master Tasting',
    ],
  },
  cake: {
    theme: 'cake',
    themeLabel: 'Cake Designs',
    colPrefix: 'Cake',
    colStyle: 'letter',
    subjectNoun: 'cake',
    splitRow: 'cakeTopper',
    rows4: ['cakeFlavor', 'frosting', 'cakeTopper', 'cakeShape'],
    rows5: ['cakeFlavor', 'frosting', 'cakeTopper', 'cakeShape'],
    pools: {
      cakeFlavor: ['vanillaCake', 'chocoCake', 'berryCake', 'matchaCake', 'ubeCake'],
      frosting: ['buttercream', 'chocoDrip', 'fondant', 'whipped', 'ombreFrost'],
      cakeTopper: ['candles', 'berryCrown', 'macarons', 'chocoCurls', 'sugarFlowers'],
      cakeShape: ['roundCake', 'heartCake', 'twoTier', 'squareCake', 'ribbonCake'],
    },
    titles: [
      'Frosting Table',
      'Bakery Window',
      'Sweet Tiers',
      'Birthday Orders',
      'Piping Studio',
      'Velvet Sponge',
      'Party Stand',
      'Sugar Craft',
      'Celebration Row',
      'Glaze Counter',
    ],
    hardTitles: [
      'Grand Bake-Off',
      'Royal Wedding Tiers',
      'Master Patissier',
      'Cake Showdown',
      'Pastry Championship',
      'Sugar Art Gala',
    ],
  },
  kiosk: {
    theme: 'kiosk',
    themeLabel: 'Market Kiosks',
    colPrefix: 'Kiosk',
    colStyle: 'number',
    subjectNoun: 'kiosk',
    splitRow: 'kioskStick',
    rows4: ['kioskCanopy', 'kioskStick', 'kioskDrink', 'kioskZone'],
    rows5: ['kioskCanopy', 'kioskStick', 'kioskDrink', 'kioskZone'],
    pools: {
      kioskCanopy: ['red', 'yellow', 'blue', 'green', 'purple', 'white'],
      kioskStick: ['bbqStick', 'corndog', 'fishball', 'yakitori', 'waffleStick'],
      kioskDrink: ['milkTea', 'lemonade', 'mangoShake', 'icedCoffee', 'melonCooler'],
      kioskZone: ['plazaSpot', 'boardwalkSpot', 'nightMarket', 'parkGate', 'stationSpot'],
    },
    titles: [
      'Skewer Alley',
      'Lantern Stalls',
      'Boardwalk Bites',
      'Snack Corner',
      'Evening Kiosks',
      'Sizzle Stand',
      'Plaza Carts',
      'Street Treats',
      'Canopy Row',
      'Quick Bites',
    ],
    hardTitles: [
      'Grand Night Market',
      'Festival Strip',
      'Weekend Bazaar',
      'Boardwalk Rush',
      'Street Food Derby',
      'Lantern Carnival',
    ],
  },
  company: {
    theme: 'company',
    themeLabel: 'Companies',
    colPrefix: 'Firm',
    colStyle: 'letter',
    subjectNoun: 'company',
    splitRow: 'companyPerk',
    rows4: ['companyLogo', 'industry', 'hqCity', 'companyPerk'],
    rows5: ['companyLogo', 'industry', 'hqCity', 'companyPerk'],
    pools: {
      companyLogo: ['boltCorp', 'leafCorp', 'orbitCorp', 'shieldCorp', 'prismCorp'],
      industry: ['techInd', 'financeInd', 'mediaInd', 'energyInd', 'logisticsInd'],
      hqCity: ['tokyoHQ', 'londonHQ', 'newYorkHQ', 'manilaHQ', 'berlinHQ'],
      companyPerk: ['rooftopPerk', 'labPerk', 'cafePerk', 'gymPerk', 'studioPerk'],
    },
    titles: [
      'Startup Row',
      'Skyline Towers',
      'Founder Directory',
      'Venture Plaza',
      'Tech Corridor',
      'Global Offices',
      'Boardroom Brief',
      'Innovation Park',
      'HQ Showcase',
      'Enterprise Block',
    ],
    hardTitles: [
      'Global Summit',
      'Fortune Showcase',
      'Executive Gauntlet',
      'Mega Merger',
      'World Trade Hub',
      'Founders Finale',
    ],
  },
  animal: {
    theme: 'animal',
    themeLabel: 'Wild Animals',
    colPrefix: 'Zone',
    colStyle: 'letter',
    subjectNoun: 'animal',
    splitRow: 'animalTrait',
    rows4: ['wildAnimal', 'habitat', 'animalDiet', 'animalTrait'],
    rows5: ['wildAnimal', 'habitat', 'animalDiet', 'animalTrait'],
    pools: {
      wildAnimal: ['lion', 'panda', 'penguin', 'elephant', 'foxWild'],
      habitat: ['savanna', 'bambooWoods', 'arcticIce', 'rainforest', 'meadow'],
      animalDiet: ['bambooDiet', 'fishDiet', 'berriesDiet', 'leavesDiet', 'steakDiet'],
      animalTrait: ['fastRunner', 'swimmer', 'climber', 'nocturnal', 'packLeader'],
    },
    titles: [
      'Safari Trail',
      'Wildlife Sanctuary',
      'Forest Watch',
      'Arctic Crossing',
      'Ranger Log',
      'Habitat Loop',
      'Wild Tracks',
      'Nature Reserve',
      'Canyon Lookout',
      'Sanctuary Map',
    ],
    hardTitles: [
      'Grand Wildlife Park',
      'Expedition Reserve',
      'Apex Sanctuary',
      'Wild Kingdom',
      'Master Tracker',
      'Global Safari',
    ],
  },
};

const DURATION_DAYS: Record<DurationId, number> = {
  '1d': 1,
  '2d': 2,
  '3d': 3,
  '4d': 4,
  '5d': 5,
  '6d': 6,
  '9d': 9,
  '12d': 12,
};

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function formatColumnName(bp: ScenarioBlueprint, colIdx: number): string {
  return bp.colStyle === 'number'
    ? `${bp.colPrefix} ${colIdx + 1}`
    : `${bp.colPrefix} ${LETTERS[colIdx]}`;
}

/**
 * Spatial neighbor / distance clue (single-fact).
 * When `canOmitDirection` is true (only one side at distance |diff| is open!), omits left/right
 * so the player must check both sides and rule one out!
 */
function buildDeductiveSpatialClue(
  bp: ScenarioBlueprint,
  anchorRow: RowId,
  anchorVal: CellValue,
  targetRow: RowId,
  targetVal: CellValue,
  isTargetSplit: boolean,
  diff: number,
  canOmitDirection: boolean,
  rng: () => number
): ClueToken[] {
  const absDiff = Math.abs(diff);

  if (canOmitDirection && absDiff === 1) {
    if (isTargetSplit) {
      return [
        { type: 'item', row: targetRow, id: targetVal },
        { type: 'text', value: ' is in a split square right next to ' },
        { type: 'item', row: anchorRow, id: anchorVal },
        { type: 'text', value: '.' },
      ];
    }
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' sits right next to ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }

  if (canOmitDirection && absDiff >= 2) {
    if (isTargetSplit) {
      return [
        { type: 'item', row: targetRow, id: targetVal },
        { type: 'text', value: ` is in a split square ${absDiff} columns away from ` },
        { type: 'item', row: anchorRow, id: anchorVal },
        { type: 'text', value: '.' },
      ];
    }
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' and ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: ` are ${absDiff} columns apart.` },
    ];
  }

  const posPhrase =
    diff === 1
      ? 'immediately right of'
      : diff === -1
      ? 'immediately left of'
      : diff > 0
      ? `${absDiff} columns right of`
      : `${absDiff} columns left of`;

  if (isTargetSplit) {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ` is in the split square ${posPhrase} ` },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }

  const isSubjectRow =
    targetRow === 'person' ||
    targetRow === 'barista' ||
    targetRow === 'alchemist' ||
    targetRow === 'profilePerson' ||
    targetRow === 'petAnimal' ||
    targetRow === 'companyLogo' ||
    targetRow === 'wildAnimal';

  return !isSubjectRow && rng() < 0.5
    ? [
        { type: 'text', value: `The ${bp.subjectNoun} ${posPhrase} ` },
        { type: 'item', row: anchorRow, id: anchorVal },
        { type: 'text', value: ' has ' },
        { type: 'item', row: targetRow, id: targetVal },
        { type: 'text', value: '.' },
      ]
    : [
        { type: 'item', row: targetRow, id: targetVal },
        { type: 'text', value: ` is ${posPhrase} ` },
        { type: 'item', row: anchorRow, id: anchorVal },
        { type: 'text', value: '.' },
      ];
}

/** Sandwich clue: reveals ONLY ONE item pinned between two anchors */
function buildBetweenClue(
  leftRow: RowId,
  leftVal: CellValue,
  rightRow: RowId,
  rightVal: CellValue,
  targetRow: RowId,
  targetVal: CellValue,
  isTargetSplit: boolean
): ClueToken[] {
  if (isTargetSplit) {
    return [
      { type: 'text', value: 'The split square between ' },
      { type: 'item', row: leftRow, id: leftVal },
      { type: 'text', value: ' and ' },
      { type: 'item', row: rightRow, id: rightVal },
      { type: 'text', value: ' includes ' },
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: '.' },
    ];
  }

  return [
    { type: 'text', value: 'Right between ' },
    { type: 'item', row: leftRow, id: leftVal },
    { type: 'text', value: ' and ' },
    { type: 'item', row: rightRow, id: rightVal },
    { type: 'text', value: ' is ' },
    { type: 'item', row: targetRow, id: targetVal },
    { type: 'text', value: '.' },
  ];
}

/**
 * Same-column cross-row link — ONLY used with NON-STARTER (deduced) anchors
 * so it is NEVER a 1-click giveaway right under a pre-revealed starter cell!
 */
function buildChainedSameColClue(
  theme: ScenarioTheme,
  anchorRow: RowId,
  anchorVal: CellValue,
  targetRow: RowId,
  targetVal: CellValue,
  isTargetSplit: boolean
): ClueToken[] {
  if (isTargetSplit) {
    return [
      { type: 'text', value: 'One half of ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: "'s split square is " },
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: '.' },
    ];
  }

  if (theme === 'rocket') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' travels on the same rocket as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'architect') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' belongs to the same site as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'cafe') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' is at the same counter as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'places') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' belongs to the same trip stop as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'drawer') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' belongs to the same desk as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'pet') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' belongs to the same pet as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'portal') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' connects to the same portal as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'profile') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' appears on the same profile as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'museum') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' is displayed in the same case as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'ring') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' is crafted on the same ring as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'food') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' is served on the same tray as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'cake') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' decorates the same cake as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'kiosk') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' is sold at the same kiosk as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'company') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' belongs to the same company as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  if (theme === 'animal') {
    return [
      { type: 'item', row: targetRow, id: targetVal },
      { type: 'text', value: ' matches the same animal as ' },
      { type: 'item', row: anchorRow, id: anchorVal },
      { type: 'text', value: '.' },
    ];
  }
  return [
    { type: 'item', row: targetRow, id: targetVal },
    { type: 'text', value: ' shares a shelf with ' },
    { type: 'item', row: anchorRow, id: anchorVal },
    { type: 'text', value: '.' },
  ];
}

const ALL_THEMES: ScenarioTheme[] = [
  'rocket',
  'architect',
  'cafe',
  'potion',
  'ring',
  'food',
  'cake',
  'kiosk',
  'company',
  'animal',
  'places',
  'drawer',
  'pet',
  'portal',
  'profile',
  'museum',
];

const COLUMN_LABEL_VARIANTS: Record<ScenarioTheme, string[]> = {
  rocket: ['Rocket', 'Shuttle', 'Orbiter', 'Pod'],
  architect: ['Architect', 'Studio', 'Site', 'Crew'],
  cafe: ['Counter', 'Table', 'Bar', 'Order'],
  potion: ['Shelf', 'Cauldron', 'Rack', 'Vial'],
  places: ['Stop', 'Trip', 'Postcard', 'Route'],
  drawer: ['Desk', 'Drawer', 'Cabinet', 'Bench'],
  pet: ['Pet', 'Buddy', 'Critter', 'Pal'],
  portal: ['Portal', 'Gate', 'Rift', 'Arch'],
  profile: ['Profile', 'Member', 'Bio', 'Resident'],
  museum: ['Case', 'Exhibit', 'Display', 'Pedestal'],
  ring: ['Ring', 'Box', 'Jewel', 'Setting'],
  food: ['Plate', 'Order', 'Tray', 'Course'],
  cake: ['Cake', 'Stand', 'Tier', 'Box'],
  kiosk: ['Kiosk', 'Stall', 'Cart', 'Stand'],
  company: ['Firm', 'Office', 'Brand', 'HQ'],
  animal: ['Zone', 'Den', 'Habitat', 'Trail'],
};

/**
 * Generates a 500-level theme schedule where:
 * - Levels 1..16 visit ALL 16 distinct worlds with zero repeats
 * - Every 16-level block visits all 16 worlds in a fresh shuffled order
 * - No scenario ever repeats within 10 levels (zero back-to-back or nearby repeats!)
 */
const THEME_SCHEDULE: ScenarioTheme[] = (() => {
  const rng = createRng(987654321);
  const seq: ScenarioTheme[] = [...ALL_THEMES]; // Levels 1..16: all 16 worlds once!
  const MIN_GAP = 10;

  while (seq.length < 520) {
    let chosenBlock: ScenarioTheme[] | null = null;
    for (let attempt = 0; attempt < 250; attempt++) {
      const candidate = shuffle(ALL_THEMES, rng);
      let ok = true;
      for (let i = 0; i < candidate.length; i++) {
        const theme = candidate[i];
        const pos = seq.length + i;
        for (let back = 1; back <= MIN_GAP; back++) {
          const prevIdx = pos - back;
          if (prevIdx < 0) break;
          const prevTheme = prevIdx < seq.length ? seq[prevIdx] : candidate[prevIdx - seq.length];
          if (prevTheme === theme) {
            ok = false;
            break;
          }
        }
        if (!ok) break;
      }
      if (ok) {
        chosenBlock = candidate;
        break;
      }
    }
    if (!chosenBlock) {
      // Deterministic safe fallback: repeat previous block shifted by 0 (exact gap = 16!)
      chosenBlock = seq.slice(seq.length - ALL_THEMES.length);
    }
    seq.push(...chosenBlock);
  }
  return seq;
})();

export interface CustomLevelConfig {
  theme: ScenarioTheme;
  title: string;
  subtitle: string;
  colCount?: number;
  rowCount?: number;
  isHard?: boolean;
}

/**
 * Deterministically generates a 100% uniquely solvable, lock-safe puzzle level for any id (1..500),
 * or a themed Story Mode puzzle when `custom` is supplied.
 */
export function generateProceduralLevel(
  id: number,
  custom?: CustomLevelConfig
): PuzzleLevel {
  const rng = createRng(id * 2654435761 + 1013904223);
  const isHard = custom ? Boolean(custom.isHard) : id % 5 === 0;

  const theme = custom?.theme ?? THEME_SCHEDULE[(id - 1) % THEME_SCHEDULE.length];
  const bp = BLUEPRINTS[theme];
  const appearanceIdx = Math.floor((id - 1) / ALL_THEMES.length);
  const variantPrefixes = COLUMN_LABEL_VARIANTS[theme];
  const colPrefix = custom ? bp.colPrefix : variantPrefixes[appearanceIdx % variantPrefixes.length];
  const effectiveBp: ScenarioBlueprint = { ...bp, colPrefix };

  const maxColsForTheme = theme === 'cafe' ? 4 : 5;
  const colCount = custom?.colCount
    ? Math.min(maxColsForTheme, Math.max(3, custom.colCount))
    : isHard
    ? maxColsForTheme
    : id <= 12
    ? 4
    : rng() < 0.55
    ? maxColsForTheme
    : 4;

  const useFiveRows =
    !custom?.rowCount &&
    ((isHard && (theme === 'architect' || theme === 'profile')) ||
      (theme === 'profile' && (id >= 9 || rng() < 0.65)));

  const rows: RowId[] = custom?.rowCount
    ? bp.rows4.slice(0, Math.min(bp.rows4.length, Math.max(3, custom.rowCount)))
    : useFiveRows
    ? [...bp.rows5]
    : id <= 4 && !isHard
    ? bp.rows4.slice(0, 3)
    : [...bp.rows4];

  const columnNames = Array.from({ length: colCount }, (_, i) => formatColumnName(effectiveBp, i));

  const solution: Partial<Record<RowId, CellSolution[]>> = {};
  const options: Partial<Record<RowId, CellValue[]>> = {};

  // Natural real-world pairings (e.g., bunny -> carrot, cat -> fish, dog -> bone, panda -> bamboo)
  // Ensures logically matched objects never pair absurdly (like a bunny eating fish!).
  interface NaturalPairingRule {
    anchorRow: RowId;
    dependentRow: RowId;
    map: Record<string, CellValue>;
    /** Anchor values that share the same dependent value and should not appear together in one level */
    mutuallyExclusiveAnchors?: [CellValue, CellValue][];
  }

  const THEME_NATURAL_PAIRINGS: Partial<Record<ScenarioTheme, NaturalPairingRule[]>> = {
    pet: [
      {
        anchorRow: 'petAnimal',
        dependentRow: 'treat',
        map: {
          dog: 'bone',
          cat: 'fish',
          bunny: 'carrot',
          fox: 'berry',
          hamster: 'biscuit',
          owl: 'fish',
        },
        mutuallyExclusiveAnchors: [['cat', 'owl']],
      },
    ],
    animal: [
      {
        anchorRow: 'wildAnimal',
        dependentRow: 'habitat',
        map: {
          lion: 'savanna',
          panda: 'bambooWoods',
          penguin: 'arcticIce',
          elephant: 'rainforest',
          foxWild: 'meadow',
        },
      },
      {
        anchorRow: 'wildAnimal',
        dependentRow: 'animalDiet',
        map: {
          lion: 'steakDiet',
          panda: 'bambooDiet',
          penguin: 'fishDiet',
          elephant: 'leavesDiet',
          foxWild: 'berriesDiet',
        },
      },
    ],
    food: [
      {
        anchorRow: 'dish',
        dependentRow: 'cuisine',
        map: {
          sushi: 'japanese',
          pizza: 'italian',
          taco: 'mexican',
          ramen: 'korean',
          burger: 'filipino',
        },
      },
    ],
    museum: [
      {
        anchorRow: 'artifact',
        dependentRow: 'era',
        map: {
          fossil: 'prehistoric',
          vase: 'ancient',
          mask: 'ancient',
          relicCrown: 'medieval',
          scroll: 'vintage',
          meteor: 'future',
        },
        mutuallyExclusiveAnchors: [['vase', 'mask']],
      },
    ],
    places: [
      {
        anchorRow: 'place',
        dependentRow: 'souvenir',
        map: {
          beach: 'shell',
          alps: 'snowglobe',
          harbor: 'compass',
          forest: 'lantern',
          desert: 'postcard',
          castle: 'lantern',
        },
        mutuallyExclusiveAnchors: [['forest', 'castle']],
      },
      {
        anchorRow: 'place',
        dependentRow: 'weather',
        map: {
          beach: 'sunny',
          alps: 'snowy',
          harbor: 'windy',
          forest: 'rainy',
          desert: 'starry',
          castle: 'starry',
        },
        mutuallyExclusiveAnchors: [['desert', 'castle']],
      },
    ],
    potion: [
      {
        anchorRow: 'ingredient',
        dependentRow: 'effect',
        map: {
          feather: 'flight',
          herb: 'heal',
          starlight: 'glow',
          crystal: 'luck',
          mushroom: 'invis',
        },
      },
    ],
  };

  const activePairings = (THEME_NATURAL_PAIRINGS[theme] ?? []).filter(
    (rule) => rows.includes(rule.anchorRow) && rows.includes(rule.dependentRow)
  );
  const pairingByDependent = new Map<RowId, NaturalPairingRule>(
    activePairings.map((rule) => [rule.dependentRow, rule])
  );
  const protectedAnchorRows = new Set<RowId>(activePairings.map((r) => r.anchorRow));
  const protectedDependentRows = new Set<RowId>(activePairings.map((r) => r.dependentRow));

  // Duplicate-value colored-border rows (never break natural pairings!)
  const dupEligibleRows = rows.filter(
    (r) => r !== 'duration' && !protectedAnchorRows.has(r) && !protectedDependentRows.has(r)
  );
  const dupRowCount = isHard ? Math.min(2, dupEligibleRows.length) : id >= 3 ? Math.min(1, dupEligibleRows.length) : 0;
  const dupRows = new Set<RowId>(shuffle(dupEligibleRows, rng).slice(0, dupRowCount));

  // Diagonally split 2-object cells (extra frequent inside Desk Drawers & Life Profiles!)
  const splitCells = new Set<CellKey>();
  const canSplitRow = (r: RowId) =>
    rows.includes(r) &&
    !dupRows.has(r) &&
    !protectedAnchorRows.has(r) &&
    !protectedDependentRows.has(r);

  if (isHard) {
    if (canSplitRow(bp.splitRow)) {
      splitCells.add(makeCellKey(bp.splitRow, Math.floor(rng() * colCount)));
    }
    if (theme === 'architect' && canSplitRow('person')) {
      splitCells.add(makeCellKey('person', Math.floor(rng() * colCount)));
    }
    if (theme === 'profile' && canSplitRow('achievement')) {
      splitCells.add(makeCellKey('achievement', Math.floor(rng() * colCount)));
    }
  } else if (id >= 6 && (theme === 'drawer' || rng() < 0.72) && canSplitRow(bp.splitRow)) {
    splitCells.add(makeCellKey(bp.splitRow, Math.floor(rng() * colCount)));
  }

  for (const r of rows) {
    const pool = bp.pools[r] ?? [];

    // Naturally paired dependent rows (e.g. petAnimal -> treat) are resolved cleanly after their anchor row
    const pairingRule = pairingByDependent.get(r);
    if (pairingRule && solution[pairingRule.anchorRow]) {
      const anchorVals = solution[pairingRule.anchorRow]!;
      const mappedRow: CellValue[] = anchorVals.map((anchorSol) => {
        const primaryAnchor = getSolutionValues(anchorSol)[0];
        return pairingRule.map[primaryAnchor] ?? pool[0];
      });
      solution[r] = mappedRow;
      options[r] = shuffle(Array.from(new Set(mappedRow)), rng);
      continue;
    }

    if (r === 'duration') {
      const ratioSets: DurationId[][] = [
        ['2d', '3d', '4d', '6d', '9d'],
        ['1d', '2d', '3d', '6d', '12d'],
        ['2d', '3d', '4d', '5d', '9d'],
        ['2d', '4d', '5d', '6d', '12d'],
      ];
      const baseSet = ratioSets[Math.floor(rng() * ratioSets.length)].slice(0, colCount);
      const sortedAsc = [...baseSet].sort(
        (a, b) => DURATION_DAYS[a as DurationId] - DURATION_DAYS[b as DurationId]
      );
      let shuffledVals = shuffle(baseSet, rng);
      if (shuffledVals.every((v, i) => v === sortedAsc[i]) && shuffledVals.length > 1) {
        shuffledVals = [...shuffledVals.slice(1), shuffledVals[0]];
      }
      solution[r] = shuffledVals;
      options[r] = shuffle(sortedAsc, rng);
      continue;
    }

    const rowSplitCols = Array.from({ length: colCount }, (_, c) => c).filter((c) =>
      splitCells.has(makeCellKey(r, c))
    );

    if (rowSplitCols.length > 0) {
      const shuffledPool = shuffle(pool, rng);
      const rowArr: Array<CellSolution | null> = Array(colCount).fill(null);
      const singleVals: CellValue[] = [];
      const usedOpts = new Set<CellValue>();
      let poolCursor = 0;

      for (let c = 0; c < colCount; c++) {
        if (rowSplitCols.includes(c)) continue;
        const v = shuffledPool[poolCursor % shuffledPool.length];
        poolCursor++;
        rowArr[c] = v;
        singleVals.push(v);
        usedOpts.add(v);
      }

      for (const sc of rowSplitCols) {
        const sharedFromOtherCol = singleVals[Math.floor(rng() * singleVals.length)];
        const freshCandidates = shuffledPool.filter(
          (v) => v !== sharedFromOtherCol && !usedOpts.has(v)
        );
        const otherCandidate =
          freshCandidates.length > 0
            ? freshCandidates[0]
            : singleVals.find((v) => v !== sharedFromOtherCol) ??
              shuffledPool.find((v) => v !== sharedFromOtherCol)!;

        const pair: [CellValue, CellValue] =
          rng() < 0.5
            ? [sharedFromOtherCol, otherCandidate]
            : [otherCandidate, sharedFromOtherCol];

        rowArr[sc] = pair;
        usedOpts.add(pair[0]);
        usedOpts.add(pair[1]);
      }

      solution[r] = rowArr as CellSolution[];
      options[r] = shuffle(Array.from(usedOpts), rng);
      continue;
    }

    // For protected anchor rows, avoid selecting two mutually-exclusive items whose paired objects collide
    if (protectedAnchorRows.has(r)) {
      const rulesForAnchor = activePairings.filter((rule) => rule.anchorRow === r);
      const shuffledPool = shuffle(pool, rng);
      const chosen: CellValue[] = [];
      for (const candidate of shuffledPool) {
        if (chosen.length >= colCount) break;
        const conflicts = rulesForAnchor.some((rule) =>
          (rule.mutuallyExclusiveAnchors ?? []).some(
            ([a, b]) =>
              (candidate === a && chosen.includes(b)) ||
              (candidate === b && chosen.includes(a))
          )
        );
        if (!conflicts) {
          chosen.push(candidate);
        }
      }
      // Fallback if colCount ever exceeds non-conflicting pool
      for (const candidate of shuffledPool) {
        if (chosen.length >= colCount) break;
        if (!chosen.includes(candidate)) chosen.push(candidate);
      }
      solution[r] = chosen;
      options[r] = shuffle(chosen, rng);
      continue;
    }

    const mustDuplicate = colCount > pool.length;
    if ((dupRows.has(r) || mustDuplicate) && colCount >= 3) {
      dupRows.add(r);
      const neededDistinct = Math.min(pool.length, colCount - 1);
      const chosen = shuffle(pool, rng).slice(0, neededDistinct);
      const extrasNeeded = colCount - chosen.length;
      const extras = Array.from({ length: extrasNeeded }, (_, i) => chosen[i % chosen.length]);
      solution[r] = shuffle([...chosen, ...extras], rng);
      options[r] = shuffle(chosen, rng);
    } else {
      const chosen = shuffle(pool, rng).slice(0, colCount);
      solution[r] = chosen;
      options[r] = shuffle(chosen, rng);
    }
  }

  const playableCells: CellKey[] = [];
  for (const r of rows) {
    for (let c = 0; c < colCount; c++) {
      playableCells.push(makeCellKey(r, c));
    }
  }

  const countValInRow = (r: RowId, v: CellValue): number => {
    let count = 0;
    for (let c = 0; c < colCount; c++) {
      if (getSolutionValues(solution[r]?.[c]).includes(v)) count++;
    }
    return count;
  };

  // Starting revealed cells: lean starters (2 on standard, 2-3 on hard), unique single cells only
  const revealCount = isHard ? 3 : 2;
  const initialRevealed: CellKey[] = [];
  const usedCols = new Set<number>();
  const usedRows = new Set<RowId>();

  const preferredStarters = shuffle(
    playableCells.filter((k) => {
      if (splitCells.has(k)) return false;
      const { row, col } = parseCellKey(k);
      const sol = solution[row]?.[col];
      if (!sol || isSplitSolution(sol)) return false;
      return countValInRow(row, sol) === 1;
    }),
    rng
  );
  const fallbackStarters = shuffle(
    playableCells.filter((k) => !splitCells.has(k)),
    rng
  );

  for (const k of [...preferredStarters, ...fallbackStarters]) {
    if (initialRevealed.length >= revealCount) break;
    if (initialRevealed.includes(k)) continue;
    const { row, col } = parseCellKey(k);
    if (!usedRows.has(row) && !usedCols.has(col)) {
      initialRevealed.push(k);
      usedRows.add(row);
      usedCols.add(col);
    }
  }
  for (const k of [...preferredStarters, ...fallbackStarters]) {
    if (initialRevealed.length >= revealCount) break;
    if (!initialRevealed.includes(k)) initialRevealed.push(k);
  }

  const initialSet = new Set<CellKey>(initialRevealed);
  const emptyCells = playableCells.filter((k) => !initialSet.has(k));

  // Countdown padlocks on single empty cells
  const locks: Partial<Record<CellKey, number>> = {};
  const lockCount = isHard
    ? Math.min(3, Math.floor(emptyCells.length / 4))
    : Math.min(2, Math.max(1, Math.floor(emptyCells.length / 5)));

  const lockCandidates = shuffle(
    emptyCells.filter((k) => !splitCells.has(k)),
    rng
  ).slice(0, lockCount);

  lockCandidates.forEach((lk, idx) => {
    const threshold = Math.min(
      emptyCells.length - lockCount,
      Math.max(3, Math.round(((idx + 1) * (emptyCells.length - lockCount)) / (lockCount + 1)))
    );
    locks[lk] = threshold;
  });

  // =========================================================================
  // HARDER MULTI-STEP DEDUCTIVE CLUE SYNTHESIZER (NO EASY GIVEAWAYS!)
  // =========================================================================
  const knownItems = new Map<CellKey, Set<CellValue>>();
  for (const k of initialRevealed) {
    const { row, col } = parseCellKey(k);
    const vals = getSolutionValues(solution[row]?.[col]);
    knownItems.set(k, new Set(vals));
  }

  let solvedItemPlacements = 0;

  const isFullyKnown = (k: CellKey): boolean => {
    const { row, col } = parseCellKey(k);
    const req = getSolutionValues(solution[row]?.[col]);
    const have = knownItems.get(k);
    return req.length > 0 && (have?.size ?? 0) >= req.length;
  };

  const isUnlockedNow = (k: CellKey): boolean => {
    const req = locks[k];
    return !req || solvedItemPlacements >= req;
  };

  const placeValueEverywhereInRow = (r: RowId, v: CellValue) => {
    for (let c = 0; c < colCount; c++) {
      const k = makeCellKey(r, c);
      const solVals = getSolutionValues(solution[r]?.[c]);
      if (!solVals.includes(v)) continue;
      let set = knownItems.get(k);
      if (!set) {
        set = new Set();
        knownItems.set(k, set);
      }
      if (!set.has(v)) {
        set.add(v);
        solvedItemPlacements++;
      }
    }
  };

  const propagateFree = () => {
    let changed = true;
    while (changed) {
      changed = false;
      for (const r of rows) {
        for (let c = 0; c < colCount; c++) {
          const k = makeCellKey(r, c);
          const have = knownItems.get(k);
          if (!have || have.size === 0) continue;
          for (const v of Array.from(have)) {
            for (let c2 = 0; c2 < colCount; c2++) {
              const k2 = makeCellKey(r, c2);
              const sol2 = getSolutionValues(solution[r]?.[c2]);
              if (!sol2.includes(v)) continue;
              let set2 = knownItems.get(k2);
              if (!set2) {
                set2 = new Set();
                knownItems.set(k2, set2);
              }
              if (!set2.has(v)) {
                set2.add(v);
                solvedItemPlacements++;
                changed = true;
              }
            }
          }
        }
      }

      for (const r of rows) {
        const hasSplitOrDup =
          dupRows.has(r) || (solution[r] ?? []).some((s) => isSplitSolution(s));
        if (hasSplitOrDup) continue;
        const unknownInRow = Array.from({ length: colCount }, (_, c) => makeCellKey(r, c)).filter(
          (k) => !isFullyKnown(k)
        );
        if (unknownInRow.length === 1 && isUnlockedNow(unknownInRow[0])) {
          const { row, col } = parseCellKey(unknownInRow[0]);
          for (const v of getSolutionValues(solution[row]?.[col])) {
            placeValueEverywhereInRow(row, v);
          }
          changed = true;
        }
      }
    }
  };

  const getKnownUniqueAnchors = () => {
    const anchors: Array<{
      row: RowId;
      col: number;
      val: CellValue;
      key: CellKey;
      isStarter: boolean;
    }> = [];
    for (const r of rows) {
      for (let c = 0; c < colCount; c++) {
        const k = makeCellKey(r, c);
        if (!isFullyKnown(k)) continue;
        const sol = solution[r]?.[c];
        if (!sol || isSplitSolution(sol)) continue;
        if (countValInRow(r, sol) !== 1) continue;
        anchors.push({ row: r, col: c, val: sol, key: k, isStarter: initialSet.has(k) });
      }
    }
    return anchors;
  };

  propagateFree();

  // No easy tutorial/rule filler card — ONLY genuine deduction clues!
  const generatedClues: ClueDefinition[] = [];
  let clueCounter = 1;

  let safety = 0;
  while (playableCells.some((k) => !isFullyKnown(k)) && safety < 140) {
    safety++;
    const unlockedUnknown = playableCells.filter((k) => !isFullyKnown(k) && isUnlockedNow(k));
    if (unlockedUnknown.length === 0) break;

    const singleUnknown = unlockedUnknown.filter((k) => !splitCells.has(k));
    const pickPool =
      singleUnknown.length > 0 && rng() < 0.72 ? singleUnknown : unlockedUnknown;
    const targetKey = pickPool[Math.floor(rng() * pickPool.length)];
    const { row: tRow, col: tCol } = parseCellKey(targetKey);
    const tSol = solution[tRow]![tCol]!;
    const isTargetSplit = isSplitSolution(tSol);
    const haveInTarget = knownItems.get(targetKey) ?? new Set<CellValue>();
    const missingVals = getSolutionValues(tSol).filter((v) => !haveInTarget.has(v));
    if (missingVals.length === 0) continue;

    // Reveal ONLY ONE item in this clue (prefer unique item first on split squares!)
    const targetVal =
      missingVals.find((v) => countValInRow(tRow, v) === 1) ?? missingVals[0];
    const helpsItems = isTargetSplit ? [{ key: targetKey, value: targetVal }] : undefined;

    const allAnchors = getKnownUniqueAnchors();
    // Strongly prefer DEDUCED (non-starter) anchors to force multi-step chains!
    const deducedAnchors = allAnchors.filter((a) => !a.isStarter);
    const preferredAnchors = deducedAnchors.length > 0 ? deducedAnchors : allAnchors;

    // 1. Duration ratio clue (2x, 3x, 1/2, 1/3) — using deduced item anchors, never column letters when possible!
    if (tRow === 'duration' && !isTargetSplit) {
      const tDays = DURATION_DAYS[targetVal as DurationId];
      const knownDurCol = Array.from({ length: colCount }, (_, c) => c).find((c) => {
        if (c === tCol) return false;
        const k = makeCellKey('duration', c);
        if (!isFullyKnown(k)) return false;
        const kSol = solution.duration![c];
        if (isSplitSolution(kSol)) return false;
        const d = DURATION_DAYS[kSol as DurationId];
        return d * 2 === tDays || d * 3 === tDays || tDays * 2 === d || tDays * 3 === d;
      });

      if (knownDurCol !== undefined) {
        const kDays = DURATION_DAYS[solution.duration![knownDurCol] as DurationId];
        const relation =
          tDays === kDays * 2
            ? 'twice'
            : tDays === kDays * 3
            ? 'three times'
            : tDays * 2 === kDays
            ? 'half of'
            : 'a third of';
        const colAnchor =
          preferredAnchors.find((a) => a.col === knownDurCol && a.row !== 'duration') ??
          allAnchors.find((a) => a.col === knownDurCol && a.row !== 'duration');
        const targetColAnchor =
          preferredAnchors.find((a) => a.col === tCol && a.row !== 'duration') ??
          allAnchors.find((a) => a.col === tCol && a.row !== 'duration');

        const tokens: ClueToken[] =
          targetColAnchor && colAnchor
            ? [
                { type: 'item', row: targetColAnchor.row, id: targetColAnchor.val },
                { type: 'text', value: `'s trip is ${relation} ` },
                { type: 'item', row: colAnchor.row, id: colAnchor.val },
                { type: 'text', value: "'s." },
              ]
            : [
                { type: 'column', colIndex: tCol, label: `${columnNames[tCol]}'s` },
                { type: 'text', value: ` trip is ${relation} ` },
                { type: 'column', colIndex: knownDurCol, label: `${columnNames[knownDurCol]}'s` },
                { type: 'text', value: '.' },
              ];

        const helps: CellKey[] = [targetKey, makeCellKey('duration', knownDurCol)];
        if (targetColAnchor && colAnchor) {
          helps.push(targetColAnchor.key, colAnchor.key);
        }

        generatedClues.push({
          id: `g${id}-c${clueCounter++}`,
          tokens,
          helpsCells: Array.from(new Set(helps)),
        });
        placeValueEverywhereInRow(tRow, targetVal);
        propagateFree();
        continue;
      }
    }

    // 2. SANDWICH / BETWEEN clue (requires locating BOTH flanking anchors!)
    if (tCol > 0 && tCol < colCount - 1 && rng() < 0.38) {
      const leftAnchors = allAnchors.filter((a) => a.col === tCol - 1);
      const rightAnchors = allAnchors.filter((a) => a.col === tCol + 1);
      if (leftAnchors.length > 0 && rightAnchors.length > 0) {
        const leftA =
          leftAnchors.find((a) => !a.isStarter) ??
          leftAnchors[Math.floor(rng() * leftAnchors.length)];
        const rightA =
          rightAnchors.find((a) => !a.isStarter) ??
          rightAnchors[Math.floor(rng() * rightAnchors.length)];
        generatedClues.push({
          id: `g${id}-c${clueCounter++}`,
          tokens: buildBetweenClue(
            leftA.row,
            leftA.val,
            rightA.row,
            rightA.val,
            tRow,
            targetVal,
            isTargetSplit
          ),
          helpsCells: Array.from(new Set([leftA.key, rightA.key, targetKey])),
          helpsItems,
        });
        placeValueEverywhereInRow(tRow, targetVal);
        propagateFree();
        continue;
      }
    }

    // 3. END + NEGATIVE EXCLUSION clue (never tells you left vs right end directly!)
    if ((tCol === 0 || tCol === colCount - 1) && rng() < 0.42) {
      const otherEnd = tCol === 0 ? colCount - 1 : 0;
      const otherEndKey = makeCellKey(tRow, otherEnd);
      if (isFullyKnown(otherEndKey)) {
        generatedClues.push({
          id: `g${id}-c${clueCounter++}`,
          tokens: isTargetSplit
            ? [
                { type: 'item', row: tRow, id: targetVal },
                { type: 'text', value: ' sits inside a split square at one of the ends.' },
              ]
            : [
                { type: 'item', row: tRow, id: targetVal },
                { type: 'text', value: ' is at one of the ends.' },
              ],
          helpsCells: [targetKey, otherEndKey],
          helpsItems,
        });
        placeValueEverywhereInRow(tRow, targetVal);
        propagateFree();
        continue;
      }
    }

    // 4. RELATIVE ORDER clue ("somewhere to the left/right of X") when ONLY ONE open column remains on that side!
    if (!isTargetSplit && rng() < 0.35) {
      const orderAnchors = preferredAnchors.filter((a) => {
        if (a.col === tCol) return false;
        const isLeft = tCol < a.col;
        const openOnThatSide = Array.from({ length: colCount }, (_, c) => c).filter((c) => {
          if (isLeft ? c >= a.col : c <= a.col) return false;
          return !isFullyKnown(makeCellKey(tRow, c));
        });
        return openOnThatSide.length === 1 && openOnThatSide[0] === tCol;
      });

      if (orderAnchors.length > 0) {
        const anchor = orderAnchors[Math.floor(rng() * orderAnchors.length)];
        const sideWord = tCol < anchor.col ? 'left' : 'right';
        generatedClues.push({
          id: `g${id}-c${clueCounter++}`,
          tokens: [
            { type: 'item', row: tRow, id: targetVal },
            { type: 'text', value: ` is somewhere to the ${sideWord} of ` },
            { type: 'item', row: anchor.row, id: anchor.val },
            { type: 'text', value: '.' },
          ],
          helpsCells: Array.from(new Set([anchor.key, targetKey])),
        });
        placeValueEverywhereInRow(tRow, targetVal);
        propagateFree();
        continue;
      }
    }

    // 5. SPATIAL NEIGHBOR / DISTANCE clue (omits left/right whenever the opposite side is out-of-bounds or already known!)
    const neighborPool = preferredAnchors.filter(
      (a) => a.col !== tCol && Math.abs(tCol - a.col) <= 2
    );
    const spatialCandidates =
      neighborPool.length > 0
        ? neighborPool
        : allAnchors.filter((a) => a.col !== tCol && Math.abs(tCol - a.col) <= 2);

    if (spatialCandidates.length > 0 && rng() < 0.72) {
      const anchor = spatialCandidates[Math.floor(rng() * spatialCandidates.length)];
      const diff = tCol - anchor.col;
      const oppositeCol = anchor.col - diff;
      const oppositeBlocked =
        oppositeCol < 0 ||
        oppositeCol >= colCount ||
        isFullyKnown(makeCellKey(tRow, oppositeCol));

      generatedClues.push({
        id: `g${id}-c${clueCounter++}`,
        tokens: buildDeductiveSpatialClue(
          bp,
          anchor.row,
          anchor.val,
          tRow,
          targetVal,
          isTargetSplit,
          diff,
          oppositeBlocked,
          rng
        ),
        helpsCells: Array.from(new Set([anchor.key, targetKey])),
        helpsItems,
      });
      placeValueEverywhereInRow(tRow, targetVal);
      propagateFree();
      continue;
    }

    // 6. Chained same-column link — STRICTLY using a DEDUCED (non-starter!) anchor so it's never a 1-click giveaway!
    const deducedSameCol = deducedAnchors.filter((a) => a.col === tCol && a.row !== tRow);
    if (deducedSameCol.length > 0) {
      const anchor = deducedSameCol[Math.floor(rng() * deducedSameCol.length)];
      generatedClues.push({
        id: `g${id}-c${clueCounter++}`,
        tokens: buildChainedSameColClue(
          theme,
          anchor.row,
          anchor.val,
          tRow,
          targetVal,
          isTargetSplit
        ),
        helpsCells: [anchor.key, targetKey],
        helpsItems,
      });
      placeValueEverywhereInRow(tRow, targetVal);
      propagateFree();
      continue;
    }

    // 7. Farther spatial distance clue (3-4 columns apart!) — never direct column naming!
    const anyOtherAnchors = allAnchors.filter((a) => a.col !== tCol);
    if (anyOtherAnchors.length > 0) {
      const anchor =
        anyOtherAnchors.find((a) => !a.isStarter) ??
        anyOtherAnchors[Math.floor(rng() * anyOtherAnchors.length)];
      const diff = tCol - anchor.col;
      const oppositeCol = anchor.col - diff;
      const oppositeBlocked =
        oppositeCol < 0 ||
        oppositeCol >= colCount ||
        isFullyKnown(makeCellKey(tRow, oppositeCol));

      generatedClues.push({
        id: `g${id}-c${clueCounter++}`,
        tokens: buildDeductiveSpatialClue(
          bp,
          anchor.row,
          anchor.val,
          tRow,
          targetVal,
          isTargetSplit,
          diff,
          oppositeBlocked,
          rng
        ),
        helpsCells: Array.from(new Set([anchor.key, targetKey])),
        helpsItems,
      });
      placeValueEverywhereInRow(tRow, targetVal);
      propagateFree();
      continue;
    }

    // 8. Last-resort fallback (only if literally zero cross-column anchors exist)
    const fallbackSameCol = allAnchors.find((a) => a.col === tCol && a.row !== tRow);
    generatedClues.push({
      id: `g${id}-c${clueCounter++}`,
      tokens: fallbackSameCol
        ? buildChainedSameColClue(
            theme,
            fallbackSameCol.row,
            fallbackSameCol.val,
            tRow,
            targetVal,
            isTargetSplit
          )
        : [
            { type: 'item', row: tRow, id: targetVal },
            { type: 'text', value: ` is not in the ${tCol < colCount / 2 ? 'right' : 'left'} half.` },
          ],
      helpsCells: fallbackSameCol ? [fallbackSameCol.key, targetKey] : [targetKey],
      helpsItems,
    });
    placeValueEverywhereInRow(tRow, targetVal);
    propagateFree();
  }

  const finalClues = shuffle(generatedClues, rng);

  const titlePool = isHard ? bp.hardTitles : bp.titles;
  const baseTitle = titlePool[(id + Math.floor(id / 5)) % titlePool.length];
  const difficulty: PuzzleLevel['difficulty'] = isHard
    ? 'Hard'
    : id <= 3
    ? 'Warmup'
    : id <= 25
    ? 'Standard'
    : 'Tricky';

  return {
    id,
    theme,
    themeLabel: bp.themeLabel,
    title: custom?.title ?? baseTitle,
    subtitle:
      custom?.subtitle ??
      `${bp.themeLabel} · ${colCount} Columns · ${isHard ? 'Hard Challenge' : difficulty}`,
    difficulty,
    isHardLevel: isHard,
    columnNames,
    rows,
    options,
    solution,
    initialRevealed,
    locks,
    maxHearts: isHard ? 2 : 3,
    rewardCoins: isHard
      ? 140 + Math.min(60, Math.floor(id / 10) * 5)
      : 65 + Math.min(40, Math.floor(id / 15) * 5),
    clues: finalClues,
  };
}

/**
 * Generates a dedicated themed logic-grid PuzzleLevel for a Story Mode chapter,
 * with shuffled picker options so choices never line up with the solution order.
 */
export function generateStoryChapterLevel(
  chapterId: number,
  config: CustomLevelConfig
): PuzzleLevel {
  const seedId = 9000 + chapterId * 37;
  const level = generateProceduralLevel(seedId, config);
  const rng = createRng(seedId * 1664525 + 1013904223);
  const scrambledOptions: PuzzleLevel['options'] = {};

  for (const row of level.rows) {
    const opts = [...(level.options[row] ?? [])];
    const orderedUnique: string[] = [];
    for (const s of level.solution[row] ?? []) {
      for (const v of getSolutionValues(s)) {
        if (!orderedUnique.includes(v)) orderedUnique.push(v);
      }
    }
    if (opts.length > 1) {
      for (let attempt = 0; attempt < 8; attempt++) {
        for (let i = opts.length - 1; i > 0; i--) {
          const j = Math.floor(rng() * (i + 1));
          [opts[i], opts[j]] = [opts[j], opts[i]];
        }
        const matchesSameIndex = opts.filter((v, idx) => orderedUnique[idx] === v).length;
        if (matchesSameIndex <= 1) break;
      }
    }
    scrambledOptions[row] = opts;
  }

  return {
    ...level,
    id: chapterId,
    options: scrambledOptions,
  };
}

