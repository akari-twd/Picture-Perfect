import React, { useMemo } from 'react';
import { Play } from 'lucide-react';
import { LiveRocketPortrait } from './GameIcons';
import {
  LiveDrawerPortrait,
  LivePetPortrait,
  LivePortalPortrait,
} from './ExtendedWorldIcons';
import { TOTAL_LEVELS } from '../data/puzzles';
import { PoliceBadge } from '../games/who-is-it/components/PoliceBadge';
import { SuspectAvatar } from '../games/who-is-it/components/SuspectAvatar';
import {
  CAMPAIGN_SUMMARIES,
  getCampaignCase,
  TOTAL_CAMPAIGN_LEVELS,
} from '../games/who-is-it/game/generator';
import { CaseProgress } from '../games/who-is-it/game/types';
import { PlayerProgress } from '../types/game';

interface GameHubProps {
  onSelectPicturePerfect: () => void;
  onSelectWhoIsIt: () => void;
}

const PICTURE_PERFECT_STORAGE_KEY = 'picture_perfect_progress_v3';
const POLICE_CHIEF_PROGRESS_KEY = 'police_chief_progress_v2';
const POLICE_CHIEF_LEVEL_KEY = 'police_chief_level_v2';

function readPicturePerfectStats(): { solved: number; currentLevel: number } {
  try {
    const raw = localStorage.getItem(PICTURE_PERFECT_STORAGE_KEY);
    if (!raw) return { solved: 0, currentLevel: 1 };
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const solved = Object.keys(parsed.completedLevels ?? {}).length;
    const currentLevel =
      typeof parsed.currentLevelId === 'number' && parsed.currentLevelId >= 1
        ? parsed.currentLevelId
        : 1;
    return { solved, currentLevel };
  } catch {
    return { solved: 0, currentLevel: 1 };
  }
}

function readPoliceChiefStats(): { solved: number; currentCase: number } {
  try {
    const rawProgress = localStorage.getItem(POLICE_CHIEF_PROGRESS_KEY);
    const parsed = rawProgress
      ? (JSON.parse(rawProgress) as Record<string, CaseProgress>)
      : {};
    const solved = CAMPAIGN_SUMMARIES.filter((c) => parsed[c.id]?.solved).length;
    const rawLevel = Number(localStorage.getItem(POLICE_CHIEF_LEVEL_KEY));
    const currentCase =
      Number.isInteger(rawLevel) &&
      rawLevel >= 1 &&
      rawLevel <= TOTAL_CAMPAIGN_LEVELS
        ? rawLevel
        : 1;
    return { solved, currentCase };
  } catch {
    return { solved: 0, currentCase: 1 };
  }
}

