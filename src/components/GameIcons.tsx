import React from 'react';
import { AstronautId, CellValue, ColorId, DestinationId, DurationId, RowId } from '../types/game';

export const COLOR_META: Record<
  ColorId,
  { name: string; fill: string; shade: string; textHex: string; badgeBg: string }
> = {
  white: {
    name: 'White',
    fill: '#FFFFFF',
    shade: '#DCE4EB',
    textHex: '#4B5563',
    badgeBg: '#F1F5F9',
  },
  red: {
    name: 'Red',
    fill: '#D12C2C',
    shade: '#9E1B1B',
    textHex: '#C52222',
    badgeBg: '#FEE2E2',
  },
  blue: {
    name: 'Blue',
    fill: '#3B82F6',
    shade: '#1D5FD4',
    textHex: '#2563EB',
    badgeBg: '#DBEAFE',
  },
  purple: {
    name: 'Purple',
    fill: '#B685F7',
    shade: '#8B55DC',
    textHex: '#7C3AED',
    badgeBg: '#EDE9FE',
  },
  yellow: {
    name: 'Yellow',
    fill: '#FACC15',
    shade: '#CA9A04',
    textHex: '#B45309',
    badgeBg: '#FEF9C3',
  },
  green: {
    name: 'Green',
    fill: '#34B368',
    shade: '#1F8549',
    textHex: '#15803D',
    badgeBg: '#DCFCE7',
  },
};

export const ASTRONAUT_META: Record<
  AstronautId,
  { name: string; trait: string; textHex: string }
> = {
  maya: { name: 'Maya', trait: 'glasses, brown bun', textHex: '#8C5214' },
  sophia: { name: 'Sophia', trait: 'dark bob', textHex: '#5C6F1A' },
  chloe: { name: 'Chloe', trait: 'blonde', textHex: '#B47608' },
  emma: { name: 'Emma', trait: 'blonde', textHex: '#B47608' },
  leo: { name: 'Leo', trait: 'red hair', textHex: '#C2410C' },
  noah: { name: 'Noah', trait: 'blue headband', textHex: '#1D4ED8' },
  zara: { name: 'Zara', trait: 'pink headset', textHex: '#BE185D' },
};

export const DESTINATION_META: Record<
  DestinationId,
  { name: string; descriptor: string; textHex: string; bgTint: string }
> = {
  vera: {
    name: 'Vera',
    descriptor: 'lush green world',
    textHex: '#1E824C',
    bgTint: '#8CD7F7',
  },
  cindral: {
    name: 'Cindral',
    descriptor: 'blue ice giant',
    textHex: '#2570B8',
    bgTint: '#599CE8',
  },
  rosalia: {
    name: 'Rosalia',
    descriptor: 'pink crater planet',
    textHex: '#C23886',
    bgTint: '#F8A8D8',
  },
  pyros: {
    name: 'Pyros',
    descriptor: 'iron oxide planet',
    textHex: '#C0392B',
    bgTint: '#E97754',
  },
  solis: {
    name: 'Solis',
    descriptor: 'golden ringed planet',
    textHex: '#B9770E',
    bgTint: '#F7D275',
  },
};

export const DURATION_META: Record<DurationId, { label: string; days: number }> = {
  '1d': { label: '1d', days: 1 },
  '2d': { label: '2d', days: 2 },
  '3d': { label: '3d', days: 3 },
  '4d': { label: '4d', days: 4 },
  '5d': { label: '5d', days: 5 },
  '6d': { label: '6d', days: 6 },
  '9d': { label: '9d', days: 9 },
  '12d': { label: '12d', days: 12 },
};

export function getItemLabel(row: RowId, value: CellValue): string {
  if (row === 'color') return COLOR_META[value as ColorId].name;
  if (row === 'astronaut') return ASTRONAUT_META[value as AstronautId].name;
  if (row === 'destination') return DESTINATION_META[value as DestinationId].name;
  return DURATION_META[value as DurationId].label;
}

