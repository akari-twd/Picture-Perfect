import React from 'react';
import {
  AccessoryId,
  AchievementId,
  ActivityId,
  ArtifactId,
  CellValue,
  ColorId,
  CostumeId,
  DeskGadgetId,
  DeskId,
  DisplayCaseId,
  DrawerItemId,
  EnvironmentId,
  EraId,
  GuardianId,
  PetAnimalId,
  PlaceId,
  ProfilePersonId,
  RealmId,
  RowId,
  RuneId,
  SouvenirId,
  TransportId,
  TreatId,
  WeatherId,
  WorkId,
} from '../types/game';
import { COLOR_META } from './GameIcons';

export interface ItemMeta {
  name: string;
  descriptor: string;
  textHex: string;
}

// ============================================================================
// METADATA CATALOGS FOR ALL 6 NEW WORLDS
// ============================================================================

export const PLACE_META: Record<PlaceId, ItemMeta & { bg: string; accent: string }> = {
  beach: { name: 'Beach', descriptor: 'palm cove & waves', textHex: '#0284C7', bg: '#BAE6FD', accent: '#F59E0B' },
  alps: { name: 'Alps', descriptor: 'snowy twin peaks', textHex: '#334155', bg: '#E2E8F0', accent: '#64748B' },
  castle: { name: 'Castle', descriptor: 'stone fortress towers', textHex: '#6D28D9', bg: '#EDE9FE', accent: '#8B5CF6' },
  desert: { name: 'Desert', descriptor: 'golden dunes & pyramid', textHex: '#B45309', bg: '#FEF3C7', accent: '#D97706' },
  forest: { name: 'Forest', descriptor: 'emerald pine woods', textHex: '#15803D', bg: '#DCFCE7', accent: '#16A34A' },
  harbor: { name: 'Harbor', descriptor: 'coastal lighthouse pier', textHex: '#BE123C', bg: '#FFE4E6', accent: '#E11D48' },
};

export const WEATHER_META: Record<WeatherId, ItemMeta> = {
  sunny: { name: 'Sunny', descriptor: 'bright golden sun', textHex: '#D97706' },
  rainy: { name: 'Rainy', descriptor: 'blue raincloud', textHex: '#2563EB' },
  snowy: { name: 'Snowy', descriptor: 'icy snowflake', textHex: '#0284C7' },
  windy: { name: 'Windy', descriptor: 'gusting breeze', textHex: '#0F766E' },
  starry: { name: 'Starry', descriptor: 'crescent night sky', textHex: '#6D28D9' },
};

export const TRANSPORT_META: Record<TransportId, ItemMeta> = {
  train: { name: 'Train', descriptor: 'express rail car', textHex: '#DC2626' },
  ship: { name: 'Ship', descriptor: 'white sailboat', textHex: '#0284C7' },
  balloon: { name: 'Balloon', descriptor: 'striped hot-air balloon', textHex: '#DB2777' },
  bike: { name: 'Bike', descriptor: 'mint touring bicycle', textHex: '#0F766E' },
  plane: { name: 'Plane', descriptor: 'propeller biplane', textHex: '#4338CA' },
};

export const SOUVENIR_META: Record<SouvenirId, ItemMeta> = {
  compass: { name: 'Compass', descriptor: 'brass pocket compass', textHex: '#B45309' },
  shell: { name: 'Seashell', descriptor: 'pink spiral shell', textHex: '#BE185D' },
  lantern: { name: 'Lantern', descriptor: 'glowing paper lantern', textHex: '#DC2626' },
  postcard: { name: 'Postcard', descriptor: 'stamped travel card', textHex: '#1D4ED8' },
  snowglobe: { name: 'Snowglobe', descriptor: 'glass winter dome', textHex: '#0284C7' },
};

export const DESK_META: Record<DeskId, ItemMeta & { fill: string; shade: string }> = {
  oak: { name: 'Oak Desk', descriptor: 'warm honey oak', textHex: '#9A5B25', fill: '#D99B52', shade: '#B5742D' },
  ivory: { name: 'Ivory Desk', descriptor: 'clean cream wood', textHex: '#475569', fill: '#F8FAFC', shade: '#CBD5E1' },
  mint: { name: 'Mint Desk', descriptor: 'pastel sage desk', textHex: '#0F766E', fill: '#99F6E4', shade: '#2DD4BF' },
  walnut: { name: 'Walnut Desk', descriptor: 'rich dark walnut', textHex: '#5C3A21', fill: '#8C5835', shade: '#633B20' },
  draft: { name: 'Draft Table', descriptor: 'tilted blueprint desk', textHex: '#1D4ED8', fill: '#BFDBFE', shade: '#60A5FA' },
};

export const DRAWER_ITEM_META: Record<DrawerItemId, ItemMeta> = {
  keys: { name: 'Keys', descriptor: 'brass key ring', textHex: '#B45309' },
  scissors: { name: 'Scissors', descriptor: 'craft shears', textHex: '#DC2626' },
  tape: { name: 'Tape', descriptor: 'washi tape roll', textHex: '#7C3AED' },
  coins: { name: 'Coins', descriptor: 'stack of coins', textHex: '#A16207' },
  notebook: { name: 'Notebook', descriptor: 'pocket memo pad', textHex: '#1D4ED8' },
  stamp: { name: 'Stamp', descriptor: 'wooden ink stamp', textHex: '#0F766E' },
};

export const DESK_GADGET_META: Record<DeskGadgetId, ItemMeta> = {
  lamp: { name: 'Lamp', descriptor: 'warm desk lamp', textHex: '#D97706' },
  mug: { name: 'Mug', descriptor: 'steaming tea mug', textHex: '#DC2626' },
  plant: { name: 'Plant', descriptor: 'potted succulent', textHex: '#15803D' },
  clock: { name: 'Clock', descriptor: 'twin-bell alarm', textHex: '#4338CA' },
  globe: { name: 'Globe', descriptor: 'spinning desk globe', textHex: '#0284C7' },
};

export const PET_ANIMAL_META: Record<PetAnimalId, ItemMeta> = {
  dog: { name: 'Corgi', descriptor: 'fluffy golden pup', textHex: '#B45309' },
  cat: { name: 'Tabby', descriptor: 'striped ginger cat', textHex: '#C2410C' },
  bunny: { name: 'Bunny', descriptor: 'floppy-eared rabbit', textHex: '#BE185D' },
  owl: { name: 'Owl', descriptor: 'round snowy owl', textHex: '#4338CA' },
  fox: { name: 'Fox', descriptor: 'clever red fox', textHex: '#DC2626' },
  hamster: { name: 'Hamster', descriptor: 'chubby cheek hamster', textHex: '#A16207' },
};

export const COSTUME_META: Record<CostumeId, ItemMeta> = {
  pirate: { name: 'Pirate', descriptor: 'captain tricorn hat', textHex: '#1E293B' },
  wizard: { name: 'Wizard', descriptor: 'starry pointed hat', textHex: '#6D28D9' },
  chefHat: { name: 'Chef', descriptor: 'tall white toque', textHex: '#475569' },
  hero: { name: 'Hero', descriptor: 'crimson hero mask', textHex: '#DC2626' },
  royal: { name: 'Royal', descriptor: 'jeweled gold crown', textHex: '#B45309' },
  detective: { name: 'Detective', descriptor: 'plaid deerstalker cap', textHex: '#0F766E' },
};

export const ACCESSORY_META: Record<AccessoryId, ItemMeta> = {
  cape: { name: 'Cape', descriptor: 'flowing scarlet cape', textHex: '#DC2626' },
  bowtie: { name: 'Bowtie', descriptor: 'polka-dot bowtie', textHex: '#BE185D' },
  glasses: { name: 'Glasses', descriptor: 'round retro specs', textHex: '#1D4ED8' },
  scarf: { name: 'Scarf', descriptor: 'cozy knit scarf', textHex: '#0F766E' },
  bell: { name: 'Bell', descriptor: 'golden collar bell', textHex: '#B45309' },
  boots: { name: 'Boots', descriptor: 'little rain boots', textHex: '#6D28D9' },
};

export const TREAT_META: Record<TreatId, ItemMeta> = {
  bone: { name: 'Bone', descriptor: 'crunchy biscuit bone', textHex: '#9A5B25' },
  fish: { name: 'Fish', descriptor: 'fresh silver fish', textHex: '#0284C7' },
  carrot: { name: 'Carrot', descriptor: 'crisp orange carrot', textHex: '#EA580C' },
  berry: { name: 'Berry', descriptor: 'sweet woodland berry', textHex: '#7C3AED' },
  biscuit: { name: 'Biscuit', descriptor: 'star-shaped cookie', textHex: '#B45309' },
};

export const REALM_META: Record<RealmId, ItemMeta & { bg: string }> = {
  skyisles: { name: 'Sky Isles', descriptor: 'floating cloud islands', textHex: '#0284C7', bg: '#BAE6FD' },
  crystals: { name: 'Crystal Cave', descriptor: 'glowing amethyst cavern', textHex: '#7C3AED', bg: '#DDD6FE' },
  clockwork: { name: 'Clockwork', descriptor: 'golden brass gears', textHex: '#B45309', bg: '#FDE68A' },
  deepsea: { name: 'Deep Sea', descriptor: 'coral abyssal dome', textHex: '#0F766E', bg: '#99F6E4' },
  starforge: { name: 'Star Forge', descriptor: 'cosmic nebula anvil', textHex: '#BE185D', bg: '#FBCFE8' },
};

