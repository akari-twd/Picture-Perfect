import React from 'react';
import {
  AccessoryId,
  AchievementId,
  ActivityId,
  AlchemistId,
  AnimalDietId,
  AnimalTraitId,
  ArchitectPersonId,
  ArtifactId,
  AstronautId,
  BaristaId,
  BuildingId,
  CakeFlavorId,
  CakeShapeId,
  CakeTopperId,
  CellValue,
  ColorId,
  CompanyLogoId,
  CompanyPerkId,
  CostumeId,
  CuisineId,
  DeskGadgetId,
  DeskId,
  DestinationId,
  DishId,
  DisplayCaseId,
  DrawerItemId,
  DrinkId,
  DurationId,
  EffectId,
  EnvironmentId,
  EraId,
  ExperienceId,
  ExpressionId,
  FlavorId,
  FrostingId,
  GuardianId,
  HabitatId,
  HqCityId,
  IndustryId,
  IngredientId,
  KioskDrinkId,
  KioskStickId,
  KioskZoneId,
  PastryId,
  PetAnimalId,
  PlaceId,
  ProblemId,
  ProfilePersonId,
  RealmId,
  RingBandId,
  RingBoxId,
  RingGemId,
  RingMotifId,
  RowId,
  RuneId,
  ScenarioTheme,
  SideDishId,
  SouvenirId,
  TransportId,
  TreatId,
  WeatherId,
  WildAnimalId,
  WorkId,
} from '../types/game';
import {
  ASTRONAUT_META,
  AstronautFaceIcon,
  COLOR_META,
  ColorDiscIcon,
  DESTINATION_META,
  DURATION_META,
  DurationBadgeIcon,
  LiveRocketPortrait,
  PlanetIcon,
} from './GameIcons';
import {
  ExtendedCellGraphic,
  LiveDrawerPortrait,
  LiveMuseumPortrait,
  LivePetPortrait,
  LivePlacesPortrait,
  LivePortalPortrait,
  LiveProfilePortrait,
  getExtendedItemMeta,
} from './ExtendedWorldIcons';
import {
  LiveAnimalPortrait,
  LiveCakePortrait,
  LiveCompanyPortrait,
  LiveFoodPortrait,
  LiveKioskPortrait,
  LiveRingPortrait,
  MoreWorldCellGraphic,
  getMoreWorldItemMeta,
} from './MoreWorldIcons';

export const THEME_STYLE: Record<
  ScenarioTheme,
  {
    wallpaperClass: string;
    headerBg: string;
    headerHighlightBg: string;
    headerBorder: string;
    levelPillBg: string;
    levelPillHover: string;
    accentText: string;
  }
> = {
  rocket: {
    wallpaperClass: 'sky-wallpaper',
    headerBg: 'bg-[#F3DFDF]',
    headerHighlightBg: 'bg-[#FCE8C8]',
    headerBorder: 'border-[#C9BCBC]',
    levelPillBg: 'bg-[#C94B4B]',
    levelPillHover: 'hover:bg-[#B83E3E]',
    accentText: 'text-[#0D6E6E]',
  },
  architect: {
    wallpaperClass: 'architect-wallpaper',
    headerBg: 'bg-[#F3ECD9]',
    headerHighlightBg: 'bg-[#FDE6B6]',
    headerBorder: 'border-[#CBC3AF]',
    levelPillBg: 'bg-[#2C6E91]',
    levelPillHover: 'hover:bg-[#235975]',
    accentText: 'text-[#2C6E91]',
  },
  cafe: {
    wallpaperClass: 'cafe-wallpaper',
    headerBg: 'bg-[#F4E3D0]',
    headerHighlightBg: 'bg-[#FCDCA8]',
    headerBorder: 'border-[#CFBFA9]',
    levelPillBg: 'bg-[#A65E38]',
    levelPillHover: 'hover:bg-[#8E4E2D]',
    accentText: 'text-[#9A4E24]',
  },
  potion: {
    wallpaperClass: 'potion-wallpaper',
    headerBg: 'bg-[#EAE1F7]',
    headerHighlightBg: 'bg-[#F5D8FA]',
    headerBorder: 'border-[#C6B9DC]',
    levelPillBg: 'bg-[#6F4AA8]',
    levelPillHover: 'hover:bg-[#5C3B8F]',
    accentText: 'text-[#6F4AA8]',
  },
  places: {
    wallpaperClass: 'places-wallpaper',
    headerBg: 'bg-[#DDF2EE]',
    headerHighlightBg: 'bg-[#FEF0C7]',
    headerBorder: 'border-[#B2D6CF]',
    levelPillBg: 'bg-[#0F766E]',
    levelPillHover: 'hover:bg-[#0B5D57]',
    accentText: 'text-[#0F766E]',
  },
  drawer: {
    wallpaperClass: 'drawer-wallpaper',
    headerBg: 'bg-[#F3E7D3]',
    headerHighlightBg: 'bg-[#FCE3B3]',
    headerBorder: 'border-[#D1BFA2]',
    levelPillBg: 'bg-[#9A5B25]',
    levelPillHover: 'hover:bg-[#7F491C]',
    accentText: 'text-[#9A5B25]',
  },
  pet: {
    wallpaperClass: 'pet-wallpaper',
    headerBg: 'bg-[#FCE2EA]',
    headerHighlightBg: 'bg-[#FDE6B6]',
    headerBorder: 'border-[#E1B6C4]',
    levelPillBg: 'bg-[#BE185D]',
    levelPillHover: 'hover:bg-[#9D174D]',
    accentText: 'text-[#BE185D]',
  },
  portal: {
    wallpaperClass: 'portal-wallpaper',
    headerBg: 'bg-[#E1E7FA]',
    headerHighlightBg: 'bg-[#EEDBFF]',
    headerBorder: 'border-[#BCC5E6]',
    levelPillBg: 'bg-[#4338CA]',
    levelPillHover: 'hover:bg-[#3730A3]',
    accentText: 'text-[#4338CA]',
  },
  profile: {
    wallpaperClass: 'profile-wallpaper',
    headerBg: 'bg-[#E0EFE2]',
    headerHighlightBg: 'bg-[#FEF0C7]',
    headerBorder: 'border-[#B8D1BC]',
    levelPillBg: 'bg-[#15803D]',
    levelPillHover: 'hover:bg-[#166534]',
    accentText: 'text-[#15803D]',
  },
  museum: {
    wallpaperClass: 'museum-wallpaper',
    headerBg: 'bg-[#EFE6D4]',
    headerHighlightBg: 'bg-[#FDE6B6]',
    headerBorder: 'border-[#CFC1A4]',
    levelPillBg: 'bg-[#B45309]',
    levelPillHover: 'hover:bg-[#92400E]',
    accentText: 'text-[#B45309]',
  },
  ring: {
    wallpaperClass: 'ring-wallpaper',
    headerBg: 'bg-[#F3E2F7]',
    headerHighlightBg: 'bg-[#FCE7F3]',
    headerBorder: 'border-[#D5B5DF]',
    levelPillBg: 'bg-[#86198F]',
    levelPillHover: 'hover:bg-[#701A75]',
    accentText: 'text-[#86198F]',
  },
  food: {
    wallpaperClass: 'food-wallpaper',
    headerBg: 'bg-[#FCE8D4]',
    headerHighlightBg: 'bg-[#FDE68A]',
    headerBorder: 'border-[#DFBE9F]',
    levelPillBg: 'bg-[#C2410C]',
    levelPillHover: 'hover:bg-[#9A3412]',
    accentText: 'text-[#C2410C]',
  },
  cake: {
    wallpaperClass: 'cake-wallpaper',
    headerBg: 'bg-[#FCE1E9]',
    headerHighlightBg: 'bg-[#FEF3C7]',
    headerBorder: 'border-[#E1B4C3]',
    levelPillBg: 'bg-[#DB2777]',
    levelPillHover: 'hover:bg-[#BE185D]',
    accentText: 'text-[#DB2777]',
  },
  kiosk: {
    wallpaperClass: 'kiosk-wallpaper',
    headerBg: 'bg-[#FAEAD1]',
    headerHighlightBg: 'bg-[#FDE68A]',
    headerBorder: 'border-[#DAC09A]',
    levelPillBg: 'bg-[#D97706]',
    levelPillHover: 'hover:bg-[#B45309]',
    accentText: 'text-[#B45309]',
  },
  company: {
    wallpaperClass: 'company-wallpaper',
    headerBg: 'bg-[#DFEAF5]',
    headerHighlightBg: 'bg-[#DBEAFE]',
    headerBorder: 'border-[#B6CBE0]',
    levelPillBg: 'bg-[#1E3A8A]',
    levelPillHover: 'hover:bg-[#1E40AF]',
    accentText: 'text-[#1E3A8A]',
  },
  animal: {
    wallpaperClass: 'animal-wallpaper',
    headerBg: 'bg-[#E1F0DC]',
    headerHighlightBg: 'bg-[#FEF0C7]',
    headerBorder: 'border-[#B7D4AE]',
    levelPillBg: 'bg-[#15803D]',
    levelPillHover: 'hover:bg-[#166534]',
    accentText: 'text-[#15803D]',
  },
};