/** Crisp thick-outlined Color Circle matching the screenshot */
export const ColorDiscIcon: React.FC<{ id: ColorId; size?: number; className?: string }> = ({
  id,
  size = 38,
  className = '',
}) => {
  const c = COLOR_META[id];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      className={className}
      aria-label={c.name}
    >
      <circle cx="22" cy="22" r="18" fill={c.fill} stroke="#231F20" strokeWidth="3.2" />
      <path
        d="M12 16 A12 12 0 0 1 25 9.5"
        fill="none"
        stroke={id === 'white' ? '#E2E8F0' : 'rgba(255,255,255,0.45)'}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
};

/** Crisp thick-outlined Cartoon Astronaut Face Icons */
export const AstronautFaceIcon: React.FC<{
  id: AstronautId;
  size?: number;
  className?: string;
}> = ({ id, size = 40, className = '' }) => {
  switch (id) {
    case 'maya':
      // Brown bun + big cheerful yellow glasses (like Rocket A in the screenshot!)
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Maya">
          {/* Top-right bun */}
          <circle cx="34" cy="11" r="7" fill="#6D4126" stroke="#231F20" strokeWidth="2.8" />
          {/* Hair back */}
          <path
            d="M10 25 C10 13 38 13 38 25 C38 34 32 39 24 39 C16 39 10 34 10 25 Z"
            fill="#6D4126"
            stroke="#231F20"
            strokeWidth="2.8"
          />
          {/* Face */}
          <ellipse cx="24" cy="27" rx="13" ry="11.5" fill="#FDE4CE" stroke="#231F20" strokeWidth="2.6" />
          {/* Bangs */}
          <path d="M12 22 C16 15 24 15 30 19 C33 17 35 19 36 22 C31 19 23 18 12 22 Z" fill="#6D4126" stroke="#231F20" strokeWidth="2.2" />
          {/* Round yellow glasses */}
          <circle cx="18.5" cy="26.5" r="5.3" fill="#FFFDF5" stroke="#EAB308" strokeWidth="2.8" />
          <circle cx="29.5" cy="26.5" r="5.3" fill="#FFFDF5" stroke="#EAB308" strokeWidth="2.8" />
          <line x1="23.8" y1="26.5" x2="24.2" y2="26.5" stroke="#EAB308" strokeWidth="2.8" />
          {/* Eyes */}
          <circle cx="18.5" cy="26.5" r="2" fill="#231F20" />
          <circle cx="29.5" cy="26.5" r="2" fill="#231F20" />
          {/* Smile */}
          <path d="M21 33 Q24 35.5 27 33" fill="none" stroke="#231F20" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'sophia':
      // Classic dark bob hair + bright smile (like Sophia in the screenshot!)
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Sophia">
          {/* Dark bob hair */}
          <path
            d="M9 28 C9 12 39 12 39 28 L39 34 C35 37 13 37 9 34 Z"
            fill="#2B2D38"
            stroke="#231F20"
            strokeWidth="2.8"
          />
          {/* Face */}
          <ellipse cx="24" cy="27.5" rx="11.5" ry="10.5" fill="#FFE6D4" stroke="#231F20" strokeWidth="2.5" />
          {/* Straight bangs */}
          <path d="M13 22 C16 16 32 16 35 22 L31 20 L27 22 L24 19.5 L20 22 L16 20 Z" fill="#2B2D38" stroke="#231F20" strokeWidth="2" />
          {/* Eyes & blush */}
          <circle cx="19.5" cy="26.5" r="2" fill="#231F20" />
          <circle cx="28.5" cy="26.5" r="2" fill="#231F20" />
          <circle cx="15.8" cy="29.5" r="2" fill="#F9A8D4" opacity="0.7" />
          <circle cx="32.2" cy="29.5" r="2" fill="#F9A8D4" opacity="0.7" />
          {/* Cheerful smile */}
          <path d="M20.5 31.5 Q24 35.2 27.5 31.5" fill="#FFFFFF" stroke="#231F20" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'chloe':
      // Blonde hair with pigtails (1st of blonde duo!)
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Chloe">
          {/* Blonde pigtails */}
          <circle cx="10" cy="22" r="6" fill="#F6C945" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="38" cy="22" r="6" fill="#F6C945" stroke="#231F20" strokeWidth="2.6" />
          {/* Hair top */}
          <path
            d="M11 26 C11 11 37 11 37 26 C37 35 31 39 24 39 C17 39 11 35 11 26 Z"
            fill="#F6C945"
            stroke="#231F20"
            strokeWidth="2.8"
          />
          {/* Face */}
          <ellipse cx="24" cy="27.5" rx="11.8" ry="10.5" fill="#FDE5D1" stroke="#231F20" strokeWidth="2.5" />
          {/* Swept blonde bangs */}
          <path d="M12.5 23 C17 15 30 15 35.5 23 C29 19.5 21 20 12.5 23 Z" fill="#F6C945" stroke="#231F20" strokeWidth="2.2" />
          {/* Eyes */}
          <circle cx="19.5" cy="27" r="2" fill="#231F20" />
          <circle cx="28.5" cy="27" r="2" fill="#231F20" />
          {/* Smile */}
          <path d="M21 32 Q24 34.8 27 32" fill="none" stroke="#231F20" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'emma':
      // Blonde wavy hair + teal star clip (2nd of blonde duo!)
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Emma">
          {/* Blonde wavy silhouette */}
          <path
            d="M9 28 C8 13 40 13 39 28 C40 34 36 38 32 37 C28 39 20 39 16 37 C12 38 8 34 9 28 Z"
            fill="#FCE068"
            stroke="#231F20"
            strokeWidth="2.8"
          />
          {/* Face */}
          <ellipse cx="24" cy="27.5" rx="11.5" ry="10.3" fill="#FDE3CC" stroke="#231F20" strokeWidth="2.5" />
          {/* Side part bangs */}
          <path d="M13 23 C16 15 31 15 35 22 C28 19 20 22 13 23 Z" fill="#FCE068" stroke="#231F20" strokeWidth="2.2" />
          {/* Teal hair clip */}
          <rect x="29" y="16" width="6.5" height="3.5" rx="1.6" transform="rotate(20 32 17.5)" fill="#14B8A6" stroke="#231F20" strokeWidth="1.8" />
          {/* Eyes */}
          <circle cx="19.5" cy="27" r="2" fill="#231F20" />
          <circle cx="28.5" cy="27" r="2" fill="#231F20" />
          {/* Smile */}
          <path d="M20.5 32 Q24 35 27.5 32" fill="none" stroke="#231F20" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'leo':
      // Spiky ginger hair + friendly grin
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Leo">
          {/* Ears */}
          <circle cx="12" cy="27" r="3.5" fill="#FCD9BC" stroke="#231F20" strokeWidth="2.4" />
          <circle cx="36" cy="27" r="3.5" fill="#FCD9BC" stroke="#231F20" strokeWidth="2.4" />
          {/* Face */}
          <ellipse cx="24" cy="27.5" rx="12" ry="11" fill="#FCD9BC" stroke="#231F20" strokeWidth="2.6" />
          {/* Spiky orange hair */}
          <path
            d="M11 23 C11 14 16 10 21 12 L24 7 L28 12 C34 10 37 15 37 23 C32 18 16 18 11 23 Z"
            fill="#EA580C"
            stroke="#231F20"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Eyes */}
          <circle cx="19.5" cy="26.5" r="2.1" fill="#231F20" />
          <circle cx="28.5" cy="26.5" r="2.1" fill="#231F20" />
          {/* Freckles */}
          <circle cx="15.5" cy="29.5" r="0.9" fill="#C2410C" />
          <circle cx="17.5" cy="30.3" r="0.9" fill="#C2410C" />
          <circle cx="32.5" cy="29.5" r="0.9" fill="#C2410C" />
          <circle cx="30.5" cy="30.3" r="0.9" fill="#C2410C" />
          {/* Grin */}
          <path d="M20 32.5 Q24 35.8 28 32.5" fill="none" stroke="#231F20" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'noah':
      // Dark curly hair + sporty blue space headband
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Noah">
          {/* Curly puff hair */}
          <circle cx="15" cy="16" r="6" fill="#2C2420" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="24" cy="13" r="6.5" fill="#2C2420" stroke="#231F20" strokeWidth="2.6" />
          <circle cx="33" cy="16" r="6" fill="#2C2420" stroke="#231F20" strokeWidth="2.6" />
          {/* Face */}
          <ellipse cx="24" cy="28" rx="12" ry="11" fill="#C68B59" stroke="#231F20" strokeWidth="2.6" />
          {/* Blue headband */}
          <path d="M12.5 22 Q24 18 35.5 22 L35 25 Q24 21 13 25 Z" fill="#3B82F6" stroke="#231F20" strokeWidth="2.2" />
          {/* Eyes */}
          <circle cx="19.5" cy="28" r="2.1" fill="#231F20" />
          <circle cx="28.5" cy="28" r="2.1" fill="#231F20" />
          {/* Smile */}
          <path d="M20 33.2 Q24 36.2 28 33.2" fill="#FFFFFF" stroke="#231F20" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'zara':
      // Sleek black hair + pink space comms headset
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Zara">
          {/* Headset band */}
          <path d="M10 26 A14 14 0 0 1 38 26" fill="none" stroke="#EC4899" strokeWidth="4" />
          <path d="M10 26 A14 14 0 0 1 38 26" fill="none" stroke="#231F20" strokeWidth="1.6" />
          {/* Face */}
          <ellipse cx="24" cy="27.5" rx="11.8" ry="10.8" fill="#E6B08A" stroke="#231F20" strokeWidth="2.6" />
          {/* Sleek bangs */}
          <path d="M12 24 C14 14 34 14 36 24 C30 19 18 19 12 24 Z" fill="#1F242D" stroke="#231F20" strokeWidth="2.4" />
          {/* Ear cups */}
          <rect x="8.5" y="23" width="5" height="9" rx="2.5" fill="#EC4899" stroke="#231F20" strokeWidth="2.2" />
          <rect x="34.5" y="23" width="5" height="9" rx="2.5" fill="#EC4899" stroke="#231F20" strokeWidth="2.2" />
          {/* Eyes */}
          <circle cx="19.5" cy="27" r="2" fill="#231F20" />
          <circle cx="28.5" cy="27" r="2" fill="#231F20" />
          {/* Smile */}
          <path d="M20.5 32.2 Q24 34.8 27.5 32.2" fill="none" stroke="#231F20" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
};