export const RUNE_META: Record<RuneId, ItemMeta> = {
  sunRune: { name: 'Sun Rune', descriptor: 'radiant solar sigil', textHex: '#D97706' },
  moonRune: { name: 'Moon Rune', descriptor: 'silver crescent sigil', textHex: '#4338CA' },
  boltRune: { name: 'Bolt Rune', descriptor: 'sparking storm sigil', textHex: '#0284C7' },
  leafRune: { name: 'Leaf Rune', descriptor: 'verdant nature sigil', textHex: '#15803D' },
  spiralRune: { name: 'Spiral Rune', descriptor: 'vortex warp sigil', textHex: '#7C3AED' },
};

export const GUARDIAN_META: Record<GuardianId, ItemMeta> = {
  golem: { name: 'Golem', descriptor: 'stone rune sentinel', textHex: '#475569' },
  phoenix: { name: 'Phoenix', descriptor: 'ember firebird', textHex: '#DC2626' },
  griffin: { name: 'Griffin', descriptor: 'winged gold lion', textHex: '#B45309' },
  sprite: { name: 'Sprite', descriptor: 'glowing forest wisp', textHex: '#0F766E' },
  dragon: { name: 'Dragon', descriptor: 'emerald scaled drake', textHex: '#15803D' },
};

export const PROFILE_PERSON_META: Record<ProfilePersonId, ItemMeta> = {
  ava: { name: 'Ava', descriptor: 'curly auburn hair', textHex: '#C2410C' },
  liam: { name: 'Liam', descriptor: 'wavy blond hair', textHex: '#B45309' },
  nora: { name: 'Nora', descriptor: 'sleek black braid', textHex: '#6D28D9' },
  kenji: { name: 'Kenji', descriptor: 'round glasses & smile', textHex: '#1D4ED8' },
  priya: { name: 'Priya', descriptor: 'dark waves & earrings', textHex: '#BE185D' },
  lucas: { name: 'Lucas', descriptor: 'short beard & cap', textHex: '#0F766E' },
};

export const WORK_META: Record<WorkId, ItemMeta> = {
  chef: { name: 'Chef', descriptor: 'culinary head chef', textHex: '#DC2626' },
  doctor: { name: 'Doctor', descriptor: 'clinic physician', textHex: '#0284C7' },
  pilot: { name: 'Pilot', descriptor: 'commercial aviator', textHex: '#4338CA' },
  artist: { name: 'Artist', descriptor: 'studio illustrator', textHex: '#BE185D' },
  coder: { name: 'Coder', descriptor: 'software builder', textHex: '#0F766E' },
  botanist: { name: 'Botanist', descriptor: 'plant scientist', textHex: '#15803D' },
};

export const ENVIRONMENT_META: Record<EnvironmentId, ItemMeta & { bg: string }> = {
  coast: { name: 'Coastal', descriptor: 'oceanfront home', textHex: '#0284C7', bg: '#E0F2FE' },
  woodland: { name: 'Woodland', descriptor: 'quiet forest cabin', textHex: '#15803D', bg: '#DCFCE7' },
  cityLoft: { name: 'City Loft', descriptor: 'skyline apartment', textHex: '#4338CA', bg: '#E0E7FF' },
  mountain: { name: 'Alpine', descriptor: 'high mountain chalet', textHex: '#475569', bg: '#F1F5F9' },
  greenhouse: { name: 'Garden', descriptor: 'sunlit glass garden', textHex: '#0F766E', bg: '#CCFBF1' },
};

export const ACTIVITY_META: Record<ActivityId, ItemMeta> = {
  painting: { name: 'Painting', descriptor: 'watercolor easel', textHex: '#BE185D' },
  cycling: { name: 'Cycling', descriptor: 'weekend trail rides', textHex: '#0F766E' },
  chess: { name: 'Chess', descriptor: 'strategy knight piece', textHex: '#334155' },
  baking: { name: 'Baking', descriptor: 'artisan sourdough', textHex: '#B45309' },
  hiking: { name: 'Hiking', descriptor: 'summit trekking', textHex: '#15803D' },
  guitar: { name: 'Guitar', descriptor: 'acoustic strings', textHex: '#C2410C' },
};

export const ACHIEVEMENT_META: Record<AchievementId, ItemMeta> = {
  goldMedal: { name: 'Gold Medal', descriptor: 'first-place ribbon', textHex: '#B45309' },
  patent: { name: 'Patent', descriptor: 'invented a breakthrough', textHex: '#0284C7' },
  trophy: { name: 'Trophy', descriptor: 'champion cup', textHex: '#D97706' },
  bestseller: { name: 'Best Seller', descriptor: 'published hit book', textHex: '#7C3AED' },
  marathon: { name: 'Marathon', descriptor: '42km finisher', textHex: '#DC2626' },
};

export const ARTIFACT_META: Record<ArtifactId, ItemMeta> = {
  fossil: { name: 'Fossil', descriptor: 'ammonite spiral shell', textHex: '#9A5B25' },
  mask: { name: 'Gold Mask', descriptor: 'ceremonial sun mask', textHex: '#B45309' },
  vase: { name: 'Vase', descriptor: 'painted amphora', textHex: '#C2410C' },
  relicCrown: { name: 'Crown', descriptor: 'ancient ruby crown', textHex: '#DC2626' },
  scroll: { name: 'Scroll', descriptor: 'sealed parchment map', textHex: '#7C3AED' },
  meteor: { name: 'Meteorite', descriptor: 'iron space rock', textHex: '#4338CA' },
};

export const ERA_META: Record<EraId, ItemMeta> = {
  prehistoric: { name: 'Ice Age', descriptor: 'prehistoric epoch', textHex: '#0284C7' },
  ancient: { name: 'Ancient', descriptor: 'classical antiquity', textHex: '#B45309' },
  medieval: { name: 'Medieval', descriptor: 'knights & castles', textHex: '#7C3AED' },
  vintage: { name: 'Vintage', descriptor: 'clockwork century', textHex: '#0F766E' },
  future: { name: 'Future', descriptor: 'tomorrow archive', textHex: '#BE185D' },
};

export const DISPLAY_CASE_META: Record<DisplayCaseId, ItemMeta> = {
  dome: { name: 'Glass Dome', descriptor: 'bell jar display', textHex: '#0284C7' },
  velvet: { name: 'Velvet Pad', descriptor: 'crimson cushion', textHex: '#BE123C' },
  vault: { name: 'Vault Safe', descriptor: 'armored steel box', textHex: '#334155' },
  frame: { name: 'Wall Frame', descriptor: 'gilded shadowbox', textHex: '#B45309' },
  pedestal: { name: 'Pedestal', descriptor: 'marble gallery pillar', textHex: '#475569' },
};

export function getExtendedItemMeta(row: RowId, value: CellValue): ItemMeta | null {
  switch (row) {
    case 'place': return PLACE_META[value as PlaceId] ?? null;
    case 'weather': return WEATHER_META[value as WeatherId] ?? null;
    case 'transport': return TRANSPORT_META[value as TransportId] ?? null;
    case 'souvenir': return SOUVENIR_META[value as SouvenirId] ?? null;
    case 'desk': return DESK_META[value as DeskId] ?? null;
    case 'drawerItem': return DRAWER_ITEM_META[value as DrawerItemId] ?? null;
    case 'deskGadget': return DESK_GADGET_META[value as DeskGadgetId] ?? null;
    case 'petAnimal': return PET_ANIMAL_META[value as PetAnimalId] ?? null;
    case 'costume': return COSTUME_META[value as CostumeId] ?? null;
    case 'accessory': return ACCESSORY_META[value as AccessoryId] ?? null;
    case 'treat': return TREAT_META[value as TreatId] ?? null;
    case 'realm': return REALM_META[value as RealmId] ?? null;
    case 'rune': return RUNE_META[value as RuneId] ?? null;
    case 'guardian': return GUARDIAN_META[value as GuardianId] ?? null;
    case 'profilePerson': return PROFILE_PERSON_META[value as ProfilePersonId] ?? null;
    case 'work': return WORK_META[value as WorkId] ?? null;
    case 'environment': return ENVIRONMENT_META[value as EnvironmentId] ?? null;
    case 'activity': return ACTIVITY_META[value as ActivityId] ?? null;
    case 'achievement': return ACHIEVEMENT_META[value as AchievementId] ?? null;
    case 'artifact': return ARTIFACT_META[value as ArtifactId] ?? null;
    case 'era': return ERA_META[value as EraId] ?? null;
    case 'displayCase': return DISPLAY_CASE_META[value as DisplayCaseId] ?? null;
    default: return null;
  }
}

// ============================================================================
// CRISP CARTOON SVG ICONS FOR ALL 6 NEW WORLDS
// ============================================================================