export const ROW_LABELS: Record<RowId, string> = {
  color: 'Color',
  astronaut: 'Astronaut',
  destination: 'Destination',
  duration: 'Duration',
  person: 'Person',
  expression: 'Expression',
  experience: 'Experience',
  building: 'Building',
  problem: 'Problem',
  barista: 'Barista',
  apron: 'Apron',
  drink: 'Drink',
  pastry: 'Pastry',
  alchemist: 'Alchemist',
  flask: 'Flask',
  ingredient: 'Ingredient',
  effect: 'Effect',
  place: 'Place',
  weather: 'Weather',
  transport: 'Transport',
  souvenir: 'Souvenir',
  desk: 'Desk',
  drawerItem: 'In Drawer',
  deskGadget: 'On Desk',
  noteColor: 'Sticky Note',
  petAnimal: 'Pet',
  costume: 'Costume',
  accessory: 'Accessory',
  treat: 'Treat',
  portalGlow: 'Portal Glow',
  realm: 'Realm',
  rune: 'Rune Key',
  guardian: 'Guardian',
  profilePerson: 'Person',
  work: 'Work',
  environment: 'Environment',
  activity: 'Activity',
  achievement: 'Achievement',
  galleryColor: 'Gallery',
  artifact: 'Artifact',
  era: 'Era',
  displayCase: 'Display',
  ringBand: 'Band',
  ringGem: 'Gemstone',
  ringMotif: 'Design',
  ringBox: 'Ring Box',
  dish: 'Dish',
  cuisine: 'Cuisine',
  flavor: 'Flavor',
  sideDish: 'Side Dish',
  cakeFlavor: 'Flavor',
  frosting: 'Frosting',
  cakeTopper: 'Topper',
  cakeShape: 'Shape',
  kioskCanopy: 'Canopy',
  kioskStick: 'On a Stick',
  kioskDrink: 'Drink',
  kioskZone: 'Spot',
  companyLogo: 'Company',
  industry: 'Industry',
  hqCity: 'HQ City',
  companyPerk: 'Office Perk',
  wildAnimal: 'Animal',
  habitat: 'Habitat',
  animalDiet: 'Food',
  animalTrait: 'Trait',
};

// ============================================================================
// METADATA CATALOGS FOR NEW SCENARIOS
// ============================================================================

export const ARCHITECT_PERSON_META: Record<
  ArchitectPersonId,
  { name: string; descriptor: string; textHex: string }
> = {
  marco: { name: 'Marco', descriptor: 'silver hair & mustache', textHex: '#7E22CE' },
  haruto: { name: 'Haruto', descriptor: 'neat dark hair', textHex: '#2563EB' },
  elena: { name: 'Elena', descriptor: 'auburn bob', textHex: '#B45309' },
  mei: { name: 'Mei', descriptor: 'twin buns', textHex: '#BE185D' },
  owen: { name: 'Owen', descriptor: 'square glasses', textHex: '#0F766E' },
  kai: { name: 'Kai', descriptor: 'spiky brown hair', textHex: '#C2410C' },
};

export const EXPRESSION_META: Record<
  ExpressionId,
  { name: string; descriptor: string; textHex: string }
> = {
  happy: { name: 'Happy', descriptor: 'cheerful smile', textHex: '#15803D' },
  confused: { name: 'Confused', descriptor: 'dizzy & puzzled', textHex: '#A21CAF' },
  bored: { name: 'Bored', descriptor: 'half-closed eyes', textHex: '#A21CAF' },
  focused: { name: 'Focused', descriptor: 'determined brow', textHex: '#1D4ED8' },
  excited: { name: 'Excited', descriptor: 'starry-eyed grin', textHex: '#C2410C' },
};

export const EXPERIENCE_META: Record<
  ExperienceId,
  { name: string; descriptor: string; textHex: string; stars: number; fill: string; rim: string }
> = {
  intern: { name: 'Intern', descriptor: '1-star bronze badge', textHex: '#9A5B25', stars: 1, fill: '#D99B66', rim: '#8C4E1B' },
  junior: { name: 'Junior', descriptor: '2-star silver badge', textHex: '#475569', stars: 2, fill: '#CBD5E1', rim: '#475569' },
  mid: { name: 'Lead', descriptor: '2-star teal badge', textHex: '#0F766E', stars: 2, fill: '#5EEAD4', rim: '#0F766E' },
  senior: { name: 'Senior', descriptor: '3-star gold badge', textHex: '#A16207', stars: 3, fill: '#FACC15', rim: '#A16207' },
  master: { name: 'Master', descriptor: 'crown purple badge', textHex: '#6D28D9', stars: 3, fill: '#C084FC', rim: '#5B21B6' },
};

export const BUILDING_META: Record<
  BuildingId,
  { name: string; descriptor: string; textHex: string; accent: string }
> = {
  school: { name: 'School', descriptor: 'books & bell roof', textHex: '#C2410C', accent: '#F97316' },
  hospital: { name: 'Hospital', descriptor: 'red cross clinic', textHex: '#DC2626', accent: '#EF4444' },
  museum: { name: 'Museum', descriptor: 'classical columns', textHex: '#7C3AED', accent: '#8B5CF6' },
  tower: { name: 'Tower', descriptor: 'tall glass spire', textHex: '#0284C7', accent: '#38BDF8' },
  library: { name: 'Library', descriptor: 'open book hall', textHex: '#15803D', accent: '#22C55E' },
};

export const PROBLEM_META: Record<
  ProblemId,
  { name: string; descriptor: string; textHex: string }
> = {
  crack: { name: 'Crack', descriptor: 'structural fracture', textHex: '#B91C1C' },
  budget: { name: 'Budget', descriptor: 'funding shortfall', textHex: '#15803D' },
  approval: { name: 'Approval', descriptor: 'waiting for city permit', textHex: '#1D4ED8' },
  weather: { name: 'Weather', descriptor: 'stormy rain delay', textHex: '#4338CA' },
};

export const BARISTA_META: Record<
  BaristaId,
  { name: string; descriptor: string; textHex: string }
> = {
  claire: { name: 'Claire', descriptor: 'blond ponytail', textHex: '#B47608' },
  mateo: { name: 'Mateo', descriptor: 'dark waves & beard', textHex: '#7C2D12' },
  hana: { name: 'Hana', descriptor: 'dark bob & hairband', textHex: '#BE185D' },
  devon: { name: 'Devon', descriptor: 'curly hair & glasses', textHex: '#1D4ED8' },
};

