export type ScenarioTheme =
  | 'rocket'
  | 'architect'
  | 'cafe'
  | 'potion'
  | 'places'
  | 'drawer'
  | 'pet'
  | 'portal'
  | 'profile'
  | 'museum'
  | 'ring'
  | 'food'
  | 'cake'
  | 'kiosk'
  | 'company'
  | 'animal';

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
  | 'effect'
  // World Places scenario
  | 'place'
  | 'weather'
  | 'transport'
  | 'souvenir'
  // Desk & Drawers scenario
  | 'desk'
  | 'drawerItem'
  | 'deskGadget'
  | 'noteColor'
  // Pet Costumes scenario
  | 'petAnimal'
  | 'costume'
  | 'accessory'
  | 'treat'
  // Magic Portals scenario
  | 'portalGlow'
  | 'realm'
  | 'rune'
  | 'guardian'
  // Life Profiles scenario
  | 'profilePerson'
  | 'work'
  | 'environment'
  | 'activity'
  | 'achievement'
  // Museum Exhibits scenario
  | 'galleryColor'
  | 'artifact'
  | 'era'
  | 'displayCase'
  // Ring Designs scenario
  | 'ringBand'
  | 'ringGem'
  | 'ringMotif'
  | 'ringBox'
  // World Food scenario
  | 'dish'
  | 'cuisine'
  | 'flavor'
  | 'sideDish'
  // Cake Designs scenario
  | 'cakeFlavor'
  | 'frosting'
  | 'cakeTopper'
  | 'cakeShape'
  // Street Kiosk / Stick Snacks scenario
  | 'kioskCanopy'
  | 'kioskStick'
  | 'kioskDrink'
  | 'kioskZone'
  // Company Profiles scenario
  | 'companyLogo'
  | 'industry'
  | 'hqCity'
  | 'companyPerk'
  // Wild Animals scenario
  | 'wildAnimal'
  | 'habitat'
  | 'animalDiet'
  | 'animalTrait';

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

// World Places scenario items
export type PlaceId = 'beach' | 'alps' | 'castle' | 'desert' | 'forest' | 'harbor';
export type WeatherId = 'sunny' | 'rainy' | 'snowy' | 'windy' | 'starry';
export type TransportId = 'train' | 'ship' | 'balloon' | 'bike' | 'plane';
export type SouvenirId = 'compass' | 'shell' | 'lantern' | 'postcard' | 'snowglobe';

// Desk & Drawers scenario items
export type DeskId = 'oak' | 'ivory' | 'mint' | 'walnut' | 'draft';
export type DrawerItemId = 'keys' | 'scissors' | 'tape' | 'coins' | 'notebook' | 'stamp';
export type DeskGadgetId = 'lamp' | 'mug' | 'plant' | 'clock' | 'globe';

// Pet Costumes scenario items
export type PetAnimalId = 'dog' | 'cat' | 'bunny' | 'owl' | 'fox' | 'hamster';
export type CostumeId = 'pirate' | 'wizard' | 'chefHat' | 'hero' | 'royal' | 'detective';
export type AccessoryId = 'cape' | 'bowtie' | 'glasses' | 'scarf' | 'bell' | 'boots';
export type TreatId = 'bone' | 'fish' | 'carrot' | 'berry' | 'biscuit';

// Magic Portals scenario items
export type RealmId = 'skyisles' | 'crystals' | 'clockwork' | 'deepsea' | 'starforge';
export type RuneId = 'sunRune' | 'moonRune' | 'boltRune' | 'leafRune' | 'spiralRune';
export type GuardianId = 'golem' | 'phoenix' | 'griffin' | 'sprite' | 'dragon';

// Life Profiles scenario items
export type ProfilePersonId = 'ava' | 'liam' | 'nora' | 'kenji' | 'priya' | 'lucas';
export type WorkId = 'chef' | 'doctor' | 'pilot' | 'artist' | 'coder' | 'botanist';
export type EnvironmentId = 'coast' | 'woodland' | 'cityLoft' | 'mountain' | 'greenhouse';
export type ActivityId = 'painting' | 'cycling' | 'chess' | 'baking' | 'hiking' | 'guitar';
export type AchievementId = 'goldMedal' | 'patent' | 'trophy' | 'bestseller' | 'marathon';

// Museum Exhibits scenario items
export type ArtifactId = 'fossil' | 'mask' | 'vase' | 'relicCrown' | 'scroll' | 'meteor';
export type EraId = 'prehistoric' | 'ancient' | 'medieval' | 'vintage' | 'future';
export type DisplayCaseId = 'dome' | 'velvet' | 'vault' | 'frame' | 'pedestal';

// Ring Designs scenario items
export type RingBandId = 'goldBand' | 'silverBand' | 'roseBand' | 'platinumBand' | 'onyxBand';
export type RingGemId = 'diamond' | 'rubyGem' | 'sapphireGem' | 'emeraldGem' | 'pearlGem';
export type RingMotifId = 'heartMotif' | 'floralMotif' | 'crownMotif' | 'infinityMotif' | 'starMotif';
export type RingBoxId = 'velvetRed' | 'velvetNavy' | 'velvetTeal' | 'velvetCream' | 'velvetPlum';