const PlaceIcon: React.FC<{ id: PlaceId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'beach':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Beach">
          <rect x="5" y="6" width="34" height="32" rx="8" fill="#BAE6FD" stroke="#231F20" strokeWidth="2.6" />
          <path d="M5 29 Q15 24 25 28 Q33 31 39 27 V38 H5 Z" fill="#FDE68A" />
          <path d="M5 33 Q16 30 26 33 Q33 35 39 32 V38 H5 Z" fill="#38BDF8" />
          <path d="M17 29 Q18 19 22 14" fill="none" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M22 14 Q14 11 10 16 M22 14 Q29 10 34 15 M22 14 Q22 8 28 9" fill="none" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="31" cy="14" r="4" fill="#FACC15" stroke="#231F20" strokeWidth="1.8" />
        </svg>
      );
    case 'alps':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Alps">
          <rect x="5" y="6" width="34" height="32" rx="8" fill="#E0F2FE" stroke="#231F20" strokeWidth="2.6" />
          <polygon points="7,36 19,13 31,36" fill="#64748B" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="15,21 19,13 23,21 20.5,19 19,21 17.5,19" fill="#FFFFFF" />
          <polygon points="20,36 29,18 38,36" fill="#94A3B8" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="26,24 29,18 32,24" fill="#FFFFFF" />
        </svg>
      );
    case 'castle':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Castle">
          <rect x="9" y="18" width="26" height="19" rx="2" fill="#DDD6FE" stroke="#231F20" strokeWidth="2.6" />
          <rect x="8" y="11" width="7" height="9" fill="#C4B5FD" stroke="#231F20" strokeWidth="2.4" />
          <rect x="29" y="11" width="7" height="9" fill="#C4B5FD" stroke="#231F20" strokeWidth="2.4" />
          <polygon points="8,11 11.5,5 15,11" fill="#7C3AED" stroke="#231F20" strokeWidth="2.2" />
          <polygon points="29,11 32.5,5 36,11" fill="#7C3AED" stroke="#231F20" strokeWidth="2.2" />
          <path d="M18 37 V27 A4 4 0 0 1 26 27 V37 Z" fill="#6D28D9" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
    case 'desert':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Desert">
          <rect x="5" y="6" width="34" height="32" rx="8" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="31" cy="14" r="4.5" fill="#F97316" stroke="#231F20" strokeWidth="2" />
          <polygon points="8,36 21,15 34,36" fill="#F59E0B" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="21,15 34,36 24,36" fill="#D97706" />
        </svg>
      );
    case 'forest':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Forest">
          <rect x="19" y="30" width="6" height="8" fill="#92400E" stroke="#231F20" strokeWidth="2.4" />
          <polygon points="22,6 11,21 33,21" fill="#4ADE80" stroke="#231F20" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="22,14 9,31 35,31" fill="#22C55E" stroke="#231F20" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case 'harbor':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Harbor">
          <polygon points="17,13 27,13 30,36 14,36" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="15.5" y="20" width="13" height="5" fill="#EF4444" />
          <rect x="14.8" y="29" width="14.4" height="4.5" fill="#EF4444" />
          <rect x="16" y="9" width="12" height="5" rx="1.5" fill="#FACC15" stroke="#231F20" strokeWidth="2.2" />
          <polygon points="15,9 22,4 29,9" fill="#DC2626" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
  }
};

const WeatherIcon: React.FC<{ id: WeatherId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'sunny':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Sunny">
          <circle cx="22" cy="22" r="9.5" fill="#FACC15" stroke="#231F20" strokeWidth="2.6" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="22"
              y1="5"
              x2="22"
              y2="9"
              stroke="#F59E0B"
              strokeWidth="3"
              strokeLinecap="round"
              transform={`rotate(${deg} 22 22)`}
            />
          ))}
        </svg>
      );
    case 'rainy':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Rainy">
          <path d="M12 25 H32 A6 6 0 0 0 32 13 A8 8 0 0 0 16 12 A6 6 0 0 0 12 25 Z" fill="#93C5FD" stroke="#231F20" strokeWidth="2.6" />
          <line x1="15" y1="29" x2="13" y2="36" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="22" y1="29" x2="20" y2="36" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="29" y1="29" x2="27" y2="36" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'snowy':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Snowy">
          {[0, 60, 120].map((deg) => (
            <line key={deg} x1="22" y1="6" x2="22" y2="38" stroke="#0284C7" strokeWidth="3.2" strokeLinecap="round" transform={`rotate(${deg} 22 22)`} />
          ))}
          <circle cx="22" cy="22" r="5" fill="#E0F2FE" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
    case 'windy':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Windy">
          <path d="M7 17 H27 C31 17 33 14 31 11 C29 9 26 11 26 13" fill="none" stroke="#0F766E" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M7 24 H33 C36 24 38 27 36 30 C34 32 31 30 31 28" fill="none" stroke="#14B8A6" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M11 31 H23" fill="none" stroke="#0F766E" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
    case 'starry':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Starry">
          <path d="M26 8 A14 14 0 1 0 36 28 A11 11 0 1 1 26 8 Z" fill="#FDE047" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="31,11 32.5,14.5 36,15 33,17.5 34,21 31,19 28,21 29,17.5 26,15 29.5,14.5" fill="#A855F7" stroke="#231F20" strokeWidth="1.5" />
        </svg>
      );
  }
};

const TransportIcon: React.FC<{ id: TransportId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'train':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Train">
          <rect x="10" y="9" width="24" height="23" rx="6" fill="#EF4444" stroke="#231F20" strokeWidth="2.6" />
          <rect x="14" y="14" width="16" height="8" rx="2" fill="#BAE6FD" stroke="#231F20" strokeWidth="2" />
          <circle cx="16" cy="27" r="2.2" fill="#FACC15" />
          <circle cx="28" cy="27" r="2.2" fill="#FACC15" />
          <line x1="13" y1="32" x2="10" y2="37" stroke="#231F20" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="31" y1="32" x2="34" y2="37" stroke="#231F20" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'ship':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Ship">
          <line x1="21" y1="8" x2="21" y2="27" stroke="#231F20" strokeWidth="2.8" />
          <polygon points="21,8 34,24 21,24" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="21,12 11,24 21,24" fill="#BAE6FD" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M8 27 H36 L32 35 H12 Z" fill="#0284C7" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
    case 'balloon':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Balloon">
          <path d="M22 6 C12 6 9 16 14 25 L18 29 H26 L30 25 C35 16 32 6 22 6 Z" fill="#EC4899" stroke="#231F20" strokeWidth="2.6" />
          <path d="M22 6 C18 12 18 22 20 29 H24 C26 22 26 12 22 6 Z" fill="#FDE047" />
          <rect x="18" y="33" width="8" height="6" rx="1.5" fill="#B45309" stroke="#231F20" strokeWidth="2.2" />
          <line x1="19" y1="29" x2="19" y2="33" stroke="#231F20" strokeWidth="1.8" />
          <line x1="25" y1="29" x2="25" y2="33" stroke="#231F20" strokeWidth="1.8" />
        </svg>
      );
    case 'bike':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Bike">
          <circle cx="12" cy="29" r="7" fill="none" stroke="#231F20" strokeWidth="2.8" />
          <circle cx="32" cy="29" r="7" fill="none" stroke="#231F20" strokeWidth="2.8" />
          <path d="M12 29 L20 18 H29 L32 29 M20 18 L22 29 H12 M27 14 H31" fill="none" stroke="#0D9488" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'plane':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Plane">
          <path d="M36 10 L26 20 L34 33 L29 35 L20 25 L14 30 L15 35 L11 36 L9 29 L4 27 L6 23 L11 24 L16 18 L6 10 L9 7 L21 15 L31 7 Z" fill="#6366F1" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      );
  }
};

const SouvenirIcon: React.FC<{ id: SouvenirId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'compass':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Compass">
          <circle cx="22" cy="23" r="14" fill="#FDE68A" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="22" cy="23" r="10" fill="#FFFDF5" stroke="#B45309" strokeWidth="1.8" />
          <polygon points="22,13 25.5,23 22,23 18.5,23" fill="#EF4444" stroke="#231F20" strokeWidth="1.5" />
          <polygon points="22,33 25.5,23 18.5,23" fill="#3B82F6" stroke="#231F20" strokeWidth="1.5" />
          <circle cx="22" cy="7" r="2.5" fill="none" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
    case 'shell':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Seashell">
          <path d="M22 36 C12 36 7 26 9 17 C11 10 16 8 22 8 C28 8 33 10 35 17 C37 26 32 36 22 36 Z" fill="#F9A8D4" stroke="#231F20" strokeWidth="2.6" />
          <path d="M22 36 L22 9 M22 36 L14 12 M22 36 L30 12" stroke="#BE185D" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'lantern':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Lantern">
          <rect x="17" y="7" width="10" height="4" rx="1.5" fill="#FACC15" stroke="#231F20" strokeWidth="2" />
          <ellipse cx="22" cy="22" rx="11" ry="12" fill="#EF4444" stroke="#231F20" strokeWidth="2.6" />
          <ellipse cx="22" cy="22" rx="5.5" ry="12" fill="#F97316" stroke="#231F20" strokeWidth="1.6" />
          <rect x="17" y="33" width="10" height="4" rx="1.5" fill="#FACC15" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
    case 'postcard':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Postcard">
          <rect x="6" y="10" width="32" height="24" rx="4" fill="#FFFDF5" stroke="#231F20" strokeWidth="2.6" />
          <rect x="27" y="14" width="7" height="8" rx="1.5" fill="#3B82F6" stroke="#231F20" strokeWidth="1.8" />
          <line x1="10" y1="18" x2="22" y2="18" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="10" y1="24" x2="20" y2="24" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="10" y1="29" x2="26" y2="29" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'snowglobe':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Snowglobe">
          <circle cx="22" cy="20" r="13" fill="#E0F2FE" stroke="#231F20" strokeWidth="2.6" />
          <polygon points="15,27 22,15 29,27" fill="#22C55E" stroke="#231F20" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="16" cy="14" r="1.5" fill="#FFFFFF" />
          <circle cx="27" cy="15" r="1.5" fill="#FFFFFF" />
          <rect x="12" y="30" width="20" height="8" rx="3" fill="#B45309" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
  }
};

const DeskIcon: React.FC<{ id: DeskId; size?: number }> = ({ id, size = 38 }) => {
  const meta = DESK_META[id];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={meta.name}>
      <rect x="6" y="12" width="32" height="6" rx="2" fill={meta.fill} stroke="#231F20" strokeWidth="2.6" />
      <rect x="9" y="18" width="4" height="19" rx="1.5" fill={meta.shade} stroke="#231F20" strokeWidth="2.4" />
      <rect x="23" y="18" width="13" height="19" rx="2" fill={meta.fill} stroke="#231F20" strokeWidth="2.4" />
      <line x1="23" y1="27" x2="36" y2="27" stroke="#231F20" strokeWidth="2" />
      <rect x="27.5" y="21.5" width="4" height="2" rx="1" fill="#231F20" />
      <rect x="27.5" y="30.5" width="4" height="2" rx="1" fill="#231F20" />
    </svg>
  );
};

