import React from 'react';
import {
  AnimalDietId,
  AnimalTraitId,
  CakeFlavorId,
  CakeShapeId,
  CakeTopperId,
  CellValue,
  ColorId,
  CompanyLogoId,
  CompanyPerkId,
  CuisineId,
  DishId,
  FlavorId,
  FrostingId,
  HabitatId,
  HqCityId,
  IndustryId,
  KioskDrinkId,
  KioskStickId,
  KioskZoneId,
  RingBandId,
  RingBoxId,
  RingGemId,
  RingMotifId,
  RowId,
  SideDishId,
  WildAnimalId,
} from '../types/game';
import { COLOR_META } from './GameIcons';

// ============================================================================
// METADATA CATALOGS FOR 6 ADDITIONAL WORLDS
// (Rings, World Food, Cake Designs, Market Kiosks, Companies, Wild Animals)
// ============================================================================

export const RING_BAND_META: Record<
  RingBandId,
  { name: string; descriptor: string; textHex: string; fill: string; shine: string }
> = {
  goldBand: { name: 'Gold', descriptor: 'warm 18k gold band', textHex: '#B45309', fill: '#FACC15', shine: '#FEF9C3' },
  silverBand: { name: 'Silver', descriptor: 'polished sterling band', textHex: '#475569', fill: '#CBD5E1', shine: '#F8FAFC' },
  roseBand: { name: 'Rose Gold', descriptor: 'blush rose metal', textHex: '#BE185D', fill: '#F9A8D4', shine: '#FCE7F3' },
  platinumBand: { name: 'Platinum', descriptor: 'cool mirror sheen', textHex: '#0369A1', fill: '#BAE6FD', shine: '#F0F9FF' },
  onyxBand: { name: 'Onyx', descriptor: 'sleek midnight metal', textHex: '#334155', fill: '#475569', shine: '#94A3B8' },
};

export const RING_GEM_META: Record<
  RingGemId,
  { name: string; descriptor: string; textHex: string; fill: string; light: string }
> = {
  diamond: { name: 'Diamond', descriptor: 'sparkling clear gem', textHex: '#0284C7', fill: '#E0F2FE', light: '#FFFFFF' },
  rubyGem: { name: 'Ruby', descriptor: 'deep crimson stone', textHex: '#DC2626', fill: '#EF4444', light: '#FCA5A5' },
  sapphireGem: { name: 'Sapphire', descriptor: 'royal blue gem', textHex: '#1D4ED8', fill: '#3B82F6', light: '#93C5FD' },
  emeraldGem: { name: 'Emerald', descriptor: 'vivid green jewel', textHex: '#15803D', fill: '#22C55E', light: '#86EFAC' },
  pearlGem: { name: 'Pearl', descriptor: 'creamy ocean pearl', textHex: '#9333EA', fill: '#F5F3FF', light: '#FFFFFF' },
};

export const RING_MOTIF_META: Record<
  RingMotifId,
  { name: string; descriptor: string; textHex: string }
> = {
  heartMotif: { name: 'Heart', descriptor: 'carved love emblem', textHex: '#E11D48' },
  floralMotif: { name: 'Floral', descriptor: 'engraved blossom', textHex: '#DB2777' },
  crownMotif: { name: 'Crown', descriptor: 'royal filigree crest', textHex: '#B45309' },
  infinityMotif: { name: 'Infinity', descriptor: 'twisted loop band', textHex: '#4338CA' },
  starMotif: { name: 'Starburst', descriptor: 'celestial etching', textHex: '#7C3AED' },
};

export const RING_BOX_META: Record<
  RingBoxId,
  { name: string; descriptor: string; textHex: string; fill: string; lining: string }
> = {
  velvetRed: { name: 'Crimson Box', descriptor: 'red velvet case', textHex: '#B91C1C', fill: '#DC2626', lining: '#FEE2E2' },
  velvetNavy: { name: 'Navy Box', descriptor: 'midnight velvet case', textHex: '#1E3A8A', fill: '#1D4ED8', lining: '#DBEAFE' },
  velvetTeal: { name: 'Teal Box', descriptor: 'mint jewel box', textHex: '#0F766E', fill: '#0D9488', lining: '#CCFBF1' },
  velvetCream: { name: 'Ivory Box', descriptor: 'cream satin case', textHex: '#92400E', fill: '#FEF3C7', lining: '#FFFBEB' },
  velvetPlum: { name: 'Plum Box', descriptor: 'royal purple case', textHex: '#6D28D9', fill: '#7C3AED', lining: '#EDE9FE' },
};

export const DISH_META: Record<
  DishId,
  { name: string; descriptor: string; textHex: string; accent: string }
> = {
  ramen: { name: 'Ramen', descriptor: 'steaming noodle bowl', textHex: '#C2410C', accent: '#F97316' },
  pizza: { name: 'Pizza', descriptor: 'cheesy wood-fired slice', textHex: '#DC2626', accent: '#EF4444' },
  taco: { name: 'Taco', descriptor: 'crunchy filled shell', textHex: '#B45309', accent: '#F59E0B' },
  sushi: { name: 'Sushi', descriptor: 'salmon & rice roll', textHex: '#E11D48', accent: '#FB7185' },
  burger: { name: 'Burger', descriptor: 'stacked sesame bun', textHex: '#9A3412', accent: '#D97706' },
};

export const CUISINE_META: Record<
  CuisineId,
  { name: string; descriptor: string; textHex: string; badge: string }
> = {
  japanese: { name: 'Japanese', descriptor: 'Tokyo kitchen', textHex: '#DC2626', badge: 'JP' },
  italian: { name: 'Italian', descriptor: 'trattoria recipe', textHex: '#15803D', badge: 'IT' },
  mexican: { name: 'Mexican', descriptor: 'cantina style', textHex: '#0F766E', badge: 'MX' },
  filipino: { name: 'Filipino', descriptor: 'fiesta classic', textHex: '#1D4ED8', badge: 'PH' },
  korean: { name: 'Korean', descriptor: 'Seoul street fare', textHex: '#6D28D9', badge: 'KR' },
};

export const FLAVOR_META: Record<
  FlavorId,
  { name: string; descriptor: string; textHex: string }
> = {
  spicy: { name: 'Spicy', descriptor: 'fiery chili heat', textHex: '#DC2626' },
  savory: { name: 'Savory', descriptor: 'rich umami broth', textHex: '#92400E' },
  sweetGlaze: { name: 'Sweet Glaze', descriptor: 'honey caramel finish', textHex: '#D97706' },
  tangy: { name: 'Tangy', descriptor: 'zesty citrus squeeze', textHex: '#65A30D' },
  smoky: { name: 'Smoky', descriptor: 'charcoal grill aroma', textHex: '#475569' },
};

export const SIDE_DISH_META: Record<
  SideDishId,
  { name: string; descriptor: string; textHex: string }
> = {
  fries: { name: 'Fries', descriptor: 'crispy golden fries', textHex: '#CA8A04' },
  dumpling: { name: 'Dumplings', descriptor: 'steamed gyoza', textHex: '#B45309' },
  salad: { name: 'Salad', descriptor: 'crisp garden bowl', textHex: '#15803D' },
  springRoll: { name: 'Spring Rolls', descriptor: 'crunchy golden rolls', textHex: '#C2410C' },
  soupBowl: { name: 'Soup', descriptor: 'warm broth cup', textHex: '#9A5B25' },
};

export const CAKE_FLAVOR_META: Record<
  CakeFlavorId,
  { name: string; descriptor: string; textHex: string; sponge: string; icing: string }
> = {
  vanillaCake: { name: 'Vanilla', descriptor: 'golden bean sponge', textHex: '#B45309', sponge: '#FDE68A', icing: '#FFFBEB' },
  chocoCake: { name: 'Chocolate', descriptor: 'rich cocoa fudge', textHex: '#78350F', sponge: '#78350F', icing: '#A16207' },
  berryCake: { name: 'Strawberry', descriptor: 'pink berry cream', textHex: '#BE185D', sponge: '#FDA4AF', icing: '#FFF1F2' },
  matchaCake: { name: 'Matcha', descriptor: 'green tea sponge', textHex: '#15803D', sponge: '#86EFAC', icing: '#ECFDF5' },
  ubeCake: { name: 'Ube', descriptor: 'purple yam velvet', textHex: '#6D28D9', sponge: '#C084FC', icing: '#F5F3FF' },
};

export const FROSTING_META: Record<
  FrostingId,
  { name: string; descriptor: string; textHex: string }
> = {
  buttercream: { name: 'Buttercream', descriptor: 'piped rosette swirls', textHex: '#D97706' },
  chocoDrip: { name: 'Choco Drip', descriptor: 'glossy ganache drizzle', textHex: '#78350F' },
  fondant: { name: 'Fondant', descriptor: 'smooth satin finish', textHex: '#0284C7' },
  whipped: { name: 'Whipped', descriptor: 'fluffy cloud peaks', textHex: '#475569' },
  ombreFrost: { name: 'Ombre', descriptor: 'layered pastel fade', textHex: '#9333EA' },
};