export const DRINK_META: Record<
  DrinkId,
  { name: string; descriptor: string; textHex: string; cupFill: string }
> = {
  espresso: { name: 'Espresso', descriptor: 'bold dark shot', textHex: '#5C3A21', cupFill: '#6B3E26' },
  matcha: { name: 'Matcha', descriptor: 'iced green tea', textHex: '#15803D', cupFill: '#4ADE80' },
  latte: { name: 'Latte', descriptor: 'creamy heart foam', textHex: '#B45309', cupFill: '#E5B27A' },
  mocha: { name: 'Mocha', descriptor: 'chocolate & cream', textHex: '#7C2D12', cupFill: '#92400E' },
};

export const PASTRY_META: Record<
  PastryId,
  { name: string; descriptor: string; textHex: string }
> = {
  croissant: { name: 'Croissant', descriptor: 'flaky golden crescent', textHex: '#B45309' },
  donut: { name: 'Donut', descriptor: 'pink glazed ring', textHex: '#BE185D' },
  muffin: { name: 'Muffin', descriptor: 'blueberry dome', textHex: '#1D4ED8' },
  tart: { name: 'Berry Tart', descriptor: 'strawberry custard', textHex: '#DC2626' },
};

export const ALCHEMIST_META: Record<
  AlchemistId,
  { name: string; descriptor: string; textHex: string }
> = {
  rowan: { name: 'Rowan', descriptor: 'pointed wizard hat', textHex: '#6D28D9' },
  lyra: { name: 'Lyra', descriptor: 'silver hair & moon clip', textHex: '#2563EB' },
  bram: { name: 'Bram', descriptor: 'ginger beard', textHex: '#C2410C' },
  ivy: { name: 'Ivy', descriptor: 'emerald leaf crown', textHex: '#15803D' },
  orion: { name: 'Orion', descriptor: 'starry spectacles', textHex: '#9333EA' },
};

export const INGREDIENT_META: Record<
  IngredientId,
  { name: string; descriptor: string; textHex: string }
> = {
  feather: { name: 'Feather', descriptor: 'golden phoenix plume', textHex: '#B45309' },
  mushroom: { name: 'Mushroom', descriptor: 'spotted toadstool', textHex: '#DC2626' },
  crystal: { name: 'Crystal', descriptor: 'glowing ice shard', textHex: '#0284C7' },
  herb: { name: 'Moonleaf', descriptor: 'emerald magic herb', textHex: '#15803D' },
  starlight: { name: 'Starlight', descriptor: 'bottled stardust', textHex: '#7C3AED' },
};

export const EFFECT_META: Record<
  EffectId,
  { name: string; descriptor: string; textHex: string }
> = {
  flight: { name: 'Flight', descriptor: 'sky wings spell', textHex: '#0284C7' },
  heal: { name: 'Healing', descriptor: 'restoring heart', textHex: '#15803D' },
  invis: { name: 'Vanish', descriptor: 'invisibility mist', textHex: '#6D28D9' },
  luck: { name: 'Luck', descriptor: 'four-leaf charm', textHex: '#059669' },
  glow: { name: 'Radiance', descriptor: 'golden sunbeam', textHex: '#B45309' },
};

export function getUnifiedItemMeta(
  row: RowId,
  value: CellValue
): { name: string; descriptor?: string; textHex: string } {
  switch (row) {
    case 'color':
    case 'apron':
    case 'flask':
    case 'noteColor':
    case 'portalGlow':
    case 'galleryColor':
    case 'kioskCanopy': {
      const m = COLOR_META[value as ColorId];
      return { name: m.name, textHex: m.textHex };
    }
    case 'astronaut': {
      const m = ASTRONAUT_META[value as AstronautId];
      return { name: m.name, descriptor: m.trait, textHex: m.textHex };
    }
    case 'destination': {
      const m = DESTINATION_META[value as DestinationId];
      return { name: m.name, descriptor: m.descriptor, textHex: m.textHex };
    }
    case 'duration': {
      const m = DURATION_META[value as DurationId];
      return { name: m.label, textHex: '#0C4A6E' };
    }
    case 'person':
      return ARCHITECT_PERSON_META[value as ArchitectPersonId];
    case 'expression':
      return EXPRESSION_META[value as ExpressionId];
    case 'experience': {
      const m = EXPERIENCE_META[value as ExperienceId];
      return { name: m.name, descriptor: m.descriptor, textHex: m.textHex };
    }
    case 'building': {
      const m = BUILDING_META[value as BuildingId];
      return { name: m.name, descriptor: m.descriptor, textHex: m.textHex };
    }
    case 'problem':
      return PROBLEM_META[value as ProblemId];
    case 'barista':
      return BARISTA_META[value as BaristaId];
    case 'drink': {
      const m = DRINK_META[value as DrinkId];
      return { name: m.name, descriptor: m.descriptor, textHex: m.textHex };
    }
    case 'pastry':
      return PASTRY_META[value as PastryId];
    case 'alchemist':
      return ALCHEMIST_META[value as AlchemistId];
    case 'ingredient':
      return INGREDIENT_META[value as IngredientId];
    case 'effect':
      return EFFECT_META[value as EffectId];
    default: {
      const ext = getExtendedItemMeta(row, value) ?? getMoreWorldItemMeta(row, value);
      if (ext) return ext;
      return { name: String(value), textHex: '#231F20' };
    }
  }
}

// ============================================================================
// ARCHITECT SCENARIO ICONS
// ============================================================================