const DrawerItemIcon: React.FC<{ id: DrawerItemId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'keys':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Keys">
          <circle cx="15" cy="22" r="7.5" fill="#FACC15" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="15" cy="22" r="2.8" fill="#FFFFFF" stroke="#231F20" strokeWidth="2" />
          <path d="M22.5 22 H37 V28 H33 V25 H29 V28 H26 V22" fill="#FACC15" stroke="#231F20" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case 'scissors':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Scissors">
          <line x1="16" y1="28" x2="35" y2="10" stroke="#94A3B8" strokeWidth="3.6" strokeLinecap="round" />
          <line x1="16" y1="16" x2="35" y2="34" stroke="#CBD5E1" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="13" cy="14" r="5.5" fill="#EF4444" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="13" cy="30" r="5.5" fill="#EF4444" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="23" cy="22" r="2.3" fill="#231F20" />
        </svg>
      );
    case 'tape':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Tape">
          <circle cx="20" cy="22" r="12" fill="#A855F7" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="20" cy="22" r="5.5" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.4" />
          <path d="M26 30 H38 V35 H22 Z" fill="#C084FC" stroke="#231F20" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'coins':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Coins">
          <ellipse cx="22" cy="31" rx="12" ry="5" fill="#D97706" stroke="#231F20" strokeWidth="2.4" />
          <ellipse cx="22" cy="25" rx="12" ry="5" fill="#F59E0B" stroke="#231F20" strokeWidth="2.4" />
          <ellipse cx="22" cy="19" rx="12" ry="5" fill="#FACC15" stroke="#231F20" strokeWidth="2.4" />
          <ellipse cx="22" cy="13" rx="12" ry="5" fill="#FEF08A" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'notebook':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Notebook">
          <rect x="11" y="7" width="24" height="30" rx="4" fill="#3B82F6" stroke="#231F20" strokeWidth="2.6" />
          <rect x="16" y="13" width="14" height="7" rx="1.5" fill="#FFFFFF" stroke="#231F20" strokeWidth="1.8" />
          <line x1="9" y1="14" x2="13" y2="14" stroke="#231F20" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="9" y1="22" x2="13" y2="22" stroke="#231F20" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="9" y1="30" x2="13" y2="30" stroke="#231F20" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'stamp':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Stamp">
          <path d="M17 14 C17 8 27 8 27 14 C27 18 25 20 25 25 H19 C19 20 17 18 17 14 Z" fill="#D97706" stroke="#231F20" strokeWidth="2.5" />
          <rect x="10" y="25" width="24" height="8" rx="3" fill="#14B8A6" stroke="#231F20" strokeWidth="2.5" />
          <rect x="12" y="33" width="20" height="4" rx="1" fill="#231F20" />
        </svg>
      );
  }
};

const DeskGadgetIcon: React.FC<{ id: DeskGadgetId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'lamp':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Lamp">
          <path d="M12 22 L17 10 H27 L32 22 Z" fill="#FACC15" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="22" y1="22" x2="22" y2="33" stroke="#231F20" strokeWidth="3.2" />
          <rect x="13" y="32" width="18" height="5" rx="2.5" fill="#475569" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'mug':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Mug">
          <rect x="10" y="15" width="19" height="20" rx="4" fill="#EF4444" stroke="#231F20" strokeWidth="2.6" />
          <path d="M29 19 C35 19 35 29 29 29" fill="none" stroke="#231F20" strokeWidth="2.8" />
          <path d="M16 11 Q17 8 15 6 M23 11 Q24 8 22 6" fill="none" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'plant':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Plant">
          <path d="M14 24 H30 L27 37 H17 Z" fill="#D97706" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M22 24 C14 22 10 14 14 9 C18 11 21 16 22 24 Z" fill="#22C55E" stroke="#231F20" strokeWidth="2.4" />
          <path d="M22 24 C30 22 34 14 30 9 C26 11 23 16 22 24 Z" fill="#4ADE80" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'clock':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Clock">
          <circle cx="13" cy="11" r="4.5" fill="#6366F1" stroke="#231F20" strokeWidth="2.2" />
          <circle cx="31" cy="11" r="4.5" fill="#6366F1" stroke="#231F20" strokeWidth="2.2" />
          <circle cx="22" cy="24" r="12" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.8" />
          <polyline points="22,16 22,24 27,26" fill="none" stroke="#231F20" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'globe':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Globe">
          <circle cx="22" cy="19" r="11" fill="#38BDF8" stroke="#231F20" strokeWidth="2.6" />
          <path d="M16 14 Q20 12 22 17 Q25 21 20 25 Q15 24 16 14 Z" fill="#4ADE80" />
          <path d="M15 31 A14 14 0 0 0 29 31" fill="none" stroke="#B45309" strokeWidth="2.6" />
          <line x1="22" y1="31" x2="22" y2="36" stroke="#231F20" strokeWidth="2.8" />
          <rect x="15" y="35" width="14" height="3.5" rx="1.5" fill="#B45309" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
  }
};

const PetAnimalIcon: React.FC<{ id: PetAnimalId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'dog':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Corgi">
          <polygon points="10,20 12,7 20,14" fill="#F59E0B" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="34,20 32,7 24,14" fill="#F59E0B" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="22" cy="24" r="12" fill="#FBBF24" stroke="#231F20" strokeWidth="2.6" />
          <ellipse cx="22" cy="28" rx="7" ry="5.5" fill="#FFFDF5" />
          <circle cx="17.5" cy="22" r="2" fill="#231F20" />
          <circle cx="26.5" cy="22" r="2" fill="#231F20" />
          <ellipse cx="22" cy="26" rx="2.6" ry="1.8" fill="#231F20" />
        </svg>
      );
    case 'cat':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Tabby">
          <polygon points="10,21 11,9 20,15" fill="#FB923C" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="34,21 33,9 24,15" fill="#FB923C" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="22" cy="25" r="11.5" fill="#FDBA74" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="17.5" cy="23.5" r="2" fill="#231F20" />
          <circle cx="26.5" cy="23.5" r="2" fill="#231F20" />
          <polygon points="20,27 24,27 22,29.5" fill="#F43F5E" />
          <line x1="7" y1="26" x2="14" y2="27" stroke="#231F20" strokeWidth="1.8" />
          <line x1="30" y1="27" x2="37" y2="26" stroke="#231F20" strokeWidth="1.8" />
        </svg>
      );
    case 'bunny':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Bunny">
          <ellipse cx="16" cy="13" rx="3.8" ry="9" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.4" />
          <ellipse cx="28" cy="13" rx="3.8" ry="9" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.4" />
          <ellipse cx="16" cy="13" rx="1.6" ry="5.5" fill="#F9A8D4" />
          <ellipse cx="28" cy="13" rx="1.6" ry="5.5" fill="#F9A8D4" />
          <circle cx="22" cy="27" r="10.5" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="18" cy="26" r="1.9" fill="#231F20" />
          <circle cx="26" cy="26" r="1.9" fill="#231F20" />
          <circle cx="22" cy="29.5" r="1.8" fill="#F472B6" />
        </svg>
      );
    case 'owl':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Owl">
          <ellipse cx="22" cy="24" rx="12" ry="13" fill="#A5B4FC" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="17" cy="21" r="5" fill="#FFFFFF" stroke="#231F20" strokeWidth="2" />
          <circle cx="27" cy="21" r="5" fill="#FFFFFF" stroke="#231F20" strokeWidth="2" />
          <circle cx="17" cy="21" r="2.2" fill="#231F20" />
          <circle cx="27" cy="21" r="2.2" fill="#231F20" />
          <polygon points="19.5,25 24.5,25 22,29.5" fill="#F59E0B" stroke="#231F20" strokeWidth="1.8" />
        </svg>
      );
    case 'fox':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Fox">
          <polygon points="10,20 12,8 20,15" fill="#EA580C" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="34,20 32,8 24,15" fill="#EA580C" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M10 22 C10 15 34 15 34 22 L22 36 Z" fill="#F97316" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M11 23 L22 36 L17 26 Z" fill="#FFFFFF" />
          <path d="M33 23 L22 36 L27 26 Z" fill="#FFFFFF" />
          <circle cx="17.5" cy="22" r="1.9" fill="#231F20" />
          <circle cx="26.5" cy="22" r="1.9" fill="#231F20" />
          <circle cx="22" cy="34" r="2.2" fill="#231F20" />
        </svg>
      );
    case 'hamster':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Hamster">
          <circle cx="12" cy="14" r="4.5" fill="#FDE68A" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="32" cy="14" r="4.5" fill="#FDE68A" stroke="#231F20" strokeWidth="2.4" />
          <ellipse cx="22" cy="25" rx="13" ry="11" fill="#FCD34D" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="14" cy="27" r="3.5" fill="#FCA5A5" opacity="0.7" />
          <circle cx="30" cy="27" r="3.5" fill="#FCA5A5" opacity="0.7" />
          <circle cx="17.5" cy="23" r="2" fill="#231F20" />
          <circle cx="26.5" cy="23" r="2" fill="#231F20" />
          <circle cx="22" cy="26.5" r="1.8" fill="#F43F5E" />
        </svg>
      );
  }
};