/** Crisp thick-outlined Planet Icons matching Vera, Cindral, Rosalia, Pyros, Solis */
export const PlanetIcon: React.FC<{ id: DestinationId; size?: number; className?: string }> = ({
  id,
  size = 40,
  className = '',
}) => {
  const uid = React.useId();
  const clipId = `clip-${id}-${uid}`;

  switch (id) {
    case 'vera':
      // Lush green continents on bright sky-blue ocean (Vera in screenshot!)
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Vera">
          <defs>
            <clipPath id={clipId}>
              <circle cx="24" cy="24" r="17" />
            </clipPath>
          </defs>
          <circle cx="24" cy="24" r="17" fill="#59B7F2" />
          <g clipPath={`url(#${clipId})`}>
            <path d="M11 16 C16 12 23 14 21 21 C19 25 14 27 10 24 Z" fill="#4DC976" />
            <path d="M26 11 C34 11 40 16 37 22 C33 25 28 23 27 18 Z" fill="#4DC976" />
            <path d="M22 29 C28 27 36 30 35 38 L20 39 Z" fill="#3AB564" />
            <ellipse cx="18" cy="14" rx="4" ry="2" fill="#FFFFFF" opacity="0.45" />
          </g>
          <circle cx="24" cy="24" r="17" fill="none" stroke="#231F20" strokeWidth="3.2" />
        </svg>
      );

    case 'cindral':
      // Striped blue gas/ice planet (Cindral in screenshot!)
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Cindral">
          <defs>
            <clipPath id={clipId}>
              <circle cx="24" cy="24" r="17" />
            </clipPath>
          </defs>
          <circle cx="24" cy="24" r="17" fill="#5EA2F2" />
          <g clipPath={`url(#${clipId})`}>
            <path d="M4 17 Q24 9 44 15 L44 21 Q24 15 4 23 Z" fill="#9BD0FF" />
            <path d="M4 26 Q24 19 44 25 L44 30 Q24 25 4 32 Z" fill="#2A6CD1" />
            <path d="M4 34 Q24 28 44 34 L44 40 L4 40 Z" fill="#84BEFA" />
          </g>
          <circle cx="24" cy="24" r="17" fill="none" stroke="#231F20" strokeWidth="3.2" />
        </svg>
      );

    case 'rosalia':
      // Pink cratered planet (pink planet in Rocket B of screenshot!)
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Rosalia">
          <defs>
            <clipPath id={clipId}>
              <circle cx="24" cy="24" r="17" />
            </clipPath>
          </defs>
          <circle cx="24" cy="24" r="17" fill="#F9B4E2" />
          <g clipPath={`url(#${clipId})`}>
            <path d="M8 31 Q24 40 42 29 L42 44 L6 44 Z" fill="#EE87CA" />
            <circle cx="18" cy="18" r="4.2" fill="#E877BF" />
            <circle cx="31" cy="26" r="5" fill="#E877BF" />
            <circle cx="15" cy="30" r="2.6" fill="#E877BF" />
            <circle cx="29" cy="14" r="2.2" fill="#FFFFFF" opacity="0.5" />
          </g>
          <circle cx="24" cy="24" r="17" fill="none" stroke="#231F20" strokeWidth="3.2" />
        </svg>
      );

    case 'pyros':
      // Rusty red iron-oxide Mars-like planet ("iron oxide planet"!)
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Pyros">
          <defs>
            <clipPath id={clipId}>
              <circle cx="24" cy="24" r="17" />
            </clipPath>
          </defs>
          <circle cx="24" cy="24" r="17" fill="#E86545" />
          <g clipPath={`url(#${clipId})`}>
            <path d="M6 27 Q22 22 42 30 L42 44 L6 44 Z" fill="#C44327" />
            <circle cx="17" cy="19" r="3.8" fill="#B5381F" />
            <circle cx="30" cy="17" r="2.8" fill="#F59A76" />
            <circle cx="27" cy="31" r="4.2" fill="#9E2D18" />
          </g>
          <circle cx="24" cy="24" r="17" fill="none" stroke="#231F20" strokeWidth="3.2" />
        </svg>
      );

    case 'solis':
      // Golden ringed Saturn-style planet
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-label="Solis">
          {/* Back ring */}
          <ellipse
            cx="24"
            cy="24"
            rx="21"
            ry="6.5"
            transform="rotate(-22 24 24)"
            fill="none"
            stroke="#231F20"
            strokeWidth="6.5"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="21"
            ry="6.5"
            transform="rotate(-22 24 24)"
            fill="none"
            stroke="#FDE047"
            strokeWidth="3.2"
          />
          {/* Planet body */}
          <circle cx="24" cy="24" r="13.5" fill="#F5B82E" stroke="#231F20" strokeWidth="3" />
          <path d="M13 21 Q24 18 35 21" fill="none" stroke="#D98A16" strokeWidth="2.5" />
          {/* Front ring arc */}
          <path
            d="M5.5 31.5 C12 33 35 24 42.5 16.5"
            fill="none"
            stroke="#231F20"
            strokeWidth="6.2"
            strokeLinecap="round"
          />
          <path
            d="M5.5 31.5 C12 33 35 24 42.5 16.5"
            fill="none"
            stroke="#FDE047"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