export const CAKE_TOPPER_META: Record<
  CakeTopperId,
  { name: string; descriptor: string; textHex: string }
> = {
  candles: { name: 'Candles', descriptor: 'birthday wax tapers', textHex: '#EA580C' },
  berryCrown: { name: 'Berries', descriptor: 'fresh strawberry ring', textHex: '#DC2626' },
  macarons: { name: 'Macarons', descriptor: 'pastel French cookies', textHex: '#DB2777' },
  chocoCurls: { name: 'Choco Curls', descriptor: 'dark cocoa ribbons', textHex: '#78350F' },
  sugarFlowers: { name: 'Flowers', descriptor: 'sugar blossom bouquet', textHex: '#7C3AED' },
};

export const CAKE_SHAPE_META: Record<
  CakeShapeId,
  { name: string; descriptor: string; textHex: string }
> = {
  roundCake: { name: 'Round', descriptor: 'classic bakery cylinder', textHex: '#0F766E' },
  heartCake: { name: 'Heart', descriptor: 'romantic heart mold', textHex: '#E11D48' },
  twoTier: { name: 'Two-Tier', descriptor: 'stacked party cake', textHex: '#7C3AED' },
  squareCake: { name: 'Square', descriptor: 'clean gift-box tier', textHex: '#1D4ED8' },
  ribbonCake: { name: 'Ribbon', descriptor: 'bow-wrapped centerpiece', textHex: '#B45309' },
};

export const KIOSK_STICK_META: Record<
  KioskStickId,
  { name: string; descriptor: string; textHex: string }
> = {
  bbqStick: { name: 'BBQ Skewer', descriptor: 'glazed grill stick', textHex: '#9A3412' },
  corndog: { name: 'Corn Dog', descriptor: 'crispy golden stick', textHex: '#CA8A04' },
  fishball: { name: 'Fishballs', descriptor: 'street skewer trio', textHex: '#D97706' },
  yakitori: { name: 'Yakitori', descriptor: 'scallion & chicken stick', textHex: '#15803D' },
  waffleStick: { name: 'Waffle Pop', descriptor: 'sweet waffle on a stick', textHex: '#BE185D' },
};

export const KIOSK_DRINK_META: Record<
  KioskDrinkId,
  { name: string; descriptor: string; textHex: string; fill: string }
> = {
  milkTea: { name: 'Milk Tea', descriptor: 'boba pearl cup', textHex: '#92400E', fill: '#E5B27A' },
  lemonade: { name: 'Lemonade', descriptor: 'chilled citrus cup', textHex: '#CA8A04', fill: '#FDE047' },
  mangoShake: { name: 'Mango Shake', descriptor: 'sweet tropical blend', textHex: '#EA580C', fill: '#FDBA74' },
  icedCoffee: { name: 'Iced Coffee', descriptor: 'cold espresso swirl', textHex: '#78350F', fill: '#A16207' },
  melonCooler: { name: 'Melon Cooler', descriptor: 'icy green refresher', textHex: '#15803D', fill: '#86EFAC' },
};

export const KIOSK_ZONE_META: Record<
  KioskZoneId,
  { name: string; descriptor: string; textHex: string }
> = {
  plazaSpot: { name: 'Plaza', descriptor: 'fountain square stall', textHex: '#0284C7' },
  boardwalkSpot: { name: 'Boardwalk', descriptor: 'seaside pier stand', textHex: '#0F766E' },
  nightMarket: { name: 'Night Market', descriptor: 'lantern-lit lane', textHex: '#7C3AED' },
  parkGate: { name: 'Park Gate', descriptor: 'shaded tree corner', textHex: '#15803D' },
  stationSpot: { name: 'Station', descriptor: 'commuter entrance', textHex: '#475569' },
};

export const COMPANY_LOGO_META: Record<
  CompanyLogoId,
  { name: string; descriptor: string; textHex: string; bg: string }
> = {
  boltCorp: { name: 'Voltix', descriptor: 'lightning emblem', textHex: '#CA8A04', bg: '#FEF08A' },
  leafCorp: { name: 'Verdant', descriptor: 'green leaf mark', textHex: '#15803D', bg: '#BBF7D0' },
  orbitCorp: { name: 'Orbitron', descriptor: 'ringed planet mark', textHex: '#1D4ED8', bg: '#BFDBFE' },
  shieldCorp: { name: 'Aegis', descriptor: 'steel shield crest', textHex: '#475569', bg: '#E2E8F0' },
  prismCorp: { name: 'PrismCo', descriptor: 'violet crystal icon', textHex: '#7C3AED', bg: '#DDD6FE' },
};

export const INDUSTRY_META: Record<
  IndustryId,
  { name: string; descriptor: string; textHex: string }
> = {
  techInd: { name: 'Tech', descriptor: 'software & chips', textHex: '#1D4ED8' },
  financeInd: { name: 'Finance', descriptor: 'global banking', textHex: '#15803D' },
  mediaInd: { name: 'Media', descriptor: 'film & broadcast', textHex: '#BE185D' },
  energyInd: { name: 'Clean Energy', descriptor: 'solar & wind power', textHex: '#0F766E' },
  logisticsInd: { name: 'Logistics', descriptor: 'cargo & delivery', textHex: '#C2410C' },
};

export const HQ_CITY_META: Record<
  HqCityId,
  { name: string; descriptor: string; textHex: string; code: string }
> = {
  tokyoHQ: { name: 'Tokyo', descriptor: 'red tower skyline', textHex: '#DC2626', code: 'TYO' },
  londonHQ: { name: 'London', descriptor: 'clock tower hub', textHex: '#1D4ED8', code: 'LDN' },
  newYorkHQ: { name: 'New York', descriptor: 'midtown spire', textHex: '#0F766E', code: 'NYC' },
  manilaHQ: { name: 'Manila', descriptor: 'bayfront district', textHex: '#B45309', code: 'MNL' },
  berlinHQ: { name: 'Berlin', descriptor: 'central tech dome', textHex: '#6D28D9', code: 'BER' },
};

export const COMPANY_PERK_META: Record<
  CompanyPerkId,
  { name: string; descriptor: string; textHex: string }
> = {
  rooftopPerk: { name: 'Rooftop', descriptor: 'skyline terrace', textHex: '#0284C7' },
  labPerk: { name: 'R&D Lab', descriptor: 'prototype workshop', textHex: '#7C3AED' },
  cafePerk: { name: 'Bistro', descriptor: 'free barista lounge', textHex: '#9A5B25' },
  gymPerk: { name: 'Gym', descriptor: 'fitness studio', textHex: '#DC2626' },
  studioPerk: { name: 'Podcast Room', descriptor: 'soundproof booth', textHex: '#0F766E' },
};

export const WILD_ANIMAL_META: Record<
  WildAnimalId,
  { name: string; descriptor: string; textHex: string; accent: string }
> = {
  lion: { name: 'Lion', descriptor: 'golden maned king', textHex: '#B45309', accent: '#F59E0B' },
  panda: { name: 'Panda', descriptor: 'black & white bear', textHex: '#334155', accent: '#475569' },
  penguin: { name: 'Penguin', descriptor: 'tuxedo seabird', textHex: '#0369A1', accent: '#38BDF8' },
  elephant: { name: 'Elephant', descriptor: 'gentle trunk giant', textHex: '#475569', accent: '#94A3B8' },
  foxWild: { name: 'Red Fox', descriptor: 'bushy rust tail', textHex: '#C2410C', accent: '#F97316' },
};

export const HABITAT_META: Record<
  HabitatId,
  { name: string; descriptor: string; textHex: string; bg: string; ground: string }
> = {
  savanna: { name: 'Savanna', descriptor: 'golden sunlit plains', textHex: '#B45309', bg: '#FEF3C7', ground: '#F59E0B' },
  bambooWoods: { name: 'Bamboo', descriptor: 'misty green grove', textHex: '#15803D', bg: '#DCFCE7', ground: '#22C55E' },
  arcticIce: { name: 'Arctic', descriptor: 'glacier snow shelf', textHex: '#0284C7', bg: '#E0F2FE', ground: '#7DD3FC' },
  rainforest: { name: 'Rainforest', descriptor: 'lush jungle canopy', textHex: '#0F766E', bg: '#CCFBF1', ground: '#14B8A6' },
  meadow: { name: 'Meadow', descriptor: 'wildflower hills', textHex: '#65A30D', bg: '#ECFCCB', ground: '#84CC16' },
};

export const ANIMAL_DIET_META: Record<
  AnimalDietId,
  { name: string; descriptor: string; textHex: string }
