import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Home,
  Music,
  RotateCcw,
  Settings,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  STORY_CHAPTERS,
  StoryEndingChoice,
  StoryProgress,
} from '../data/storyData';
import { ScenarioTheme } from '../types/game';
import { sound } from '../utils/sound';
import { CoinIcon } from './GameIcons';
import { StarIcon } from './Modals';
import { StoryPuzzleStage } from './StoryPuzzleStage';

interface StoryModeProps {
  storyProgress: StoryProgress;
  onUpdateStoryProgress: (next: StoryProgress) => void;
  onChangeChapterMusic: (theme: ScenarioTheme) => void;
  coins: number;
  freeHints: number;
  hintCost: number;
  eraserCost: number;
  erasers: number;
  refillCost: number;
  onConsumeHint: () => void;
  onConsumeEraser: () => void;
  onBuyHint: (qty: number, cost: number) => void;
  onBuyEraser: (qty: number, cost: number) => void;
  onSpendRefillCoins: () => void;
  onAwardStoryCoins: (amount: number) => void;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onOpenSettings: () => void;
  onGoHome: () => void;
  onPlayMainLevels: () => void;
}

export const StoryMode: React.FC<StoryModeProps> = ({
  storyProgress,
  onUpdateStoryProgress,
  onChangeChapterMusic,
  coins,
  freeHints,
  hintCost,
  eraserCost,
  erasers,
  refillCost,
  onConsumeHint,
  onConsumeEraser,
  onBuyHint,
  onBuyEraser,
  onSpendRefillCoins,
  onAwardStoryCoins,
  musicEnabled,
  onToggleMusic,
  onOpenSettings,
  onGoHome,
  onPlayMainLevels,
}) => {
  const [chapterId, setChapterId] = useState<number>(() =>
    Math.min(STORY_CHAPTERS.length, Math.max(1, storyProgress.highestChapter))
  );
  const [beatIndex, setBeatIndex] = useState<number>(0);
  const [phase, setPhase] = useState<'story' | 'puzzle' | 'solved' | 'ending'>('story');
  const [lastSolvedMeta, setLastSolvedMeta] = useState<{
    mistakes: number;
    starsEarned: number;
    coinsEarned: number;
  }>({ mistakes: 0, starsEarned: 3, coinsEarned: 0 });
  const [selectedEnding, setSelectedEnding] = useState<StoryEndingChoice | null>(null);

  const chapter = useMemo(
    () => STORY_CHAPTERS.find((c) => c.id === chapterId) ?? STORY_CHAPTERS[0],
    [chapterId]
  );

  React.useEffect(() => {
    onChangeChapterMusic(chapter.musicTheme);
  }, [chapter.musicTheme, onChangeChapterMusic]);

  const totalStoryStars = useMemo(
    () =>
      [1, 2, 3, 4, 5].reduce((sum, id) => sum + (storyProgress.chapterStars[id] ?? 0), 0),
    [storyProgress.chapterStars]
  );

  const memoriesCollected = useMemo(
    () => Object.keys(storyProgress.chapterStars).length,
    [storyProgress.chapterStars]
  );

  const jumpToChapter = (targetId: number, startAtFinaleChoice = false) => {
    sound.tap();
    const target = STORY_CHAPTERS.find((c) => c.id === targetId) ?? STORY_CHAPTERS[0];
    setChapterId(target.id);
    setBeatIndex(startAtFinaleChoice ? target.beats.length - 1 : 0);
    setPhase(startAtFinaleChoice ? 'puzzle' : 'story');
    setSelectedEnding(null);
  };

  const handleNextBeat = () => {
    sound.tap();
    if (beatIndex < chapter.beats.length - 1) {
      setBeatIndex((b) => b + 1);
      return;
    }
    setPhase('puzzle');
  };

  const handlePrevBeat = () => {
    sound.tap();
    if (phase === 'puzzle') {
      setPhase('story');
      setBeatIndex(chapter.beats.length - 1);
      return;
    }
    if (beatIndex > 0) {
      setBeatIndex((b) => b - 1);
    }
  };

  const handleChapterPuzzleSolved = (result: {
    mistakes: number;
    starsEarned: number;
    heartsRemaining: number;
  }) => {
    const prevStars = storyProgress.chapterStars[chapter.id] ?? 0;
    const isFirstClear = prevStars === 0;
    const coinsEarned = isFirstClear
      ? 60 + (result.mistakes === 0 ? 20 : 0)
      : 25;

    onAwardStoryCoins(coinsEarned);
    setLastSolvedMeta({
      mistakes: result.mistakes,
      starsEarned: result.starsEarned,
      coinsEarned,
    });

    const nextChapter = Math.min(STORY_CHAPTERS.length, chapter.id + 1);
    onUpdateStoryProgress({
      ...storyProgress,
      highestChapter: Math.max(storyProgress.highestChapter, nextChapter),
      chapterStars: {
        ...storyProgress.chapterStars,
        [chapter.id]: Math.max(prevStars, result.starsEarned),
      },
    });
    setPhase('solved');
  };

  const handleChooseEnding = (choice: StoryEndingChoice) => {
    sound.victory();
    const nextEndings = storyProgress.unlockedEndings.includes(choice.id)
      ? storyProgress.unlockedEndings
      : [...storyProgress.unlockedEndings, choice.id];
    onUpdateStoryProgress({
      ...storyProgress,
      highestChapter: STORY_CHAPTERS.length,
      unlockedEndings: nextEndings,
      lastEndingId: choice.id,
    });
    setSelectedEnding(choice);
    setPhase('ending');
  };

  const currentBeat = chapter.beats[beatIndex] ?? chapter.beats[0];
  const isPerfectStory = totalStoryStars >= 15;
  const isPlayingGridPuzzle = phase === 'puzzle' && Boolean(chapter.puzzle);

  return (
    <div
      className={`min-h-[100dvh] ${chapter.wallpaperClass} flex flex-col transition-colors duration-300`}
    >
      {/* Clean Phone-Friendly Top Bar */}
      <header
        className={`w-full ${
          isPlayingGridPuzzle ? 'max-w-[1260px]' : 'max-w-[960px]'
        } mx-auto px-3 sm:px-6 pt-[calc(0.75rem+env(safe-area-inset-top))] sm:pt-[calc(1rem+env(safe-area-inset-top))] pb-2 flex items-center justify-between gap-2`}
      >
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Go home"
            title="Exit to Home"
            className="w-10 h-10 rounded-2xl bg-white/95 hover:bg-white text-[#2B2524] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 flex items-center justify-center transition-all"
          >
            <Home className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 h-10 px-3 sm:px-3.5 rounded-2xl bg-[#0D6E6E] text-white font-display font-bold text-[13.5px] sm:text-[14px] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] whitespace-nowrap">
            <BookOpen className="w-4 h-4" />
            <span>
              {chapter.label} · {chapter.id}/{STORY_CHAPTERS.length}
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 text-[13px] font-extrabold text-[#3B2E2E] bg-white/90 px-3.5 py-1.5 rounded-full border-2 border-[#231F20]/20">
          <span>The Lost Album of Lenshaven</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 text-[#B45309] tabular-nums">
            <StarIcon filled size={14} />
            {totalStoryStars}/15
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            className="h-10 px-2.5 sm:px-3 rounded-full bg-[#242424] border-2 border-[#231F20] text-white flex items-center gap-1.5 shadow-[0_2px_0_rgba(0,0,0,0.2)]"
            title="Coins"
          >
            <CoinIcon size={18} />
            <span className="font-display font-bold text-[13.5px] sm:text-[14.5px] tabular-nums">
              {coins.toLocaleString()}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicEnabled ? 'Mute music' : 'Enable music'}
            className={`w-10 h-10 rounded-2xl border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 flex items-center justify-center transition-all ${
              musicEnabled
                ? 'bg-[#0D6E6E] hover:bg-[#095959] text-white'
                : 'bg-white/90 text-[#64748B]'
            }`}
          >
            <Music className={`w-4 h-4 ${musicEnabled ? '' : 'opacity-45'}`} />
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open settings"
            className="w-10 h-10 rounded-2xl bg-[#8E6443] hover:bg-[#7A5437] text-white border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 flex items-center justify-center transition-all"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Container: Full-width during Logic-Grid Board + Parchment Clues, Storybook-width during Narration/Finale */}
      <main
        className={`flex-1 w-full ${
          isPlayingGridPuzzle ? 'max-w-[1260px]' : 'max-w-[840px]'
        } mx-auto px-3 sm:px-6 pt-1 pb-[calc(1.75rem+env(safe-area-inset-bottom))] flex flex-col gap-4`}
      >
        {/* Framed 16:9 Storybook Scene Illustration (hidden while actively solving the full grid puzzle) */}
        {!isPlayingGridPuzzle && (
          <div className="relative rounded-3xl overflow-hidden bg-[#1E293B] border-[3px] border-[#231F20] shadow-[0_7px_0_rgba(35,31,32,0.18)]">
            <div className="relative w-full aspect-[16/9]">
              <img
                src={chapter.image}
                alt={chapter.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#161B22]/85 via-[#161B22]/35 to-transparent"
              />

              {/* Top Left Chapter Ribbon */}
              <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 flex items-center gap-1.5">
                <span className="px-3 py-1 rounded-full bg-[#231F20]/85 text-[#FDE047] font-display font-bold text-[12px] sm:text-[13px] tracking-wide border border-white/25 backdrop-blur-xs">
                  {chapter.label}
                </span>
                {phase === 'ending' && selectedEnding && (
                  <span className="px-3 py-1 rounded-full bg-[#4BB543] text-white font-display font-bold text-[12px] sm:text-[13px] border border-[#231F20]">
                    {selectedEnding.endingBadge}
                  </span>
                )}
              </div>

              {/* Top Right Memories Progress */}
              <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 px-2.5 py-1 rounded-full bg-white/90 text-[#231F20] font-display font-bold text-[11.5px] sm:text-[12.5px] border border-[#231F20]/30 tabular-nums">
                {memoriesCollected}/5 Memories
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 px-4 py-3 sm:px-5 sm:py-3.5 flex items-end justify-between gap-2 text-white">
                <div className="min-w-0">
                  <h1 className="font-display font-bold text-[19px] sm:text-[24px] leading-tight truncate drop-shadow-xs">
                    {chapter.title}
                  </h1>
                  <p className="text-[12px] sm:text-[13px] font-bold text-white/85 truncate">
                    {chapter.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Phase 1: Dialogue & Story Narration */}
        {phase === 'story' && (
          <section className="rounded-3xl bg-white/96 border-[3px] border-[#231F20] shadow-[0_6px_0_rgba(35,31,32,0.14)] p-4 sm:p-6 flex flex-col gap-4 animate-pop-in">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="px-3 py-1 rounded-xl text-white font-display font-bold text-[13px] border-2 border-[#231F20] shrink-0"
                  style={{ backgroundColor: currentBeat.accentHex }}
                >
                  {currentBeat.speaker}
                </span>
                <span className="text-[12.5px] font-extrabold text-[#64748B] truncate">
                  {currentBeat.role}
                </span>
              </div>
              <span className="text-[12px] font-extrabold text-[#94A3B8] tabular-nums shrink-0">
                {beatIndex + 1} / {chapter.beats.length}
              </span>
            </div>

            <p className="text-[15.5px] sm:text-[17px] font-bold text-[#2B2524] leading-relaxed">
              {currentBeat.text}
            </p>

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={beatIndex === 0}
                onClick={handlePrevBeat}
                className={`inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl font-display font-bold text-[14px] border-2 transition-colors ${
                  beatIndex === 0
                    ? 'bg-[#F1F5F9] text-[#94A3B8] border-[#E2E8F0] cursor-not-allowed'
                    : 'bg-[#EEF5F9] hover:bg-[#DCEAF2] text-[#2B2524] border-[#CBDCE7]'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>

              <button
                type="button"
                onClick={handleNextBeat}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#D94A4A] hover:bg-[#C63B3B] text-white font-display font-bold text-[15.5px] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all"
              >
                <span>
                  {beatIndex < chapter.beats.length - 1
                    ? 'Continue'
                    : chapter.puzzle
                    ? 'Solve Clue Board'
                    : 'Choose Your Ending'}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        )}

        {/* Phase 2A: Interactive Picture Perfect Logic-Grid Board + Parchment Clue Questionnaire (Chapters 1–5) */}
        {phase === 'puzzle' && chapter.puzzle && (
          <StoryPuzzleStage
            chapterLabel={chapter.label}
            chapterTitle={chapter.title}
            chapterImage={chapter.image}
            prompt={chapter.puzzle.prompt}
            level={chapter.puzzle.level}
            coins={coins}
            freeHints={freeHints}
            hintCost={hintCost}
            eraserCost={eraserCost}
            erasers={erasers}
            refillCost={refillCost}
            onConsumeHint={onConsumeHint}
            onConsumeEraser={onConsumeEraser}
            onBuyHint={onBuyHint}
            onBuyEraser={onBuyEraser}
            onSpendRefillCoins={onSpendRefillCoins}
            onBackToStory={handlePrevBeat}
            onSolved={handleChapterPuzzleSolved}
          />
        )}

        {/* Phase 2B: Finale Ending Choice (Chapter 6) */}
        {phase === 'puzzle' && chapter.endingChoices && (
          <section className="rounded-3xl bg-white/96 border-[3px] border-[#231F20] shadow-[0_6px_0_rgba(35,31,32,0.14)] p-4 sm:p-6 space-y-4 animate-pop-in">
            <div>
              <p className="font-display font-bold text-[12px] uppercase tracking-wider text-[#D97706]">
                Final Decision · Choose Your Ending ({storyProgress.unlockedEndings.length}/3 Discovered)
              </p>
              <h2 className="mt-0.5 font-display font-bold text-[20px] sm:text-[22px] text-[#2B2524]">
                How will Mina complete the Golden Album?
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {chapter.endingChoices.map((choice) => {
                const alreadyUnlocked = storyProgress.unlockedEndings.includes(choice.id);
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handleChooseEnding(choice)}
                    className="w-full text-left rounded-2xl p-4 bg-[#FFFDF5] hover:bg-[#FEF3C7] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-display font-bold text-[16px] text-[#2B2524]">
                          {choice.title}
                        </p>
                        {alreadyUnlocked && (
                          <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#15803D] bg-[#DCFCE7] px-2 py-0.5 rounded-md">
                            <Check className="w-3 h-3 stroke-[3]" /> Unlocked
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[13px] font-bold text-[#5D7282]">
                        {choice.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#231F20] shrink-0" />
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Phase 3: Chapter Solved Celebration (Chapters 1–5) */}
        {phase === 'solved' && chapter.puzzle && (
          <section className="rounded-3xl bg-white/96 border-[3px] border-[#231F20] shadow-[0_6px_0_rgba(35,31,32,0.14)] p-5 sm:p-6 text-center space-y-4 animate-pop-in">
            <div className="flex items-center justify-center gap-1.5">
              {[1, 2, 3].map((idx) => (
                <StarIcon
                  key={idx}
                  filled={idx <= lastSolvedMeta.starsEarned}
                  size={idx === 2 ? 40 : 32}
                />
              ))}
            </div>

            <div>
              <p className="font-display font-bold text-[12.5px] uppercase tracking-wider text-[#0D6E6E]">
                {chapter.puzzle.memoryTitle} Restored!
              </p>
              <h2 className="mt-1 font-display font-bold text-[22px] sm:text-[26px] text-[#2B2524]">
                {lastSolvedMeta.mistakes === 0 ? 'Flawless Solve!' : 'Chapter Puzzle Solved!'}
              </h2>
              <p className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] font-display font-bold text-[13.5px] tabular-nums">
                <CoinIcon size={16} />+{lastSolvedMeta.coinsEarned} coins
              </p>
              <p className="mt-2.5 text-[14.5px] font-bold text-[#496275] max-w-[560px] mx-auto leading-relaxed">
                {chapter.puzzle.successNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => jumpToChapter(chapter.id + 1)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-2xl bg-[#4BB543] hover:bg-[#3EA137] text-white font-display font-bold text-[17px] border-2 border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 transition-all"
              >
                <span>
                  {chapter.id + 1 === STORY_CHAPTERS.length
                    ? 'Enter Grand Finale'
                    : `Next: Chapter ${chapter.id + 1}`}
                </span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </section>
        )}

        {/* Phase 4: GRAND ENDING & EPILOGUE SCREEN */}
        {phase === 'ending' && selectedEnding && (
          <section className="rounded-3xl bg-white/96 border-[3px] border-[#231F20] shadow-[0_8px_0_rgba(35,31,32,0.16)] p-5 sm:p-7 space-y-5 animate-pop-in">
            <div className="text-center space-y-1.5">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FEF3C7] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] mb-1">
                <Trophy className="w-6 h-6 text-[#D97706]" />
              </div>
              <p className="font-display font-bold text-[13px] uppercase tracking-wider text-[#0D6E6E]">
                {selectedEnding.endingBadge}
                {isPerfectStory ? ' · ★ Master Detective (15/15)' : ''}
              </p>
              <h2 className="font-display font-bold text-[26px] sm:text-[32px] text-[#2B2524] leading-tight">
                {selectedEnding.title}
              </h2>
              <p className="text-[13.5px] font-extrabold text-[#B45309]">
                {selectedEnding.rewardMessage}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFDF5] border-2 border-[#E5D3A3] p-4 sm:p-5 space-y-3 text-[14.5px] sm:text-[15.5px] font-bold text-[#3B2E1E] leading-relaxed">
              {selectedEnding.epilogue.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <p className="pt-2 text-center font-display font-bold text-[16px] text-[#0D6E6E] tracking-wide">
                — The End —
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-center">
              <div className="rounded-2xl bg-[#F4F9FD] border-2 border-[#DCE8F0] p-3">
                <p className="text-[11.5px] font-extrabold text-[#64748B]">Story Stars</p>
                <p className="mt-0.5 inline-flex items-center justify-center gap-1 font-display font-bold text-[19px] text-[#B45309] tabular-nums">
                  <StarIcon filled size={18} />
                  {totalStoryStars} / 15
                </p>
              </div>
              <div className="rounded-2xl bg-[#F4F9FD] border-2 border-[#DCE8F0] p-3">
                <p className="text-[11.5px] font-extrabold text-[#64748B]">Endings Unlocked</p>
                <p className="mt-0.5 inline-flex items-center justify-center gap-1 font-display font-bold text-[19px] text-[#0D6E6E] tabular-nums">
                  <Sparkles className="w-4 h-4" />
                  {storyProgress.unlockedEndings.length} / 3
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              {storyProgress.unlockedEndings.length < 3 && (
                <button
                  type="button"
                  onClick={() => jumpToChapter(6, true)}
                  className="w-full py-3 rounded-2xl bg-[#0D6E6E] hover:bg-[#095959] text-white font-display font-bold text-[16px] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all"
                >
                  Try Another Ending ({3 - storyProgress.unlockedEndings.length} left)
                </button>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => jumpToChapter(1)}
                  className="py-2.5 px-3 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] text-[#2B2524] font-display font-bold text-[14px] border-2 border-[#CBDCE7] inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Replay Story
                </button>
                <button
                  type="button"
                  onClick={onPlayMainLevels}
                  className="py-2.5 px-3 rounded-xl bg-[#D94A4A] hover:bg-[#C63B3B] text-white font-display font-bold text-[14px] border-2 border-[#231F20] shadow-[0_2px_0_#231F20] inline-flex items-center justify-center gap-1.5 transition-all"
                >
                  Play 500 Levels
                </button>
                <button
                  type="button"
                  onClick={onGoHome}
                  className="py-2.5 px-3 rounded-xl bg-white hover:bg-[#F8FAFC] text-[#2B2524] font-display font-bold text-[14px] border-2 border-[#CBDCE7] inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Home className="w-4 h-4" />
                  Home
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
