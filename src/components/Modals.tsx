import React, { useMemo, useState } from 'react';
import { X, Play, RotateCcw, Map, HelpCircle, Check, Sparkles, Flame } from 'lucide-react';
import { PlayerProgress, PuzzleLevel, ScenarioTheme } from '../types/game';
import { CoinIcon, HeartIcon, LiveRocketPortrait, PadlockIcon } from './GameIcons';
import {
  LiveDrawerPortrait,
  LivePetPortrait,
  LivePortalPortrait,
  LiveProfilePortrait,
} from './ExtendedWorldIcons';

export function isLevelUnlocked(
  levelId: number,
  completedLevels: PlayerProgress['completedLevels']
): boolean {
  if (levelId <= 1) return true;
  return Boolean(completedLevels[levelId - 1]) || Boolean(completedLevels[levelId]);
}

export function getHighestUnlockedLevelId(
  completedLevels: PlayerProgress['completedLevels'],
  totalLevels: number
): number {
  let highest = 1;
  for (let id = 1; id <= totalLevels; id++) {
    if (isLevelUnlocked(id, completedLevels)) {
      highest = id;
    }
  }
  return highest;
}

interface TitleScreenProps {
  levels: PuzzleLevel[];
  progress: PlayerProgress;
  onStartLevel: (levelId: number) => void;
  onOpenLevels: () => void;
  onOpenHowToPlay: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  levels,
  progress,
  onStartLevel,
  onOpenLevels,
  onOpenHowToPlay,
}) => {
  const completedCount = Object.keys(progress.completedLevels).length;
  const unlockedLevels = useMemo(
    () => levels.filter((l) => isLevelUnlocked(l.id, progress.completedLevels)),
    [levels, progress.completedLevels]
  );
  const highestUnlockedId = getHighestUnlockedLevelId(
    progress.completedLevels,
    levels.length
  );
  const resumeLevelId = isLevelUnlocked(
    progress.currentLevelId,
    progress.completedLevels
  )
    ? progress.currentLevelId
    : highestUnlockedId;
  const resumeLevel = levels.find((l) => l.id === resumeLevelId) ?? levels[0];

  return (
    <div className="min-h-screen sky-wallpaper flex flex-col items-center justify-center px-4 pt-[calc(2rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))]">
      <div className="w-full max-w-[820px] rounded-3xl bg-white/94 border-[3px] border-[#231F20] shadow-[0_8px_0_rgba(35,31,32,0.16)] p-6 sm:p-10 text-center">
        {/* Official App Logo */}
        <div className="flex flex-col items-center mb-4">
          <img
            src="/assets/aistudio/image_fbf08c34.png"
            alt="Picture Perfect"
            className="w-44 h-44 sm:w-52 sm:h-52 object-contain rounded-3xl drop-shadow-[0_6px_12px_rgba(35,31,32,0.16)] select-none"
          />
          <h1 className="sr-only">Picture Perfect</h1>
        </div>

        {/* Multi-World Live Showcase */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-4 mb-5 flex-wrap">
          <LiveRocketPortrait color="red" astronaut="maya" destination="rosalia" colIndex={0} />
          <LiveDrawerPortrait desk="oak" drawerItem="keys" deskGadget="lamp" noteColor="yellow" colIndex={1} />
          <LivePetPortrait petAnimal="dog" costume="pirate" accessory="scarf" treat="bone" colIndex={2} />
          <LivePortalPortrait portalGlow="purple" realm="skyisles" rune="sunRune" guardian="dragon" colIndex={3} />
          <LiveProfilePortrait profilePerson="ava" work="artist" environment="coast" activity="painting" achievement="trophy" colIndex={4} />
        </div>

        <p className="mt-2 text-[15px] sm:text-[17px] font-bold text-[#526878] max-w-[580px] mx-auto leading-relaxed">
          500 visual logic puzzles across 10 worlds — Space Rockets, Architects, Places, Desk Drawers, Pet Costumes, Portals, Life Profiles &amp; more. Finish each level to unlock the next!
        </p>

        {/* Primary Play Action */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onStartLevel(resumeLevel.id)}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-[#D94A4A] hover:bg-[#C63B3B] text-white font-display font-bold text-[18px] border-[3px] border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 active:shadow-[0_2px_0_#231F20] transition-all whitespace-nowrap"
          >
            <Play className="w-5 h-5 fill-white" />
            {completedCount > 0 ? `Continue Level ${resumeLevel.id}` : 'Start Level 1'}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-[14px] font-extrabold text-[#496275]">
          {unlockedLevels.length > 1 && (
            <>
              <button
                type="button"
                onClick={onOpenLevels}
                className="inline-flex items-center gap-1.5 hover:text-[#231F20] underline-offset-4 hover:underline whitespace-nowrap"
              >
                <Map className="w-4 h-4" />
                Unlocked Levels ({completedCount} solved)
              </button>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
            </>
          )}
          <button
            type="button"
            onClick={onOpenHowToPlay}
            className="inline-flex items-center gap-1.5 hover:text-[#231F20] underline-offset-4 hover:underline whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4" />
            How to Play
          </button>
        </div>

        {/* Concise 3-step visual rules row */}
        <div className="mt-8 pt-6 border-t border-[#E2EDF4] grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#E6F7F4] border-[2.5px] border-[#0D6E6E] relative flex items-center justify-center font-display font-bold text-[#0D6E6E] shrink-0 overflow-hidden">
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 w-0 h-0 border-t-[10px] border-l-[10px] border-t-[#0D6E6E] border-l-transparent"
              />
              =
            </div>
            <div>
              <p className="font-display font-bold text-[14px] text-[#2B2524]">Matching Line Colors</p>
              <p className="text-[12.5px] font-bold text-[#5D7282] leading-snug mt-0.5">
                Squares with the same colored border and corner share the exact same answer.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] border-2 border-[#D97706] flex items-center justify-center shrink-0">
              <PadlockIcon count={3} className="w-6 h-7" />
            </div>
            <div>
              <p className="font-display font-bold text-[14px] text-[#2B2524]">Unlock Padlocks</p>
              <p className="text-[12.5px] font-bold text-[#5D7282] leading-snug mt-0.5">
                Every correct square counts down padlocks until they pop open automatically.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FEE2E2] border-2 border-[#DC2626] flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5 text-[#DC2626] fill-[#DC2626]" />
            </div>
            <div>
              <p className="font-display font-bold text-[14px] text-[#2B2524]">Hard Every 5 Levels</p>
              <p className="text-[12.5px] font-bold text-[#5D7282] leading-snug mt-0.5">
                Levels 5, 10, 15… up to 500 feature larger boards, 2 hearts, and bigger coin rewards.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

type LevelFilter = 'all' | ScenarioTheme | 'hard';

const THEME_ACCENT: Record<ScenarioTheme, string> = {
  rocket: 'text-[#C94B4B]',
  architect: 'text-[#2C6E91]',
  cafe: 'text-[#A65E38]',
  potion: 'text-[#6F4AA8]',
  places: 'text-[#0F766E]',
  drawer: 'text-[#9A5B25]',
  pet: 'text-[#BE185D]',
  portal: 'text-[#4338CA]',
  profile: 'text-[#15803D]',
  museum: 'text-[#B45309]',
};

const THEME_TAB_LABELS: Array<{ id: ScenarioTheme; label: string }> = [
  { id: 'rocket', label: 'Rockets' },
  { id: 'architect', label: 'Architects' },
  { id: 'cafe', label: 'Café' },
  { id: 'potion', label: 'Potions' },
  { id: 'places', label: 'Places' },
  { id: 'drawer', label: 'Drawers' },
  { id: 'pet', label: 'Pets' },
  { id: 'portal', label: 'Portals' },
  { id: 'profile', label: 'Profiles' },
  { id: 'museum', label: 'Museum' },
];

interface LevelSelectModalProps {
  levels: PuzzleLevel[];
  progress: PlayerProgress;
  activeLevelId: number;
  onSelectLevel: (levelId: number) => void;
  onClose: () => void;
}

export const LevelSelectModal: React.FC<LevelSelectModalProps> = ({
  levels,
  progress,
  activeLevelId,
  onSelectLevel,
  onClose,
}) => {
  const unlockedLevels = useMemo(
    () => levels.filter((l) => isLevelUnlocked(l.id, progress.completedLevels)),
    [levels, progress.completedLevels]
  );

  const unlockedChapters = useMemo(() => {
    const chapters: Array<{ label: string; start: number; end: number }> = [];
    for (let start = 1; start <= levels.length; start += 25) {
      const end = Math.min(levels.length, start + 24);
      if (unlockedLevels.some((l) => l.id >= start && l.id <= end)) {
        chapters.push({ label: `${start}–${end}`, start, end });
      }
    }
    return chapters;
  }, [levels.length, unlockedLevels]);

  const initialChapter = Math.max(
    0,
    Math.min(
      unlockedChapters.length - 1,
      unlockedChapters.findIndex(
        (ch) => activeLevelId >= ch.start && activeLevelId <= ch.end
      )
    )
  );
  const [filter, setFilter] = useState<LevelFilter>('all');
  const [chapterIdx, setChapterIdx] = useState<number>(initialChapter);

  const availableTabs = useMemo(() => {
    const tabs: Array<{ id: LevelFilter; label: string }> = [
      { id: 'all', label: `Unlocked (${unlockedLevels.length})` },
    ];
    for (const t of THEME_TAB_LABELS) {
      if (unlockedLevels.some((l) => l.theme === t.id)) {
        tabs.push(t);
      }
    }
    if (unlockedLevels.some((l) => l.isHardLevel)) {
      tabs.push({ id: 'hard', label: 'Hard' });
    }
    return tabs;
  }, [unlockedLevels]);

  const visibleLevels = useMemo(() => {
    if (filter === 'all') {
      if (unlockedChapters.length <= 1) return unlockedLevels;
      const range = unlockedChapters[chapterIdx] ?? unlockedChapters[0];
      return unlockedLevels.filter((l) => l.id >= range.start && l.id <= range.end);
    }
    if (filter === 'hard') {
      return unlockedLevels.filter((l) => l.isHardLevel);
    }
    return unlockedLevels.filter((l) => l.theme === filter);
  }, [unlockedLevels, unlockedChapters, filter, chapterIdx]);

  const completedCount = Object.keys(progress.completedLevels).length;
  const highestUnlockedId = getHighestUnlockedLevelId(
    progress.completedLevels,
    levels.length
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B2630]/55 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[780px] max-h-[88vh] flex flex-col rounded-3xl bg-[#F4F9FD] border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.22)] overflow-hidden animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-white border-b-2 border-[#DCE8F0]">
          <div>
            <h2 className="font-display font-bold text-[22px] text-[#2B2524]">
              Unlocked Levels
            </h2>
            <p className="text-[13px] font-bold text-[#5D7282] tabular-nums">
              {completedCount} completed ·{' '}
              {highestUnlockedId < levels.length
                ? `Finish Level ${highestUnlockedId} to unlock Level ${highestUnlockedId + 1}`
                : 'All levels unlocked!'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] flex items-center justify-center text-[#2B2524] transition-colors"
            aria-label="Close level selector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Bar (shown only once multiple themes/chapters are unlocked) */}
        {(availableTabs.length > 2 || unlockedChapters.length > 1) && (
          <div className="px-5 py-3 bg-white/80 border-b border-[#DCE8F0] flex flex-col gap-2.5">
            {availableTabs.length > 2 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {availableTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-xl font-display font-bold text-[12.5px] whitespace-nowrap transition-colors ${
                      filter === tab.id
                        ? tab.id === 'hard'
                          ? 'bg-[#DC2626] text-white'
                          : 'bg-[#231F20] text-white'
                        : 'bg-[#E9F1F7] text-[#475E6E] hover:bg-[#DCE8F2]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}

            {filter === 'all' && unlockedChapters.length > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {unlockedChapters.map((ch, idx) => (
                  <button
                    key={ch.label}
                    type="button"
                    onClick={() => setChapterIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg font-display font-bold text-[12px] tabular-nums whitespace-nowrap transition-colors ${
                      chapterIdx === idx
                        ? 'bg-[#0D6E6E] text-white'
                        : 'bg-white border border-[#CBDCE7] text-[#496275] hover:border-[#0D6E6E]'
                    }`}
                  >
                    {ch.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Scrollable Level Cards Grid */}
        <div className="p-4 sm:p-5 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {visibleLevels.map((lvl) => {
            const record = progress.completedLevels[lvl.id];
            const isCurrent = lvl.id === activeLevelId;
            const hasInProgress = Boolean(progress.levelSaves[lvl.id]);
            const isHard = Boolean(lvl.isHardLevel);

            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onSelectLevel(lvl.id)}
                className={`text-left rounded-2xl p-3 sm:p-3.5 border-2 transition-all active:scale-[0.98] ${
                  isCurrent
                    ? 'bg-[#E6F7F4] border-[#0D6E6E] shadow-[0_3px_0_rgba(13,110,110,0.22)]'
                    : isHard
                    ? 'bg-[#FFF5F5] border-[#DC2626]/70 hover:border-[#B91C1C] shadow-[0_3px_0_rgba(220,38,38,0.16)]'
                    : 'bg-white border-[#CBDCE7] hover:border-[#0D6E6E] shadow-[0_3px_0_rgba(148,184,209,0.25)]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-display font-bold text-[13px] text-[#2B2524] tabular-nums">
                    Lv {lvl.id}
                  </span>

                  {isHard ? (
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#DC2626] whitespace-nowrap">
                      <Flame className="w-3.5 h-3.5 fill-[#DC2626]" /> HARD
                    </span>
                  ) : record ? (
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#15803D]">
                      <Check className="w-3.5 h-3.5 stroke-[3]" /> Done
                    </span>
                  ) : hasInProgress ? (
                    <span className="text-[11px] font-extrabold text-[#0D6E6E]">Playing</span>
                  ) : null}
                </div>

                <p className="mt-1 font-display font-bold text-[14.5px] text-[#2B2524] truncate">
                  {lvl.title}
                </p>
                <p className={`text-[11.5px] font-extrabold mt-0.5 truncate ${THEME_ACCENT[lvl.theme]}`}>
                  {lvl.themeLabel}
                </p>

                <div className="mt-2.5 pt-2 border-t border-black/8 flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: lvl.maxHearts }).map((_, idx) => (
                      <HeartIcon
                        key={idx}
                        filled={record ? idx < record.bestHearts : false}
                        size={14}
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-extrabold text-[#9A6B16] tabular-nums">
                    <CoinIcon size={13} />+{lvl.rewardCoins}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface HowToPlayModalProps {
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ onClose }) => (
  <div
    className="fixed inset-0 z-50 bg-[#1B2630]/55 backdrop-blur-[2px] flex items-center justify-center p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]"
    onClick={onClose}
  >
    <div
      className="w-full max-w-[540px] rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.22)] overflow-hidden animate-pop-in"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between px-6 py-4 bg-[#F4F9FD] border-b-2 border-[#DCE8F0]">
        <h2 className="font-display font-bold text-[22px] text-[#2B2524]">How to Play</h2>
        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-xl bg-white border border-[#CBDCE7] hover:bg-[#EEF5F9] flex items-center justify-center"
          aria-label="Close guide"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 space-y-3.5 text-[14px] font-bold text-[#425563] leading-relaxed">
        <p>
          <strong className="text-[#231F20]">1. 10 Worlds &amp; 500 Levels:</strong> Unlock levels one by one across Space Rockets, Architects, Places, Desk &amp; Drawers, Pet Costumes, Magic Portals, Life Profiles, Café, Potions, and Museum Exhibits. Every 5th level is a <strong>Hard</strong> challenge!
        </p>
        <p>
          <strong className="text-[#231F20]">2. Matching Borders & Split Squares:</strong> Squares with the same colored border and corner share the <strong>exact same answer</strong>. Diagonally split squares hold <strong>two objects</strong> — one in each half!
        </p>
        <p>
          <strong className="text-[#231F20]">3. Clue Pop-ups & Auto-Check:</strong> Tap any parchment clue square to pop it up larger. Clues <strong>automatically check off</strong> once you place their matching answers on the board (or tap their checkbox anytime).
        </p>
        <p>
          <strong className="text-[#231F20]">4. Place, Cross Out & Power-Ups:</strong> Use <strong>Cross Out</strong> mode to mark impossible options safely. Padlocks count down as you solve squares, and the Lightbulb & Eraser help when you&apos;re stuck.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="w-full mt-2 py-3 rounded-2xl bg-[#0D6E6E] hover:bg-[#095959] text-white font-display font-bold text-[16px] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all"
        >
          Got It
        </button>
      </div>
    </div>
  </div>
);

interface VictoryModalProps {
  level: PuzzleLevel;
  heartsRemaining: number;
  coinsEarned: number;
  hasNextLevel: boolean;
  nextIsHard: boolean;
  onNextLevel: () => void;
  onReplay: () => void;
  onOpenLevels: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  level,
  heartsRemaining,
  coinsEarned,
  hasNextLevel,
  nextIsHard,
  onNextLevel,
  onReplay,
  onOpenLevels,
}) => (
  <div className="fixed inset-0 z-50 bg-[#1B2630]/60 backdrop-blur-[2px] flex items-center justify-center p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
    <div className="w-full max-w-[460px] rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.25)] p-6 sm:p-7 text-center animate-pop-in">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#FEF3C7] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] mb-3">
        <Sparkles className="w-7 h-7 text-[#D97706]" />
      </div>

      <p className="font-display font-bold text-[13px] uppercase tracking-wider text-[#0D6E6E]">
        Level {level.id} {level.isHardLevel ? '· Hard Cleared!' : 'Complete'}
      </p>
      <h2 className="mt-1 font-display font-bold text-[30px] text-[#2B2524] leading-tight">
        Puzzle Solved!
      </h2>
      <p className="mt-1 text-[14px] font-bold text-[#5D7282]">
        {level.themeLabel} · {level.title}
      </p>

      <div className="mt-5 rounded-2xl bg-[#F4F9FD] border-2 border-[#DCE8F0] p-4 flex items-center justify-around">
        <div className="flex flex-col items-center gap-1.5">
          <span className="text-[12px] font-extrabold text-[#64748B]">Hearts Kept</span>
          <div className="flex items-center gap-1">
            {Array.from({ length: level.maxHearts }).map((_, i) => (
              <HeartIcon key={i} filled={i < heartsRemaining} size={22} />
            ))}
          </div>
        </div>
        <div className="w-px h-10 bg-[#DCE8F0]" />
        <div className="flex flex-col items-center gap-1">
          <span className="text-[12px] font-extrabold text-[#64748B]">Reward</span>
          <div className="flex items-center gap-1.5 font-display font-bold text-[20px] text-[#B45309] tabular-nums">
            <CoinIcon size={22} />+{coinsEarned}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2.5">
        {hasNextLevel ? (
          <button
            type="button"
            onClick={onNextLevel}
            className={`w-full py-3.5 rounded-2xl text-white font-display font-bold text-[18px] border-[2.5px] border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 transition-all inline-flex items-center justify-center gap-2 ${
              nextIsHard
                ? 'bg-[#DC2626] hover:bg-[#B91C1C]'
                : 'bg-[#4BB543] hover:bg-[#3EA137]'
            }`}
          >
            {nextIsHard && <Flame className="w-5 h-5 fill-white" />}
            {nextIsHard
              ? `Next: Hard Level ${level.id + 1}`
              : `Next Mission (Level ${level.id + 1})`}
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenLevels}
            className="w-full py-3.5 rounded-2xl bg-[#4BB543] hover:bg-[#3EA137] text-white font-display font-bold text-[18px] border-[2.5px] border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 transition-all"
          >
            All 500 Levels Cleared!
          </button>
        )}

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onReplay}
            className="py-2.5 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#2B2524] font-display font-bold text-[14px] border-2 border-[#CBD5E1] transition-colors"
          >
            Play Again
          </button>
          <button
            type="button"
            onClick={onOpenLevels}
            className="py-2.5 rounded-xl bg-[#FDF7DF] hover:bg-[#F7EBBF] text-[#3B2E1E] font-display font-bold text-[14px] border-2 border-[#C8A858] transition-colors"
          >
            Levels
          </button>
        </div>
      </div>
    </div>
  </div>
);

interface OutOfHeartsModalProps {
  coins: number;
  refillCost: number;
  onRefillWithCoins: () => void;
  onRestartLevel: () => void;
}

export const OutOfHeartsModal: React.FC<OutOfHeartsModalProps> = ({
  coins,
  refillCost,
  onRefillWithCoins,
  onRestartLevel,
}) => {
  const canAfford = coins >= refillCost;
  return (
    <div className="fixed inset-0 z-50 bg-[#1B2630]/60 backdrop-blur-[2px] flex items-center justify-center p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="w-full max-w-[420px] rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.25)] p-6 text-center animate-pop-in">
        <div className="flex items-center justify-center gap-1.5 mb-3">
          <HeartIcon filled={false} size={30} />
          <HeartIcon filled={false} size={30} />
        </div>

        <h2 className="font-display font-bold text-[26px] text-[#2B2524]">Out of Hearts</h2>
        <p className="mt-1.5 text-[14px] font-bold text-[#5D7282]">
          Refill your hearts to keep your current board progress, or restart this mission fresh for free.
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            disabled={!canAfford}
            onClick={onRefillWithCoins}
            className={`w-full py-3 rounded-2xl font-display font-bold text-[16px] border-2 border-[#231F20] inline-flex items-center justify-center gap-2 transition-all ${
              canAfford
                ? 'bg-[#D94A4A] hover:bg-[#C63B3B] text-white shadow-[0_3px_0_#231F20] active:translate-y-0.5'
                : 'bg-[#E2E8F0] text-[#94A3B8] border-[#CBD5E1] cursor-not-allowed'
            }`}
          >
            Refill Hearts for <CoinIcon size={18} /> {refillCost}
          </button>

          <button
            type="button"
            onClick={onRestartLevel}
            className="w-full py-3 rounded-2xl bg-[#F4F9FD] hover:bg-[#E4F0F8] text-[#2B2524] font-display font-bold text-[15px] border-2 border-[#CBDCE7] inline-flex items-center justify-center gap-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Restart Level (Free)
          </button>
        </div>
      </div>
    </div>
  );
};