> = {
  bambooDiet: { name: 'Bamboo', descriptor: 'fresh green shoots', textHex: '#15803D' },
  fishDiet: { name: 'Fish', descriptor: 'silver river catch', textHex: '#0284C7' },
  berriesDiet: { name: 'Berries', descriptor: 'sweet forest fruit', textHex: '#BE185D' },
  leavesDiet: { name: 'Leaves', descriptor: 'tall canopy foliage', textHex: '#65A30D' },
  steakDiet: { name: 'Feast', descriptor: 'hearty savanna meal', textHex: '#B91C1C' },
};

export const ANIMAL_TRAIT_META: Record<
  AnimalTraitId,
  { name: string; descriptor: string; textHex: string }
> = {
  fastRunner: { name: 'Swift', descriptor: 'lightning sprint', textHex: '#EA580C' },
  swimmer: { name: 'Swimmer', descriptor: 'glides under waves', textHex: '#0284C7' },
  climber: { name: 'Climber', descriptor: 'scales tall branches', textHex: '#15803D' },
  nocturnal: { name: 'Nocturnal', descriptor: 'awake under moonlight', textHex: '#6D28D9' },
  packLeader: { name: 'Leader', descriptor: 'guides the herd', textHex: '#B45309' },
};

export function getMoreWorldItemMeta(
  row: RowId,
  value: CellValue
): { name: string; descriptor?: string; textHex: string } | null {
  switch (row) {
    case 'ringBand':
      return RING_BAND_META[value as RingBandId];
    case 'ringGem':
      return RING_GEM_META[value as RingGemId];
    case 'ringMotif':
      return RING_MOTIF_META[value as RingMotifId];
    case 'ringBox':
      return RING_BOX_META[value as RingBoxId];
    case 'dish':
      return DISH_META[value as DishId];
    case 'cuisine':
      return CUISINE_META[value as CuisineId];
    case 'flavor':
      return FLAVOR_META[value as FlavorId];
    case 'sideDish':
      return SIDE_DISH_META[value as SideDishId];
    case 'cakeFlavor':
      return CAKE_FLAVOR_META[value as CakeFlavorId];
    case 'frosting':
      return FROSTING_META[value as FrostingId];
    case 'cakeTopper':
      return CAKE_TOPPER_META[value as CakeTopperId];
    case 'cakeShape':
      return CAKE_SHAPE_META[value as CakeShapeId];
    case 'kioskStick':
      return KIOSK_STICK_META[value as KioskStickId];
    case 'kioskDrink':
      return KIOSK_DRINK_META[value as KioskDrinkId];
    case 'kioskZone':
      return KIOSK_ZONE_META[value as KioskZoneId];
    case 'companyLogo':
      return COMPANY_LOGO_META[value as CompanyLogoId];
    case 'industry':
      return INDUSTRY_META[value as IndustryId];
    case 'hqCity':
      return HQ_CITY_META[value as HqCityId];
    case 'companyPerk':
      return COMPANY_PERK_META[value as CompanyPerkId];
    case 'wildAnimal':
      return WILD_ANIMAL_META[value as WildAnimalId];
    case 'habitat':
      return HABITAT_META[value as HabitatId];
    case 'animalDiet':
      return ANIMAL_DIET_META[value as AnimalDietId];
    case 'animalTrait':
      return ANIMAL_TRAIT_META[value as AnimalTraitId];
    default:
      return null;
  }
}

// ============================================================================
// CELL ICONS FOR ALL 6 NEW WORLDS
// ============================================================================

const RingBandIcon: React.FC<{ id: RingBandId; size: number }> = ({ id, size }) => {
  const m = RING_BAND_META[id];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={m.name}>
      <circle cx="22" cy="24" r="13" fill="none" stroke="#231F20" strokeWidth="8.5" />
      <circle cx="22" cy="24" r="13" fill="none" stroke={m.fill} strokeWidth="4.5" />
      <path d="M14 14 A13 13 0 0 1 25 11.5" fill="none" stroke={m.shine} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
};

const RingGemIcon: React.FC<{ id: RingGemId; size: number }> = ({ id, size }) => {
  const m = RING_GEM_META[id];
  if (id === 'pearlGem') {
    return (
      <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Pearl">
        <circle cx="22" cy="22" r="14" fill="#F5F3FF" stroke="#231F20" strokeWidth="2.8" />
        <circle cx="17" cy="17" r="4.5" fill="#FFFFFF" />
        <circle cx="28" cy="27" r="2.2" fill="#DDD6FE" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={m.name}>
      <polygon points="13,10 31,10 38,19 22,37 6,19" fill={m.fill} stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
      <polygon points="13,10 31,10 26,19 18,19" fill={m.light} opacity="0.85" />
      <polyline points="6,19 38,19" fill="none" stroke="#231F20" strokeWidth="2" />
      <polyline points="18,19 22,37 26,19" fill="none" stroke="#231F20" strokeWidth="1.8" />
    </svg>
  );
};

const RingMotifIcon: React.FC<{ id: RingMotifId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'heartMotif':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Heart">
          <path d="M22 36 C22 36 7 26 7 16 C7 10.5 11.2 7 16 7 C19 7 21 8.8 22 10.8 C23 8.8 25 7 28 7 C32.8 7 37 10.5 37 16 C37 26 22 36 22 36 Z" fill="#FB7185" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
    case 'floralMotif':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Floral">
          <circle cx="22" cy="12" r="6" fill="#F472B6" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="31" cy="19" r="6" fill="#F472B6" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="28" cy="30" r="6" fill="#F472B6" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="16" cy="30" r="6" fill="#F472B6" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="13" cy="19" r="6" fill="#F472B6" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="22" cy="22" r="5.5" fill="#FACC15" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'crownMotif':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Crown">
          <polygon points="7,33 9,14 17,22 22,10 27,22 35,14 37,33" fill="#FACC15" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="22" cy="26" r="2.6" fill="#EF4444" />
        </svg>
      );
    case 'infinityMotif':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Infinity">
          <path d="M13 22 C13 16 18 16 22 22 C26 28 31 28 31 22 C31 16 26 16 22 22 C18 28 13 28 13 22 Z" fill="none" stroke="#231F20" strokeWidth="7" strokeLinecap="round" />
          <path d="M13 22 C13 16 18 16 22 22 C26 28 31 28 31 22 C31 16 26 16 22 22 C18 28 13 28 13 22 Z" fill="none" stroke="#818CF8" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
    case 'starMotif':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Starburst">
          <path d="M22 5 L26 17 L39 22 L26 27 L22 39 L18 27 L5 22 L18 17 Z" fill="#C084FC" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
  }
};

const RingBoxIcon: React.FC<{ id: RingBoxId; size: number }> = ({ id, size }) => {
  const m = RING_BOX_META[id];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={m.name}>
      <rect x="8" y="9" width="28" height="14" rx="4" fill={m.fill} stroke="#231F20" strokeWidth="2.6" />
      <rect x="11" y="13" width="22" height="8" rx="2" fill={m.lining} />
      <rect x="7" y="21" width="30" height="15" rx="4" fill={m.fill} stroke="#231F20" strokeWidth="2.6" />
      <rect x="19" y="21" width="6" height="4" rx="1" fill="#FACC15" stroke="#231F20" strokeWidth="1.6" />
    </svg>
  );
};

const DishIcon: React.FC<{ id: DishId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'ramen':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Ramen">
          <line x1="16" y1="6" x2="36" y2="14" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="13" y1="10" x2="35" y2="18" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M6 21 H38 C36 33 29 37 22 37 C15 37 8 33 6 21 Z" fill="#EF4444" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <ellipse cx="22" cy="21" rx="15" ry="4" fill="#FDE68A" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="17" cy="20" r="2.8" fill="#FFFFFF" stroke="#F97316" strokeWidth="1.4" />
          <circle cx="27" cy="20" r="2.2" fill="#22C55E" />
        </svg>
      );
    case 'pizza':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Pizza">
          <polygon points="8,12 36,12 22,38" fill="#FACC15" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M7 12 Q22 6 37 12" fill="none" stroke="#D97706" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="18" cy="19" r="3" fill="#DC2626" />
          <circle cx="26" cy="20" r="2.8" fill="#DC2626" />
          <circle cx="22" cy="28" r="2.6" fill="#DC2626" />
        </svg>
      );
    case 'taco':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Taco">
          <path d="M7 29 C7 14 37 14 37 29 Z" fill="#FBBF24" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M10 21 Q15 13 22 17 Q29 12 34 21" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="17" cy="18" r="2.2" fill="#EF4444" />
          <circle cx="27" cy="18" r="2.2" fill="#EF4444" />
        </svg>
      );
    case 'sushi':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Sushi">
          <rect x="8" y="19" width="28" height="16" rx="6" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.8" />
          <path d="M7 22 C7 13 37 13 37 22 C37 26 7 26 7 22 Z" fill="#FB7185" stroke="#231F20" strokeWidth="2.6" />
          <rect x="19" y="14" width="6" height="21" fill="#1F2937" />
        </svg>
      );
    case 'burger':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Burger">
          <path d="M8 21 C8 10 36 10 36 21 Z" fill="#F59E0B" stroke="#231F20" strokeWidth="2.6" />
          <rect x="7" y="21" width="30" height="4" rx="2" fill="#22C55E" stroke="#231F20" strokeWidth="1.8" />
          <rect x="7" y="25" width="30" height="5" rx="2" fill="#78350F" stroke="#231F20" strokeWidth="2" />
          <rect x="9" y="30" width="26" height="6" rx="3" fill="#F59E0B" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="17" cy="15" r="1.2" fill="#FEF3C7" />
          <circle cx="24" cy="14" r="1.2" fill="#FEF3C7" />
          <circle cx="29" cy="16" r="1.2" fill="#FEF3C7" />
        </svg>
      );
  }
};

