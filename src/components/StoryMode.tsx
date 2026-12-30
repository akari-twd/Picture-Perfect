import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Home,
  Lock,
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
import { ScenarioTheme, calculateStars } from '../types/game';
import { sound } from '../utils/sound';
import { StarIcon } from './Modals';

interface StoryModeProps {
  storyProgress: StoryProgress;
  onUpdateStoryProgress: (next: StoryProgress) => void;
  onChangeChapterMusic: (theme: ScenarioTheme) => void;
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
  const [phase, setPhase] = useState<'story' | 'deduction' | 'solved' | 'ending'>('story');
  const [mistakes, setMistakes] = useState<number>(0);
  const [wrongHint, setWrongHint] = useState<string | null>(null);
  const [eliminatedOptionIds, setEliminatedOptionIds] = useState<string[]>([]);
  const [selectedEnding, setSelectedEnding] = useState<StoryEndingChoice | null>(null);
  const [showChapterPicker, setShowChapterPicker] = useState(false);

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

  const jumpToChapter = (targetId: number, startAtEndingChoice = false) => {
    sound.tap();
    const target = STORY_CHAPTERS.find((c) => c.id === targetId) ?? STORY_CHAPTERS[0];
    setChapterId(target.id);
    setBeatIndex(startAtEndingChoice ? target.beats.length - 1 : 0);
    setPhase(startAtEndingChoice ? 'deduction' : 'story');
    setMistakes(0);
    setWrongHint(null);
    setEliminatedOptionIds([]);
    setSelectedEnding(null);
    setShowChapterPicker(false);
  };

  const handleNextBeat = () => {
    sound.tap();
    if (beatIndex < chapter.beats.length - 1) {
      setBeatIndex((b) => b + 1);
      return;
    }
    // End of chapter narration -> enter deduction or finale ending choice
    setPhase('deduction');
  };

  const handlePrevBeat = () => {
    sound.tap();
    if (phase === 'deduction') {
      setPhase('story');
      setBeatIndex(chapter.beats.length - 1);
      return;
    }
    if (beatIndex > 0) {
      setBeatIndex((b) => b - 1);
    }
  };

