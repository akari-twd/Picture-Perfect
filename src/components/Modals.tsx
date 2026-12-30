import React, { useMemo, useState } from 'react';
import {
  X,
  Play,
  RotateCcw,
  Map,
  HelpCircle,
  Check,
  Sparkles,
  Flame,
  Settings,
  Volume2,
  VolumeX,
  Music,
  ChevronDown,
  ChevronUp,
  Home,
  LogOut,
  ArrowRight,
  BookOpen,
  Download,
  RefreshCw,
} from 'lucide-react';
import {
  PlayerProgress,
  PuzzleLevel,
  ScenarioTheme,
  getRecordStars,
} from '../types/game';
import { CoinIcon, HeartIcon, PadlockIcon } from './GameIcons';
import { ALL_MUSIC_TRACKS, MusicTrackId, getMusicTrackMeta } from '../utils/music';
import { OtaState } from '../utils/otaUpdater';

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

export const StarIcon: React.FC<{ filled: boolean; size?: number; className?: string }> = ({
  filled,
  size = 18,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path
      d="M12 2.4L14.95 8.38L21.55 9.34L16.77 14L17.9 20.57L12 17.47L6.1 20.57L7.23 14L2.45 9.34L9.05 8.38L12 2.4Z"
      fill={filled ? '#FACC15' : '#E2E8F0'}
      stroke={filled ? '#92400E' : '#94A3B8'}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    {filled && (
      <path
        d="M12 5.2L13.5 8.6L10.3 9.2Z"
        fill="#FEF9C3"
        opacity="0.7"
      />
    )}
  </svg>
);

export function getTotalStars(completedLevels: PlayerProgress['completedLevels']): number {
  return Object.values(completedLevels).reduce((sum, rec) => sum + getRecordStars(rec), 0);
}

interface TitleScreenProps {
  levels: PuzzleLevel[];
  progress: PlayerProgress;
  onStartLevel: (levelId: number) => void;
  onOpenStory: () => void;
  storyBadge?: string;
  onOpenLevels: () => void;
  onOpenHowToPlay: () => void;
  onOpenSettings: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  levels,
  progress,
  onStartLevel,
  onOpenStory,
  storyBadge,
  onOpenLevels,
  onOpenHowToPlay,
  onOpenSettings,
}) => {
  const completedCount = Object.keys(progress.completedLevels).length;
  const totalStars = useMemo(
    () => getTotalStars(progress.completedLevels),
    [progress.completedLevels]
  );
  const unlockedLevels = useMemo(
    () => levels.filter((l) => isLevelUnlocked(l.id, progress.completedLevels)),
    [levels, progress.completedLevels]
  );
  // Always continue from the player's latest unlocked frontier level (never goes backwards)
  const highestUnlockedId = getHighestUnlockedLevelId(
    progress.completedLevels,
    levels.length
  );
  const resumeLevel = levels.find((l) => l.id === highestUnlockedId) ?? levels[0];

  return (
    <div className="min-h-[100dvh] sky-wallpaper flex flex-col items-center justify-center px-3.5 sm:px-4 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
      <div className="relative w-full max-w-[780px] rounded-3xl bg-white/95 border-[3px] border-[#231F20] shadow-[0_8px_0_rgba(35,31,32,0.16)] px-5 py-7 sm:p-10 text-center">
        {/* Top-Right Settings Gear Button */}
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open settings"
          title="Settings & Rules"
          className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 w-10 h-10 rounded-2xl bg-[#EEF5F9] hover:bg-[#DCEAF2] text-[#2B2524] border-2 border-[#231F20] shadow-[0_2px_0_#231F20] active:translate-y-0.5 flex items-center justify-center transition-all"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* Official App Logo */}
        <div className="flex flex-col items-center mb-5 sm:mb-6">
          <img
            src="/assets/aistudio/image_fbf08c34.png"
            alt="Picture Perfect"
            className="w-40 h-40 sm:w-52 sm:h-52 object-contain rounded-3xl drop-shadow-[0_6px_12px_rgba(35,31,32,0.16)] select-none"
          />
          <h1 className="sr-only">Picture Perfect</h1>
        </div>

        {/* Primary Play & Illustrated Story Mode Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onStartLevel(resumeLevel.id)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-[#D94A4A] hover:bg-[#C63B3B] text-white font-display font-bold text-[18px] border-[3px] border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 active:shadow-[0_2px_0_#231F20] transition-all whitespace-nowrap"
          >
            <Play className="w-5 h-5 fill-white" />
            {completedCount > 0 ? `Continue Level ${resumeLevel.id}` : 'Start Level 1'}
          </button>

          <button
            type="button"
            onClick={onOpenStory}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#0D6E6E] hover:bg-[#095959] text-white font-display font-bold text-[18px] border-[3px] border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 active:shadow-[0_2px_0_#231F20] transition-all whitespace-nowrap"
          >
            <BookOpen className="w-5 h-5 shrink-0" />
            <span>Story Mode</span>
            {storyBadge && (
              <span className="ml-0.5 px-2 py-0.5 rounded-lg bg-white/20 text-[12px] font-extrabold text-[#FEF9C3]">
                {storyBadge}
              </span>
            )}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[14px] font-extrabold text-[#496275]">
          {unlockedLevels.length > 1 && (
            <button
              type="button"
              onClick={onOpenLevels}
              className="inline-flex items-center gap-1.5 hover:text-[#231F20] underline-offset-4 hover:underline whitespace-nowrap"
            >
              <Map className="w-4 h-4" />
              Unlocked Levels ({completedCount} solved · ★ {totalStars})
            </button>
          )}
          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 hover:text-[#231F20] underline-offset-4 hover:underline whitespace-nowrap"
          >
            <Settings className="w-4 h-4" />
            Settings &amp; Rules
          </button>
          <button
            type="button"
            onClick={onOpenHowToPlay}
            className="inline-flex items-center gap-1.5 hover:text-[#231F20] underline-offset-4 hover:underline whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4" />
            How to Play
          </button>
        </div>
      </div>
    </div>
  );
};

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
  ring: 'text-[#86198F]',
  food: 'text-[#C2410C]',
  cake: 'text-[#DB2777]',
  kiosk: 'text-[#B45309]',
  company: 'text-[#1E3A8A]',
  animal: 'text-[#15803D]',
};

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
  const [chapterIdx, setChapterIdx] = useState<number>(initialChapter);

  const visibleLevels = useMemo(() => {
    if (unlockedChapters.length <= 1) return unlockedLevels;
    const range = unlockedChapters[chapterIdx] ?? unlockedChapters[0];
    return unlockedLevels.filter((l) => l.id >= range.start && l.id <= range.end);
  }, [unlockedLevels, unlockedChapters, chapterIdx]);

  const completedCount = Object.keys(progress.completedLevels).length;
  const totalStars = useMemo(
    () => getTotalStars(progress.completedLevels),
    [progress.completedLevels]
  );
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
            <p className="text-[13px] font-bold text-[#5D7282] tabular-nums flex flex-wrap items-center gap-x-1.5">
              <span>{completedCount} solved</span>
              {completedCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-0.5 text-[#B45309]">
                    <StarIcon filled size={14} />
                    {totalStars}/{completedCount * 3}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>
                {highestUnlockedId < levels.length
                  ? `Current: Level ${highestUnlockedId}`
                  : 'All 500 levels unlocked!'}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] flex items-center justify-center text-[#2B2524] transition-colors shrink-0"
            aria-label="Close level selector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chapter Range Tabs (shown only once >25 levels are unlocked) */}
        {unlockedChapters.length > 1 && (
          <div className="px-5 py-3 bg-white/80 border-b border-[#DCE8F0] flex flex-wrap items-center gap-1.5">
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

        {/* Scrollable Level Cards Grid */}
        <div className="p-4 sm:p-5 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {visibleLevels.map((lvl) => {
            const record = progress.completedLevels[lvl.id];
            const bestStars = getRecordStars(record);
            const isFrontier = lvl.id === highestUnlockedId && !record;
            const isCurrent = lvl.id === activeLevelId;
            const isHard = Boolean(lvl.isHardLevel);

            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onSelectLevel(lvl.id)}
                className={`text-left rounded-2xl p-3 sm:p-3.5 border-2 transition-all active:scale-[0.98] ${
                  isCurrent
                    ? 'bg-[#E6F7F4] border-[#0D6E6E] shadow-[0_3px_0_rgba(13,110,110,0.22)]'
                    : isFrontier
                    ? 'bg-[#FFFBEB] border-[#D97706] shadow-[0_3px_0_rgba(217,119,6,0.22)]'
                    : isHard
                    ? 'bg-[#FFF5F5] border-[#DC2626]/70 hover:border-[#B91C1C] shadow-[0_3px_0_rgba(220,38,38,0.16)]'
                    : 'bg-white border-[#CBDCE7] hover:border-[#0D6E6E] shadow-[0_3px_0_rgba(148,184,209,0.25)]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-display font-bold text-[13px] text-[#2B2524] tabular-nums">
                    Lv {lvl.id}
                  </span>

                  {isFrontier ? (
                    <span className="text-[11px] font-extrabold text-[#B45309] whitespace-nowrap">
                      Next Up
                    </span>
                  ) : isHard ? (
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#DC2626] whitespace-nowrap">
                      <Flame className="w-3.5 h-3.5 fill-[#DC2626]" /> HARD
                    </span>
                  ) : record ? (
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#15803D]">
                      <Check className="w-3.5 h-3.5 stroke-[3]" /> Done
                    </span>
                  ) : null}
                </div>

                <p className="mt-1 font-display font-bold text-[14.5px] text-[#2B2524] truncate">
                  {lvl.title}
                </p>
                <p className={`text-[11.5px] font-extrabold mt-0.5 truncate ${THEME_ACCENT[lvl.theme]}`}>
                  {lvl.themeLabel}
                </p>

                <div className="mt-2.5 pt-2 border-t border-black/8 flex items-center justify-between">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={record ? `${bestStars} of 3 stars` : 'Not yet rated'}
                  >
                    {[1, 2, 3].map((starIdx) => (
                      <StarIcon
                        key={starIdx}
                        filled={record ? starIdx <= bestStars : false}
                        size={15}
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

interface SettingsModalProps {
  soundEnabled: boolean;
  musicEnabled: boolean;
  musicVolume: number;
  activeTrackId: MusicTrackId;
  previewTrackId: MusicTrackId | null;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  onChangeMusicVolume: (volume: number) => void;
  onSelectPreviewTrack: (trackId: MusicTrackId | null) => void;
  onOpenHowToPlay: () => void;
  onRestartLevel?: () => void;
  onGoHome?: () => void;
  otaState?: OtaState;
  onCheckOtaUpdate?: () => void;
  onInstallOtaUpdate?: () => void;
  onSaveOtaSource?: (source: string) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  soundEnabled,
  musicEnabled,
  musicVolume,
  activeTrackId,
  previewTrackId,
  onToggleSound,
  onToggleMusic,
  onChangeMusicVolume,
  onSelectPreviewTrack,
  onOpenHowToPlay,
  onRestartLevel,
  onGoHome,
  otaState,
  onCheckOtaUpdate,
  onInstallOtaUpdate,
  onSaveOtaSource,
  onClose,
}) => {
  const [showTracks, setShowTracks] = useState(false);
  const [showOtaFeed, setShowOtaFeed] = useState(false);
  const [otaFeedDraft, setOtaFeedDraft] = useState(otaState?.customSource ?? '');
  const playingMeta = getMusicTrackMeta(previewTrackId ?? activeTrackId);
  const scenarioTracks = ALL_MUSIC_TRACKS.filter((t) => t.id !== 'menu');

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B2630]/55 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Settings"
        className="w-full max-w-[540px] max-h-[88dvh] flex flex-col rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.22)] overflow-hidden animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-[#F4F9FD] border-b-2 border-[#DCE8F0] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0D6E6E] text-white border-2 border-[#231F20] flex items-center justify-center">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-[21px] text-[#2B2524] leading-tight">
                Settings
              </h2>
              <p className="text-[12px] font-bold text-[#5D7282]">
                Audio, Scenario Music &amp; Game Rules
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white border border-[#CBDCE7] hover:bg-[#EEF5F9] flex items-center justify-center"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {/* Audio & Music Controls */}
          <section className="space-y-3">
            <h3 className="font-display font-bold text-[13px] uppercase tracking-wider text-[#5D7282]">
              Audio &amp; Music (16 Scenario Tracks)
            </h3>

            {/* Scenario Music Toggle + Now Playing */}
            <div className="rounded-2xl bg-[#F4F9FD] border-2 border-[#DCE8F0] p-3.5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#E0F2FE] border-2 border-[#0284C7] text-[#0369A1] flex items-center justify-center shrink-0">
                    <Music className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-[15px] text-[#2B2524] leading-tight">
                      Scenario Music
                    </p>
                    <p className="text-[12px] font-bold text-[#5D7282] truncate">
                      {musicEnabled
                        ? `${playingMeta.title} · ${playingMeta.mood}`
                        : 'Music paused'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onToggleMusic}
                  aria-pressed={musicEnabled}
                  className={`px-3.5 py-1.5 rounded-xl font-display font-bold text-[13px] border-2 border-[#231F20] shadow-[0_2px_0_#231F20] active:translate-y-0.5 transition-all shrink-0 ${
                    musicEnabled
                      ? 'bg-[#4BB543] text-white'
                      : 'bg-[#E2E8F0] text-[#475569]'
                  }`}
                >
                  {musicEnabled ? 'On' : 'Off'}
                </button>
              </div>

              {musicEnabled && (
                <>
                  <div className="flex items-center gap-3 pt-1">
                    <span className="text-[12px] font-extrabold text-[#496275] whitespace-nowrap">
                      Volume
                    </span>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      step={5}
                      value={Math.round(musicVolume * 100)}
                      onChange={(e) => onChangeMusicVolume(Number(e.target.value) / 100)}
                      aria-label="Music volume"
                      className="flex-1 accent-[#0D6E6E] h-2 cursor-pointer"
                    />
                    <span className="text-[12px] font-extrabold text-[#0D6E6E] tabular-nums w-9 text-right">
                      {Math.round(musicVolume * 100)}%
                    </span>
                  </div>

                  {/* Expandable 16-Track World Soundtrack Switcher */}
                  <div className="pt-1 border-t border-[#DCE8F0]">
                    <button
                      type="button"
                      onClick={() => setShowTracks((s) => !s)}
                      className="w-full flex items-center justify-between text-[12.5px] font-extrabold text-[#0D6E6E] hover:text-[#095959] py-1"
                    >
                      <span>
                        {previewTrackId
                          ? `Locked to: ${playingMeta.title}`
                          : 'Auto-plays unique music per scenario (16 tracks)'}
                      </span>
                      {showTracks ? (
                        <ChevronUp className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" />
                      )}
                    </button>

                    {showTracks && (
                      <div className="mt-2 grid grid-cols-2 gap-1.5 max-h-[176px] overflow-y-auto pr-0.5">
                        <button
                          type="button"
                          onClick={() => onSelectPreviewTrack(null)}
                          className={`col-span-2 text-left px-2.5 py-1.5 rounded-xl text-[12px] font-extrabold border transition-colors ${
                            previewTrackId === null
                              ? 'bg-[#0D6E6E] text-white border-[#0D6E6E]'
                              : 'bg-white text-[#2B2524] border-[#CBDCE7] hover:border-[#0D6E6E]'
                          }`}
                        >
                          Auto — Match Current World &amp; Level
                        </button>
                        {scenarioTracks.map((track) => {
                          const selected = previewTrackId === track.id;
                          return (
                            <button
                              key={track.id}
                              type="button"
                              onClick={() => onSelectPreviewTrack(track.id)}
                              className={`text-left px-2.5 py-1.5 rounded-xl border transition-colors ${
                                selected
                                  ? 'bg-[#E6F7F4] border-[#0D6E6E] text-[#0D6E6E]'
                                  : 'bg-white border-[#CBDCE7] text-[#2B2524] hover:border-[#0D6E6E]'
                              }`}
                            >
                              <p className="text-[12px] font-extrabold truncate leading-tight">
                                {track.title}
                              </p>
                              <p className="text-[10.5px] font-bold text-[#64748B] truncate">
                                {track.mood}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Sound Effects Toggle */}
            <div className="rounded-2xl bg-[#F4F9FD] border-2 border-[#DCE8F0] p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] border-2 border-[#D97706] text-[#B45309] flex items-center justify-center shrink-0">
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-[15px] text-[#2B2524] leading-tight">
                    Sound Effects
                  </p>
                  <p className="text-[12px] font-bold text-[#5D7282]">
                    Taps, padlock unlocks &amp; victory chimes
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
                className={`px-3.5 py-1.5 rounded-xl font-display font-bold text-[13px] border-2 border-[#231F20] shadow-[0_2px_0_#231F20] active:translate-y-0.5 transition-all shrink-0 ${
                  soundEnabled
                    ? 'bg-[#4BB543] text-white'
                    : 'bg-[#E2E8F0] text-[#475569]'
                }`}
              >
                {soundEnabled ? 'On' : 'Off'}
              </button>
            </div>
          </section>

          {/* Over-The-Air (OTA) App Updates */}
          {otaState && onCheckOtaUpdate && onInstallOtaUpdate && (
            <section className="space-y-2.5">
              <h3 className="font-display font-bold text-[13px] uppercase tracking-wider text-[#5D7282]">
                Over-The-Air (OTA) Updates
              </h3>

              <div className="rounded-2xl bg-[#F4F9FD] border-2 border-[#DCE8F0] p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#DCFCE7] border-2 border-[#16A34A] text-[#15803D] flex items-center justify-center shrink-0">
                      <Download className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-[15px] text-[#2B2524] leading-tight">
                        Version v{otaState.currentVersion}
                      </p>
                      <p className="text-[12px] font-bold text-[#5D7282] truncate">
                        {otaState.platform === 'capacitor-android'
                          ? 'Android OTA Live Updates'
                          : 'Instant Web OTA Updates'}
                        {otaState.lastCheckedAt ? ` · Checked ${otaState.lastCheckedAt}` : ''}
                      </p>
                    </div>
                  </div>

                  {otaState.status === 'available' ? (
                    <button
                      type="button"
                      onClick={onInstallOtaUpdate}
                      className="px-3.5 py-1.5 rounded-xl bg-[#4BB543] hover:bg-[#3EA137] text-white font-display font-bold text-[13px] border-2 border-[#231F20] shadow-[0_2px_0_#231F20] active:translate-y-0.5 transition-all shrink-0"
                    >
                      Install v{otaState.availableRelease?.version}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={
                        otaState.status === 'checking' ||
                        otaState.status === 'downloading' ||
                        otaState.status === 'installing'
                      }
                      onClick={onCheckOtaUpdate}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#EEF5F9] disabled:opacity-60 text-[#0D6E6E] font-display font-bold text-[12.5px] border-2 border-[#0D6E6E] transition-colors shrink-0"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${
                          otaState.status === 'checking' ? 'animate-spin' : ''
                        }`}
                      />
                      {otaState.status === 'checking' ? 'Checking…' : 'Check Now'}
                    </button>
                  )}
                </div>

                {(otaState.status === 'downloading' || otaState.status === 'installing') && (
                  <div className="space-y-1">
                    <div className="w-full h-2.5 rounded-full bg-[#DCE8F0] overflow-hidden border border-[#231F20]/15">
                      <div
                        className="h-full bg-[#4BB543] transition-all duration-200"
                        style={{ width: `${Math.max(8, otaState.progress)}%` }}
                      />
                    </div>
                  </div>
                )}

                {otaState.message && (
                  <p
                    className={`text-[12px] font-bold leading-snug ${
                      otaState.status === 'error'
                        ? 'text-[#B91C1C]'
                        : otaState.status === 'available'
                        ? 'text-[#15803D]'
                        : 'text-[#496275]'
                    }`}
                  >
                    {otaState.message}
                  </p>
                )}

                {onSaveOtaSource && (
                  <div className="pt-1 border-t border-[#DCE8F0]">
                    <button
                      type="button"
                      onClick={() => setShowOtaFeed((s) => !s)}
                      className="w-full flex items-center justify-between text-[12px] font-extrabold text-[#0D6E6E] hover:text-[#095959] py-0.5"
                    >
                      <span>
                        {otaState.customSource
                          ? `OTA Feed: ${otaState.customSource}`
                          : 'Configure Custom OTA Feed (Optional)'}
                      </span>
                      {showOtaFeed ? (
                        <ChevronUp className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" />
                      )}
                    </button>

                    {showOtaFeed && (
                      <div className="mt-2 flex items-center gap-1.5">
                        <input
                          type="text"
                          value={otaFeedDraft}
                          onChange={(e) => setOtaFeedDraft(e.target.value)}
                          placeholder="owner/repo or https://.../version.json"
                          className="flex-1 min-w-0 px-2.5 py-1.5 rounded-xl bg-white border border-[#CBDCE7] text-[12px] font-bold text-[#2B2524] focus:outline-none focus:border-[#0D6E6E]"
                        />
                        <button
                          type="button"
                          onClick={() => onSaveOtaSource(otaFeedDraft)}
                          className="px-3 py-1.5 rounded-xl bg-[#0D6E6E] hover:bg-[#095959] text-white font-display font-bold text-[12px] shrink-0"
                        >
                          Save
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Game Rules & Board Guide (moved cleanly off Title Screen to prevent phone overlap) */}
          <section className="space-y-2.5">
            <h3 className="font-display font-bold text-[13px] uppercase tracking-wider text-[#5D7282]">
              Board Rules &amp; Mechanics
            </h3>

            <div className="rounded-2xl bg-[#F8FBFD] border-2 border-[#DCE8F0] p-3.5 space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E6F7F4] border-[2.5px] border-[#0D6E6E] relative flex items-center justify-center font-display font-bold text-[#0D6E6E] shrink-0 overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-0 w-0 h-0 border-t-[10px] border-l-[10px] border-t-[#0D6E6E] border-l-transparent"
                  />
                  =
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-[14px] text-[#2B2524]">
                    Matching Line Colors
                  </p>
                  <p className="text-[12.5px] font-bold text-[#5D7282] leading-snug mt-0.5">
                    Squares with the same colored border and corner share the exact same answer.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-[#E2EDF4]">
                <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] border-2 border-[#D97706] flex items-center justify-center shrink-0">
                  <PadlockIcon count={3} className="w-6 h-7" />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-[14px] text-[#2B2524]">
                    Unlock Padlocks
                  </p>
                  <p className="text-[12.5px] font-bold text-[#5D7282] leading-snug mt-0.5">
                    Every correct square counts down padlocks until they pop open automatically.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-[#E2EDF4]">
                <div className="w-9 h-9 rounded-xl bg-[#FEE2E2] border-2 border-[#DC2626] flex items-center justify-center shrink-0">
                  <Flame className="w-5 h-5 text-[#DC2626] fill-[#DC2626]" />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-[14px] text-[#2B2524]">
                    Hard Every 5 Levels
                  </p>
                  <p className="text-[12.5px] font-bold text-[#5D7282] leading-snug mt-0.5">
                    Levels 5, 10, 15… up to 500 feature larger boards, 2 hearts, and bigger coin rewards.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Footer Quick Actions */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenHowToPlay();
              }}
              className="flex-1 min-w-[130px] py-2.5 px-3 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] text-[#2B2524] font-display font-bold text-[14px] border-2 border-[#CBDCE7] inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              Full Guide
            </button>

            {onRestartLevel && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRestartLevel();
                }}
                className="flex-1 min-w-[130px] py-2.5 px-3 rounded-xl bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#9A3412] font-display font-bold text-[14px] border-2 border-[#FDBA74] inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Restart Level
              </button>
            )}

            {onGoHome && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoHome();
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#B91C1C] font-display font-bold text-[14.5px] border-2 border-[#FCA5A5] inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Exit to Home
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-2xl bg-[#0D6E6E] hover:bg-[#095959] text-white font-display font-bold text-[16px] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all"
            >
              Done
            </button>
          </div>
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
      className="w-full max-w-[540px] max-h-[88dvh] flex flex-col rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.22)] overflow-hidden animate-pop-in"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between px-6 py-4 bg-[#F4F9FD] border-b-2 border-[#DCE8F0] shrink-0">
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

      <div className="p-5 sm:p-6 overflow-y-auto space-y-3.5 text-[14px] font-bold text-[#425563] leading-relaxed">
        <p>
          <strong className="text-[#231F20]">1. 16 Worlds &amp; 500 Levels:</strong> Unlock levels one by one across Ring Designs, World Food, Cake Designs, Market Kiosks, Companies, Wild Animals, Space Rockets, Architects, Places, Desk &amp; Drawers, Pet Costumes, Magic Portals, Life Profiles, Café, Potions, and Museum Exhibits. Every 5th level is a <strong>Hard</strong> challenge!
        </p>
        <p>
          <strong className="text-[#231F20]">2. Matching Borders &amp; Split Squares:</strong> Squares with the same colored border and corner share the <strong>exact same answer</strong>. Diagonally split squares hold <strong>two objects</strong> — one in each half!
        </p>
        <p>
          <strong className="text-[#231F20]">3. Clue Pop-ups &amp; Auto-Check:</strong> Tap any parchment clue square to pop it up larger. Clues <strong>automatically check off</strong> once you place their matching answers on the board (or tap their checkbox anytime).
        </p>
        <p>
          <strong className="text-[#231F20]">4. Place, Cross Out &amp; Power-Ups:</strong> Use <strong>Cross Out</strong> mode to mark impossible options safely. Padlocks count down as you solve squares, and the Lightbulb &amp; Eraser help when you&apos;re stuck.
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
  starsEarned: number;
  bestStars: number;
  mistakes: number;
  isNewBestStars: boolean;
  coinsEarned: number;
  targetNextLevelId: number | null;
  targetNextIsHard: boolean;
  isReturningToFrontier: boolean;
  onNextLevel: () => void;
  onReplay: () => void;
  onOpenLevels: () => void;
  onGoHome: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  level,
  heartsRemaining,
  starsEarned,
  bestStars,
  mistakes,
  isNewBestStars,
  coinsEarned,
  targetNextLevelId,
  targetNextIsHard,
  isReturningToFrontier,
  onNextLevel,
  onReplay,
  onOpenLevels,
  onGoHome,
}) => (
  <div className="fixed inset-0 z-50 bg-[#1B2630]/60 backdrop-blur-[2px] flex items-center justify-center p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
    <div className="w-full max-w-[460px] rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.25)] p-6 sm:p-7 text-center animate-pop-in">
      {/* Celebratory 3-Star Rating Row */}
      <div className="flex items-center justify-center gap-2 mb-2.5" aria-label={`${starsEarned} of 3 stars earned`}>
        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className={`transition-transform ${idx === 2 ? '-translate-y-1.5 scale-110' : ''}`}
          >
            <StarIcon filled={idx <= starsEarned} size={idx === 2 ? 44 : 36} />
          </div>
        ))}
      </div>

      <p className="font-display font-bold text-[13px] uppercase tracking-wider text-[#0D6E6E]">
        Level {level.id} {level.isHardLevel ? '· Hard Cleared!' : 'Complete'}
        {isNewBestStars ? ' · New Best!' : ''}
      </p>
      <h2 className="mt-1 font-display font-bold text-[28px] sm:text-[30px] text-[#2B2524] leading-tight">
        {mistakes === 0 ? 'Flawless Solve!' : 'Puzzle Solved!'}
      </h2>
      <p className="mt-1 text-[13.5px] font-bold text-[#5D7282]">
        {mistakes === 0
          ? 'Zero mistakes — 3 Stars earned!'
          : `${mistakes} ${mistakes === 1 ? 'mistake' : 'mistakes'} — ${starsEarned} ${
              starsEarned === 1 ? 'Star' : 'Stars'
            }${bestStars > starsEarned ? ` (Best kept: ${bestStars}★)` : ''}`}
      </p>

      <div className="mt-4 rounded-2xl bg-[#F4F9FD] border-2 border-[#DCE8F0] p-3.5 flex items-center justify-around">
        <div className="flex flex-col items-center gap-1">
          <span className="text-[11.5px] font-extrabold text-[#64748B]">Hearts Kept</span>
          <div className="flex items-center gap-1">
            {Array.from({ length: level.maxHearts }).map((_, i) => (
              <HeartIcon key={i} filled={i < heartsRemaining} size={20} />
            ))}
          </div>
        </div>
        <div className="w-px h-9 bg-[#DCE8F0]" />
        <div className="flex flex-col items-center gap-1">
          <span className="text-[11.5px] font-extrabold text-[#64748B]">Reward</span>
          <div className="flex items-center gap-1.5 font-display font-bold text-[19px] text-[#B45309] tabular-nums">
            <CoinIcon size={20} />+{coinsEarned}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2.5">
        {targetNextLevelId !== null ? (
          <button
            type="button"
            onClick={onNextLevel}
            className={`w-full py-3.5 rounded-2xl text-white font-display font-bold text-[17px] sm:text-[18px] border-[2.5px] border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 transition-all inline-flex items-center justify-center gap-2 ${
              targetNextIsHard
                ? 'bg-[#DC2626] hover:bg-[#B91C1C]'
                : 'bg-[#4BB543] hover:bg-[#3EA137]'
            }`}
          >
            {targetNextIsHard && <Flame className="w-5 h-5 fill-white shrink-0" />}
            {isReturningToFrontier ? (
              <>
                <span>Continue Level {targetNextLevelId}</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </>
            ) : targetNextIsHard ? (
              `Next: Hard Level ${targetNextLevelId}`
            ) : (
              `Next Mission (Level ${targetNextLevelId})`
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenLevels}
            className="w-full py-3.5 rounded-2xl bg-[#4BB543] hover:bg-[#3EA137] text-white font-display font-bold text-[18px] border-[2.5px] border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 transition-all inline-flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            All 500 Levels Cleared!
          </button>
        )}

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={onReplay}
            className="py-2.5 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#2B2524] font-display font-bold text-[13.5px] border-2 border-[#CBD5E1] transition-colors"
          >
            Replay
          </button>
          <button
            type="button"
            onClick={onOpenLevels}
            className="py-2.5 rounded-xl bg-[#FDF7DF] hover:bg-[#F7EBBF] text-[#3B2E1E] font-display font-bold text-[13.5px] border-2 border-[#C8A858] transition-colors"
          >
            Levels
          </button>
          <button
            type="button"
            onClick={onGoHome}
            className="py-2.5 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] text-[#2B2524] font-display font-bold text-[13.5px] border-2 border-[#CBDCE7] inline-flex items-center justify-center gap-1 transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            Home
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
  onGoHome: () => void;
}

export const OutOfHeartsModal: React.FC<OutOfHeartsModalProps> = ({
  coins,
  refillCost,
  onRefillWithCoins,
  onRestartLevel,
  onGoHome,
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

          <button
            type="button"
            onClick={onGoHome}
            className="w-full py-2.5 rounded-2xl bg-white hover:bg-[#F8FAFC] text-[#496275] font-display font-bold text-[14.5px] border-2 border-[#DCE8F0] inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <Home className="w-4 h-4" />
            Exit to Home
          </button>
        </div>
      </div>
    </div>
  );
};

interface OtaUpdateBannerProps {
  otaState: OtaState;
  onInstall: () => void;
  onDismiss: () => void;
}

export const OtaUpdateBanner: React.FC<OtaUpdateBannerProps> = ({
  otaState,
  onInstall,
  onDismiss,
}) => {
  const isBusy = otaState.status === 'downloading' || otaState.status === 'installing';
  if (otaState.status !== 'available' && !isBusy) return null;

  return (
    <div
      role="status"
      className="fixed bottom-[calc(0.9rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-50 w-[min(94vw,440px)] rounded-2xl bg-[#1E293B] text-white border-[2.5px] border-[#231F20] shadow-[0_8px_24px_rgba(15,23,42,0.35)] px-3.5 py-3 flex items-center justify-between gap-2.5 animate-pop-in"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-[#4BB543] border-2 border-[#231F20] flex items-center justify-center shrink-0">
          {isBusy ? (
            <RefreshCw className="w-4 h-4 text-white animate-spin" />
          ) : (
            <Download className="w-4 h-4 text-white" />
          )}
        </div>
        <div className="min-w-0">
          <p className="font-display font-bold text-[14px] leading-tight truncate">
            {isBusy
              ? `Updating… ${otaState.progress}%`
              : `Update v${otaState.availableRelease?.version ?? 'New'} Ready`}
          </p>
          <p className="text-[11.5px] font-bold text-white/75 truncate">
            {isBusy
              ? otaState.message || 'Downloading OTA bundle…'
              : 'Your saved progress stays safe.'}
          </p>
        </div>
      </div>

      {!isBusy && (
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onInstall}
            className="px-3 py-1.5 rounded-xl bg-[#4BB543] hover:bg-[#3EA137] text-white font-display font-bold text-[12.5px] border-2 border-[#231F20] active:translate-y-0.5 transition-all whitespace-nowrap"
          >
            Update
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss update notice"
            className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