const CuisineIcon: React.FC<{ id: CuisineId; size: number }> = ({ id, size }) => {
  const m = CUISINE_META[id];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={m.name}>
      <circle cx="22" cy="22" r="16" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.8" />
      <circle cx="22" cy="22" r="12.5" fill={m.textHex} opacity="0.16" />
      <text x="22" y="27" textAnchor="middle" fill={m.textHex} fontSize="14" fontWeight="900" fontFamily="Fredoka, sans-serif">
        {m.badge}
      </text>
    </svg>
  );
};

const FlavorIcon: React.FC<{ id: FlavorId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'spicy':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Spicy">
          <path d="M29 10 C34 18 30 33 14 36 C12 36 10 33 12 31 C20 27 23 20 22 12 Z" fill="#EF4444" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M23 12 C23 8 27 6 30 8" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'savory':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Savory">
          <path d="M10 22 H34 C33 32 28 36 22 36 C16 36 11 32 10 22 Z" fill="#D97706" stroke="#231F20" strokeWidth="2.8" />
          <path d="M16 15 Q18 11 16 8 M22 15 Q24 11 22 8 M28 15 Q30 11 28 8" fill="none" stroke="#92400E" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'sweetGlaze':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Sweet Glaze">
          <path d="M22 7 C22 7 34 21 34 28 A12 12 0 0 1 10 28 C10 21 22 7 22 7 Z" fill="#FBBF24" stroke="#231F20" strokeWidth="2.8" />
          <circle cx="18" cy="28" r="2.8" fill="#FEF9C3" />
        </svg>
      );
    case 'tangy':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Tangy">
          <circle cx="22" cy="22" r="15" fill="#A3E635" stroke="#231F20" strokeWidth="2.8" />
          <circle cx="22" cy="22" r="10.5" fill="#ECFCCB" />
          <line x1="22" y1="12" x2="22" y2="32" stroke="#65A30D" strokeWidth="2" />
          <line x1="12" y1="22" x2="32" y2="22" stroke="#65A30D" strokeWidth="2" />
        </svg>
      );
    case 'smoky':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Smoky">
          <path d="M22 36 C13 36 10 28 14 21 C15 24 18 24 18 20 C18 14 23 9 27 8 C26 14 31 16 32 23 C33 30 29 36 22 36 Z" fill="#F97316" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M22 34 C18 34 17 29 20 25 C22 28 24 27 25 24 C27 28 26 34 22 34 Z" fill="#FDE047" />
        </svg>
      );
  }
};

const SideDishIcon: React.FC<{ id: SideDishId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'fries':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Fries">
          <rect x="13" y="8" width="4.5" height="16" rx="1.5" fill="#FACC15" stroke="#231F20" strokeWidth="2" />
          <rect x="20" y="6" width="4.5" height="18" rx="1.5" fill="#FDE047" stroke="#231F20" strokeWidth="2" />
          <rect x="27" y="9" width="4.5" height="15" rx="1.5" fill="#FACC15" stroke="#231F20" strokeWidth="2" />
          <polygon points="10,20 34,20 31,37 13,37" fill="#EF4444" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
    case 'dumpling':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Dumplings">
          <path d="M7 29 C7 14 37 14 37 29 C32 34 12 34 7 29 Z" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M14 17 L16 21 M22 15 L22 20 M30 17 L28 21" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'salad':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Salad">
          <circle cx="16" cy="18" r="6" fill="#4ADE80" stroke="#231F20" strokeWidth="2.2" />
          <circle cx="28" cy="18" r="6" fill="#22C55E" stroke="#231F20" strokeWidth="2.2" />
          <circle cx="22" cy="15" r="5" fill="#EF4444" stroke="#231F20" strokeWidth="2.2" />
          <path d="M8 22 H36 C34 33 28 36 22 36 C16 36 10 33 8 22 Z" fill="#FFFBEB" stroke="#231F20" strokeWidth="2.8" />
        </svg>
      );
    case 'springRoll':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Spring Rolls">
          <g transform="rotate(-24 22 22)">
            <rect x="8" y="13" width="28" height="9" rx="4.5" fill="#F59E0B" stroke="#231F20" strokeWidth="2.5" />
            <rect x="8" y="24" width="28" height="9" rx="4.5" fill="#D97706" stroke="#231F20" strokeWidth="2.5" />
          </g>
        </svg>
      );
    case 'soupBowl':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Soup">
          <path d="M8 19 H36 C34 32 29 36 22 36 C15 36 10 32 8 19 Z" fill="#78350F" stroke="#231F20" strokeWidth="2.8" />
          <ellipse cx="22" cy="19" rx="13.5" ry="3.8" fill="#F59E0B" stroke="#231F20" strokeWidth="2.2" />
          <rect x="17" y="17.5" width="3.5" height="3.5" fill="#FFFBEB" />
          <rect x="24" y="18" width="3.5" height="3" fill="#22C55E" />
        </svg>
      );
  }
};

const CakeFlavorIcon: React.FC<{ id: CakeFlavorId; size: number }> = ({ id, size }) => {
  const m = CAKE_FLAVOR_META[id];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={m.name}>
      <polygon points="8,24 36,16 36,34 8,34" fill={m.sponge} stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
      <polygon points="8,24 36,16 28,11 8,24" fill={m.icing} stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="8" y1="29" x2="36" y2="27" stroke={m.icing} strokeWidth="3.2" />
    </svg>
  );
};

const FrostingIcon: React.FC<{ id: FrostingId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'buttercream':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Buttercream">
          <path d="M10 33 C10 24 34 24 34 33 Z" fill="#FDE68A" stroke="#231F20" strokeWidth="2.6" />
          <path d="M13 25 C13 17 31 17 31 25 Z" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.6" />
          <path d="M18 18 C18 11 26 11 26 18 Z" fill="#FFFBEB" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'chocoDrip':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Choco Drip">
          <rect x="8" y="12" width="28" height="24" rx="4" fill="#FDE68A" stroke="#231F20" strokeWidth="2.6" />
          <path d="M8 12 H36 V22 C33 22 33 28 30 28 C27 28 27 20 24 20 C21 20 21 30 17 30 C13 30 14 21 8 21 Z" fill="#78350F" stroke="#231F20" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'fondant':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Fondant">
          <rect x="8" y="14" width="28" height="20" rx="6" fill="#BAE6FD" stroke="#231F20" strokeWidth="2.8" />
          <path d="M14 19 H28" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'whipped':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Whipped">
          <path d="M10 32 C10 24 15 21 18 22 C18 14 26 10 26 18 C30 18 34 24 34 32 Z" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
    case 'ombreFrost':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Ombre">
          <rect x="8" y="11" width="28" height="8" rx="2" fill="#FBCFE8" stroke="#231F20" strokeWidth="2.2" />
          <rect x="8" y="19" width="28" height="8" rx="2" fill="#DDD6FE" stroke="#231F20" strokeWidth="2.2" />
          <rect x="8" y="27" width="28" height="8" rx="2" fill="#A5B4FC" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
  }
};