const CostumeIcon: React.FC<{ id: CostumeId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'pirate':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Pirate">
          <path d="M6 28 Q22 10 38 28 Q22 32 6 28 Z" fill="#1E293B" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="22" cy="22" r="4" fill="#FFFFFF" />
          <line x1="17" y1="27" x2="27" y2="23" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'wizard':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Wizard">
          <polygon points="22,6 11,31 33,31" fill="#7C3AED" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <ellipse cx="22" cy="31" rx="15" ry="4.5" fill="#6D28D9" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="22" cy="20" r="2.5" fill="#FDE047" />
        </svg>
      );
    case 'chefHat':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Chef">
          <path d="M13 24 C8 22 9 13 15 13 C16 7 28 7 29 13 C35 13 36 22 31 24 V33 H13 Z" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="13" y1="28" x2="31" y2="28" stroke="#CBD5E1" strokeWidth="2.2" />
        </svg>
      );
    case 'hero':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Hero">
          <path d="M6 17 Q22 12 38 17 L35 28 Q22 25 9 28 Z" fill="#EF4444" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <ellipse cx="16" cy="21.5" rx="4" ry="2.6" fill="#FFFFFF" stroke="#231F20" strokeWidth="1.8" />
          <ellipse cx="28" cy="21.5" rx="4" ry="2.6" fill="#FFFFFF" stroke="#231F20" strokeWidth="1.8" />
        </svg>
      );
    case 'royal':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Royal">
          <polygon points="8,32 10,14 17,22 22,10 27,22 34,14 36,32" fill="#FACC15" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="22" cy="26" r="2.6" fill="#EF4444" />
          <circle cx="14" cy="26" r="2" fill="#3B82F6" />
          <circle cx="30" cy="26" r="2" fill="#3B82F6" />
        </svg>
      );
    case 'detective':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Detective">
          <path d="M10 27 C10 15 34 15 34 27 Z" fill="#0F766E" stroke="#231F20" strokeWidth="2.6" />
          <ellipse cx="22" cy="27" rx="16" ry="4" fill="#14B8A6" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="22" cy="15" r="2.5" fill="#FDE68A" stroke="#231F20" strokeWidth="1.8" />
        </svg>
      );
  }
};

const AccessoryIcon: React.FC<{ id: AccessoryId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'cape':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Cape">
          <path d="M15 11 H29 L36 35 Q22 39 8 35 Z" fill="#EF4444" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="22" cy="12" r="3" fill="#FACC15" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
    case 'bowtie':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Bowtie">
          <polygon points="8,14 21,22 8,30" fill="#EC4899" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="36,14 23,22 36,30" fill="#EC4899" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="22" cy="22" r="4" fill="#F472B6" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'glasses':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Glasses">
          <circle cx="14" cy="23" r="7" fill="#DBEAFE" stroke="#231F20" strokeWidth="2.8" />
          <circle cx="30" cy="23" r="7" fill="#DBEAFE" stroke="#231F20" strokeWidth="2.8" />
          <line x1="21" y1="23" x2="23" y2="23" stroke="#231F20" strokeWidth="2.8" />
        </svg>
      );
    case 'scarf':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Scarf">
          <rect x="9" y="13" width="26" height="10" rx="5" fill="#14B8A6" stroke="#231F20" strokeWidth="2.6" />
          <rect x="23" y="21" width="9" height="15" rx="3" fill="#0D9488" stroke="#231F20" strokeWidth="2.4" />
          <line x1="16" y1="13" x2="16" y2="23" stroke="#FDE047" strokeWidth="2.6" />
        </svg>
      );
    case 'bell':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Bell">
          <circle cx="22" cy="23" r="12" fill="#FACC15" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="22" cy="25" r="3" fill="#231F20" />
          <line x1="12" y1="25" x2="32" y2="25" stroke="#231F20" strokeWidth="2.2" />
          <circle cx="22" cy="9" r="3" fill="none" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'boots':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Boots">
          <path d="M14 10 H24 V26 H33 C35 26 36 34 32 34 H14 Z" fill="#8B5CF6" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="14" y1="16" x2="24" y2="16" stroke="#FDE047" strokeWidth="2.5" />
        </svg>
      );
  }
};

const TreatIcon: React.FC<{ id: TreatId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'bone':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Bone">
          <path d="M13 18 A4 4 0 1 1 13 26 H31 A4 4 0 1 1 31 18 Z" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="11" cy="17" r="4" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="11" cy="27" r="4" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="33" cy="17" r="4" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="33" cy="27" r="4" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.4" />
          <rect x="11" y="18.5" width="22" height="7" fill="#FEF3C7" />
        </svg>
      );
    case 'fish':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Fish">
          <path d="M35 22 C29 12 16 12 12 22 C16 32 29 32 35 22 Z" fill="#38BDF8" stroke="#231F20" strokeWidth="2.6" />
          <polygon points="12,22 5,14 5,30" fill="#0284C7" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="28" cy="20" r="2" fill="#231F20" />
        </svg>
      );
    case 'carrot':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Carrot">
          <path d="M12 34 L24 14 L32 22 Z" fill="#FB923C" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M26 16 L31 8 M28 18 L36 13" stroke="#22C55E" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
    case 'berry':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Berry">
          <circle cx="17" cy="23" r="6" fill="#8B5CF6" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="27" cy="23" r="6" fill="#7C3AED" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="22" cy="30" r="6" fill="#A855F7" stroke="#231F20" strokeWidth="2.4" />
          <path d="M16 15 Q22 9 28 15" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'biscuit':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Biscuit">
          <polygon points="22,6 26.5,16.5 38,18 29.5,25.5 32,37 22,31 12,37 14.5,25.5 6,18 17.5,16.5" fill="#F59E0B" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="22" cy="22" r="2" fill="#7C2D12" />
        </svg>
      );
  }
};

const RealmIcon: React.FC<{ id: RealmId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'skyisles':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Sky Isles">
          <path d="M9 22 H35 L29 34 L22 30 L15 34 Z" fill="#92400E" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M8 22 Q22 14 36 22 Z" fill="#4ADE80" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="15" cy="12" r="4" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="29" cy="11" r="3.5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      );
    case 'crystals':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Crystal Cave">
          <polygon points="22,6 30,20 26,36 18,36 14,20" fill="#A855F7" stroke="#231F20" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="10,18 16,24 14,36 8,36" fill="#C084FC" stroke="#231F20" strokeWidth="2.2" />
          <polygon points="34,18 36,36 30,36 28,24" fill="#C084FC" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
    case 'clockwork':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Clockwork">
          <circle cx="22" cy="22" r="11" fill="#F59E0B" stroke="#231F20" strokeWidth="2.6" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect key={deg} x="19.5" y="6" width="5" height="6" rx="1" fill="#D97706" stroke="#231F20" strokeWidth="1.8" transform={`rotate(${deg} 22 22)`} />
          ))}
          <circle cx="22" cy="22" r="5" fill="#FFFDF5" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'deepsea':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Deep Sea">
          <circle cx="22" cy="22" r="14" fill="#0D9488" stroke="#231F20" strokeWidth="2.6" />
          <path d="M14 31 Q17 22 14 15 M22 33 Q24 22 22 13 M30 31 Q27 22 30 16" fill="none" stroke="#5EEAD4" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="28" cy="14" r="2.2" fill="#CCFBF1" />
        </svg>
      );
    case 'starforge':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Star Forge">
          <circle cx="22" cy="22" r="14" fill="#312E81" stroke="#231F20" strokeWidth="2.6" />
          <ellipse cx="22" cy="22" rx="16" ry="5" fill="none" stroke="#F472B6" strokeWidth="2.6" transform="rotate(-24 22 22)" />
          <circle cx="22" cy="22" r="5.5" fill="#FDE047" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
  }
};

const RuneIcon: React.FC<{ id: RuneId; size?: number }> = ({ id, size = 38 }) => {
  const strokeMap: Record<RuneId, string> = {
    sunRune: '#D97706',
    moonRune: '#4338CA',
    boltRune: '#0284C7',
    leafRune: '#15803D',
    spiralRune: '#7C3AED',
  };
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={RUNE_META[id].name}>
      <polygon points="22,5 36,14 36,30 22,39 8,30 8,14" fill="#F8FAFC" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
      {id === 'sunRune' && (
        <>
          <circle cx="22" cy="22" r="6" fill="#FACC15" stroke={strokeMap[id]} strokeWidth="2.4" />
          <circle cx="22" cy="22" r="2" fill={strokeMap[id]} />
        </>
      )}
      {id === 'moonRune' && (
        <path d="M25 13 A9 9 0 1 0 25 31 A6.5 6.5 0 1 1 25 13 Z" fill="#818CF8" stroke={strokeMap[id]} strokeWidth="2" />
      )}
      {id === 'boltRune' && (
        <polygon points="24,11 15,24 22,24 19,34 29,20 22,20" fill="#38BDF8" stroke={strokeMap[id]} strokeWidth="2" strokeLinejoin="round" />
      )}
      {id === 'leafRune' && (
        <path d="M14 29 C14 18 22 13 30 14 C29 23 24 30 14 29 Z" fill="#4ADE80" stroke={strokeMap[id]} strokeWidth="2.2" />
      )}
      {id === 'spiralRune' && (
        <path d="M22 22 m-1 0 a3 3 0 1 0 6 0 a6 6 0 1 0 -12 0 a9 9 0 1 0 16 5" fill="none" stroke={strokeMap[id]} strokeWidth="2.8" strokeLinecap="round" />
      )}
    </svg>
  );
};