const ArchitectPersonIcon: React.FC<{ id: ArchitectPersonId; size?: number }> = ({
  id,
  size = 40,
}) => {
  switch (id) {
    case 'marco':
      // Silver-haired senior architect with friendly mustache (like Marco in screenshot!)
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Marco">
          <ellipse cx="24" cy="26" rx="13" ry="12" fill="#FDE4CE" stroke="#231F20" strokeWidth="2.8" />
          {/* Silver hair sides & swoop */}
          <path d="M10 24 C10 12 38 12 38 24 C34 19 29 18 24 19 C19 18 14 19 10 24 Z" fill="#CBD5E1" stroke="#231F20" strokeWidth="2.6" />
          {/* Eyes & eyebrows */}
          <circle cx="19" cy="25" r="1.9" fill="#231F20" />
          <circle cx="29" cy="25" r="1.9" fill="#231F20" />
          <line x1="16" y1="21.5" x2="21.5" y2="22" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="32" y1="21.5" x2="26.5" y2="22" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
          {/* Bushy mustache */}
          <path d="M16 32 Q20 28.5 24 31 Q28 28.5 32 32 Q28 34.5 24 33 Q20 34.5 16 32 Z" fill="#94A3B8" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
    case 'haruto':
      // Clean dark-haired architect with bright round face (like Haruto / Architect A in screenshot!)
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Haruto">
          <ellipse cx="24" cy="27" rx="13" ry="11.5" fill="#FFF2E6" stroke="#231F20" strokeWidth="2.8" />
          {/* Dark cropped hair */}
          <path d="M11 24 C11 12 37 12 37 24 C32 19 26 20 24 17.5 C21 20 15 19 11 24 Z" fill="#27272A" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="19" cy="27" r="2" fill="#231F20" />
          <circle cx="29" cy="27" r="2" fill="#231F20" />
          <path d="M21 31.5 Q24 34.5 27 31.5" fill="none" stroke="#231F20" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'elena':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Elena">
          <path d="M10 29 C10 12 38 12 38 29 L38 35 C33 38 15 38 10 35 Z" fill="#B45309" stroke="#231F20" strokeWidth="2.8" />
          <ellipse cx="24" cy="27.5" rx="11.5" ry="10.5" fill="#FDE4CE" stroke="#231F20" strokeWidth="2.5" />
          <path d="M12.5 23 C16 15 31 15 35.5 23 C28 19.5 19 20 12.5 23 Z" fill="#B45309" stroke="#231F20" strokeWidth="2.2" />
          <circle cx="19.5" cy="27" r="2" fill="#231F20" />
          <circle cx="28.5" cy="27" r="2" fill="#231F20" />
          <path d="M21 32 Q24 34.8 27 32" fill="none" stroke="#231F20" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'mei':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Mei">
          <circle cx="12" cy="14" r="6" fill="#1F2937" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="36" cy="14" r="6" fill="#1F2937" stroke="#231F20" strokeWidth="2.6" />
          <ellipse cx="24" cy="27.5" rx="12.5" ry="11" fill="#FFE7D6" stroke="#231F20" strokeWidth="2.6" />
          <path d="M12 24 C13 14 35 14 36 24 C30 20 18 20 12 24 Z" fill="#1F2937" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="19.5" cy="27.5" r="2" fill="#231F20" />
          <circle cx="28.5" cy="27.5" r="2" fill="#231F20" />
          <path d="M21 32.2 Q24 35 27 32.2" fill="none" stroke="#231F20" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'owen':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Owen">
          <circle cx="17" cy="15" r="6" fill="#78350F" stroke="#231F20" strokeWidth="2.5" />
          <circle cx="25" cy="13" r="6.5" fill="#78350F" stroke="#231F20" strokeWidth="2.5" />
          <circle cx="32" cy="16" r="5.5" fill="#78350F" stroke="#231F20" strokeWidth="2.5" />
          <ellipse cx="24" cy="28" rx="12" ry="10.8" fill="#E6B08A" stroke="#231F20" strokeWidth="2.6" />
          {/* Square glasses */}
          <rect x="14.5" y="23.5" width="8" height="6.5" rx="1.8" fill="#FFFDF7" stroke="#231F20" strokeWidth="2.2" />
          <rect x="25.5" y="23.5" width="8" height="6.5" rx="1.8" fill="#FFFDF7" stroke="#231F20" strokeWidth="2.2" />
          <line x1="22.5" y1="26.5" x2="25.5" y2="26.5" stroke="#231F20" strokeWidth="2.2" />
          <circle cx="18.5" cy="26.8" r="1.7" fill="#231F20" />
          <circle cx="29.5" cy="26.8" r="1.7" fill="#231F20" />
          <path d="M21 33.2 Q24 35.4 27 33.2" fill="none" stroke="#231F20" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'kai':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Kai">
          <ellipse cx="24" cy="27.5" rx="12" ry="11" fill="#FCD9BC" stroke="#231F20" strokeWidth="2.6" />
          <path
            d="M11 24 C11 13 17 10 22 12 L25 8 L29 12 C34 11 37 16 37 24 C31 18 17 18 11 24 Z"
            fill="#92400E"
            stroke="#231F20"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="19.5" cy="27" r="2" fill="#231F20" />
          <circle cx="28.5" cy="27" r="2" fill="#231F20" />
          <path d="M20.5 32.5 Q24 35.5 27.5 32.5" fill="none" stroke="#231F20" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
};

const ExpressionIcon: React.FC<{ id: ExpressionId; size?: number }> = ({ id, size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" aria-label={EXPRESSION_META[id].name}>
    <circle cx="22" cy="22" r="17" fill="#FFFDF5" stroke="#231F20" strokeWidth="3" />
    {id === 'happy' && (
      <>
        <circle cx="16" cy="19" r="2.2" fill="#231F20" />
        <circle cx="28" cy="19" r="2.2" fill="#231F20" />
        <path d="M15 26 Q22 33 29 26" fill="none" stroke="#231F20" strokeWidth="2.8" strokeLinecap="round" />
      </>
    )}
    {id === 'confused' && (
      <>
        <circle cx="16" cy="19" r="2.4" fill="#231F20" />
        <circle cx="28" cy="19" r="1.8" fill="#231F20" />
        <path d="M13 14 Q16 12 19 14" fill="none" stroke="#231F20" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M25 15 Q28 13 31 12" fill="none" stroke="#231F20" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M15 28 Q18.5 25 22 28 Q25.5 31 29 28" fill="none" stroke="#231F20" strokeWidth="2.6" strokeLinecap="round" />
        {/* Sweat drop */}
        <path d="M35 12 C37.5 16 37.5 19 35 19 C32.5 19 32.5 16 35 12 Z" fill="#60A5FA" stroke="#231F20" strokeWidth="1.8" />
      </>
    )}
    {id === 'bored' && (
      <>
        <line x1="12.5" y1="18.5" x2="19.5" y2="18.5" stroke="#231F20" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="24.5" y1="18.5" x2="31.5" y2="18.5" stroke="#231F20" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="16" cy="20.5" r="1.4" fill="#231F20" />
        <circle cx="28" cy="20.5" r="1.4" fill="#231F20" />
        <line x1="16" y1="28.5" x2="28" y2="28.5" stroke="#231F20" strokeWidth="2.8" strokeLinecap="round" />
      </>
    )}
    {id === 'focused' && (
      <>
        <line x1="13" y1="14.5" x2="19.5" y2="17" stroke="#231F20" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="31" y1="14.5" x2="24.5" y2="17" stroke="#231F20" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="16.5" cy="20" r="2.1" fill="#231F20" />
        <circle cx="27.5" cy="20" r="2.1" fill="#231F20" />
        <path d="M17 28.5 Q22 26.5 27 28.5" fill="none" stroke="#231F20" strokeWidth="2.6" strokeLinecap="round" />
      </>
    )}
    {id === 'excited' && (
      <>
        <path d="M16 14.5 L17.3 17.5 L20.5 18 L18 20 L18.7 23 L16 21.3 L13.3 23 L14 20 L11.5 18 L14.7 17.5 Z" fill="#F59E0B" stroke="#231F20" strokeWidth="1.2" />
        <path d="M28 14.5 L29.3 17.5 L32.5 18 L30 20 L30.7 23 L28 21.3 L25.3 23 L26 20 L23.5 18 L26.7 17.5 Z" fill="#F59E0B" stroke="#231F20" strokeWidth="1.2" />
        <path d="M15 26 Q22 34 29 26 Z" fill="#F43F5E" stroke="#231F20" strokeWidth="2.2" strokeLinejoin="round" />
      </>
    )}
  </svg>
);

const ExperienceBadgeIcon: React.FC<{ id: ExperienceId; size?: number }> = ({
  id,
  size = 40,
}) => {
  const m = EXPERIENCE_META[id];
  const starPositions =
    m.stars === 1
      ? [[22, 24]]
      : m.stars === 2
      ? [
          [16.5, 24],
          [27.5, 24],
        ]
      : [
          [22, 16.5],
          [15.5, 26.5],
          [28.5, 26.5],
        ];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={m.name}>
      {/* Pentagon shield crest (matching screenshot's Junior/Senior crests!) */}
      <polygon
        points="22,4 39,16 33,37 11,37 5,16"
        fill={m.fill}
        stroke="#231F20"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="22,8.5 34.5,17.5 30,33.5 14,33.5 9.5,17.5"
        fill="none"
        stroke={m.rim}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {starPositions.map(([cx, cy], idx) => (
        <polygon
          key={idx}
          points={`${cx},${cy - 4.8} ${cx + 1.5},${cy - 1.5} ${cx + 5},${cy - 1.2} ${cx + 2.3},${cy + 1.2} ${cx + 3.1},${cy + 4.6} ${cx},${cy + 2.7} ${cx - 3.1},${cy + 4.6} ${cx - 2.3},${cy + 1.2} ${cx - 5},${cy - 1.2} ${cx - 1.5},${cy - 1.5}`}
          fill="#FFFFFF"
          stroke="#231F20"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
};

const BuildingIcon: React.FC<{ id: BuildingId; size?: number }> = ({ id, size = 40 }) => {
  switch (id) {
    case 'school':
      // Classic colorful books / red schoolhouse emblem
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="School">
          <rect x="7" y="18" width="30" height="20" rx="2.5" fill="#F97316" stroke="#231F20" strokeWidth="2.8" />
          <polygon points="4,19 22,7 40,19" fill="#DC2626" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="22" cy="14" r="2.8" fill="#FACC15" stroke="#231F20" strokeWidth="1.8" />
          <rect x="18" y="26" width="8" height="12" rx="1.5" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.2" />
          <rect x="10.5" y="23" width="4.5" height="5" fill="#BAE6FD" stroke="#231F20" strokeWidth="1.8" />
          <rect x="29" y="23" width="4.5" height="5" fill="#BAE6FD" stroke="#231F20" strokeWidth="1.8" />
        </svg>
      );
    case 'hospital':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Hospital">
          <rect x="8" y="10" width="28" height="28" rx="3" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.8" />
          <rect x="19" y="14" width="6" height="14" rx="1" fill="#EF4444" />
          <rect x="15" y="18" width="14" height="6" rx="1" fill="#EF4444" />
          <rect x="18" y="30" width="8" height="8" fill="#BAE6FD" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
    case 'museum':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Museum">
          <polygon points="5,16 22,6 39,16" fill="#DDD6FE" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="6" y="34" width="32" height="5" rx="1.5" fill="#C4B5FD" stroke="#231F20" strokeWidth="2.6" />
          <rect x="10" y="16" width="5" height="18" fill="#F5F3FF" stroke="#231F20" strokeWidth="2.4" />
          <rect x="19.5" y="16" width="5" height="18" fill="#F5F3FF" stroke="#231F20" strokeWidth="2.4" />
          <rect x="29" y="16" width="5" height="18" fill="#F5F3FF" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'tower':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Tower">
          <line x1="22" y1="4" x2="22" y2="11" stroke="#231F20" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="13" y="11" width="18" height="28" rx="2.5" fill="#38BDF8" stroke="#231F20" strokeWidth="2.8" />
          <rect x="17" y="15" width="4" height="4" fill="#E0F2FE" />
          <rect x="23" y="15" width="4" height="4" fill="#E0F2FE" />
          <rect x="17" y="22" width="4" height="4" fill="#E0F2FE" />
          <rect x="23" y="22" width="4" height="4" fill="#E0F2FE" />
          <rect x="17" y="29" width="4" height="4" fill="#E0F2FE" />
          <rect x="23" y="29" width="4" height="4" fill="#E0F2FE" />
        </svg>
      );
    case 'library':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Library">
          <rect x="7" y="12" width="30" height="25" rx="3" fill="#4ADE80" stroke="#231F20" strokeWidth="2.8" />
          {/* Open book emblem */}
          <path d="M12 18 Q17 15 22 19 Q27 15 32 18 V31 Q27 28 22 31 Q17 28 12 31 Z" fill="#FFFDF5" stroke="#231F20" strokeWidth="2.3" strokeLinejoin="round" />
          <line x1="22" y1="19" x2="22" y2="31" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
  }
};

const ProblemIcon: React.FC<{ id: ProblemId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'crack':
      // Cracked wall slab (exact match to Architect F in screenshot!)
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Crack">
          <path
            d="M8 8 H20 L17 17 L23 23 L18 36 H8 Z"
            fill="#FFFFFF"
            stroke="#231F20"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M25 8 H36 V36 H23 L28 23 L22 17 Z"
            fill="#FFFFFF"
            stroke="#231F20"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'budget':
      // Stack of green bills (like Budget in screenshot!)
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Budget">
          <rect x="6" y="14" width="32" height="19" rx="3" fill="#4ADE80" stroke="#231F20" strokeWidth="2.8" />
          <rect x="10" y="18" width="24" height="11" rx="1.5" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.6" />
          <text x="22" y="27.5" textAnchor="middle" fill="#14532D" fontSize="13" fontWeight="900" fontFamily="Fredoka, sans-serif">
            $
          </text>
        </svg>
      );
    case 'approval':
      // Official clipboard & city seal
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Approval">
          <rect x="10" y="9" width="24" height="29" rx="3" fill="#DBEAFE" stroke="#231F20" strokeWidth="2.8" />
          <rect x="16" y="6" width="12" height="6" rx="2" fill="#94A3B8" stroke="#231F20" strokeWidth="2.2" />
          <line x1="15" y1="19" x2="29" y2="19" stroke="#231F20" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="15" y1="25" x2="24" y2="25" stroke="#231F20" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="28" cy="30" r="4.5" fill="#F59E0B" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
    case 'weather':
      // Raincloud & lightning
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Weather">
          <path
            d="M12 27 H33 A7 7 0 0 0 32 13 A9 9 0 0 0 15 12 A7 7 0 0 0 12 27 Z"
            fill="#94A3B8"
            stroke="#231F20"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <line x1="15" y1="31" x2="13" y2="36" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          <line x1="22" y1="31" x2="20" y2="36" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          <line x1="29" y1="31" x2="27" y2="36" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};

// ============================================================================
// CAFE SCENARIO ICONS
// ============================================================================

const BaristaIcon: React.FC<{ id: BaristaId; size?: number }> = ({ id, size = 40 }) => {
  const map: Record<BaristaId, AstronautId> = {
    claire: 'chloe',
    mateo: 'leo',
    hana: 'sophia',
    devon: 'noah',
  };
  return <AstronautFaceIcon id={map[id]} size={size} />;
};

const DrinkIcon: React.FC<{ id: DrinkId; size?: number }> = ({ id, size = 38 }) => {
  const m = DRINK_META[id];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={m.name}>
      {/* Steam */}
      {id !== 'matcha' && (
        <path d="M16 10 Q18 7 16 5 M24 10 Q26 7 24 5" fill="none" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
      )}
      {/* Straw for iced matcha */}
      {id === 'matcha' && (
        <line x1="26" y1="6" x2="23" y2="16" stroke="#15803D" strokeWidth="3.2" strokeLinecap="round" />
      )}
      {/* Handle */}
      {id !== 'matcha' && (
        <path d="M31 19 C38 19 38 29 30 29" fill="none" stroke="#231F20" strokeWidth="3.2" strokeLinecap="round" />
      )}
      {/* Cup body */}
      <path d="M10 15 H31 L28.5 34 C28 36 13 36 12.5 34 Z" fill={m.cupFill} stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
      {/* Top foam/cream */}
      {id === 'latte' && (
        <path d="M20.5 23 C18 20 15 22 17.5 25 L20.5 28 L23.5 25 C26 22 23 20 20.5 23 Z" fill="#FFFDF5" />
      )}
      {id === 'mocha' && (
        <path d="M12 15 Q20.5 8 29 15 Z" fill="#FFFDF5" stroke="#231F20" strokeWidth="2.2" />
      )}
    </svg>
  );
};

const PastryIcon: React.FC<{ id: PastryId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'croissant':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Croissant">
          <path d="M6 29 C8 14 36 14 38 29 C32 33 28 28 22 28 C16 28 12 33 6 29 Z" fill="#F59E0B" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M15 17 Q17 23 15 28 M29 17 Q27 23 29 28" fill="none" stroke="#B45309" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'donut':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Donut">
          <circle cx="22" cy="22" r="16" fill="#F472B6" stroke="#231F20" strokeWidth="2.8" />
          <circle cx="22" cy="22" r="6" fill="#EFF7FC" stroke="#231F20" strokeWidth="2.8" />
          <line x1="15" y1="13" x2="18" y2="11" stroke="#FACC15" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="29" y1="14" x2="31" y2="17" stroke="#60A5FA" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="26" y1="31" x2="29" y2="29" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'muffin':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Muffin">
          <polygon points="11,22 33,22 30,37 14,37" fill="#FDE68A" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M8 23 C8 11 36 11 36 23 Z" fill="#D97706" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="17" cy="17" r="2.2" fill="#1D4ED8" />
          <circle cx="26" cy="15" r="2.2" fill="#1D4ED8" />
          <circle cx="23" cy="20" r="2" fill="#1D4ED8" />
        </svg>
      );
    case 'tart':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Berry Tart">
          <polygon points="7,24 37,24 33,36 11,36" fill="#EAB308" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M9 24 Q22 17 35 24 Z" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.2" />
          <circle cx="17" cy="18" r="4.2" fill="#EF4444" stroke="#231F20" strokeWidth="2" />
          <circle cx="27" cy="18" r="4.2" fill="#EF4444" stroke="#231F20" strokeWidth="2" />
          <circle cx="22" cy="14" r="4.2" fill="#DC2626" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
  }
};