const CakeTopperIcon: React.FC<{ id: CakeTopperId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'candles':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Candles">
          <rect x="12" y="17" width="6" height="19" rx="2" fill="#38BDF8" stroke="#231F20" strokeWidth="2.4" />
          <rect x="26" y="17" width="6" height="19" rx="2" fill="#F472B6" stroke="#231F20" strokeWidth="2.4" />
          <path d="M15 8 C17 11 17 14 15 14 C13 14 13 11 15 8 Z" fill="#FACC15" stroke="#EA580C" strokeWidth="1.6" />
          <path d="M29 8 C31 11 31 14 29 14 C27 14 27 11 29 8 Z" fill="#FACC15" stroke="#EA580C" strokeWidth="1.6" />
        </svg>
      );
    case 'berryCrown':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Berries">
          <circle cx="15" cy="26" r="7" fill="#EF4444" stroke="#231F20" strokeWidth="2.5" />
          <circle cx="29" cy="26" r="7" fill="#EF4444" stroke="#231F20" strokeWidth="2.5" />
          <circle cx="22" cy="17" r="7" fill="#DC2626" stroke="#231F20" strokeWidth="2.5" />
          <path d="M18 10 Q22 6 26 10" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'macarons':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Macarons">
          <rect x="9" y="13" width="26" height="8" rx="4" fill="#F472B6" stroke="#231F20" strokeWidth="2.4" />
          <rect x="10" y="20" width="24" height="4.5" rx="2" fill="#FFFBEB" stroke="#231F20" strokeWidth="2" />
          <rect x="9" y="24" width="26" height="8" rx="4" fill="#F472B6" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'chocoCurls':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Choco Curls">
          <path d="M10 31 C10 15 24 11 32 16 C36 19 34 27 27 27 C22 27 21 21 25 19" fill="none" stroke="#231F20" strokeWidth="7" strokeLinecap="round" />
          <path d="M10 31 C10 15 24 11 32 16 C36 19 34 27 27 27 C22 27 21 21 25 19" fill="none" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
    case 'sugarFlowers':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Flowers">
          <circle cx="22" cy="12" r="5.5" fill="#C084FC" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="31" cy="20" r="5.5" fill="#C084FC" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="27" cy="30" r="5.5" fill="#C084FC" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="17" cy="30" r="5.5" fill="#C084FC" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="13" cy="20" r="5.5" fill="#C084FC" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="22" cy="22" r="5" fill="#FDE047" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
  }
};

const CakeShapeIcon: React.FC<{ id: CakeShapeId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'roundCake':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Round">
          <rect x="9" y="18" width="26" height="16" rx="4" fill="#A7F3D0" stroke="#231F20" strokeWidth="2.6" />
          <ellipse cx="22" cy="18" rx="13" ry="5" fill="#ECFDF5" stroke="#231F20" strokeWidth="2.6" />
        </svg>
      );
    case 'heartCake':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Heart">
          <path d="M22 36 C22 36 8 27 8 17 C8 12 11.8 9 16.2 9 C19 9 21 10.6 22 12.4 C23 10.6 25 9 27.8 9 C32.2 9 36 12 36 17 C36 27 22 36 22 36 Z" fill="#FDA4AF" stroke="#231F20" strokeWidth="2.8" />
        </svg>
      );
    case 'twoTier':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Two-Tier">
          <rect x="7" y="23" width="30" height="13" rx="3" fill="#DDD6FE" stroke="#231F20" strokeWidth="2.6" />
          <rect x="13" y="11" width="18" height="12" rx="3" fill="#F5F3FF" stroke="#231F20" strokeWidth="2.6" />
        </svg>
      );
    case 'squareCake':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Square">
          <rect x="9" y="12" width="26" height="22" rx="3" fill="#BFDBFE" stroke="#231F20" strokeWidth="2.8" />
          <line x1="9" y1="22" x2="35" y2="22" stroke="#FFFFFF" strokeWidth="3" />
        </svg>
      );
    case 'ribbonCake':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Ribbon">
          <rect x="9" y="17" width="26" height="18" rx="3" fill="#FDE68A" stroke="#231F20" strokeWidth="2.6" />
          <rect x="19" y="17" width="6" height="18" fill="#EF4444" stroke="#231F20" strokeWidth="2" />
          <path d="M22 17 C15 10 12 16 17 17 M22 17 C29 10 32 16 27 17" fill="#EF4444" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
  }
};

const KioskStickIcon: React.FC<{ id: KioskStickId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'bbqStick':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="BBQ Skewer">
          <line x1="9" y1="36" x2="35" y2="10" stroke="#A16207" strokeWidth="3.2" strokeLinecap="round" />
          <rect x="14" y="21" width="9" height="7" rx="2.5" transform="rotate(-45 18 24)" fill="#9A3412" stroke="#231F20" strokeWidth="2.2" />
          <rect x="21" y="14" width="9" height="7" rx="2.5" transform="rotate(-45 25 17)" fill="#B45309" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
    case 'corndog':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Corn Dog">
          <line x1="10" y1="35" x2="20" y2="25" stroke="#A16207" strokeWidth="3.4" strokeLinecap="round" />
          <g transform="rotate(-45 25 19)">
            <rect x="14" y="12" width="22" height="13" rx="6.5" fill="#F59E0B" stroke="#231F20" strokeWidth="2.6" />
            <path d="M17 18 Q21 15 25 18 Q29 21 33 18" fill="none" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'fishball':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Fishballs">
          <line x1="9" y1="36" x2="35" y2="10" stroke="#A16207" strokeWidth="3" strokeLinecap="round" />
          <circle cx="17" cy="27" r="5" fill="#FDE68A" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="24" cy="20" r="5" fill="#FCD34D" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="31" cy="13" r="5" fill="#FDE68A" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'yakitori':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Yakitori">
          <line x1="9" y1="36" x2="35" y2="10" stroke="#A16207" strokeWidth="3" strokeLinecap="round" />
          <circle cx="17" cy="27" r="4.8" fill="#D97706" stroke="#231F20" strokeWidth="2.2" />
          <rect x="20" y="17" width="7" height="6" rx="1.5" transform="rotate(-45 23 20)" fill="#22C55E" stroke="#231F20" strokeWidth="2" />
          <circle cx="30" cy="14" r="4.8" fill="#D97706" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
    case 'waffleStick':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Waffle Pop">
          <line x1="22" y1="28" x2="22" y2="39" stroke="#A16207" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="13" y="7" width="18" height="23" rx="5" fill="#FBBF24" stroke="#231F20" strokeWidth="2.6" />
          <line x1="18" y1="10" x2="18" y2="27" stroke="#B45309" strokeWidth="1.8" />
          <line x1="26" y1="10" x2="26" y2="27" stroke="#B45309" strokeWidth="1.8" />
          <line x1="15" y1="15" x2="29" y2="15" stroke="#B45309" strokeWidth="1.8" />
          <line x1="15" y1="22" x2="29" y2="22" stroke="#B45309" strokeWidth="1.8" />
        </svg>
      );
  }
};

const KioskDrinkIcon: React.FC<{ id: KioskDrinkId; size: number }> = ({ id, size }) => {
  const m = KIOSK_DRINK_META[id];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={m.name}>
      <line x1="26" y1="5" x2="23" y2="15" stroke="#231F20" strokeWidth="3.4" strokeLinecap="round" />
      <polygon points="12,15 32,15 29,37 15,37" fill={m.fill} stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="10" y="13" width="24" height="4" rx="2" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.2" />
      {id === 'milkTea' && (
        <>
          <circle cx="18" cy="33" r="2" fill="#231F20" />
          <circle cx="23" cy="34" r="2" fill="#231F20" />
          <circle cx="26" cy="31" r="2" fill="#231F20" />
        </>
      )}
    </svg>
  );
};

const KioskZoneIcon: React.FC<{ id: KioskZoneId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'plazaSpot':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Plaza">
          <ellipse cx="22" cy="32" rx="14" ry="5" fill="#7DD3FC" stroke="#231F20" strokeWidth="2.4" />
          <path d="M22 30 V14 M22 14 C16 14 14 19 16 23 M22 14 C28 14 30 19 28 23" fill="none" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'boardwalkSpot':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Boardwalk">
          <rect x="6" y="22" width="32" height="7" rx="2" fill="#D97706" stroke="#231F20" strokeWidth="2.4" />
          <path d="M6 34 Q14 30 22 34 Q30 38 38 34" fill="none" stroke="#0EA5E9" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="22" cy="13" r="5" fill="#FACC15" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
    case 'nightMarket':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Night Market">
          <line x1="22" y1="5" x2="22" y2="11" stroke="#231F20" strokeWidth="2.4" />
          <ellipse cx="22" cy="23" rx="11" ry="12" fill="#EF4444" stroke="#231F20" strokeWidth="2.6" />
          <rect x="17" y="10" width="10" height="4" rx="1.5" fill="#FACC15" stroke="#231F20" strokeWidth="2" />
          <rect x="17" y="33" width="10" height="4" rx="1.5" fill="#FACC15" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
    case 'parkGate':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Park Gate">
          <rect x="19" y="26" width="6" height="11" rx="1.5" fill="#92400E" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="22" cy="17" r="11" fill="#4ADE80" stroke="#231F20" strokeWidth="2.6" />
        </svg>
      );
    case 'stationSpot':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Station">
          <rect x="10" y="9" width="24" height="24" rx="5" fill="#CBD5E1" stroke="#231F20" strokeWidth="2.6" />
          <rect x="14" y="14" width="16" height="9" rx="2" fill="#38BDF8" stroke="#231F20" strokeWidth="2" />
          <circle cx="16" cy="28" r="2.2" fill="#FACC15" />
          <circle cx="28" cy="28" r="2.2" fill="#FACC15" />
        </svg>
      );
  }
};