const GuardianIcon: React.FC<{ id: GuardianId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'golem':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Golem">
          <rect x="10" y="9" width="24" height="26" rx="5" fill="#94A3B8" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="17" cy="20" r="3" fill="#38BDF8" />
          <circle cx="27" cy="20" r="3" fill="#38BDF8" />
          <line x1="16" y1="28" x2="28" y2="28" stroke="#231F20" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'phoenix':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Phoenix">
          <path d="M22 7 C29 12 36 16 34 26 C30 22 26 24 22 36 C18 24 14 22 10 26 C8 16 15 12 22 7 Z" fill="#F97316" stroke="#231F20" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="22,14 26,22 22,27 18,22" fill="#FDE047" />
        </svg>
      );
    case 'griffin':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Griffin">
          <circle cx="22" cy="23" r="11" fill="#FBBF24" stroke="#231F20" strokeWidth="2.6" />
          <polygon points="10,16 14,8 19,14" fill="#F59E0B" stroke="#231F20" strokeWidth="2.2" />
          <polygon points="34,16 30,8 25,14" fill="#F59E0B" stroke="#231F20" strokeWidth="2.2" />
          <polygon points="19,24 25,24 22,30" fill="#EA580C" stroke="#231F20" strokeWidth="2" />
          <circle cx="18" cy="21" r="2" fill="#231F20" />
          <circle cx="26" cy="21" r="2" fill="#231F20" />
        </svg>
      );
    case 'sprite':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Sprite">
          <ellipse cx="12" cy="20" rx="6" ry="9" fill="#99F6E4" stroke="#231F20" strokeWidth="2" transform="rotate(-25 12 20)" />
          <ellipse cx="32" cy="20" rx="6" ry="9" fill="#99F6E4" stroke="#231F20" strokeWidth="2" transform="rotate(25 32 20)" />
          <circle cx="22" cy="24" r="9" fill="#2DD4BF" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="19" cy="23" r="1.8" fill="#231F20" />
          <circle cx="25" cy="23" r="1.8" fill="#231F20" />
        </svg>
      );
    case 'dragon':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Dragon">
          <polygon points="13,15 10,6 19,13" fill="#FACC15" stroke="#231F20" strokeWidth="2.2" />
          <polygon points="31,15 34,6 25,13" fill="#FACC15" stroke="#231F20" strokeWidth="2.2" />
          <path d="M12 18 C12 12 32 12 32 18 L29 33 H15 Z" fill="#22C55E" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="18" cy="21" r="2.2" fill="#FDE047" stroke="#231F20" strokeWidth="1.5" />
          <circle cx="26" cy="21" r="2.2" fill="#FDE047" stroke="#231F20" strokeWidth="1.5" />
        </svg>
      );
  }
};

const ProfilePersonIcon: React.FC<{ id: ProfilePersonId; size?: number }> = ({ id, size = 38 }) => {
  const skin: Record<ProfilePersonId, string> = {
    ava: '#FCD5B5',
    liam: '#FBE0C4',
    nora: '#F3C6A5',
    kenji: '#F7D4B6',
    priya: '#C98E63',
    lucas: '#E6B48E',
  };
  const hair: Record<ProfilePersonId, string> = {
    ava: '#C2410C',
    liam: '#EAB308',
    nora: '#1E293B',
    kenji: '#1F2937',
    priya: '#111827',
    lucas: '#5C3A21',
  };
  const shirt: Record<ProfilePersonId, string> = {
    ava: '#F97316',
    liam: '#3B82F6',
    nora: '#8B5CF6',
    kenji: '#14B8A6',
    priya: '#EC4899',
    lucas: '#22C55E',
  };
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={PROFILE_PERSON_META[id].name}>
      <circle cx="22" cy="22" r="17" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.4" />
      <path d="M11 36 C12 29 32 29 33 36" fill={shirt[id]} stroke="#231F20" strokeWidth="2.2" />
      <circle cx="22" cy="20" r="9.5" fill={skin[id]} stroke="#231F20" strokeWidth="2.3" />
      <path d="M12.5 19 C13 10 31 10 31.5 19 C28 14 16 14 12.5 19 Z" fill={hair[id]} stroke="#231F20" strokeWidth="2" />
      {id === 'kenji' && (
        <>
          <circle cx="18.5" cy="20.5" r="3" fill="none" stroke="#231F20" strokeWidth="1.6" />
          <circle cx="25.5" cy="20.5" r="3" fill="none" stroke="#231F20" strokeWidth="1.6" />
        </>
      )}
      <circle cx="18.5" cy="20.5" r="1.4" fill="#231F20" />
      <circle cx="25.5" cy="20.5" r="1.4" fill="#231F20" />
      <path d="M19 24.5 Q22 27 25 24.5" fill="none" stroke="#231F20" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

const WorkIcon: React.FC<{ id: WorkId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'chef':
      return <CostumeIcon id="chefHat" size={size} />;
    case 'doctor':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Doctor">
          <rect x="8" y="13" width="28" height="22" rx="5" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.6" />
          <rect x="16" y="8" width="12" height="6" rx="2" fill="#94A3B8" stroke="#231F20" strokeWidth="2.2" />
          <line x1="22" y1="18" x2="22" y2="30" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
          <line x1="16" y1="24" x2="28" y2="24" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'pilot':
      return <TransportIcon id="plane" size={size} />;
    case 'artist':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Artist">
          <path d="M22 8 C12 8 7 16 9 25 C11 33 19 36 27 35 C31 34 31 29 27 28 C25 27 26 24 29 24 C34 24 37 19 34 13 C31 9 27 8 22 8 Z" fill="#FDE68A" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="15" cy="18" r="2.5" fill="#EF4444" />
          <circle cx="21" cy="14" r="2.5" fill="#3B82F6" />
          <circle cx="28" cy="16" r="2.5" fill="#22C55E" />
          <circle cx="16" cy="26" r="2.5" fill="#A855F7" />
        </svg>
      );
    case 'coder':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Coder">
          <rect x="8" y="10" width="28" height="20" rx="3.5" fill="#1E293B" stroke="#231F20" strokeWidth="2.6" />
          <path d="M16 17 L12 20 L16 23 M28 17 L32 20 L28 23 M23 15 L20 25" fill="none" stroke="#2DD4BF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 30 H39 L36 35 H8 Z" fill="#CBD5E1" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      );
    case 'botanist':
      return <DeskGadgetIcon id="plant" size={size} />;
  }
};

const EnvironmentIcon: React.FC<{ id: EnvironmentId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'coast': return <PlaceIcon id="beach" size={size} />;
    case 'woodland': return <PlaceIcon id="forest" size={size} />;
    case 'mountain': return <PlaceIcon id="alps" size={size} />;
    case 'cityLoft':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="City Loft">
          <rect x="7" y="16" width="12" height="21" fill="#818CF8" stroke="#231F20" strokeWidth="2.4" />
          <rect x="19" y="8" width="14" height="29" fill="#6366F1" stroke="#231F20" strokeWidth="2.4" />
          <rect x="23" y="13" width="6" height="4" fill="#FDE047" />
          <rect x="23" y="20" width="6" height="4" fill="#FDE047" />
          <rect x="11" y="21" width="4" height="4" fill="#BAE6FD" />
        </svg>
      );
    case 'greenhouse':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Garden">
          <path d="M8 36 V20 L22 9 L36 20 V36 Z" fill="#CCFBF1" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="22" y1="9" x2="22" y2="36" stroke="#0F766E" strokeWidth="2" />
          <line x1="8" y1="22" x2="36" y2="22" stroke="#0F766E" strokeWidth="2" />
          <circle cx="16" cy="30" r="3.5" fill="#22C55E" />
          <circle cx="28" cy="30" r="3.5" fill="#4ADE80" />
        </svg>
      );
  }
};

const ActivityIcon: React.FC<{ id: ActivityId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'painting': return <WorkIcon id="artist" size={size} />;
    case 'cycling': return <TransportIcon id="bike" size={size} />;
    case 'chess':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Chess">
          <path d="M14 34 H30 L28 24 C30 18 28 11 21 9 L14 16 L18 19 L14 27 Z" fill="#475569" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="11" y="33" width="22" height="5" rx="2" fill="#1E293B" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
    case 'baking':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Baking">
          <ellipse cx="22" cy="27" rx="14" ry="8" fill="#D97706" stroke="#231F20" strokeWidth="2.6" />
          <path d="M11 26 C11 15 33 15 33 26 Z" fill="#F59E0B" stroke="#231F20" strokeWidth="2.6" />
          <line x1="17" y1="19" x2="15" y2="23" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="23" y1="18" x2="21" y2="22" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="29" y1="19" x2="27" y2="23" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'hiking':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Hiking">
          <rect x="13" y="13" width="18" height="23" rx="6" fill="#22C55E" stroke="#231F20" strokeWidth="2.6" />
          <rect x="17" y="23" width="10" height="8" rx="2" fill="#86EFAC" stroke="#231F20" strokeWidth="2" />
          <path d="M17 13 V10 A5 5 0 0 1 27 10 V13" fill="none" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'guitar':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Guitar">
          <circle cx="17" cy="28" r="8.5" fill="#EA580C" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="17" cy="28" r="2.8" fill="#431407" />
          <line x1="22" y1="23" x2="34" y2="10" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="31" y="7" width="6" height="5" rx="1.5" fill="#FACC15" stroke="#231F20" strokeWidth="2" transform="rotate(45 34 9.5)" />
        </svg>
      );
  }
};

