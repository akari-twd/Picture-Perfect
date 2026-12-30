import React from 'react';
import { CandyColor, CandySpecial } from './types';

interface CandySpriteProps {
  color: CandyColor;
  special?: CandySpecial;
  className?: string;
}

const PALETTE: Record<
  CandyColor,
  { main: string; light: string; mid: string; dark: string; wrap: string; wrapEdge: string }
> = {
  red: {
    main: '#EE1C25',
    light: '#FF8A8E',
    mid: '#E61E2A',
    dark: '#990C17',
    wrap: '#F45059',
    wrapEdge: '#B91C22',
  },
  orange: {
    main: '#F97316',
    light: '#FFD27A',
    mid: '#F47A14',
    dark: '#B44305',
    wrap: '#FB9B3D',
    wrapEdge: '#C2540C',
  },
  yellow: {
    main: '#FACC15',
    light: '#FFF7A3',
    mid: '#F5C408',
    dark: '#B57900',
    wrap: '#FDE047',
    wrapEdge: '#CA8A04',
  },
  green: {
    main: '#24B418',
    light: '#A3F06C',
    mid: '#22AE17',
    dark: '#0B6B09',
    wrap: '#67D144',
    wrapEdge: '#1E7F18',
  },
  blue: {
    main: '#1D84F5',
    light: '#8AD6FF',
    mid: '#1B7CEF',
    dark: '#0841A3',
    wrap: '#6BB8FF',
    wrapEdge: '#1462BD',
  },
  purple: {
    main: '#A826EE',
    light: '#EAA8FF',
    mid: '#9C1FE4',
    dark: '#5C0B96',
    wrap: '#C97BF5',
    wrapEdge: '#7A17B5',
  },
};

/**
 * Exact iconic glossy candy silhouettes matching the user's references:
 *   - red:    Curved diagonal Jelly Bean
 *   - orange: Vertical rounded Oval Lozenge with recessed inner oval
 *   - yellow: Pointed glossy Teardrop Lemon Drop
 *   - green:  Puffed soft Pillow Square
 *   - blue:   Glossy Round Lollipop Sphere with equatorial ridge
 *   - purple: 6-Petal Flower Cluster Gumdrop
 */
function shapeMarkup(color: CandyColor): string {
  switch (color) {
    case 'red':
      // Diagonal Jelly Bean
      return `<path d="M16 11 C22 7 28 11 31 18 C34 25 39 29 45 33 C51 37 54 45 48 51 C42 56 32 53 25 46 C18 39 11 29 11 20 C11 16 13 13 16 11 Z"/>`;
    case 'orange':
      // Vertical Oval Lozenge
      return `<rect x="16" y="10" width="32" height="44" rx="16"/>`;
    case 'yellow':
      // Teardrop Lemon Drop
      return `<path d="M32 8 C35 12 49 27 49 38 C49 48 41.5 55 32 55 C22.5 55 15 48 15 38 C15 27 29 12 32 8 Z"/>`;
    case 'green':
      // Puffed Pillow Square
      return `<path d="M14 14 Q32 10 50 14 Q54 32 50 50 Q32 54 14 50 Q10 32 14 14 Z"/>`;
    case 'blue':
      // Round Lollipop Sphere
      return `<circle cx="32" cy="32" r="21.5"/>`;
    case 'purple':
      // 6-Petal Flower Cluster Gumdrop
      return `<path d="M32 9 C36 9 39 11.2 40.5 14.3 C44 13.7 48.2 15.6 50.2 19 C52.2 22.4 51.6 26.8 49.4 29.4 C51.6 32 52.2 36.4 50.2 39.8 C48.2 43.2 44 45.1 40.5 44.5 C39 47.6 36 50 32 50 C28 50 25 47.6 23.5 44.5 C20 45.1 15.8 43.2 13.8 39.8 C11.8 36.4 12.4 32 14.6 29.4 C12.4 26.8 11.8 22.4 13.8 19 C15.8 15.6 20 13.7 23.5 14.3 C25 11.2 28 9 32 9 Z"/>`;
  }
}