const CompanyLogoIcon: React.FC<{ id: CompanyLogoId; size: number }> = ({ id, size }) => {
  const m = COMPANY_LOGO_META[id];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={m.name}>
      <rect x="6" y="6" width="32" height="32" rx="9" fill={m.bg} stroke="#231F20" strokeWidth="2.8" />
      {id === 'boltCorp' && (
        <polygon points="24,11 14,24 21,24 19,33 30,20 23,20" fill="#F59E0B" stroke="#231F20" strokeWidth="2" strokeLinejoin="round" />
      )}
      {id === 'leafCorp' && (
        <path d="M14 30 C14 18 22 12 31 13 C31 23 24 31 14 30 Z" fill="#22C55E" stroke="#231F20" strokeWidth="2.2" />
      )}
      {id === 'orbitCorp' && (
        <>
          <ellipse cx="22" cy="22" rx="12" ry="5" transform="rotate(-24 22 22)" fill="none" stroke="#1D4ED8" strokeWidth="2.6" />
          <circle cx="22" cy="22" r="6" fill="#3B82F6" stroke="#231F20" strokeWidth="2.2" />
        </>
      )}
      {id === 'shieldCorp' && (
        <path d="M22 11 L31 15 V23 C31 28 27 32 22 34 C17 32 13 28 13 23 V15 Z" fill="#64748B" stroke="#231F20" strokeWidth="2.2" />
      )}
      {id === 'prismCorp' && (
        <polygon points="22,10 33,31 11,31" fill="#8B5CF6" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
      )}
    </svg>
  );
};

const IndustryIcon: React.FC<{ id: IndustryId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'techInd':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Tech">
          <rect x="12" y="12" width="20" height="20" rx="4" fill="#60A5FA" stroke="#231F20" strokeWidth="2.6" />
          <rect x="17" y="17" width="10" height="10" rx="2" fill="#EFF6FF" stroke="#231F20" strokeWidth="2" />
          <line x1="18" y1="7" x2="18" y2="12" stroke="#231F20" strokeWidth="2.4" />
          <line x1="26" y1="7" x2="26" y2="12" stroke="#231F20" strokeWidth="2.4" />
          <line x1="18" y1="32" x2="18" y2="37" stroke="#231F20" strokeWidth="2.4" />
          <line x1="26" y1="32" x2="26" y2="37" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'financeInd':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Finance">
          <rect x="8" y="25" width="7" height="11" rx="1.5" fill="#86EFAC" stroke="#231F20" strokeWidth="2.2" />
          <rect x="18.5" y="18" width="7" height="18" rx="1.5" fill="#4ADE80" stroke="#231F20" strokeWidth="2.2" />
          <rect x="29" y="10" width="7" height="26" rx="1.5" fill="#16A34A" stroke="#231F20" strokeWidth="2.2" />
        </svg>
      );
    case 'mediaInd':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Media">
          <rect x="7" y="11" width="30" height="22" rx="4" fill="#F472B6" stroke="#231F20" strokeWidth="2.6" />
          <polygon points="18,16 30,22 18,28" fill="#FFFFFF" stroke="#231F20" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'energyInd':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Clean Energy">
          <circle cx="22" cy="18" r="8" fill="#FACC15" stroke="#231F20" strokeWidth="2.6" />
          <path d="M9 34 Q22 25 35 34" fill="none" stroke="#0D9488" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'logisticsInd':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Logistics">
          <rect x="8" y="11" width="28" height="22" rx="3" fill="#FDBA74" stroke="#231F20" strokeWidth="2.6" />
          <line x1="8" y1="19" x2="36" y2="19" stroke="#231F20" strokeWidth="2.4" />
          <rect x="19" y="11" width="6" height="12" fill="#FFFBEB" stroke="#231F20" strokeWidth="2" />
        </svg>
      );
  }
};

const HqCityIcon: React.FC<{ id: HqCityId; size: number }> = ({ id, size }) => {
  const m = HQ_CITY_META[id];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={m.name}>
      <rect x="6" y="10" width="32" height="24" rx="6" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.6" />
      <rect x="6" y="10" width="32" height="8" rx="4" fill={m.textHex} />
      <text x="22" y="29.5" textAnchor="middle" fill={m.textHex} fontSize="11.5" fontWeight="900" fontFamily="Fredoka, sans-serif">
        {m.code}
      </text>
    </svg>
  );
};

const CompanyPerkIcon: React.FC<{ id: CompanyPerkId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'rooftopPerk':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Rooftop">
          <rect x="8" y="26" width="28" height="10" rx="2" fill="#94A3B8" stroke="#231F20" strokeWidth="2.4" />
          <path d="M11 21 Q22 10 33 21 Z" fill="#38BDF8" stroke="#231F20" strokeWidth="2.4" />
          <line x1="22" y1="21" x2="22" y2="26" stroke="#231F20" strokeWidth="2.6" />
        </svg>
      );
    case 'labPerk':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="R&D Lab">
          <path d="M18 8 H26 V17 L34 33 C35 35 33 37 30 37 H14 C11 37 9 35 10 33 L18 17 Z" fill="#DDD6FE" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M13 29 H31 L33 34 H11 Z" fill="#8B5CF6" />
        </svg>
      );
    case 'cafePerk':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Bistro">
          <path d="M10 16 H29 L27 33 H12 Z" fill="#D97706" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M29 19 C35 19 35 28 28 28" fill="none" stroke="#231F20" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'gymPerk':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Gym">
          <line x1="11" y1="22" x2="33" y2="22" stroke="#231F20" strokeWidth="4" strokeLinecap="round" />
          <rect x="7" y="14" width="6" height="16" rx="2" fill="#EF4444" stroke="#231F20" strokeWidth="2.4" />
          <rect x="31" y="14" width="6" height="16" rx="2" fill="#EF4444" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'studioPerk':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Podcast Room">
          <rect x="17" y="8" width="10" height="17" rx="5" fill="#14B8A6" stroke="#231F20" strokeWidth="2.6" />
          <path d="M12 21 C12 28 32 28 32 21" fill="none" stroke="#231F20" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="22" y1="28" x2="22" y2="36" stroke="#231F20" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="15" y1="36" x2="29" y2="36" stroke="#231F20" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
  }
};

const WildAnimalIcon: React.FC<{ id: WildAnimalId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'lion':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Lion">
          <circle cx="22" cy="23" r="16" fill="#D97706" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="22" cy="24" r="10.5" fill="#FDE68A" stroke="#231F20" strokeWidth="2.2" />
          <circle cx="18" cy="23" r="1.8" fill="#231F20" />
          <circle cx="26" cy="23" r="1.8" fill="#231F20" />
          <polygon points="20,26 24,26 22,28.5" fill="#92400E" />
        </svg>
      );
    case 'panda':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Panda">
          <circle cx="12" cy="13" r="5.5" fill="#231F20" />
          <circle cx="32" cy="13" r="5.5" fill="#231F20" />
          <circle cx="22" cy="24" r="13" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.6" />
          <ellipse cx="17" cy="23" rx="3.8" ry="3" transform="rotate(-18 17 23)" fill="#231F20" />
          <ellipse cx="27" cy="23" rx="3.8" ry="3" transform="rotate(18 27 23)" fill="#231F20" />
          <circle cx="17.5" cy="22.5" r="1.2" fill="#FFFFFF" />
          <circle cx="26.5" cy="22.5" r="1.2" fill="#FFFFFF" />
          <ellipse cx="22" cy="28" rx="2.4" ry="1.6" fill="#231F20" />
        </svg>
      );
    case 'penguin':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Penguin">
          <ellipse cx="22" cy="24" rx="13" ry="14" fill="#1E293B" stroke="#231F20" strokeWidth="2.6" />
          <ellipse cx="22" cy="27" rx="8.5" ry="10" fill="#FFFFFF" />
          <circle cx="17.5" cy="20" r="1.8" fill="#FFFFFF" />
          <circle cx="26.5" cy="20" r="1.8" fill="#FFFFFF" />
          <polygon points="18.5,24 25.5,24 22,29" fill="#F97316" stroke="#231F20" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'elephant':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Elephant">
          <circle cx="10" cy="22" r="7" fill="#94A3B8" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="34" cy="22" r="7" fill="#94A3B8" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="22" cy="22" r="11" fill="#CBD5E1" stroke="#231F20" strokeWidth="2.6" />
          <path d="M22 25 V35 C22 38 27 38 27 35" fill="none" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
          <circle cx="18" cy="20" r="1.8" fill="#231F20" />
          <circle cx="26" cy="20" r="1.8" fill="#231F20" />
        </svg>
      );
    case 'foxWild':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Red Fox">
          <polygon points="9,10 18,16 11,23" fill="#EA580C" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="35,10 26,16 33,23" fill="#EA580C" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="9,22 22,14 35,22 22,36" fill="#F97316" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="15,29 22,36 29,29 22,26" fill="#FFFBEB" />
          <circle cx="18" cy="23" r="1.8" fill="#231F20" />
          <circle cx="26" cy="23" r="1.8" fill="#231F20" />
          <circle cx="22" cy="34" r="2.2" fill="#231F20" />
        </svg>
      );
  }
};