/** Crisp Duration Emblem */
export const DurationBadgeIcon: React.FC<{
  id: DurationId;
  size?: 'sm' | 'md';
  className?: string;
}> = ({ id, size = 'md', className = '' }) => {
  const { label } = DURATION_META[id];
  if (size === 'sm') {
    return (
      <span
        className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded-md bg-[#E0F2FE] border border-[#0369A1]/40 text-[#0C4A6E] font-extrabold text-[11px] tabular-nums leading-none ${className}`}
      >
        {label}
      </span>
    );
  }
  return (
    <div
      className={`inline-flex flex-col items-center justify-center w-11 h-11 rounded-xl bg-[#EAF6FF] border-2 border-[#231F20] shadow-[0_2px_0_#231F20] ${className}`}
    >
      <span className="font-display font-bold text-[15px] leading-none text-[#1E3A5F] tabular-nums">
        {label}
      </span>
    </div>
  );
};

/** Generic renderer for any cell item */
export const CellItemGraphic: React.FC<{
  row: RowId;
  value: CellValue;
  size?: number;
}> = ({ row, value, size = 38 }) => {
  if (row === 'color') return <ColorDiscIcon id={value as ColorId} size={size} />;
  if (row === 'astronaut') return <AstronautFaceIcon id={value as AstronautId} size={size + 2} />;
  if (row === 'destination') return <PlanetIcon id={value as DestinationId} size={size + 2} />;
  return <DurationBadgeIcon id={value as DurationId} size={size < 24 ? 'sm' : 'md'} />;
};

/** Golden Cartoon Padlock with countdown number (exact match to screenshot!) */
export const PadlockIcon: React.FC<{ count: number; className?: string }> = ({
  count,
  className = '',
}) => (
  <svg width="42" height="44" viewBox="0 0 44 46" className={className} aria-label={`Locked, ${count} left`}>
    {/* Shackle */}
    <path
      d="M14 21 V13 A8 8 0 0 1 30 13 V21"
      fill="none"
      stroke="#231F20"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    <path
      d="M14 21 V13 A8 8 0 0 1 30 13 V21"
      fill="none"
      stroke="#EAB308"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Lock body */}
    <rect
      x="8"
      y="19"
      width="28"
      height="22"
      rx="5"
      fill="#FACC15"
      stroke="#231F20"
      strokeWidth="3"
    />
    {/* Highlight strip */}
    <rect x="11.5" y="22" width="21" height="4" rx="2" fill="#FEF08A" opacity="0.65" />
    {/* Countdown number */}
    <text
      x="22"
      y="35.5"
      textAnchor="middle"
      fill="#231F20"
      fontSize="14"
      fontWeight="800"
      fontFamily="Fredoka, Nunito, sans-serif"
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      {count}
    </text>
  </svg>
);