export const GameHub: React.FC<GameHubProps> = ({
  onSelectPicturePerfect,
  onSelectWhoIsIt,
}) => {
  const ppStats = useMemo(() => readPicturePerfectStats(), []);
  const pcStats = useMemo(() => readPoliceChiefStats(), []);
  const previewSuspects = useMemo(
    () => getCampaignCase(1).suspects.slice(0, 3),
    []
  );

  return (
    <div className="min-h-[100dvh] bg-[#EEF3F7] text-[#1D222B] flex flex-col justify-center px-4 pt-[calc(2rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-6 sm:pt-[calc(3rem+env(safe-area-inset-top))] sm:pb-[calc(3rem+env(safe-area-inset-bottom))]">
      <div className="w-full max-w-[1040px] mx-auto">
        {/* Clean Editorial Header */}
        <header className="text-center max-w-[640px] mx-auto mb-8 sm:mb-10">
          <h1 className="font-display font-bold text-[34px] sm:text-[46px] leading-[1.08] tracking-tight text-[#1E242B] text-balance">
            Logic Puzzle Collection
          </h1>
          <p className="mt-2.5 text-[15px] sm:text-[16.5px] font-bold text-[#526576] leading-relaxed">
            Choose a game to play. Each game saves its own progress separately.
          </p>
        </header>

        {/* Two Separate Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Game 1: Picture Perfect */}
          <article className="flex flex-col rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_7px_0_rgba(35,31,32,0.14)] overflow-hidden">
            {/* Illustrated Multi-World Preview Stage */}
            <div className="sky-wallpaper px-4 py-6 sm:py-7 border-b-[2.5px] border-[#231F20]/15 flex items-center justify-center gap-2.5 sm:gap-3 overflow-hidden">
              <img
                src="/assets/aistudio/image_fbf08c34.png"
                alt="Picture Perfect logo"
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-2xl bg-white p-1 border-2 border-[#231F20]/20 shadow-sm shrink-0"
              />
              <LiveRocketPortrait
                color="red"
                astronaut="maya"
                destination="rosalia"
                colIndex={0}
              />
              <LiveDrawerPortrait
                desk="oak"
                drawerItem="keys"
                deskGadget="lamp"
                noteColor="yellow"
                colIndex={1}
              />
              <div className="hidden sm:block">
                <LivePetPortrait
                  petAnimal="dog"
                  costume="pirate"
                  accessory="scarf"
                  treat="bone"
                  colIndex={2}
                />
              </div>
              <div className="hidden lg:block">
                <LivePortalPortrait
                  portalGlow="purple"
                  realm="skyisles"
                  rune="sunRune"
                  guardian="dragon"
                  colIndex={3}
                />
              </div>
            </div>

            <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <h2 className="font-display font-bold text-[26px] sm:text-[30px] leading-tight text-[#231F20]">
                  Picture Perfect
                </h2>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[13px] font-extrabold text-[#5A6F80] tabular-nums">
                  <span>{TOTAL_LEVELS} levels</span>
                  <span aria-hidden="true">·</span>
                  <span>16 worlds</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0D6E6E]">
                    {ppStats.solved}/{TOTAL_LEVELS} solved
                  </span>
                </div>
                <p className="mt-3.5 text-[14.5px] font-bold text-[#4C5F70] leading-relaxed">
                  Visual logic-grid deduction across Ring Designs, World Food,
                  Cake Designs, Market Kiosks, Companies, Wild Animals, Rockets,
                  Desk Drawers, Portals, Life Profiles &amp; more.
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onSelectPicturePerfect}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#D94A4A] hover:bg-[#C63B3B] text-white font-display font-bold text-[17px] border-[3px] border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 active:shadow-[0_2px_0_#231F20] transition-all whitespace-nowrap"
                >
                  <Play className="w-5 h-5 fill-white shrink-0" />
                  {ppStats.solved > 0
                    ? `Continue Level ${ppStats.currentLevel}`
                    : 'Play Picture Perfect'}
                </button>
              </div>
            </div>
          </article>

          {/* Game 2: Police Chief: Murder Grid */}
          <article className="who-is-it-root flex flex-col rounded-3xl bg-white border-[3px] border-[#1D222B] shadow-[0_7px_0_rgba(24,27,32,0.14)] overflow-hidden">
            {/* Illustrated Detective Floorplan & Polaroid Preview Stage */}
            <div className="relative px-4 py-6 sm:py-7 border-b-[2.5px] border-[#1D222B]/15 bg-[#DCE3EC] flex items-center justify-center overflow-hidden">
              {/* Split miniature floorplan backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-0 grid grid-cols-2 opacity-85"
              >
                <div className="floor-wood-warm border-r-[3px] border-[#1D222B]/55" />
                <div className="floor-tile-kitchen" />
              </div>

              {/* Foreground badge + suspect Polaroids */}
              <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-4">
                <PoliceBadge className="w-16 h-16 sm:w-[74px] sm:h-[74px] shrink-0 drop-shadow-sm" />
                <div className="flex items-center -space-x-2">
                  {previewSuspects.map((suspect, idx) => (
                    <div
                      key={suspect.id}
                      className={`w-[58px] sm:w-[64px] bg-white p-1 pb-2.5 rounded-[7px] border-2 border-[#1D222B] polaroid-shadow ${
                        idx === 0
                          ? '-rotate-6'
                          : idx === 1
                            ? 'rotate-2 -translate-y-1 z-10'
                            : 'rotate-6'
                      }`}
                    >
                      <div className="w-full aspect-square rounded-[4px] overflow-hidden border border-[#1D222B]/25">
                        <SuspectAvatar appearance={suspect.avatar} />
                      </div>
                      <p className="mt-1 text-[9px] font-extrabold text-center text-[#1D222B] truncate leading-none">
                        {suspect.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <h2 className="font-display font-extrabold text-[26px] sm:text-[30px] leading-tight text-[#14233C]">
                  Police Chief: Murder Grid
                </h2>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[13px] font-bold text-[#526275] tabular-nums">
                  <span>{TOTAL_CAMPAIGN_LEVELS} cases + Random</span>
                  <span aria-hidden="true">·</span>
                  <span>5–10 suspects</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#1D4480]">
                    {pcStats.solved}/{TOTAL_CAMPAIGN_LEVELS} solved
                  </span>
                </div>
                <p className="mt-3.5 text-[14.5px] font-semibold text-[#475569] leading-relaxed">
                  Detective floorplan mysteries across villas, pools, gardens,
                  resorts, hotels, and cruises. Place every suspect by their
                  clue to catch who was alone with the victim.
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onSelectWhoIsIt}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#1D4480] hover:bg-[#163668] text-white font-display font-bold text-[17px] border-[3px] border-[#111827] shadow-[0_4px_0_#111827] active:translate-y-0.5 active:shadow-[0_2px_0_#111827] transition-all whitespace-nowrap"
                >
                  <Play className="w-5 h-5 fill-white shrink-0" />
                  {pcStats.solved > 0
                    ? `Continue Case ${pcStats.currentCase}`
                    : 'Play Police Chief'}
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