// ============================================================================
// POTION SCENARIO ICONS
// ============================================================================

const AlchemistIcon: React.FC<{ id: AlchemistId; size?: number }> = ({ id, size = 40 }) => {
  const map: Record<AlchemistId, AstronautId> = {
    rowan: 'maya',
    lyra: 'emma',
    bram: 'leo',
    ivy: 'zara',
    orion: 'noah',
  };
  return <AstronautFaceIcon id={map[id]} size={size} />;
};

const IngredientIcon: React.FC<{ id: IngredientId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'feather':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Feather">
          <path d="M10 35 C12 20 22 9 35 8 C34 21 24 31 10 35 Z" fill="#FACC15" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="8" y1="37" x2="31" y2="12" stroke="#B45309" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'mushroom':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Mushroom">
          <rect x="17" y="23" width="10" height="14" rx="3" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.8" />
          <path d="M6 25 C6 10 38 10 38 25 Z" fill="#EF4444" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="16" cy="18" r="2.6" fill="#FFFFFF" />
          <circle cx="27" cy="16" r="3" fill="#FFFFFF" />
          <circle cx="23" cy="21" r="2" fill="#FFFFFF" />
        </svg>
      );
    case 'crystal':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Crystal">
          <polygon points="22,5 33,17 28,38 16,38 11,17" fill="#38BDF8" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="22,5 28,17 22,38 16,17" fill="#BAE6FD" opacity="0.65" />
        </svg>
      );
    case 'herb':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Moonleaf">
          <path d="M11 33 C10 17 22 9 35 10 C34 24 25 34 11 33 Z" fill="#4ADE80" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M10 35 Q20 24 31 14" fill="none" stroke="#15803D" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'starlight':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Starlight">
          <polygon
            points="22,5 26.5,16 38,17 29,24.5 32,36 22,29.5 12,36 15,24.5 6,17 17.5,16"
            fill="#C084FC"
            stroke="#231F20"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