  const handlePickDeduction = (optionId: string) => {
    if (!chapter.deduction || phase !== 'deduction') return;
    if (eliminatedOptionIds.includes(optionId)) return;
    if (optionId === chapter.deduction.correctOptionId) {
      sound.correct();
      const starsEarned = calculateStars(mistakes);
      const prevStars = storyProgress.chapterStars[chapter.id] ?? 0;
      const nextChapter = Math.min(STORY_CHAPTERS.length, chapter.id + 1);
      onUpdateStoryProgress({
        ...storyProgress,
        highestChapter: Math.max(storyProgress.highestChapter, nextChapter),
        chapterStars: {
          ...storyProgress.chapterStars,
          [chapter.id]: Math.max(prevStars, starsEarned),
        },
      });
      setWrongHint(null);
      setPhase('solved');
    } else {
      sound.wrong();
      const opt = chapter.deduction.options.find((o) => o.id === optionId);
      setMistakes((m) => m + 1);
      setWrongHint(opt?.wrongHint || 'Not quite — re-read the clues carefully!');
      setEliminatedOptionIds((prev) =>
        prev.includes(optionId) ? prev : [...prev, optionId]
      );
    }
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
  const liveStars = calculateStars(mistakes);
  const isPerfectStory = totalStoryStars >= 15;

  return (
    <div
      className={`min-h-[100dvh] ${chapter.wallpaperClass} flex flex-col transition-colors duration-300`}
    >
      {/* Clean Phone-Friendly Top Bar */}
      <header className="w-full max-w-[960px] mx-auto px-3 sm:px-6 pt-[calc(0.75rem+env(safe-area-inset-top))] sm:pt-[calc(1rem+env(safe-area-inset-top))] pb-2 flex items-center justify-between gap-2">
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

          <button
            type="button"
            onClick={() => {
              sound.tap();
              setShowChapterPicker((s) => !s);
            }}
            className="inline-flex items-center gap-1.5 h-10 px-3 sm:px-3.5 rounded-2xl bg-[#0D6E6E] hover:bg-[#095959] text-white font-display font-bold text-[13.5px] sm:text-[14px] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            <span>
              Ch. {chapter.id}/{STORY_CHAPTERS.length}
            </span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-[13px] font-extrabold text-[#3B2E2E] bg-white/90 px-3.5 py-1.5 rounded-full border-2 border-[#231F20]/20">
          <span>The Lost Album of Lenshaven</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 text-[#B45309] tabular-nums">
            <StarIcon filled size={14} />
            {totalStoryStars}/15
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="sm:hidden h-10 px-2.5 rounded-full bg-white/95 border-2 border-[#231F20] flex items-center gap-1 text-[13px] font-extrabold text-[#B45309] tabular-nums">
            <StarIcon filled size={14} />
            {totalStoryStars}/15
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

      {/* Main Illustrated Storybook Container */}
      <main className="flex-1 w-full max-w-[840px] mx-auto px-3 sm:px-6 pt-1 pb-[calc(1.75rem+env(safe-area-inset-bottom))] flex flex-col gap-4">
        {/* Framed 16:9 Storybook Scene Illustration */}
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
              {chapter.deduction && phase === 'deduction' && (
                <div className="flex items-center gap-0.5 bg-[#231F20]/75 px-2.5 py-1 rounded-full border border-white/20 shrink-0">
                  {[1, 2, 3].map((idx) => (
                    <StarIcon key={idx} filled={idx <= liveStars} size={15} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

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
                    : chapter.deduction
                    ? 'Solve Chapter Clue'
                    : 'Choose Your Ending'}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        )}

        {/* Phase 2A: Interactive Deduction Puzzle (Chapters 1–5) */}
        {phase === 'deduction' && chapter.deduction && (
          <section className="rounded-3xl bg-white/96 border-[3px] border-[#231F20] shadow-[0_6px_0_rgba(35,31,32,0.14)] p-4 sm:p-6 space-y-4 animate-pop-in">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-display font-bold text-[12px] uppercase tracking-wider text-[#0D6E6E]">
                  Story Deduction · {chapter.deduction.memoryTitle}
                </p>
                <h2 className="mt-0.5 font-display font-bold text-[19px] sm:text-[21px] text-[#2B2524] leading-snug">
                  {chapter.deduction.prompt}
                </h2>
              </div>
              <button
                type="button"
                onClick={handlePrevBeat}
                className="px-2.5 py-1 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] text-[#496275] text-[12px] font-extrabold border border-[#CBDCE7] shrink-0"
              >
                Re-read
              </button>
            </div>

            {/* Warm Parchment Clues */}
            <div className="rounded-2xl bg-[#FDF7DF] border-2 border-[#C8A858] p-3.5 space-y-2">
              {chapter.deduction.clues.map((clue, idx) => (
                <div key={idx} className="flex items-start gap-2 text-[13.5px] font-bold text-[#3B2E1E]">
                  <span className="w-5 h-5 rounded-md bg-[#8F673E] text-white font-display font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">{clue}</span>
                </div>
              ))}
            </div>

            {wrongHint && (
              <div className="rounded-xl bg-[#FEF2F2] border-2 border-[#FCA5A5] px-3.5 py-2.5 text-[13px] font-bold text-[#991B1B] animate-shake-wrong">
                {wrongHint}
              </div>
            )}

            {/* Answer Choice Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {chapter.deduction.options.map((opt) => {
                const isEliminated = eliminatedOptionIds.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={isEliminated}
                    onClick={() => handlePickDeduction(opt.id)}
                    className={`text-left rounded-2xl p-3.5 border-2 transition-all ${
                      isEliminated
                        ? 'bg-[#F1F5F9] border-[#CBD5E1] opacity-50 cursor-not-allowed line-through'
                        : 'bg-[#F4FAF8] border-[#0D6E6E]/40 hover:border-[#0D6E6E] hover:bg-[#E6F7F4] shadow-[0_3px_0_rgba(13,110,110,0.18)] active:translate-y-0.5'
                    }`}
                  >
                    <p className="font-display font-bold text-[15px] text-[#2B2524] leading-tight">
                      {opt.label}
                    </p>
                    <p className="mt-1 text-[12px] font-bold text-[#5D7282] leading-snug">
                      {opt.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Phase 2B: Finale Ending Choice (Chapter 6) */}
        {phase === 'deduction' && chapter.endingChoices && (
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
        {phase === 'solved' && chapter.deduction && (
          <section className="rounded-3xl bg-white/96 border-[3px] border-[#231F20] shadow-[0_6px_0_rgba(35,31,32,0.14)] p-5 sm:p-6 text-center space-y-4 animate-pop-in">
            <div className="flex items-center justify-center gap-1.5">
              {[1, 2, 3].map((idx) => (
                <StarIcon
                  key={idx}
                  filled={idx <= liveStars}
                  size={idx === 2 ? 38 : 30}
                />
              ))}
            </div>

            <div>
              <p className="font-display font-bold text-[12.5px] uppercase tracking-wider text-[#0D6E6E]">
                {chapter.deduction.memoryTitle} Restored!
              </p>
              <h2 className="mt-1 font-display font-bold text-[22px] sm:text-[25px] text-[#2B2524]">
                {mistakes === 0 ? 'Perfect Deduction!' : 'Clue Solved!'}
              </h2>
              <p className="mt-2 text-[14.5px] font-bold text-[#496275] max-w-[560px] mx-auto leading-relaxed">
                {chapter.deduction.successNote}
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

            {/* Epilogue Story Paragraphs */}
            <div className="rounded-2xl bg-[#FFFDF5] border-2 border-[#E5D3A3] p-4 sm:p-5 space-y-3 text-[14.5px] sm:text-[15.5px] font-bold text-[#3B2E1E] leading-relaxed">
              {selectedEnding.epilogue.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <p className="pt-2 text-center font-display font-bold text-[16px] text-[#0D6E6E] tracking-wide">
                — The End —
              </p>
            </div>

            {/* Ending Summary Stats */}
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

            {/* Finale Action Buttons */}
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

      {/* Chapter Map Modal */}
      {showChapterPicker && (
        <div
          className="fixed inset-0 z-50 bg-[#1B2630]/55 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          onClick={() => setShowChapterPicker(false)}
        >
          <div
            className="w-full max-w-[540px] max-h-[85dvh] flex flex-col rounded-3xl bg-[#F4F9FD] border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.22)] overflow-hidden animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-white border-b-2 border-[#DCE8F0] flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-[20px] text-[#2B2524]">
                  Story Chapters
                </h2>
                <p className="text-[12.5px] font-bold text-[#5D7282] tabular-nums">
                  {memoriesCollected}/5 Memories · {storyProgress.unlockedEndings.length}/3 Endings
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowChapterPicker(false)}
                className="px-3 py-1.5 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] font-display font-bold text-[13px] text-[#2B2524]"
              >
                Close
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-2.5">
              {STORY_CHAPTERS.map((ch) => {
                const unlocked = ch.id <= storyProgress.highestChapter;
                const stars = storyProgress.chapterStars[ch.id] ?? 0;
                const isActive = ch.id === chapter.id;

                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => jumpToChapter(ch.id)}
                    className={`w-full text-left rounded-2xl p-2.5 border-2 flex items-center gap-3 transition-all ${
                      !unlocked
                        ? 'bg-[#E2E8F0]/70 border-[#CBD5E1] opacity-60 cursor-not-allowed'
                        : isActive
                        ? 'bg-[#E6F7F4] border-[#0D6E6E]'
                        : 'bg-white border-[#CBDCE7] hover:border-[#0D6E6E]'
                    }`}
                  >
                    <div className="w-20 h-12 rounded-xl overflow-hidden border border-[#231F20]/20 shrink-0 bg-[#1E293B] relative">
                      <img
                        src={ch.image}
                        alt={ch.title}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${unlocked ? '' : 'blur-[2px] grayscale'}`}
                      />
                      {!unlocked && (
                        <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                          <Lock className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#0D6E6E]">
                        {ch.label}
                      </p>
                      <p className="font-display font-bold text-[15px] text-[#2B2524] truncate">
                        {ch.title}
                      </p>
                    </div>
                    <div className="shrink-0 flex items-center gap-0.5">
                      {ch.deduction ? (
                        [1, 2, 3].map((s) => (
                          <StarIcon key={s} filled={s <= stars} size={14} />
                        ))
                      ) : unlocked ? (
                        <span className="text-[11.5px] font-extrabold text-[#B45309]">
                          {storyProgress.unlockedEndings.length}/3 Endings
                        </span>
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
