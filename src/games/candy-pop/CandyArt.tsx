import React, { useId } from 'react';
import { CandyColor, CandySpecial } from './types';

interface CandySpriteProps {
  color: CandyColor;
  special?: CandySpecial;
  className?: string;
}

/**
 * Hand-crafted tactile cartoon SVG candies with bold #231F20 outlines,
 * distinctive silhouettes per color (color-blind friendly), and crisp special overlays.
 */
export const CandySprite: React.FC<CandySpriteProps> = ({
  color,
  special = 'none',
  className = 'w-full h-full',
}) => {
  const uid = useId().replace(/:/g, '');
  const cbGradId = `cb-grad-${uid}`;
  const clipId = `candy-clip-${uid}`;
  const gradId = `candy-grad-${uid}`;

  if (special === 'color-bomb') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <defs>
          <radialGradient id={cbGradId} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#8B5A3C" />
            <stop offset="55%" stopColor="#4E2A16" />
            <stop offset="100%" stopColor="#2B1408" />
          </radialGradient>
        </defs>
        {/* Subtle rainbow ring */}
        <circle
          cx="32"
          cy="32"
          r="26"
          fill="none"
          stroke="#FACC15"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          opacity="0.9"
        />
        {/* Chocolate truffle core */}
        <circle cx="32" cy="32" r="22.5" fill={`url(#${cbGradId})`} stroke="#231F20" strokeWidth="3" />
        {/* Specular highlight */}
        <ellipse
          cx="24"
          cy="22"
          rx="6.5"
          ry="3.6"
          transform="rotate(-28 24 22)"
          fill="#FFFFFF"
          opacity="0.28"
        />
        {/* Vibrant rainbow sugar sprinkles */}
        <rect x="20" y="18" width="7" height="3.2" rx="1.6" transform="rotate(-22 23 19)" fill="#FB7185" stroke="#231F20" strokeWidth="1" />
        <rect x="36" y="17" width="7" height="3.2" rx="1.6" transform="rotate(28 39 18)" fill="#FACC15" stroke="#231F20" strokeWidth="1" />
        <rect x="16" y="31" width="7" height="3.2" rx="1.6" transform="rotate(15 19 32)" fill="#38BDF8" stroke="#231F20" strokeWidth="1" />
        <rect x="29" y="29" width="7.5" height="3.4" rx="1.7" transform="rotate(-35 32 30)" fill="#4ADE80" stroke="#231F20" strokeWidth="1" />
        <rect x="41" y="31" width="7" height="3.2" rx="1.6" transform="rotate(-18 44 32)" fill="#C084FC" stroke="#231F20" strokeWidth="1" />
        <rect x="22" y="42" width="7" height="3.2" rx="1.6" transform="rotate(32 25 43)" fill="#FB923C" stroke="#231F20" strokeWidth="1" />
        <rect x="35" y="42" width="7" height="3.2" rx="1.6" transform="rotate(-24 38 43)" fill="#F43F5E" stroke="#231F20" strokeWidth="1" />
        <circle cx="31" cy="21" r="2.2" fill="#FEF08A" />
        <circle cx="44" cy="25" r="2" fill="#67E8F9" />
        <circle cx="29" cy="40" r="2" fill="#F9A8D4" />
      </svg>
    );
  }

  const renderShape = () => {
    switch (color) {
      case 'red':
        // Ruby Heart Candy
        return (
          <path d="M32 53 C28 50 11 39 11 25 C11 16.5 17.5 11 24.5 11 C28.6 11 31 13.4 32 16 C33 13.4 35.4 11 39.5 11 C46.5 11 53 16.5 53 25 C53 39 36 50 32 53 Z" />
        );
      case 'orange':
        // Sunny Citrus Oval Lozenge
        return (
          <rect x="11" y="16" width="42" height="32" rx="16" transform="rotate(-16 32 32)" />
        );
      case 'yellow':
        // Golden Lemon Star
        return (
          <path d="M32 9 L38.6 22.3 L53.3 24.4 L42.6 34.8 L45.2 49.4 L32 42.5 L18.8 49.4 L21.4 34.8 L10.7 24.4 L25.4 22.3 Z" />
        );
      case 'green':
        // Emerald Mint Cushion Square
        return <rect x="12" y="12" width="40" height="40" rx="12" />;
      case 'blue':
        // Sapphire Berry Glossy Orb
        return <circle cx="32" cy="32" r="21.5" />;
      case 'purple':
        // Plum Faceted Diamond Gumdrop
        return (
          <path d="M32 9 L53 32 L32 55 L11 32 Z" strokeLinejoin="round" />
        );
    }
  };

  const palette: Record<CandyColor, { main: string; light: string; dark: string }> = {
    red: { main: '#F43F5E', light: '#FDA4AF', dark: '#BE123C' },
    orange: { main: '#FB923C', light: '#FDE68A', dark: '#C2410C' },
    yellow: { main: '#FACC15', light: '#FEF9C3', dark: '#CA8A04' },
    green: { main: '#22C55E', light: '#BBF7D0', dark: '#15803D' },
    blue: { main: '#3B82F6', light: '#BAE6FD', dark: '#1D4ED8' },
    purple: { main: '#A855F7', light: '#E9D5FF', dark: '#7E22CE' },
  };

  const pal = palette[color];

  if (special === 'fish') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="18%" y1="12%" x2="84%" y2="88%">
            <stop offset="0%" stopColor={pal.light} />
            <stop offset="45%" stopColor={pal.main} />
            <stop offset="100%" stopColor={pal.dark} />
          </linearGradient>
        </defs>
        {/* Dorsal & bottom fins */}
        <path
          d="M27 18 C31 9 40 9 41 19 Z"
          fill={pal.light}
          stroke="#231F20"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M29 45 C32 53 39 53 40 44 Z"
          fill={pal.dark}
          stroke="#231F20"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Swept tail fin */}
        <path
          d="M21 32 L8 19 C6 25 6 39 8 45 L21 32 Z"
          fill={`url(#${gradId})`}
          stroke="#231F20"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Plump gummy fish body */}
        <path
          d="M17 32 C20 17 44 15 55 29 C57 31.5 57 33.5 55 35 C44 49 20 47 17 32 Z"
          fill={`url(#${gradId})`}
          stroke="#231F20"
          strokeWidth="3.1"
          strokeLinejoin="round"
        />
        {/* Glossy sugar highlight & scale curves */}
        <ellipse
          cx="35"
          cy="24.5"
          rx="8"
          ry="3.2"
          transform="rotate(-8 35 24.5)"
          fill="#FFFFFF"
          opacity="0.62"
        />
        <path
          d="M27 29 C30 31.5 30 34.5 27 37 M34 29.5 C37 32 37 35 34 37.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Cute eye & smile */}
        <circle cx="45.5" cy="29.5" r="3.6" fill="#FFFFFF" stroke="#231F20" strokeWidth="1.6" />
        <circle cx="46.4" cy="29.5" r="1.7" fill="#231F20" />
        <path
          d="M48 36.5 Q51.5 36.5 53.5 34.5"
          fill="none"
          stroke="#231F20"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <clipPath id={clipId}>{renderShape()}</clipPath>
        <linearGradient id={gradId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor={pal.light} />
          <stop offset="38%" stopColor={pal.main} />
          <stop offset="100%" stopColor={pal.dark} />
        </linearGradient>
      </defs>

      {/* Crinkled wrapper ears behind Wrapped Bomb candy */}
      {special === 'wrapped' && (
        <g>
          <path
            d="M4 18 L15 26 L15 38 L4 46 L7 32 Z"
            fill={pal.light}
            stroke="#231F20"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M60 18 L49 26 L49 38 L60 46 L57 32 Z"
            fill={pal.light}
            stroke="#231F20"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect
            x="9"
            y="9"
            width="46"
            height="46"
            rx="14"
            fill={pal.light}
            fillOpacity="0.4"
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Main candy fill */}
      <g fill={`url(#${gradId})`} stroke="#231F20" strokeWidth="3.2" strokeLinejoin="round">
        {renderShape()}
      </g>

      {/* Striped overlays clipped cleanly inside the candy silhouette */}
      {special === 'striped-h' && (
        <g clipPath={`url(#${clipId})`} opacity="0.92">
          <rect x="4" y="16" width="56" height="6.5" fill="#FFFFFF" />
          <rect x="4" y="29" width="56" height="6.5" fill="#FFFFFF" />
          <rect x="4" y="42" width="56" height="6.5" fill="#FFFFFF" />
        </g>
      )}

      {special === 'striped-v' && (
        <g clipPath={`url(#${clipId})`} opacity="0.92">
          <rect x="16" y="4" width="6.5" height="56" fill="#FFFFFF" />
          <rect x="29" y="4" width="6.5" height="56" fill="#FFFFFF" />
          <rect x="42" y="4" width="6.5" height="56" fill="#FFFFFF" />
        </g>
      )}

      {/* Re-stroke crisp outline on top of stripes so borders stay razor-sharp */}
      {(special === 'striped-h' || special === 'striped-v') && (
        <g fill="none" stroke="#231F20" strokeWidth="3.2" strokeLinejoin="round">
          {renderShape()}
        </g>
      )}

      {/* Crisp glossy candy highlight */}
      {special === 'none' && (
        <>
          <ellipse
            cx="24"
            cy="22"
            rx="6.2"
            ry="3.4"
            transform="rotate(-26 24 22)"
            fill="#FFFFFF"
            opacity="0.62"
          />
          <circle cx="20" cy="28" r="1.9" fill="#FFFFFF" opacity="0.52" />
        </>
      )}

      {/* Direction arrow glints for striped candies */}
      {special === 'striped-h' && (
        <g fill="#231F20">
          <polygon points="7,32 13,27.5 13,36.5" fill="#FFFFFF" stroke="#231F20" strokeWidth="1.4" />
          <polygon points="57,32 51,27.5 51,36.5" fill="#FFFFFF" stroke="#231F20" strokeWidth="1.4" />
        </g>
      )}

      {special === 'striped-v' && (
        <g fill="#231F20">
          <polygon points="32,7 27.5,13 36.5,13" fill="#FFFFFF" stroke="#231F20" strokeWidth="1.4" />
          <polygon points="32,57 27.5,51 36.5,51" fill="#FFFFFF" stroke="#231F20" strokeWidth="1.4" />
        </g>
      )}

      {/* Wrapped starburst badge */}
      {special === 'wrapped' && (
        <path
          d="M32 22 L34.6 29.4 L42 32 L34.6 34.6 L32 42 L29.4 34.6 L22 32 L29.4 29.4 Z"
          fill="#FFFFFF"
          stroke="#231F20"
          strokeWidth="1.6"
        />
      )}
    </svg>
  );
};

export const FrostingTileIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
    <rect x="4" y="4" width="28" height="28" rx="7" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.6" />
    <path d="M9 12 L15 9 M20 26 L27 21" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="24" cy="12" r="2.2" fill="#FFFFFF" />
  </svg>
);

export const LollipopHammerIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
    <line x1="11" y1="25" x2="21" y2="15" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
    <circle cx="23" cy="13" r="9" fill="#F43F5E" stroke="#231F20" strokeWidth="2.4" />
    <path d="M18 11 C20 7 26 7 27 12 C28 16 22 18 20 15" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);