const AchievementIcon: React.FC<{ id: AchievementId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'goldMedal':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Gold Medal">
          <polygon points="14,7 22,7 24,20 18,20" fill="#EF4444" stroke="#231F20" strokeWidth="2" />
          <polygon points="30,7 22,7 20,20 26,20" fill="#3B82F6" stroke="#231F20" strokeWidth="2" />
          <circle cx="22" cy="27" r="10" fill="#FACC15" stroke="#231F20" strokeWidth="2.6" />
          <polygon points="22,21 23.8,25 28,25.5 25,28 25.8,32 22,30 18.2,32 19,28 16,25.5 20.2,25" fill="#FFFDF5" />
        </svg>
      );
    case 'patent':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Patent">
          <circle cx="22" cy="18" r="10" fill="#FDE047" stroke="#231F20" strokeWidth="2.6" />
          <rect x="17" y="28" width="10" height="7" rx="2" fill="#94A3B8" stroke="#231F20" strokeWidth="2.4" />
          <line x1="22" y1="13" x2="22" y2="21" stroke="#B45309" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'trophy':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Trophy">
          <path d="M12 10 H32 V19 C32 25 27 28 22 28 C17 28 12 25 12 19 Z" fill="#FACC15" stroke="#231F20" strokeWidth="2.6" />
          <path d="M12 13 H7 C7 20 10 21 12 21 M32 13 H37 C37 20 34 21 32 21" fill="none" stroke="#231F20" strokeWidth="2.4" />
          <line x1="22" y1="28" x2="22" y2="33" stroke="#231F20" strokeWidth="3.2" />
          <rect x="14" y="33" width="16" height="5" rx="2" fill="#B45309" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
    case 'bestseller':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Best Seller">
          <rect x="10" y="7" width="24" height="30" rx="4" fill="#8B5CF6" stroke="#231F20" strokeWidth="2.6" />
          <polygon points="22,13 24,18 29,18.5 25,22 26,27 22,24.5 18,27 19,22 15,18.5 20,18" fill="#FDE047" />
        </svg>
      );
    case 'marathon':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Marathon">
          <path d="M8 29 L14 17 L20 21 L28 19 L36 27 C37 31 35 33 32 33 H10 C8 33 7 31 8 29 Z" fill="#EF4444" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="10" y1="31" x2="34" y2="31" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
      );
  }
};

const ArtifactIcon: React.FC<{ id: ArtifactId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'fossil':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Fossil">
          <circle cx="22" cy="22" r="14" fill="#E7D7BE" stroke="#231F20" strokeWidth="2.6" />
          <path d="M22 22 m-1 0 a3 3 0 1 0 6 0 a6 6 0 1 0 -12 0 a9.5 9.5 0 1 0 17 5" fill="none" stroke="#9A5B25" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'mask':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Gold Mask">
          <path d="M12 10 H32 L30 31 L22 37 L14 31 Z" fill="#FACC15" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="15" y="17" width="5" height="3.5" rx="1" fill="#1E293B" />
          <rect x="24" y="17" width="5" height="3.5" rx="1" fill="#1E293B" />
          <line x1="18" y1="27" x2="26" y2="27" stroke="#B45309" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'vase':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Vase">
          <path d="M16 9 H28 L26 15 C32 19 32 29 26 35 H18 C12 29 12 19 18 15 Z" fill="#EA580C" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="14" y1="24" x2="30" y2="24" stroke="#FDE68A" strokeWidth="2.6" />
        </svg>
      );
    case 'relicCrown':
      return <CostumeIcon id="royal" size={size} />;
    case 'scroll':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Scroll">
          <rect x="11" y="10" width="22" height="24" rx="2" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.6" />
          <rect x="8" y="8" width="28" height="5" rx="2.5" fill="#D97706" stroke="#231F20" strokeWidth="2.2" />
          <rect x="8" y="31" width="28" height="5" rx="2.5" fill="#D97706" stroke="#231F20" strokeWidth="2.2" />
          <line x1="15" y1="19" x2="29" y2="19" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="15" y1="25" x2="25" y2="25" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'meteor':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Meteorite">
          <polygon points="15,9 29,8 36,19 31,34 16,36 8,24" fill="#6366F1" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="18" cy="19" r="3" fill="#4338CA" />
          <circle cx="27" cy="25" r="2.2" fill="#4338CA" />
        </svg>
      );
  }
};

const EraIcon: React.FC<{ id: EraId; size?: number }> = ({ id, size = 38 }) => {
  const palette: Record<EraId, { bg: string; label: string }> = {
    prehistoric: { bg: '#BAE6FD', label: 'ICE' },
    ancient: { bg: '#FDE68A', label: 'BC' },
    medieval: { bg: '#DDD6FE', label: 'MID' },
    vintage: { bg: '#CCFBF1', label: '19C' },
    future: { bg: '#FBCFE8', label: '30C' },
  };
  const p = palette[id];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={ERA_META[id].name}>
      <rect x="6" y="10" width="32" height="24" rx="8" fill={p.bg} stroke="#231F20" strokeWidth="2.6" />
      <text x="22" y="26.5" textAnchor="middle" fill="#231F20" fontSize="11.5" fontWeight="900" fontFamily="Fredoka, sans-serif">
        {p.label}
      </text>
    </svg>
  );
};

const DisplayCaseIcon: React.FC<{ id: DisplayCaseId; size?: number }> = ({ id, size = 38 }) => {
  switch (id) {
    case 'dome':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Glass Dome">
          <path d="M11 31 V20 A11 11 0 0 1 33 20 V31 Z" fill="#E0F2FE" stroke="#231F20" strokeWidth="2.6" />
          <rect x="8" y="31" width="28" height="6" rx="2.5" fill="#92400E" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'velvet':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Velvet Pad">
          <rect x="7" y="16" width="30" height="16" rx="6" fill="#E11D48" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="9" cy="18" r="2.5" fill="#FACC15" />
          <circle cx="35" cy="18" r="2.5" fill="#FACC15" />
          <circle cx="9" cy="30" r="2.5" fill="#FACC15" />
          <circle cx="35" cy="30" r="2.5" fill="#FACC15" />
        </svg>
      );
    case 'vault':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Vault Safe">
          <rect x="8" y="9" width="28" height="26" rx="4" fill="#64748B" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="22" cy="22" r="6" fill="#CBD5E1" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="22" cy="22" r="2" fill="#231F20" />
        </svg>
      );
    case 'frame':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Wall Frame">
          <rect x="8" y="8" width="28" height="28" rx="3" fill="#F59E0B" stroke="#231F20" strokeWidth="2.6" />
          <rect x="13" y="13" width="18" height="18" rx="1.5" fill="#FFFDF5" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
    case 'pedestal':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Pedestal">
          <rect x="10" y="10" width="24" height="5" rx="1.5" fill="#E2E8F0" stroke="#231F20" strokeWidth="2.4" />
          <rect x="15" y="15" width="14" height="16" fill="#F8FAFC" stroke="#231F20" strokeWidth="2.4" />
          <rect x="10" y="31" width="24" height="6" rx="1.5" fill="#CBD5E1" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
  }
};

export const ExtendedCellGraphic: React.FC<{
  row: RowId;
  value: CellValue;
  size?: number;
}> = ({ row, value, size = 38 }) => {
  switch (row) {
    case 'place': return <PlaceIcon id={value as PlaceId} size={size} />;
    case 'weather': return <WeatherIcon id={value as WeatherId} size={size} />;
    case 'transport': return <TransportIcon id={value as TransportId} size={size} />;
    case 'souvenir': return <SouvenirIcon id={value as SouvenirId} size={size} />;
    case 'desk': return <DeskIcon id={value as DeskId} size={size} />;
    case 'drawerItem': return <DrawerItemIcon id={value as DrawerItemId} size={size} />;
    case 'deskGadget': return <DeskGadgetIcon id={value as DeskGadgetId} size={size} />;
    case 'petAnimal': return <PetAnimalIcon id={value as PetAnimalId} size={size + 2} />;
    case 'costume': return <CostumeIcon id={value as CostumeId} size={size} />;
    case 'accessory': return <AccessoryIcon id={value as AccessoryId} size={size} />;
    case 'treat': return <TreatIcon id={value as TreatId} size={size} />;
    case 'realm': return <RealmIcon id={value as RealmId} size={size} />;
    case 'rune': return <RuneIcon id={value as RuneId} size={size} />;
    case 'guardian': return <GuardianIcon id={value as GuardianId} size={size} />;
    case 'profilePerson': return <ProfilePersonIcon id={value as ProfilePersonId} size={size + 2} />;
    case 'work': return <WorkIcon id={value as WorkId} size={size} />;
    case 'environment': return <EnvironmentIcon id={value as EnvironmentId} size={size} />;
    case 'activity': return <ActivityIcon id={value as ActivityId} size={size} />;
    case 'achievement': return <AchievementIcon id={value as AchievementId} size={size} />;
    case 'artifact': return <ArtifactIcon id={value as ArtifactId} size={size} />;
    case 'era': return <EraIcon id={value as EraId} size={size} />;
    case 'displayCase': return <DisplayCaseIcon id={value as DisplayCaseId} size={size} />;
    default: return null;
  }
};

// ============================================================================
// LIVE-UPDATING COLUMN PORTRAITS FOR ALL 6 NEW WORLDS
// ============================================================================

export const LivePlacesPortrait: React.FC<{
  place?: PlaceId | null;
  weather?: WeatherId | null;
  transport?: TransportId | null;
  souvenir?: SouvenirId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ place, weather, transport, souvenir, isCelebrating = false, colIndex }) => {
  const bg = place ? PLACE_META[place].bg : '#E2E8F0';
  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 110}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <rect x="6" y="8" width="80" height="76" rx="14" fill={bg} stroke="#0F766E" strokeWidth="3" />
        {place ? (
          <g transform="translate(20, 22) scale(1.18)">
            <PlaceIcon id={place} size={44} />
          </g>
        ) : (
          <text x="46" y="54" textAnchor="middle" fill="#64748B" fontSize="22" fontWeight="900">?</text>
        )}
        {weather && (
          <g transform="translate(0, 0) scale(0.62)">
            <circle cx="22" cy="22" r="20" fill="#FFFFFF" stroke="#231F20" strokeWidth="3" />
            <WeatherIcon id={weather} size={44} />
          </g>
        )}
        {transport && (
          <g transform="translate(62, 0) scale(0.62)">
            <circle cx="22" cy="22" r="20" fill="#FFFFFF" stroke="#231F20" strokeWidth="3" />
            <TransportIcon id={transport} size={44} />
          </g>
        )}
        {souvenir && (
          <g transform="translate(60, 58) scale(0.6)">
            <circle cx="22" cy="22" r="20" fill="#FFFDF5" stroke="#231F20" strokeWidth="3" />
            <SouvenirIcon id={souvenir} size={44} />
          </g>
        )}
      </svg>
    </div>
  );
};