const EffectIcon: React.FC<{ id: EffectId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'flight':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Flight">
          <path d="M6 27 C10 14 24 10 38 12 C34 18 30 22 25 23 C28 25 26 30 20 31 C16 31 11 30 6 27 Z" fill="#BAE6FD" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
    case 'heal':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Healing">
          <path d="M22 36 C22 36 7 26.5 7 16.5 C7 11 11.2 7.5 16 7.5 C19 7.5 21 9.2 22 11 C23 9.2 25 7.5 28 7.5 C32.8 7.5 37 11 37 16.5 C37 26.5 22 36 22 36 Z" fill="#4ADE80" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="22" y1="15" x2="22" y2="25" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="17" y1="20" x2="27" y2="20" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'invis':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Vanish">
          <path d="M6 22 Q22 8 38 22 Q22 36 6 22 Z" fill="#EDE9FE" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="22" cy="22" r="5" fill="#7C3AED" stroke="#231F20" strokeWidth="2.2" />
          <line x1="9" y1="34" x2="35" y2="10" stroke="#231F20" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'luck':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Luck">
          <circle cx="17" cy="16" r="7" fill="#34D399" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="27" cy="16" r="7" fill="#34D399" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="17" cy="26" r="7" fill="#34D399" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="27" cy="26" r="7" fill="#34D399" stroke="#231F20" strokeWidth="2.6" />
          <line x1="22" y1="27" x2="22" y2="39" stroke="#15803D" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
    case 'glow':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Radiance">
          <circle cx="22" cy="22" r="10" fill="#FACC15" stroke="#231F20" strokeWidth="2.8" />
          <line x1="22" y1="4" x2="22" y2="9" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="22" y1="35" x2="22" y2="40" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="4" y1="22" x2="9" y2="22" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="35" y1="22" x2="40" y2="22" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};

/** Unified Graphic Renderer for ANY row across ANY scenario */
export const UnifiedCellGraphic: React.FC<{
  row: RowId;
  value: CellValue;
  size?: number;
}> = ({ row, value, size = 38 }) => {
  switch (row) {
    case 'color':
    case 'apron':
    case 'flask':
    case 'noteColor':
    case 'portalGlow':
    case 'galleryColor':
    case 'kioskCanopy':
      return <ColorDiscIcon id={value as ColorId} size={size} />;
    case 'astronaut':
      return <AstronautFaceIcon id={value as AstronautId} size={size + 2} />;
    case 'destination':
      return <PlanetIcon id={value as DestinationId} size={size + 2} />;
    case 'duration':
      return <DurationBadgeIcon id={value as DurationId} size={size < 24 ? 'sm' : 'md'} />;
    case 'person':
      return <ArchitectPersonIcon id={value as ArchitectPersonId} size={size + 2} />;
    case 'expression':
      return <ExpressionIcon id={value as ExpressionId} size={size} />;
    case 'experience':
      return <ExperienceBadgeIcon id={value as ExperienceId} size={size} />;
    case 'building':
      return <BuildingIcon id={value as BuildingId} size={size} />;
    case 'problem':
      return <ProblemIcon id={value as ProblemId} size={size} />;
    case 'barista':
      return <BaristaIcon id={value as BaristaId} size={size + 2} />;
    case 'drink':
      return <DrinkIcon id={value as DrinkId} size={size} />;
    case 'pastry':
      return <PastryIcon id={value as PastryId} size={size} />;
    case 'alchemist':
      return <AlchemistIcon id={value as AlchemistId} size={size + 2} />;
    case 'ingredient':
      return <IngredientIcon id={value as IngredientId} size={size} />;
    case 'effect':
      return <EffectIcon id={value as EffectId} size={size} />;
    case 'ringBand':
    case 'ringGem':
    case 'ringMotif':
    case 'ringBox':
    case 'dish':
    case 'cuisine':
    case 'flavor':
    case 'sideDish':
    case 'cakeFlavor':
    case 'frosting':
    case 'cakeTopper':
    case 'cakeShape':
    case 'kioskStick':
    case 'kioskDrink':
    case 'kioskZone':
    case 'companyLogo':
    case 'industry':
    case 'hqCity':
    case 'companyPerk':
    case 'wildAnimal':
    case 'habitat':
    case 'animalDiet':
    case 'animalTrait':
      return <MoreWorldCellGraphic row={row} value={value} size={size} />;
    default:
      return <ExtendedCellGraphic row={row} value={value} size={size} />;
  }
};

// ============================================================================
// LIVE-UPDATING COLUMN PORTRAITS FOR NEW SCENARIOS
// ============================================================================