// World Food scenario items
export type DishId = 'ramen' | 'pizza' | 'taco' | 'sushi' | 'burger';
export type CuisineId = 'japanese' | 'italian' | 'mexican' | 'filipino' | 'korean';
export type FlavorId = 'spicy' | 'savory' | 'sweetGlaze' | 'tangy' | 'smoky';
export type SideDishId = 'fries' | 'dumpling' | 'salad' | 'springRoll' | 'soupBowl';

// Cake Designs scenario items
export type CakeFlavorId = 'vanillaCake' | 'chocoCake' | 'berryCake' | 'matchaCake' | 'ubeCake';
export type FrostingId = 'buttercream' | 'chocoDrip' | 'fondant' | 'whipped' | 'ombreFrost';
export type CakeTopperId = 'candles' | 'berryCrown' | 'macarons' | 'chocoCurls' | 'sugarFlowers';
export type CakeShapeId = 'roundCake' | 'heartCake' | 'twoTier' | 'squareCake' | 'ribbonCake';

// Street Kiosk / Stick Snacks scenario items
export type KioskStickId = 'bbqStick' | 'corndog' | 'fishball' | 'yakitori' | 'waffleStick';
export type KioskDrinkId = 'milkTea' | 'lemonade' | 'mangoShake' | 'icedCoffee' | 'melonCooler';
export type KioskZoneId = 'plazaSpot' | 'boardwalkSpot' | 'nightMarket' | 'parkGate' | 'stationSpot';

// Company Profiles scenario items
export type CompanyLogoId = 'boltCorp' | 'leafCorp' | 'orbitCorp' | 'shieldCorp' | 'prismCorp';
export type IndustryId = 'techInd' | 'financeInd' | 'mediaInd' | 'energyInd' | 'logisticsInd';
export type HqCityId = 'tokyoHQ' | 'londonHQ' | 'newYorkHQ' | 'manilaHQ' | 'berlinHQ';
export type CompanyPerkId = 'rooftopPerk' | 'labPerk' | 'cafePerk' | 'gymPerk' | 'studioPerk';

// Wild Animals scenario items
export type WildAnimalId = 'lion' | 'panda' | 'penguin' | 'elephant' | 'foxWild';
export type HabitatId = 'savanna' | 'bambooWoods' | 'arcticIce' | 'rainforest' | 'meadow';
export type AnimalDietId = 'bambooDiet' | 'fishDiet' | 'berriesDiet' | 'leavesDiet' | 'steakDiet';
export type AnimalTraitId = 'fastRunner' | 'swimmer' | 'climber' | 'nocturnal' | 'packLeader';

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
  | EffectId
  | PlaceId
  | WeatherId
  | TransportId
  | SouvenirId
  | DeskId
  | DrawerItemId
  | DeskGadgetId
  | PetAnimalId
  | CostumeId
  | AccessoryId
  | TreatId
  | RealmId
  | RuneId
  | GuardianId
  | ProfilePersonId
  | WorkId
  | EnvironmentId
  | ActivityId
  | AchievementId
  | ArtifactId
  | EraId
  | DisplayCaseId
  | RingBandId
  | RingGemId
  | RingMotifId
  | RingBoxId
  | DishId
  | CuisineId
  | FlavorId
  | SideDishId
  | CakeFlavorId
  | FrostingId
  | CakeTopperId
  | CakeShapeId
  | KioskStickId
  | KioskDrinkId
  | KioskZoneId
  | CompanyLogoId
  | IndustryId
  | HqCityId
  | CompanyPerkId
  | WildAnimalId
  | HabitatId
  | AnimalDietId
  | AnimalTraitId;

/** Single-object cell or diagonally split 2-object duo cell */
export type CellSolution = CellValue | [CellValue, CellValue];

export type CellKey = `${RowId}:${number}`;

export type GameState =
  | 'TITLE_MENU'
  | 'PLAYING'
  | 'LEVEL_COMPLETE'
  | 'OUT_OF_HEARTS'
  | 'STORY_MODE'
  | 'CANDY_POP';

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

export interface LevelCompletionRecord {
  bestHearts: number;
  maxHearts: number;
  bestStars?: number;
}

export function calculateStars(mistakes: number): number {
  return Math.max(1, 3 - Math.max(0, mistakes));
}

export function getRecordStars(record: LevelCompletionRecord | undefined): number {
  if (!record) return 0;
  if (typeof record.bestStars === 'number') {
    return Math.max(1, Math.min(3, record.bestStars));
  }
  const inferredMistakes = Math.max(0, record.maxHearts - record.bestHearts);
  return calculateStars(inferredMistakes);
}

export interface PlayerProgress {
  coins: number;
  freeHints: number;
  erasers: number;
  completedLevels: Record<number, LevelCompletionRecord>;
  currentLevelId: number;
  soundEnabled: boolean;
  musicEnabled?: boolean;
  musicVolume?: number;
  levelSaves: Record<number, LevelSaveState>;
}

export function makeCellKey(row: RowId, col: number): CellKey {
  return `${row}:${col}`;
}

export function parseCellKey(key: CellKey): { row: RowId; col: number } {
  const [row, colStr] = key.split(':');
  return { row: row as RowId, col: Number(colStr) };
}