export const LiveDrawerPortrait: React.FC<{
  desk?: DeskId | null;
  drawerItem?: DrawerItemId | null;
  deskGadget?: DeskGadgetId | null;
  noteColor?: ColorId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ desk, drawerItem, deskGadget, noteColor, isCelebrating = false, colIndex }) => {
  const fill = desk ? DESK_META[desk].fill : '#D6CFC4';
  const shade = desk ? DESK_META[desk].shade : '#A8A29E';
  const noteFill = noteColor ? COLOR_META[noteColor].fill : '#FDE047';

  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 110}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        {/* Desk Tabletop */}
        <rect x="6" y="34" width="80" height="12" rx="4" fill={fill} stroke="#231F20" strokeWidth="2.8" />
        {/* Desk Cabinet & Pulled-Open Drawer */}
        <rect x="12" y="46" width="68" height="36" rx="5" fill={shade} stroke="#231F20" strokeWidth="2.8" />
        <rect x="18" y="52" width="56" height="24" rx="4" fill="#FFFDF5" stroke="#231F20" strokeWidth="2.4" />
        {/* Drawer Front Lip & Handle */}
        <rect x="16" y="70" width="60" height="14" rx="3" fill={fill} stroke="#231F20" strokeWidth="2.6" />
        <rect x="38" y="75.5" width="16" height="3.5" rx="1.8" fill="#231F20" />
        {/* Live Item Inside Open Drawer */}
        {drawerItem && (
          <g transform="translate(31, 46) scale(0.68)">
            <DrawerItemIcon id={drawerItem} size={44} />
          </g>
        )}
        {/* Live Gadget Sitting on Desk Top */}
        {deskGadget && (
          <g transform="translate(18, 4) scale(0.74)">
            <DeskGadgetIcon id={deskGadget} size={44} />
          </g>
        )}
        {/* Colored Sticky Note on Top Right */}
        {noteColor && (
          <g transform="translate(60, 12) rotate(8)">
            <rect x="0" y="0" width="22" height="22" rx="3" fill={noteFill} stroke="#231F20" strokeWidth="2.4" />
            <line x1="4" y1="8" x2="18" y2="8" stroke="#231F20" strokeWidth="1.8" opacity="0.45" />
            <line x1="4" y1="14" x2="14" y2="14" stroke="#231F20" strokeWidth="1.8" opacity="0.45" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const LivePetPortrait: React.FC<{
  petAnimal?: PetAnimalId | null;
  costume?: CostumeId | null;
  accessory?: AccessoryId | null;
  treat?: TreatId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ petAnimal, costume, accessory, treat, isCelebrating = false, colIndex }) => (
  <div
    className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
      isCelebrating ? 'animate-rocket-celebrate' : ''
    }`}
    style={isCelebrating ? { animationDelay: `${colIndex * 110}ms` } : undefined}
  >
    <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
      <circle cx="46" cy="50" r="36" fill="#FFF1F5" stroke="#DB2777" strokeWidth="3" />
      {petAnimal ? (
        <g transform="translate(19, 25) scale(1.22)">
          <PetAnimalIcon id={petAnimal} size={44} />
        </g>
      ) : (
        <circle cx="46" cy="52" r="18" fill="#E2E8F0" stroke="#231F20" strokeWidth="2.6" />
      )}
      {/* Costume worn right on top of the pet's head! */}
      {costume && (
        <g transform="translate(24, -4) scale(1.0)">
          <CostumeIcon id={costume} size={44} />
        </g>
      )}
      {accessory && (
        <g transform="translate(0, 56) scale(0.62)">
          <circle cx="22" cy="22" r="20" fill="#FFFFFF" stroke="#231F20" strokeWidth="3" />
          <AccessoryIcon id={accessory} size={44} />
        </g>
      )}
      {treat && (
        <g transform="translate(64, 56) scale(0.62)">
          <circle cx="22" cy="22" r="20" fill="#FFFFFF" stroke="#231F20" strokeWidth="3" />
          <TreatIcon id={treat} size={44} />
        </g>
      )}
    </svg>
  </div>
);

export const LivePortalPortrait: React.FC<{
  portalGlow?: ColorId | null;
  realm?: RealmId | null;
  rune?: RuneId | null;
  guardian?: GuardianId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ portalGlow, realm, rune, guardian, isCelebrating = false, colIndex }) => {
  const glowFill = portalGlow ? COLOR_META[portalGlow].fill : '#94A3B8';
  const realmBg = realm ? REALM_META[realm].bg : '#1E1B4B';
  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 110}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        {/* Stone Archway */}
        <path d="M16 84 V40 A30 30 0 0 1 76 40 V84 Z" fill="#64748B" stroke="#231F20" strokeWidth="3" />
        {/* Glowing Energy Ring */}
        <path d="M23 80 V41 A23 23 0 0 1 69 41 V80 Z" fill={glowFill} stroke="#231F20" strokeWidth="2.4" />
        {/* Swirling Portal Core */}
        <ellipse cx="46" cy="51" rx="17" ry="23" fill={realmBg} stroke="#FFFFFF" strokeWidth="2.4" strokeDasharray="6 4" />
        {realm && (
          <g transform="translate(29, 34) scale(0.78)">
            <RealmIcon id={realm} size={44} />
          </g>
        )}
        {rune && (
          <g transform="translate(-2, 4) scale(0.62)">
            <RuneIcon id={rune} size={44} />
          </g>
        )}
        {guardian && (
          <g transform="translate(64, 4) scale(0.62)">
            <circle cx="22" cy="22" r="20" fill="#FFFFFF" stroke="#231F20" strokeWidth="3" />
            <GuardianIcon id={guardian} size={44} />
          </g>
        )}
      </svg>
    </div>
  );
};

export const LiveProfilePortrait: React.FC<{
  profilePerson?: ProfilePersonId | null;
  work?: WorkId | null;
  environment?: EnvironmentId | null;
  activity?: ActivityId | null;
  achievement?: AchievementId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({
  profilePerson,
  work,
  environment,
  activity,
  achievement,
  isCelebrating = false,
  colIndex,
}) => {
  const envBg = environment ? ENVIRONMENT_META[environment].bg : '#F1F5F9';
  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 110}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <rect x="6" y="8" width="80" height="76" rx="14" fill={envBg} stroke="#15803D" strokeWidth="3" />
        {/* Profile Avatar */}
        {profilePerson ? (
          <g transform="translate(21, 20) scale(1.14)">
            <ProfilePersonIcon id={profilePerson} size={44} />
          </g>
        ) : (
          <circle cx="46" cy="46" r="18" fill="#E2E8F0" stroke="#231F20" strokeWidth="2.5" />
        )}
        {work && (
          <g transform="translate(-2, 0) scale(0.6)">
            <circle cx="22" cy="22" r="20" fill="#FFFFFF" stroke="#231F20" strokeWidth="3" />
            <WorkIcon id={work} size={44} />
          </g>
        )}
        {achievement && (
          <g transform="translate(64, 0) scale(0.6)">
            <circle cx="22" cy="22" r="20" fill="#FEF3C7" stroke="#231F20" strokeWidth="3" />
            <AchievementIcon id={achievement} size={44} />
          </g>
        )}
        {activity && (
          <g transform="translate(64, 58) scale(0.58)">
            <circle cx="22" cy="22" r="20" fill="#FFFFFF" stroke="#231F20" strokeWidth="3" />
            <ActivityIcon id={activity} size={44} />
          </g>
        )}
      </svg>
    </div>
  );
};

export const LiveMuseumPortrait: React.FC<{
  galleryColor?: ColorId | null;
  artifact?: ArtifactId | null;
  era?: EraId | null;
  displayCase?: DisplayCaseId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ galleryColor, artifact, era, displayCase, isCelebrating = false, colIndex }) => {
  const roomTint = galleryColor ? COLOR_META[galleryColor].fill : '#E2E8F0';
  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 110}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <rect x="6" y="8" width="80" height="76" rx="12" fill="#FFFDF7" stroke="#9A5B25" strokeWidth="3" />
        <rect x="11" y="13" width="70" height="44" rx="8" fill={roomTint} opacity="0.28" />
        {/* Marble Pedestal */}
        <rect x="24" y="64" width="44" height="16" rx="3" fill="#E2E8F0" stroke="#231F20" strokeWidth="2.5" />
        {artifact && (
          <g transform="translate(24, 22) scale(1.0)">
            <ArtifactIcon id={artifact} size={44} />
          </g>
        )}
        {era && (
          <g transform="translate(0, 0) scale(0.62)">
            <EraIcon id={era} size={44} />
          </g>
        )}
        {displayCase && (
          <g transform="translate(64, 0) scale(0.6)">
            <circle cx="22" cy="22" r="20" fill="#FFFFFF" stroke="#231F20" strokeWidth="3" />
            <DisplayCaseIcon id={displayCase} size={44} />
          </g>
        )}
      </svg>
    </div>
  );
};