/**
 * LIVE-UPDATING ROCKET HEADER PORTRAIT
 * Visually reflects the column's currently solved Color, Astronaut (peeking out of the cockpit window!),
 * Destination planet (as the circular backdrop!), and Duration badge!
 */
export const LiveRocketPortrait: React.FC<{
  color?: ColorId | null;
  astronaut?: AstronautId | null;
  destination?: DestinationId | null;
  isCelebrating?: boolean;
  colIndex: number;
}> = ({ color, astronaut, destination, isCelebrating = false, colIndex }) => {
  const uid = React.useId();
  const hullColor = color ? COLOR_META[color].fill : '#F3F6FA';
  const hullShade = color ? COLOR_META[color].shade : '#CBD5E1';
  const finColor = color ? COLOR_META[color].shade : '#94A3B8';
  const clipId = `rocket-bg-${colIndex}-${uid}`;
  const windowClipId = `rocket-win-${colIndex}-${uid}`;

  return (
    <div
      className={`relative w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] mx-auto select-none ${
        isCelebrating ? 'animate-rocket-celebrate' : ''
      }`}
      style={isCelebrating ? { animationDelay: `${colIndex * 110}ms` } : undefined}
    >
      <svg viewBox="0 0 92 92" className="w-full h-full overflow-visible">
        <defs>
          <clipPath id={clipId}>
            <circle cx="46" cy="46" r="38" />
          </clipPath>
          <clipPath id={windowClipId}>
            <ellipse cx="52" cy="46" rx="14.5" ry="11.5" />
          </clipPath>
        </defs>

        {/* Circular portrait background (fills with solved Planet!) */}
        <circle cx="46" cy="46" r="38" fill="#FFFFFF" />
        <g clipPath={`url(#${clipId})`}>
          {destination === 'vera' && (
            <>
              <rect x="6" y="6" width="80" height="80" fill="#59B7F2" />
              <path d="M12 22 C24 14 40 20 35 34 C30 44 16 48 8 40 Z" fill="#4DC976" />
              <path d="M52 12 C72 12 86 24 78 38 C70 46 58 40 55 28 Z" fill="#4DC976" />
              <path d="M40 58 C56 54 78 60 76 82 L36 84 Z" fill="#3AB564" />
            </>
          )}
          {destination === 'cindral' && (
            <>
              <rect x="6" y="6" width="80" height="80" fill="#5EA2F2" />
              <path d="M2 28 Q46 10 90 22 L90 36 Q46 24 2 42 Z" fill="#9BD0FF" />
              <path d="M2 52 Q46 36 90 48 L90 60 Q46 48 2 66 Z" fill="#2A6CD1" />
              <path d="M2 70 Q46 58 90 70 L90 88 L2 88 Z" fill="#84BEFA" />
            </>
          )}
          {destination === 'rosalia' && (
            <>
              <rect x="6" y="6" width="80" height="80" fill="#F9B4E2" />
              <path d="M6 62 Q46 78 86 58 L86 88 L6 88 Z" fill="#EE87CA" />
              <circle cx="28" cy="26" r="9" fill="#E877BF" />
              <circle cx="65" cy="36" r="10" fill="#E877BF" />
              <circle cx="24" cy="60" r="6" fill="#E877BF" />
            </>
          )}
          {destination === 'pyros' && (
            <>
              <rect x="6" y="6" width="80" height="80" fill="#E86545" />
              <path d="M6 56 Q44 46 86 60 L86 88 L6 88 Z" fill="#C44327" />
              <circle cx="30" cy="28" r="8" fill="#B5381F" />
              <circle cx="62" cy="24" r="6" fill="#F59A76" />
              <circle cx="58" cy="64" r="9" fill="#9E2D18" />
            </>
          )}
          {destination === 'solis' && (
            <>
              <rect x="6" y="6" width="80" height="80" fill="#F5B82E" />
              <path d="M4 34 Q46 24 88 34 L88 46 Q46 36 4 46 Z" fill="#FDE047" opacity="0.65" />
              <path d="M4 58 Q46 48 88 58 L88 74 Q46 64 4 74 Z" fill="#D98A16" opacity="0.55" />
            </>
          )}
        </g>

        {/* Portrait Outer Ring */}
        <circle
          cx="46"
          cy="46"
          r="38"
          fill="none"
          stroke={destination ? '#334155' : '#94A3B8'}
          strokeWidth="2.8"
        />

        {/* Cartoon Rocket (tilted horizontally-upward like the screenshot!) */}
        <g transform="translate(0, 4) rotate(-8 46 48)">
          {/* Exhaust flame */}
          <path
            d="M17 50 C9 46 5 52 3 56 C10 58 14 57 19 54 Z"
            fill="#FACC15"
            stroke="#231F20"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M15 51 C11 49 8 53 7 55 C11 56 14 55 16 53 Z"
            fill="#F97316"
          />

          {/* Top & Bottom Fins */}
          <path
            d="M27 38 L16 29 L36 33 Z"
            fill={finColor}
            stroke="#231F20"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M27 60 L16 69 L36 65 Z"
            fill={finColor}
            stroke="#231F20"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />

          {/* Thruster nozzle */}
          <rect
            x="16"
            y="43"
            width="8"
            height="12"
            rx="2"
            fill="#475569"
            stroke="#231F20"
            strokeWidth="2.6"
          />

          {/* Rocket Hull Body */}
          <path
            d="M22 39 C36 31 64 31 82 49 C64 67 36 67 22 59 Z"
            fill={hullColor}
            stroke="#231F20"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Subtle lower belly shading */}
          <path
            d="M24 55 C38 62 62 62 78 51 C63 63 37 64 23 58 Z"
            fill={hullShade}
            opacity="0.7"
          />

          {/* Cockpit Window Frame */}
          <ellipse
            cx="52"
            cy="49"
            rx="16.5"
            ry="12.5"
            fill="#94A3B8"
            stroke="#231F20"
            strokeWidth="2.8"
          />
          <ellipse
            cx="52"
            cy="49"
            rx="13.2"
            ry="9.5"
            fill={astronaut ? '#E0F2FE' : '#475569'}
            stroke="#231F20"
            strokeWidth="2.2"
          />

          {/* Astronaut peeking through the cockpit window! */}
          {astronaut ? (
            <g transform="translate(39, 36.5) scale(0.54)">
              <AstronautFaceIcon id={astronaut} size={48} />
            </g>
          ) : (
            /* Empty glass reflection */
            <path
              d="M44 45 A10 6 0 0 1 58 43"
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
        </g>
      </svg>
    </div>
  );
};

/** Small heart icon for HUD */
export const HeartIcon: React.FC<{ filled: boolean; size?: number }> = ({
  filled,
  size = 24,
}) => (
  <svg width={size} height={size} viewBox="0 0 28 26" aria-hidden="true">
    <path
      d="M14 23.5 C14 23.5 3 16.4 3 8.8 C3 4.8 6.1 2 9.7 2 C11.9 2 13.4 3.2 14 4.6 C14.6 3.2 16.1 2 18.3 2 C21.9 2 25 4.8 25 8.8 C25 16.4 14 23.5 14 23.5 Z"
      fill={filled ? '#D12C2C' : '#A8B2BC'}
      stroke="#231F20"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {filled && (
      <path
        d="M7.5 7.5 C7.5 6 8.8 5 10.2 5"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    )}
  </svg>
);

/** Golden Coin icon */
export const CoinIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
    <circle cx="14" cy="14" r="11.5" fill="#FACC15" stroke="#231F20" strokeWidth="2.2" />
    <circle cx="14" cy="14" r="7.5" fill="#EAB308" stroke="#CA8A04" strokeWidth="1.5" />
    <circle cx="14" cy="14" r="3.5" fill="#FEF08A" />
  </svg>
);