function innerDetailMarkup(color: CandyColor): string {
  switch (color) {
    case 'red':
      // Curved glossy jellybean shine
      return `<path d="M19 15 C22 14 25 18 27 24 C29 30 34 35 41 39" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.45"/>
              <ellipse cx="20" cy="20" rx="3.2" ry="6" transform="rotate(-24 20 20)" fill="#FFFFFF" opacity="0.62"/>`;
    case 'orange':
      // Recessed inner oval lozenge ring
      return `<rect x="23" y="18" width="18" height="28" rx="9" fill="#FFFFFF" fill-opacity="0.16" stroke="#B44305" stroke-width="2" stroke-opacity="0.42"/>
              <ellipse cx="24.5" cy="23" rx="3.4" ry="7.2" fill="#FFFFFF" opacity="0.58"/>`;
    case 'yellow':
      // Inner teardrop highlight & sheen
      return `<ellipse cx="25.5" cy="34" rx="4.2" ry="8.5" transform="rotate(14 25.5 34)" fill="#FFFFFF" opacity="0.68"/>
              <path d="M32 14 C35 19 43 29 43 38 C43 44 38 49 32 49 C26 49 21 44 21 38" fill="none" stroke="#CA8A04" stroke-width="1.6" opacity="0.32"/>`;
    case 'green':
      // Soft pillow shine & corner depth
      return `<path d="M18 19 Q32 16 46 19" fill="none" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round" opacity="0.52"/>
              <ellipse cx="22" cy="25" rx="3.4" ry="5.5" fill="#FFFFFF" opacity="0.42"/>`;
    case 'blue':
      // Classic equatorial lollipop seam ring + glossy dome highlight
      return `<ellipse cx="32" cy="33" rx="21.5" ry="6.2" fill="none" stroke="#8AD6FF" stroke-width="2.4" opacity="0.58"/>
              <ellipse cx="24" cy="21" rx="7.2" ry="4.1" transform="rotate(-28 24 21)" fill="#FFFFFF" opacity="0.72"/>
              <circle cx="19" cy="27" r="2.1" fill="#FFFFFF" opacity="0.48"/>`;
    case 'purple':
      // 6 plump flower bumps + central dome
      return `<circle cx="32" cy="29.5" r="5.6" fill="#EAA8FF" fill-opacity="0.42"/>
              <circle cx="32" cy="18.5" r="4.6" fill="#EAA8FF" fill-opacity="0.34"/>
              <circle cx="41.5" cy="24" r="4.3" fill="#EAA8FF" fill-opacity="0.28"/>
              <circle cx="22.5" cy="24" r="4.6" fill="#FFFFFF" fill-opacity="0.42"/>
              <circle cx="22.5" cy="35" r="4.2" fill="#5C0B96" fill-opacity="0.24"/>
              <circle cx="41.5" cy="35" r="4.2" fill="#5C0B96" fill-opacity="0.24"/>
              <circle cx="32" cy="40.5" r="4.4" fill="#5C0B96" fill-opacity="0.24"/>
              <ellipse cx="25" cy="18" rx="3.4" ry="2.2" transform="rotate(-24 25 18)" fill="#FFFFFF" opacity="0.7"/>`;
  }
}