/** Square Construction-Site Architect Portrait (faithful to the second screenshot!) */
export const LiveArchitectPortrait: React.FC<{
  person?: ArchitectPersonId | null;
  expression?: ExpressionId | null;
  experience?: ExperienceId | null;
  building?: BuildingId | null;
  problem?: ProblemId | null;
  isStudentDuo?: boolean;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({
  person,
  experience,
  building,
  problem,
  isStudentDuo = false,
  isCelebrating = false,
  colIndex,
}) => {
  const bAccent = building ? BUILDING_META[building].accent : '#FFFFFF';
  const bRoof = building ? BUILDING_META[building].textHex : '#475569';

  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 110}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        {/* Square Sky Frame */}
        <rect
          x="6"
          y="6"
          width="80"
          height="80"
          rx="9"
          fill="#89DDF0"
          stroke="#2C6E91"
          strokeWidth="2.8"
        />
        {/* Sunburst warm glow on horizon */}
        <path d="M62 42 L86 24 V52 Z" fill="#FDE68A" opacity="0.55" />
        {/* Ground strip */}
        <rect x="7" y="66" width="78" height="19" rx="6" fill="#4B5563" />

        {/* Building Silhouette (updates tint when solved!) */}
        <rect
          x="26"
          y="16"
          width="38"
          height="52"
          rx="2"
          fill={building ? '#FFFDF7' : '#F8FAFC'}
          stroke="#231F20"
          strokeWidth="2.8"
        />
        <rect x="26" y="16" width="38" height="8" fill={bRoof} stroke="#231F20" strokeWidth="2.2" />
        {/* Building Windows */}
        <rect x="33" y="29" width="7" height="7" fill={building ? bAccent : '#CBD5E1'} />
        <rect x="44" y="29" width="7" height="7" fill={building ? bAccent : '#CBD5E1'} />
        <rect x="54" y="29" width="5" height="7" fill={building ? bAccent : '#CBD5E1'} />
        <rect x="33" y="40" width="7" height="7" fill={building ? bAccent : '#CBD5E1'} />
        <rect x="44" y="40" width="7" height="7" fill={building ? bAccent : '#CBD5E1'} />
        <rect x="54" y="40" width="5" height="7" fill={building ? bAccent : '#CBD5E1'} />
        {/* Door */}
        <rect x="41" y="53" width="10" height="15" fill={bRoof} />

        {/* Site Flag on right */}
        <line x1="71" y1="45" x2="71" y2="68" stroke="#231F20" strokeWidth="2.6" />
        <rect x="71" y="46" width="12" height="9" fill={building ? bAccent : '#FFFFFF'} stroke="#231F20" strokeWidth="2" />

        {/* Hard-hat Architect Figure(s) in foreground */}
        {isStudentDuo ? (
          <>
            {/* Pair of student architects (just like Architect B in the screenshot!) */}
            <g transform="translate(8, 36)">
              <rect x="6" y="32" width="16" height="16" rx="4" fill="#F97316" stroke="#231F20" strokeWidth="2.2" />
              <circle cx="14" cy="24" r="9.5" fill="#FDE4CE" stroke="#231F20" strokeWidth="2.2" />
              <path d="M4 21 C4 12 24 12 24 21 Z" fill="#FACC15" stroke="#231F20" strokeWidth="2.2" />
              <circle cx="11" cy="24" r="1.4" fill="#231F20" />
              <circle cx="17" cy="24" r="1.4" fill="#231F20" />
              <path d="M12 28 Q14 30 16 28" fill="none" stroke="#231F20" strokeWidth="1.6" />
            </g>
            <g transform="translate(27, 37)">
              <rect x="6" y="31" width="16" height="16" rx="4" fill="#3B82F6" stroke="#231F20" strokeWidth="2.2" />
              <circle cx="14" cy="23" r="9.5" fill="#FFE7D6" stroke="#231F20" strokeWidth="2.2" />
              <path d="M4 20 C4 11 24 11 24 20 Z" fill="#FACC15" stroke="#231F20" strokeWidth="2.2" />
              <circle cx="11" cy="23" r="1.4" fill="#231F20" />
              <circle cx="17" cy="23" r="1.4" fill="#231F20" />
              <path d="M12 27 Q14 29 16 27" fill="none" stroke="#231F20" strokeWidth="1.6" />
            </g>
          </>
        ) : (
          <g transform="translate(10, 34)">
            {/* Safety vest */}
            <rect x="6" y="34" width="20" height="16" rx="5" fill="#F97316" stroke="#231F20" strokeWidth="2.4" />
            <line x1="12" y1="35" x2="12" y2="50" stroke="#FACC15" strokeWidth="2.5" />
            <line x1="20" y1="35" x2="20" y2="50" stroke="#FACC15" strokeWidth="2.5" />
            {/* Face (live person if solved, generic smiling architect otherwise) */}
            {person ? (
              <g transform="translate(0, 6) scale(0.68)">
                <ArchitectPersonIcon id={person} size={48} />
              </g>
            ) : (
              <>
                <circle cx="16" cy="24" r="10.5" fill="#FDE4CE" stroke="#231F20" strokeWidth="2.4" />
                <circle cx="12.5" cy="24.5" r="1.6" fill="#231F20" />
                <circle cx="19.5" cy="24.5" r="1.6" fill="#231F20" />
                <path d="M13.5 28.5 Q16 30.8 18.5 28.5" fill="none" stroke="#231F20" strokeWidth="1.8" strokeLinecap="round" />
              </>
            )}
            {/* Yellow Hard Hat on top */}
            <path d="M5 19 C5 9 27 9 27 19 Z" fill="#FACC15" stroke="#231F20" strokeWidth="2.4" />
            <rect x="3" y="17.5" width="26" height="3.5" rx="1.6" fill="#EAB308" stroke="#231F20" strokeWidth="2" />
          </g>
        )}

        {/* Top-Left Experience Crest Badge (updates live!) */}
        {experience && (
          <g transform="translate(-3, -2) scale(0.62)">
            <ExperienceBadgeIcon id={experience} size={44} />
          </g>
        )}

        {/* Top-Right Problem Speech Bubble (updates live — like Architect F's cracked icon!) */}
        {problem && (
          <g transform="translate(61, -2)">
            <rect x="0" y="0" width="29" height="27" rx="7" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.4" />
            <g transform="translate(3.5, 2.5) scale(0.5)">
              <ProblemIcon id={problem} size={44} />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

/** Live-Updating Cozy Cafe Counter Portrait */
export const LiveCafePortrait: React.FC<{
  barista?: BaristaId | null;
  apron?: ColorId | null;
  drink?: DrinkId | null;
  pastry?: PastryId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ barista, apron, drink, pastry, isCelebrating = false, colIndex }) => {
  const apronFill = apron ? COLOR_META[apron].fill : '#CBD5E1';

  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 110}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <rect x="6" y="6" width="80" height="80" rx="14" fill="#FFF7EB" stroke="#8C5332" strokeWidth="2.8" />
        {/* Striped cafe awning */}
        <path d="M6 18 Q6 6 18 6 H74 Q86 6 86 18 V24 H6 Z" fill="#D97757" stroke="#231F20" strokeWidth="2.2" />
        <rect x="20" y="7" width="12" height="16" fill="#FFFDF5" />
        <rect x="44" y="7" width="12" height="16" fill="#FFFDF5" />
        <rect x="68" y="7" width="12" height="16" fill="#FFFDF5" />

        {/* Barista behind counter */}
        <rect x="28" y="50" width="36" height="22" rx="7" fill={apronFill} stroke="#231F20" strokeWidth="2.6" />
        {barista ? (
          <g transform="translate(27, 21) scale(0.78)">
            <BaristaIcon id={barista} size={48} />
          </g>
        ) : (
          <circle cx="46" cy="40" r="13" fill="#E2E8F0" stroke="#231F20" strokeWidth="2.4" />
        )}

        {/* Wooden Counter */}
        <rect x="7" y="65" width="78" height="20" rx="6" fill="#B87A4B" stroke="#231F20" strokeWidth="2.4" />

        {/* Live Drink on left of counter */}
        {drink && (
          <g transform="translate(10, 51) scale(0.62)">
            <DrinkIcon id={drink} size={44} />
          </g>
        )}
        {/* Live Pastry on right of counter */}
        {pastry && (
          <g transform="translate(55, 52) scale(0.62)">
            <PastryIcon id={pastry} size={44} />
          </g>
        )}
      </svg>
    </div>
  );
};