/** Cartoon Pink/Blue Eraser Icon (matching the screenshot's eraser power-up!) */
export const EraserIcon: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
    <g transform="rotate(-35 18 18)">
      <rect x="6" y="10" width="14" height="16" rx="3" fill="#F472B6" stroke="#231F20" strokeWidth="2.4" />
      <rect x="19" y="10" width="11" height="16" rx="2.5" fill="#60A5FA" stroke="#231F20" strokeWidth="2.4" />
      <line x1="19" y1="10" x2="19" y2="26" stroke="#231F20" strokeWidth="2.4" />
    </g>
  </svg>
);

/** Cartoon Lightbulb Hint Icon */
export const LightbulbIcon: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
    <path
      d="M18 5 C11.5 5 7.5 9.8 7.5 15.2 C7.5 18.8 9.6 21.6 12 23.8 C12.8 24.6 13.2 25.5 13.2 26.8 L22.8 26.8 C22.8 25.5 23.2 24.6 24 23.8 C26.4 21.6 28.5 18.8 28.5 15.2 C28.5 9.8 24.5 5 18 5 Z"
      fill="#FACC15"
      stroke="#231F20"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path d="M13 13 A6 6 0 0 1 18 9" fill="none" stroke="#FEF9C3" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="13" y="26.5" width="10" height="4.5" rx="1.8" fill="#94A3B8" stroke="#231F20" strokeWidth="2.2" />
    <path d="M15.5 31 L20.5 31 L19.5 33.2 L16.5 33.2 Z" fill="#64748B" stroke="#231F20" strokeWidth="1.8" />
  </svg>
);