function buildCandySvgMarkup(color: CandyColor, special: CandySpecial): string {
  if (special === 'color-bomb') {
    // Rich dark chocolate truffle sphere dotted with vibrant rainbow sugar beads
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <defs>
        <radialGradient id="cb" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stop-color="#6E3B21"/>
          <stop offset="48%" stop-color="#3B1D0D"/>
          <stop offset="100%" stop-color="#1E0C04"/>
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="24" fill="url(#cb)" stroke="#1E0F09" stroke-width="2.2"/>
      <ellipse cx="23" cy="20" rx="8" ry="4" transform="rotate(-28 23 20)" fill="#FFFFFF" opacity="0.16"/>
      <circle cx="19" cy="22" r="3.4" fill="#FB7185"/>
      <circle cx="30" cy="14" r="3.3" fill="#FACC15"/>
      <circle cx="42" cy="18" r="3.2" fill="#4ADE80"/>
      <circle cx="49" cy="29" r="3.2" fill="#38BDF8"/>
      <circle cx="46" cy="42" r="3.3" fill="#F43F5E"/>
      <circle cx="35" cy="49" r="3.2" fill="#FACC15"/>
      <circle cx="22" cy="46" r="3.2" fill="#C084FC"/>
      <circle cx="14" cy="35" r="3.3" fill="#38BDF8"/>
      <circle cx="28" cy="27" r="3.5" fill="#4ADE80"/>
      <circle cx="39" cy="30" r="3.4" fill="#FB923C"/>
      <circle cx="31" cy="38" r="3.4" fill="#E879F9"/>
      <circle cx="21" cy="34" r="2.8" fill="#FEF08A"/>
      <circle cx="40" cy="40" r="2.8" fill="#67E8F9"/>
      <circle cx="35" cy="21" r="2.6" fill="#FFFFFF"/>
      <circle cx="28" cy="26" r="1.1" fill="#FFFFFF" opacity="0.8"/>
      <circle cx="38" cy="29" r="1.1" fill="#FFFFFF" opacity="0.8"/>
      <circle cx="18" cy="21" r="1.1" fill="#FFFFFF" opacity="0.8"/>
    </svg>`;
  }

  if (special === 'coconut-wheel') {
    // Pink Coconut Wheel with glossy scalloped rim and black licorice spiral center
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <defs>
        <radialGradient id="cw" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#FFD1E8"/>
          <stop offset="52%" stop-color="#F472B6"/>
          <stop offset="100%" stop-color="#BE185D"/>
        </radialGradient>
        <radialGradient id="cwl" cx="40%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#4B5563"/>
          <stop offset="48%" stop-color="#1F2937"/>
          <stop offset="100%" stop-color="#09090B"/>
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="24" fill="url(#cw)" stroke="#831843" stroke-width="2.2"/>
      <circle cx="32" cy="32" r="19.5" fill="none" stroke="#FFF1F7" stroke-width="2.8" stroke-dasharray="6 4.2" opacity="0.9"/>
      <circle cx="32" cy="32" r="12.5" fill="url(#cwl)" stroke="#09090B" stroke-width="1.6"/>
      <path d="M32 32 m-1.5 0 a1.5 1.5 0 1 0 3 0 a3.5 3.5 0 1 0 -7 0 a6 6 0 1 0 12 0 a8.5 8.5 0 1 0 -17 0" fill="none" stroke="#6B7280" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
      <ellipse cx="22" cy="18" rx="7" ry="3.2" transform="rotate(-28 22 18)" fill="#FFFFFF" opacity="0.58"/>
      <circle cx="17" cy="24" r="1.8" fill="#FFFFFF" opacity="0.55"/>
    </svg>`;
  }

  const pal = PALETTE[color];

  if (special === 'fish') {
    // Classic glossy diagonally tilted striped Swedish gummy fish (head bottom-left, forked tail top-right)
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <defs>
        <linearGradient id="fg" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stop-color="${pal.light}"/>
          <stop offset="42%" stop-color="${pal.main}"/>
          <stop offset="100%" stop-color="${pal.dark}"/>
        </linearGradient>
        <clipPath id="fc">
          <path d="M12 52 C8 43 18 28 31 20 C36 17 40 16 44 17 L50 8 L58 18 L48 25 C49 30 46 37 39 43 C30 51 17 55 12 52 Z"/>
        </clipPath>
      </defs>
      <path d="M12 52 C8 43 18 28 31 20 C36 17 40 16 44 17 L50 8 L58 18 L48 25 C49 30 46 37 39 43 C30 51 17 55 12 52 Z"
            fill="url(#fg)" stroke="#231F20" stroke-width="2.1" stroke-linejoin="round"/>
      <g clip-path="url(#fc)" opacity="0.93">
        <rect x="8" y="39" width="22" height="6" transform="rotate(42 19 42)" fill="#FFFFFF"/>
        <rect x="17" y="29" width="26" height="6.2" transform="rotate(42 30 32)" fill="#FFFFFF"/>
        <rect x="28" y="19" width="26" height="6" transform="rotate(42 41 22)" fill="#FFFFFF"/>
        <rect x="40" y="9" width="22" height="5.5" transform="rotate(42 51 12)" fill="#FFFFFF"/>
      </g>
      <path d="M12 52 C8 43 18 28 31 20 C36 17 40 16 44 17 L50 8 L58 18 L48 25 C49 30 46 37 39 43 C30 51 17 55 12 52 Z"
            fill="none" stroke="${pal.dark}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M17 40 C22 31 32 23 41 20" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.58"/>
      <circle cx="21" cy="41.5" r="3" fill="#FFFFFF" stroke="${pal.dark}" stroke-width="1.1"/>
      <circle cx="20.4" cy="42" r="1.4" fill="#231F20"/>
    </svg>`;
  }

  const shape = shapeMarkup(color);
  const innerDetail = innerDetailMarkup(color);

  // Scalloped translucent cellophane wrapper behind Wrapped Bomb candy (exact look from image_1db0ac26.png!)
  const wrappedBack =
    special === 'wrapped'
      ? `<g>
          <path d="M4 13 L8 16 L4 20 L8 24 L4 28 L8 32 L4 36 L8 40 L4 44 L8 48 L4 51 L13 51 L13 13 Z"
                fill="${pal.wrap}" stroke="${pal.wrapEdge}" stroke-width="1.4" stroke-linejoin="round" opacity="0.88"/>
          <path d="M60 13 L56 16 L60 20 L56 24 L60 28 L56 32 L60 36 L56 40 L60 44 L56 48 L60 51 L51 51 L51 13 Z"
                fill="${pal.wrap}" stroke="${pal.wrapEdge}" stroke-width="1.4" stroke-linejoin="round" opacity="0.88"/>
          <rect x="11" y="10" width="42" height="44" rx="7" fill="${pal.light}" fill-opacity="0.46" stroke="${pal.wrapEdge}" stroke-width="1.8"/>
          <path d="M12 16 H52 M12 48 H52" stroke="#FFFFFF" stroke-width="1.5" opacity="0.55"/>
        </g>`
      : '';

  // Translucent glossy film glint across the front of wrapped candies
  const wrappedFront =
    special === 'wrapped'
      ? `<path d="M14 14 L29 14 L14 34 Z" fill="#FFFFFF" opacity="0.28"/>
         <rect x="11" y="10" width="42" height="44" rx="7" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity="0.6"/>`
      : '';

  // Bold white glossy candy stripes clipped strictly to the candy shape
  const stripes =
    special === 'striped-h'
      ? `<g clip-path="url(#cp)" opacity="0.94">
          <rect x="4" y="14" width="56" height="6.2" fill="#FFFFFF"/>
          <rect x="4" y="25" width="56" height="6.5" fill="#FFFFFF"/>
          <rect x="4" y="36.5" width="56" height="6.2" fill="#FFFFFF"/>
          <rect x="4" y="47.5" width="56" height="5.5" fill="#FFFFFF"/>
        </g>`
      : special === 'striped-v'
      ? `<g clip-path="url(#cp)" opacity="0.94">
          <rect x="14" y="4" width="6.2" height="56" fill="#FFFFFF"/>
          <rect x="25" y="4" width="6.5" height="56" fill="#FFFFFF"/>
          <rect x="36.5" y="4" width="6.2" height="56" fill="#FFFFFF"/>
          <rect x="47.5" y="4" width="5.5" height="56" fill="#FFFFFF"/>
        </g>`
      : '';

  const clipDef =
    special === 'striped-h' || special === 'striped-v' ? `<clipPath id="cp">${shape}</clipPath>` : '';

  const innerScale = special === 'wrapped' ? `transform="translate(32 32) scale(0.76) translate(-32 -32)"` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <defs>
      ${clipDef}
      <radialGradient id="cg" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stop-color="${pal.light}"/>
        <stop offset="40%" stop-color="${pal.main}"/>
        <stop offset="100%" stop-color="${pal.dark}"/>
      </radialGradient>
    </defs>
    ${wrappedBack}
    <g ${innerScale}>
      <g fill="url(#cg)" stroke="${pal.dark}" stroke-width="1.8" stroke-linejoin="round">${shape}</g>
      ${stripes}
      ${special === 'none' || special === 'wrapped' ? innerDetail : ''}
      ${special === 'striped-h' || special === 'striped-v' ? `<g fill="none" stroke="${pal.dark}" stroke-width="1.8" stroke-linejoin="round">${shape}</g>` : ''}
    </g>
    ${wrappedFront}
  </svg>`;
}

// Pre-encoded static data-URI cache so all 64 tiles share GPU-cached bitmap textures
const SPRITE_URI_CACHE = new Map<string, string>();

function getCandySpriteUri(color: CandyColor, special: CandySpecial): string {
  const key = special === 'color-bomb' ? 'color-bomb' : `${color}:${special}`;
  let uri = SPRITE_URI_CACHE.get(key);
  if (!uri) {
    const svg = buildCandySvgMarkup(color, special);
    uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    SPRITE_URI_CACHE.set(key, uri);
  }
  return uri;
}

const LICORICE_CAGE_URI = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect x="2.5" y="2.5" width="59" height="59" rx="10" fill="none" stroke="#18181B" stroke-width="5"/>
    <line x1="5" y1="5" x2="59" y2="59" stroke="#18181B" stroke-width="5.2" stroke-linecap="round"/>
    <line x1="59" y1="5" x2="5" y2="59" stroke="#18181B" stroke-width="5.2" stroke-linecap="round"/>
    <line x1="5" y1="5" x2="59" y2="59" stroke="#52525B" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
    <line x1="59" y1="5" x2="5" y2="59" stroke="#52525B" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
    <circle cx="32" cy="32" r="6" fill="#27272A" stroke="#09090B" stroke-width="2"/>
    <circle cx="30" cy="30" r="1.6" fill="#A1A1AA" opacity="0.7"/>
  </svg>`
)}`;

/**
 * High-FPS memoized candy sprite backed by cached SVG data-URIs.
 */
export const CandySprite: React.FC<CandySpriteProps> = React.memo(
  ({ color, special = 'none', className = 'w-full h-full' }) => (
    <img
      src={getCandySpriteUri(color, special)}
      alt=""
      aria-hidden="true"
      draggable={false}
      decoding="async"
      className={`${className} select-none pointer-events-none object-contain`}
    />
  )
);

CandySprite.displayName = 'CandySprite';

export const LicoriceCageOverlay: React.FC<{ className?: string }> = React.memo(
  ({ className = 'absolute inset-0 w-full h-full pointer-events-none z-10' }) => (
    <img
      src={LICORICE_CAGE_URI}
      alt=""
      aria-hidden="true"
      draggable={false}
      decoding="async"
      className={className}
    />
  )
);

LicoriceCageOverlay.displayName = 'LicoriceCageOverlay';

export const FrostingTileIcon: React.FC<{ className?: string }> = React.memo(
  ({ className = 'w-6 h-6' }) => (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect x="4" y="4" width="28" height="28" rx="6" fill="#7DD3FC" stroke="#0369A1" strokeWidth="2.4" />
      <rect x="8" y="8" width="20" height="20" rx="4" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.9" />
      <path d="M9 14 L15 9 M21 26 L26 21" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
);

FrostingTileIcon.displayName = 'FrostingTileIcon';

export const LollipopHammerIcon: React.FC<{ className?: string }> = React.memo(
  ({ className = 'w-6 h-6' }) => (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <line x1="11" y1="25" x2="21" y2="15" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
      <circle cx="23" cy="13" r="9" fill="#F43F5E" stroke="#231F20" strokeWidth="2.4" />
      <path d="M18 11 C20 7 26 7 27 12 C28 16 22 18 20 15" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
);

LollipopHammerIcon.displayName = 'LollipopHammerIcon';