const HabitatIcon: React.FC<{ id: HabitatId; size: number }> = ({ id, size }) => {
  const m = HABITAT_META[id];
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-label={m.name}>
      <circle cx="22" cy="22" r="16" fill={m.bg} stroke="#231F20" strokeWidth="2.6" />
      <path d="M8 29 Q22 22 36 29 A16 16 0 0 1 8 29 Z" fill={m.ground} />
      {id === 'savanna' && <circle cx="28" cy="14" r="4" fill="#F59E0B" />}
      {id === 'bambooWoods' && (
        <>
          <line x1="17" y1="10" x2="17" y2="28" stroke="#15803D" strokeWidth="3.2" />
          <line x1="27" y1="12" x2="27" y2="28" stroke="#16A34A" strokeWidth="3.2" />
        </>
      )}
      {id === 'arcticIce' && <polygon points="14,27 22,13 30,27" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />}
      {id === 'rainforest' && <circle cx="22" cy="16" r="7" fill="#15803D" />}
      {id === 'meadow' && (
        <>
          <circle cx="17" cy="24" r="2.5" fill="#F43F5E" />
          <circle cx="27" cy="22" r="2.5" fill="#FACC15" />
        </>
      )}
    </svg>
  );
};

const AnimalDietIcon: React.FC<{ id: AnimalDietId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'bambooDiet':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Bamboo">
          <rect x="19" y="8" width="6" height="28" rx="2" fill="#22C55E" stroke="#231F20" strokeWidth="2.4" />
          <line x1="18" y1="18" x2="26" y2="18" stroke="#14532D" strokeWidth="2.2" />
          <line x1="18" y1="27" x2="26" y2="27" stroke="#14532D" strokeWidth="2.2" />
          <path d="M25 14 Q34 10 34 18 Q29 19 25 16 Z" fill="#4ADE80" stroke="#231F20" strokeWidth="1.8" />
        </svg>
      );
    case 'fishDiet':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Fish">
          <ellipse cx="20" cy="22" rx="12" ry="8" fill="#38BDF8" stroke="#231F20" strokeWidth="2.6" />
          <polygon points="30,22 39,14 39,30" fill="#0284C7" stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="14" cy="20" r="1.8" fill="#231F20" />
        </svg>
      );
    case 'berriesDiet':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Berries">
          <circle cx="16" cy="26" r="6" fill="#EC4899" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="28" cy="26" r="6" fill="#EC4899" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="22" cy="18" r="6" fill="#BE185D" stroke="#231F20" strokeWidth="2.4" />
        </svg>
      );
    case 'leavesDiet':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Leaves">
          <path d="M11 33 C11 16 22 9 35 10 C34 24 25 34 11 33 Z" fill="#84CC16" stroke="#231F20" strokeWidth="2.6" />
          <path d="M10 35 Q20 24 30 15" fill="none" stroke="#365314" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'steakDiet':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Feast">
          <ellipse cx="22" cy="23" rx="14" ry="10" fill="#DC2626" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="17" cy="22" r="3.5" fill="#FFFBEB" stroke="#231F20" strokeWidth="1.8" />
        </svg>
      );
  }
};

const AnimalTraitIcon: React.FC<{ id: AnimalTraitId; size: number }> = ({ id, size }) => {
  switch (id) {
    case 'fastRunner':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Swift">
          <polygon points="25,6 12,24 21,24 18,38 33,19 24,19" fill="#F97316" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
    case 'swimmer':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Swimmer">
          <path d="M7 18 Q14 12 22 18 Q30 24 37 18" fill="none" stroke="#0284C7" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M7 28 Q14 22 22 28 Q30 34 37 28" fill="none" stroke="#38BDF8" strokeWidth="3.6" strokeLinecap="round" />
        </svg>
      );
    case 'climber':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Climber">
          <polygon points="22,7 36,35 8,35" fill="#4ADE80" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
          <polyline points="17,22 22,16 27,22" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nocturnal':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Nocturnal">
          <path d="M29 10 A13 13 0 1 0 34 30 A10 10 0 1 1 29 10 Z" fill="#A855F7" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
    case 'packLeader':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" aria-label="Leader">
          <polygon points="8,32 11,15 18,22 22,11 26,22 33,15 36,32" fill="#FACC15" stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
  }
};

export const MoreWorldCellGraphic: React.FC<{
  row: RowId;
  value: CellValue;
  size?: number;
}> = ({ row, value, size = 38 }) => {
  switch (row) {
    case 'ringBand':
      return <RingBandIcon id={value as RingBandId} size={size} />;
    case 'ringGem':
      return <RingGemIcon id={value as RingGemId} size={size} />;
    case 'ringMotif':
      return <RingMotifIcon id={value as RingMotifId} size={size} />;
    case 'ringBox':
      return <RingBoxIcon id={value as RingBoxId} size={size} />;
    case 'dish':
      return <DishIcon id={value as DishId} size={size} />;
    case 'cuisine':
      return <CuisineIcon id={value as CuisineId} size={size} />;
    case 'flavor':
      return <FlavorIcon id={value as FlavorId} size={size} />;
    case 'sideDish':
      return <SideDishIcon id={value as SideDishId} size={size} />;
    case 'cakeFlavor':
      return <CakeFlavorIcon id={value as CakeFlavorId} size={size} />;
    case 'frosting':
      return <FrostingIcon id={value as FrostingId} size={size} />;
    case 'cakeTopper':
      return <CakeTopperIcon id={value as CakeTopperId} size={size} />;
    case 'cakeShape':
      return <CakeShapeIcon id={value as CakeShapeId} size={size} />;
    case 'kioskStick':
      return <KioskStickIcon id={value as KioskStickId} size={size} />;
    case 'kioskDrink':
      return <KioskDrinkIcon id={value as KioskDrinkId} size={size} />;
    case 'kioskZone':
      return <KioskZoneIcon id={value as KioskZoneId} size={size} />;
    case 'companyLogo':
      return <CompanyLogoIcon id={value as CompanyLogoId} size={size} />;
    case 'industry':
      return <IndustryIcon id={value as IndustryId} size={size} />;
    case 'hqCity':
      return <HqCityIcon id={value as HqCityId} size={size} />;
    case 'companyPerk':
      return <CompanyPerkIcon id={value as CompanyPerkId} size={size} />;
    case 'wildAnimal':
      return <WildAnimalIcon id={value as WildAnimalId} size={size} />;
    case 'habitat':
      return <HabitatIcon id={value as HabitatId} size={size} />;
    case 'animalDiet':
      return <AnimalDietIcon id={value as AnimalDietId} size={size} />;
    case 'animalTrait':
      return <AnimalTraitIcon id={value as AnimalTraitId} size={size} />;
    default:
      return null;
  }
};

// ============================================================================
// 6 LIVE-UPDATING COLUMN PORTRAITS
// ============================================================================

export const LiveRingPortrait: React.FC<{
  ringBand?: RingBandId | null;
  ringGem?: RingGemId | null;
  ringMotif?: RingMotifId | null;
  ringBox?: RingBoxId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ ringBand, ringGem, ringBox, isCelebrating = false, colIndex }) => {
  const bandFill = ringBand ? RING_BAND_META[ringBand].fill : '#E2E8F0';
  const gemFill = ringGem ? RING_GEM_META[ringGem].fill : '#F1F5F9';
  const boxFill = ringBox ? RING_BOX_META[ringBox].fill : '#A855F7';
  const boxLining = ringBox ? RING_BOX_META[ringBox].lining : '#F3E8FF';

  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 100}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <rect x="6" y="6" width="80" height="80" rx="14" fill="#FAF5FF" stroke="#86198F" strokeWidth="2.8" />
        {/* Open Velvet Box */}
        <rect x="18" y="48" width="56" height="28" rx="7" fill={boxFill} stroke="#231F20" strokeWidth="2.6" />
        <rect x="23" y="53" width="46" height="16" rx="4" fill={boxLining} />
        {/* Ring Band */}
        <circle cx="46" cy="48" r="16" fill="none" stroke="#231F20" strokeWidth="9" />
        <circle cx="46" cy="48" r="16" fill="none" stroke={bandFill} strokeWidth="5" />
        {/* Crown Gem */}
        <polygon points="37,22 55,22 60,30 46,38 32,30" fill={gemFill} stroke="#231F20" strokeWidth="2.4" strokeLinejoin="round" />
        {ringGem && (
          <path d="M70 16 L72 20 L76 22 L72 24 L70 28 L68 24 L64 22 L68 20 Z" fill="#FACC15" />
        )}
      </svg>
    </div>
  );
};