/** Live-Updating Potion Apothecary Shelf Portrait */
export const LivePotionPortrait: React.FC<{
  alchemist?: AlchemistId | null;
  flask?: ColorId | null;
  ingredient?: IngredientId | null;
  effect?: EffectId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ alchemist, flask, ingredient, effect, isCelebrating = false, colIndex }) => {
  const liquidColor = flask ? COLOR_META[flask].fill : '#CBD5E1';

  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 110}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <circle cx="46" cy="46" r="39" fill="#2E234E" stroke="#5B3B8F" strokeWidth="2.8" />
        {/* Tiny stars */}
        <circle cx="24" cy="24" r="1.8" fill="#FDE047" />
        <circle cx="68" cy="28" r="1.6" fill="#FDE047" />

        {/* Alchemist peeking behind flask */}
        {alchemist && (
          <g transform="translate(26, 10) scale(0.8)">
            <AlchemistIcon id={alchemist} size={48} />
          </g>
        )}

        {/* Potion Bottle (tints live with solved Flask color!) */}
        <rect x="40" y="38" width="12" height="10" rx="2" fill="#E2E8F0" stroke="#231F20" strokeWidth="2.4" />
        <rect x="38" y="34" width="16" height="5" rx="2" fill="#B45309" stroke="#231F20" strokeWidth="2.2" />
        <circle cx="46" cy="61" r="17" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.8" />
        <path d="M31 60 A15 15 0 1 0 61 60 Z" fill={liquidColor} />
        <circle cx="41" cy="56" r="2.5" fill="rgba(255,255,255,0.65)" />

        {/* Floating Ingredient badge top-left */}
        {ingredient && (
          <g transform="translate(0, 2) scale(0.62)">
            <circle cx="22" cy="22" r="20" fill="#FFFDF5" stroke="#231F20" strokeWidth="3" />
            <IngredientIcon id={ingredient} size={44} />
          </g>
        )}

        {/* Floating Effect badge top-right */}
        {effect && (
          <g transform="translate(62, 2) scale(0.62)">
            <circle cx="22" cy="22" r="20" fill="#FFFDF5" stroke="#231F20" strokeWidth="3" />
            <EffectIcon id={effect} size={44} />
          </g>
        )}
      </svg>
    </div>
  );
};

/** Unified Dynamic Column Portrait Dispatcher */
export const LiveColumnPortrait: React.FC<{
  theme: ScenarioTheme;
  solvedRowValues: Partial<Record<RowId, CellValue[]>>;
  splitRows: Set<RowId>;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ theme, solvedRowValues, splitRows, isCelebrating = false, colIndex }) => {
  const first = (r: RowId) => solvedRowValues[r]?.[0] ?? null;

  switch (theme) {
    case 'rocket':
      return (
        <LiveRocketPortrait
          color={first('color') as ColorId | null}
          astronaut={first('astronaut') as AstronautId | null}
          destination={first('destination') as DestinationId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'architect':
      return (
        <LiveArchitectPortrait
          person={first('person') as ArchitectPersonId | null}
          expression={first('expression') as ExpressionId | null}
          experience={first('experience') as ExperienceId | null}
          building={first('building') as BuildingId | null}
          problem={first('problem') as ProblemId | null}
          isStudentDuo={splitRows.has('person')}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'cafe':
      return (
        <LiveCafePortrait
          barista={first('barista') as BaristaId | null}
          apron={first('apron') as ColorId | null}
          drink={first('drink') as DrinkId | null}
          pastry={first('pastry') as PastryId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'potion':
      return (
        <LivePotionPortrait
          alchemist={first('alchemist') as AlchemistId | null}
          flask={first('flask') as ColorId | null}
          ingredient={first('ingredient') as IngredientId | null}
          effect={first('effect') as EffectId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'places':
      return (
        <LivePlacesPortrait
          place={first('place') as PlaceId | null}
          weather={first('weather') as WeatherId | null}
          transport={first('transport') as TransportId | null}
          souvenir={first('souvenir') as SouvenirId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'drawer':
      return (
        <LiveDrawerPortrait
          desk={first('desk') as DeskId | null}
          drawerItem={first('drawerItem') as DrawerItemId | null}
          deskGadget={first('deskGadget') as DeskGadgetId | null}
          noteColor={first('noteColor') as ColorId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'pet':
      return (
        <LivePetPortrait
          petAnimal={first('petAnimal') as PetAnimalId | null}
          costume={first('costume') as CostumeId | null}
          accessory={first('accessory') as AccessoryId | null}
          treat={first('treat') as TreatId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'portal':
      return (
        <LivePortalPortrait
          portalGlow={first('portalGlow') as ColorId | null}
          realm={first('realm') as RealmId | null}
          rune={first('rune') as RuneId | null}
          guardian={first('guardian') as GuardianId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'profile':
      return (
        <LiveProfilePortrait
          profilePerson={first('profilePerson') as ProfilePersonId | null}
          work={first('work') as WorkId | null}
          environment={first('environment') as EnvironmentId | null}
          activity={first('activity') as ActivityId | null}
          achievement={first('achievement') as AchievementId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'museum':
      return (
        <LiveMuseumPortrait
          galleryColor={first('galleryColor') as ColorId | null}
          artifact={first('artifact') as ArtifactId | null}
          era={first('era') as EraId | null}
          displayCase={first('displayCase') as DisplayCaseId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'ring':
      return (
        <LiveRingPortrait
          ringBand={first('ringBand') as RingBandId | null}
          ringGem={first('ringGem') as RingGemId | null}
          ringMotif={first('ringMotif') as RingMotifId | null}
          ringBox={first('ringBox') as RingBoxId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'food':
      return (
        <LiveFoodPortrait
          dish={first('dish') as DishId | null}
          cuisine={first('cuisine') as CuisineId | null}
          flavor={first('flavor') as FlavorId | null}
          sideDish={first('sideDish') as SideDishId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'cake':
      return (
        <LiveCakePortrait
          cakeFlavor={first('cakeFlavor') as CakeFlavorId | null}
          frosting={first('frosting') as FrostingId | null}
          cakeTopper={first('cakeTopper') as CakeTopperId | null}
          cakeShape={first('cakeShape') as CakeShapeId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'kiosk':
      return (
        <LiveKioskPortrait
          kioskCanopy={first('kioskCanopy') as ColorId | null}
          kioskStick={first('kioskStick') as KioskStickId | null}
          kioskDrink={first('kioskDrink') as KioskDrinkId | null}
          kioskZone={first('kioskZone') as KioskZoneId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'company':
      return (
        <LiveCompanyPortrait
          companyLogo={first('companyLogo') as CompanyLogoId | null}
          industry={first('industry') as IndustryId | null}
          hqCity={first('hqCity') as HqCityId | null}
          companyPerk={first('companyPerk') as CompanyPerkId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
    case 'animal':
      return (
        <LiveAnimalPortrait
          wildAnimal={first('wildAnimal') as WildAnimalId | null}
          habitat={first('habitat') as HabitatId | null}
          animalDiet={first('animalDiet') as AnimalDietId | null}
          animalTrait={first('animalTrait') as AnimalTraitId | null}
          isCelebrating={isCelebrating}
          colIndex={colIndex}
        />
      );
  }
};