export const LiveFoodPortrait: React.FC<{
  dish?: DishId | null;
  cuisine?: CuisineId | null;
  flavor?: FlavorId | null;
  sideDish?: SideDishId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ dish, cuisine, sideDish, isCelebrating = false, colIndex }) => {
  const accent = dish ? DISH_META[dish].accent : '#EA580C';
  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 100}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <rect x="6" y="6" width="80" height="80" rx="14" fill="#FFF7ED" stroke="#C2410C" strokeWidth="2.8" />
        {/* Serving Tray */}
        <rect x="13" y="56" width="66" height="18" rx="6" fill="#D97706" stroke="#231F20" strokeWidth="2.6" />
        <ellipse cx="46" cy="54" rx="26" ry="12" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.6" />
        {/* Dish icon in center */}
        {dish ? (
          <g transform="translate(24, 18)">
            <DishIcon id={dish} size={44} />
          </g>
        ) : (
          <circle cx="46" cy="40" r="14" fill={accent} opacity="0.22" stroke="#231F20" strokeDasharray="4 3" strokeWidth="2" />
        )}
        {cuisine && (
          <g transform="translate(56, 10)">
            <rect width="24" height="16" rx="5" fill={CUISINE_META[cuisine].textHex} stroke="#231F20" strokeWidth="1.8" />
            <text x="12" y="11.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900" fontFamily="Fredoka, sans-serif">
              {CUISINE_META[cuisine].badge}
            </text>
          </g>
        )}
        {sideDish && (
          <g transform="translate(10, 10)">
            <SideDishIcon id={sideDish} size={24} />
          </g>
        )}
      </svg>
    </div>
  );
};

export const LiveCakePortrait: React.FC<{
  cakeFlavor?: CakeFlavorId | null;
  frosting?: FrostingId | null;
  cakeTopper?: CakeTopperId | null;
  cakeShape?: CakeShapeId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ cakeFlavor, frosting, cakeTopper, cakeShape, isCelebrating = false, colIndex }) => {
  const sponge = cakeFlavor ? CAKE_FLAVOR_META[cakeFlavor].sponge : '#FDE68A';
  const icing = cakeFlavor ? CAKE_FLAVOR_META[cakeFlavor].icing : '#FFFBEB';
  const isTwoTier = cakeShape === 'twoTier';

  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 100}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <rect x="6" y="6" width="80" height="80" rx="14" fill="#FFF1F2" stroke="#BE185D" strokeWidth="2.8" />
        {/* Cake Stand */}
        <rect x="18" y="68" width="56" height="6" rx="3" fill="#CBD5E1" stroke="#231F20" strokeWidth="2.2" />
        <rect x="41" y="74" width="10" height="7" fill="#94A3B8" stroke="#231F20" strokeWidth="2" />
        {/* Main Cake Body */}
        <rect x="20" y="42" width="52" height="26" rx="6" fill={sponge} stroke="#231F20" strokeWidth="2.6" />
        {/* Frosting Drip */}
        <path
          d="M20 46 Q28 53 36 46 Q46 54 56 46 Q64 53 72 46 V42 H20 Z"
          fill={frosting === 'chocoDrip' ? '#78350F' : icing}
          stroke="#231F20"
          strokeWidth="2"
        />
        {isTwoTier && (
          <rect x="30" y="25" width="32" height="17" rx="5" fill={sponge} stroke="#231F20" strokeWidth="2.4" />
        )}
        {cakeTopper && (
          <g transform={`translate(33, ${isTwoTier ? 5 : 18})`}>
            <CakeTopperIcon id={cakeTopper} size={26} />
          </g>
        )}
      </svg>
    </div>
  );
};

export const LiveKioskPortrait: React.FC<{
  kioskCanopy?: ColorId | null;
  kioskStick?: KioskStickId | null;
  kioskDrink?: KioskDrinkId | null;
  kioskZone?: KioskZoneId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ kioskCanopy, kioskStick, kioskDrink, isCelebrating = false, colIndex }) => {
  const canopy = kioskCanopy ? COLOR_META[kioskCanopy].fill : '#F97316';
  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 100}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <rect x="6" y="6" width="80" height="80" rx="14" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.8" />
        {/* Kiosk Awning */}
        <polygon points="14,16 78,16 82,31 10,31" fill={canopy} stroke="#231F20" strokeWidth="2.6" strokeLinejoin="round" />
        <rect x="26" y="16" width="12" height="15" fill="#FFFFFF" opacity="0.7" />
        <rect x="54" y="16" width="12" height="15" fill="#FFFFFF" opacity="0.7" />
        {/* Counter */}
        <rect x="16" y="54" width="60" height="24" rx="4" fill="#D97706" stroke="#231F20" strokeWidth="2.6" />
        <rect x="13" y="51" width="66" height="6" rx="2" fill="#FEF3C7" stroke="#231F20" strokeWidth="2.2" />
        {/* Stick Treat & Drink */}
        {kioskStick && (
          <g transform="translate(18, 28)">
            <KioskStickIcon id={kioskStick} size={28} />
          </g>
        )}
        {kioskDrink && (
          <g transform="translate(48, 27)">
            <KioskDrinkIcon id={kioskDrink} size={28} />
          </g>
        )}
      </svg>
    </div>
  );
};

export const LiveCompanyPortrait: React.FC<{
  companyLogo?: CompanyLogoId | null;
  industry?: IndustryId | null;
  hqCity?: HqCityId | null;
  companyPerk?: CompanyPerkId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ companyLogo, industry, hqCity, isCelebrating = false, colIndex }) => {
  const accent = companyLogo ? COMPANY_LOGO_META[companyLogo].textHex : '#334155';
  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 100}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <rect x="6" y="6" width="80" height="80" rx="14" fill="#F1F5F9" stroke="#1E3A8A" strokeWidth="2.8" />
        {/* Corporate Tower */}
        <rect x="24" y="20" width="44" height="58" rx="4" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.6" />
        <rect x="24" y="20" width="44" height="10" rx="2" fill={accent} stroke="#231F20" strokeWidth="2.2" />
        {companyLogo ? (
          <g transform="translate(29, 34)">
            <CompanyLogoIcon id={companyLogo} size={34} />
          </g>
        ) : (
          <>
            <rect x="31" y="36" width="9" height="9" fill="#CBD5E1" />
            <rect x="52" y="36" width="9" height="9" fill="#CBD5E1" />
            <rect x="31" y="50" width="9" height="9" fill="#CBD5E1" />
            <rect x="52" y="50" width="9" height="9" fill="#CBD5E1" />
          </>
        )}
        {hqCity && (
          <g transform="translate(52, 8)">
            <rect width="28" height="16" rx="5" fill={HQ_CITY_META[hqCity].textHex} stroke="#231F20" strokeWidth="1.8" />
            <text x="14" y="11.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900" fontFamily="Fredoka, sans-serif">
              {HQ_CITY_META[hqCity].code}
            </text>
          </g>
        )}
        {industry && (
          <g transform="translate(8, 54)">
            <IndustryIcon id={industry} size={24} />
          </g>
        )}
      </svg>
    </div>
  );
};

export const LiveAnimalPortrait: React.FC<{
  wildAnimal?: WildAnimalId | null;
  habitat?: HabitatId | null;
  animalDiet?: AnimalDietId | null;
  animalTrait?: AnimalTraitId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ wildAnimal, habitat, animalDiet, isCelebrating = false, colIndex }) => {
  const sky = habitat ? HABITAT_META[habitat].bg : '#ECFDF5';
  const ground = habitat ? HABITAT_META[habitat].ground : '#86EFAC';

  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 100}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <rect x="6" y="6" width="80" height="80" rx="16" fill={sky} stroke="#15803D" strokeWidth="2.8" />
        <path d="M8 62 Q46 50 84 62 V78 C84 82 80 84 74 84 H18 C12 84 8 82 8 78 Z" fill={ground} />
        {wildAnimal ? (
          <g transform="translate(21, 18)">
            <WildAnimalIcon id={wildAnimal} size={50} />
          </g>
        ) : (
          <circle cx="46" cy="44" r="16" fill="#FFFFFF" opacity="0.7" stroke="#231F20" strokeDasharray="4 3" strokeWidth="2" />
        )}
        {animalDiet && (
          <g transform="translate(56, 54)">
            <AnimalDietIcon id={animalDiet} size={24} />
          </g>
        )}
      </svg>
    </div>
  );
};
