import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Flame, Home, Map, Music, RotateCcw, Settings } from 'lucide-react';
import { PUZZLE_LEVELS, TOTAL_LEVELS, getLevelById } from './data/puzzles';
import {
  CellKey,
  CellValue,
  ClueDefinition,
  GameState,
  LevelSaveState,
  PlayerProgress,
  PuzzleLevel,
  ScenarioTheme,
  calculateStars,
  getRecordStars,
  getSolutionValues,
  isSplitSolution,
  makeCellKey,
  parseCellKey,
} from './types/game';
import {
  STORY_CHAPTERS,
  StoryProgress,
  loadStoryProgress,
  saveStoryProgress,
} from './data/storyData';
import { sound } from './utils/sound';
import { MusicTrackId, music } from './utils/music';
import { autoUpdater } from './utils/autoUpdater';
import { CoinIcon, HeartIcon } from './components/GameIcons';
import { ROW_LABELS, THEME_STYLE, getUnifiedItemMeta } from './components/ScenarioIcons';
import { RocketGrid } from './components/RocketGrid';
import { ChoiceDock } from './components/ChoiceDock';
import { ClueBoard } from './components/ClueBoard';
import { StoryMode } from './components/StoryMode';
import { CandyPopGame } from './games/candy-pop/CandyPopGame';
import { CandyProgress } from './games/candy-pop/types';
import {
  TOTAL_CANDY_LEVELS,
  getHighestUnlockedCandyLevel,
  loadCandyProgress,
  saveCandyProgress,
} from './games/candy-pop/levels';
import {
  HowToPlayModal,
  LevelSelectModal,
  OutOfHeartsModal,
  SettingsModal,
  StarIcon,
  TitleScreen,
  VictoryModal,
  getHighestUnlockedLevelId,
  isLevelUnlocked,
} from './components/Modals';

const STORAGE_KEY = 'picture_perfect_progress_v3';
const HINT_COST = 30;
const ERASER_COST = 25;
const REFILL_COST = 50;

const DEFAULT_PROGRESS: PlayerProgress = {
  coins: 250,
  freeHints: 3,
  erasers: 3,
  completedLevels: {},
  currentLevelId: 1,
  soundEnabled: true,
  musicEnabled: true,
  musicVolume: 0.55,
  levelSaves: {},
};

function loadProgress(): PlayerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      musicEnabled: parsed.musicEnabled ?? true,
      musicVolume:
        typeof parsed.musicVolume === 'number'
          ? Math.max(0.1, Math.min(1, parsed.musicVolume))
          : 0.55,
      completedLevels: parsed.completedLevels ?? {},
      levelSaves: parsed.levelSaves ?? {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function getLevelTotalRequiredItems(lvl: PuzzleLevel): number {
  let count = 0;
  for (const row of lvl.rows) {
    for (let col = 0; col < lvl.columnNames.length; col++) {
      count += getSolutionValues(lvl.solution[row]?.[col]).length;
    }
  }
  return count;
}

function countSolvedItems(
  lvl: PuzzleLevel,
  revealedItems: Partial<Record<CellKey, CellValue[]>>
): number {
  let count = 0;
  for (const row of lvl.rows) {
    for (let col = 0; col < lvl.columnNames.length; col++) {
      const key = makeCellKey(row, col);
      count += revealedItems[key]?.length ?? 0;
    }
  }
  return count;
}

function isCellFullySolved(
  lvl: PuzzleLevel,
  revealedItems: Partial<Record<CellKey, CellValue[]>>,
  key: CellKey
): boolean {
  const { row, col } = parseCellKey(key);
  const solVals = getSolutionValues(lvl.solution[row]?.[col]);
  if (solVals.length === 0) return true;
  return (revealedItems[key]?.length ?? 0) >= solVals.length;
}

/**
 * Auto-checks every clue whose deduced cells are now completely solved on the board!
 * When the entire puzzle is solved, also checks off any remaining general/summary clues.
 */
function mergeAutoCheckedClues(
  lvl: PuzzleLevel,
  revealedItems: Partial<Record<CellKey, CellValue[]>>,
  existingChecked: string[],
  isBoardComplete: boolean
): string[] {
  const nextSet = new Set<string>(existingChecked);

  for (const clue of lvl.clues) {
    if (nextSet.has(clue.id)) continue;
    if (isBoardComplete) {
      nextSet.add(clue.id);
      continue;
    }
    if (clue.helpsItems && clue.helpsItems.length > 0) {
      const allItemsPlaced = clue.helpsItems.every((hi) =>
        (revealedItems[hi.key] ?? []).includes(hi.value)
      );
      if (allItemsPlaced) {
        nextSet.add(clue.id);
      }
      continue;
    }
    if (clue.helpsCells && clue.helpsCells.length > 0) {
      const allSatisfied = clue.helpsCells.every((ck) =>
        isCellFullySolved(lvl, revealedItems, ck)
      );
      if (allSatisfied) {
        nextSet.add(clue.id);
      }
    }
  }

  return Array.from(nextSet);
}

function createFreshLevelState(levelId: number): LevelSaveState {
  const lvl = getLevelById(levelId);
  const revealedItems: Partial<Record<CellKey, CellValue[]>> = {};

  for (const key of lvl.initialRevealed) {
    const { row, col } = parseCellKey(key);
    const vals = getSolutionValues(lvl.solution[row]?.[col]);
    if (vals.length > 0) {
      revealedItems[key] = [...vals];
    }
  }

  return {
    revealedItems,
    checkedClues: [],
    eliminated: {},
    hearts: lvl.maxHearts,
    correctPlacements: 0,
    unlockedOverrides: [],
    mistakes: 0,
  };
}

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [activeLevelId, setActiveLevelId] = useState<number>(() =>
    getHighestUnlockedLevelId(progress.completedLevels, TOTAL_LEVELS)
  );

  const frontierLevelId = useMemo(
    () => getHighestUnlockedLevelId(progress.completedLevels, TOTAL_LEVELS),
    [progress.completedLevels]
  );

  const level = useMemo(() => getLevelById(activeLevelId), [activeLevelId]);
  const themeStyle = THEME_STYLE[level.theme];

  const [levelState, setLevelState] = useState<LevelSaveState>(() => {
    const saved = progress.levelSaves[activeLevelId];
    return saved && saved.revealedItems ? saved : createFreshLevelState(activeLevelId);
  });

  const [selectedCell, setSelectedCell] = useState<CellKey | null>(null);
  const [notesMode, setNotesMode] = useState(false);
  const [shakingCell, setShakingCell] = useState<CellKey | null>(null);
  const [justSolvedCells, setJustSolvedCells] = useState<Set<CellKey>>(new Set());
  const [justUnlockedCells, setJustUnlockedCells] = useState<Set<CellKey>>(new Set());
  const [hintCell, setHintCell] = useState<CellKey | null>(null);
  const [highlightedClueId, setHighlightedClueId] = useState<string | null>(null);
  const [hintMessage, setHintMessage] = useState<string | null>(null);
  const [hoveredClue, setHoveredClue] = useState<ClueDefinition | null>(null);
  const [lastCoinsEarned, setLastCoinsEarned] = useState(0);
  const [lastVictoryMeta, setLastVictoryMeta] = useState<{
    starsEarned: number;
    bestStars: number;
    mistakes: number;
    isNewBestStars: boolean;
  }>({ starsEarned: 3, bestStars: 3, mistakes: 0, isNewBestStars: false });

  const [showLevelModal, setShowLevelModal] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [previewTrackId, setPreviewTrackId] = useState<MusicTrackId | null>(null);
  const [storyProgress, setStoryProgress] = useState<StoryProgress>(() => loadStoryProgress());
  const [storyMusicTheme, setStoryMusicTheme] = useState<ScenarioTheme>('drawer');
  const [candyProgress, setCandyProgress] = useState<CandyProgress>(() => loadCandyProgress());

  const timersRef = useRef<number[]>([]);

  // Clean up any old service worker & start silent background auto-updater (no popups)
  useEffect(() => {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => {
          regs.forEach((reg) => {
            void reg.unregister();
          });
        })
        .catch(() => {});
    }
    void autoUpdater.init();
  }, []);

  useEffect(() => {
    autoUpdater.setSafeToReload(gameState === 'TITLE_MENU');
  }, [gameState]);

  useEffect(() => {
    saveStoryProgress(storyProgress);
  }, [storyProgress]);

  useEffect(() => {
    saveCandyProgress(candyProgress);
  }, [candyProgress]);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const musicEnabled = progress.musicEnabled ?? true;
  const musicVolume = progress.musicVolume ?? 0.55;
  const autoTrackId: MusicTrackId =
    gameState === 'TITLE_MENU'
      ? 'menu'
      : gameState === 'STORY_MODE'
      ? storyMusicTheme
      : gameState === 'CANDY_POP'
      ? 'cake'
      : level.theme;

  const isCandyOstActive = gameState === 'CANDY_POP' && !previewTrackId;

  useEffect(() => {
    sound.enabled = progress.soundEnabled;
  }, [progress.soundEnabled]);

  useEffect(() => {
    music.setEnabled(musicEnabled && !isCandyOstActive);
  }, [isCandyOstActive, musicEnabled]);

  useEffect(() => {
    music.setVolume(musicVolume);
  }, [musicVolume]);

  useEffect(() => {
    music.setTrack(previewTrackId ?? autoTrackId, level.id);
  }, [autoTrackId, level.id, previewTrackId]);

  useEffect(() => {
    try {
      // Never let replaying an already-solved level push currentLevelId backwards
      const savedFrontier = getHighestUnlockedLevelId(progress.completedLevels, TOTAL_LEVELS);
      const isReplayingSolved = Boolean(progress.completedLevels[activeLevelId]);
      const nextLevelSaves = isReplayingSolved
        ? progress.levelSaves
        : {
            ...progress.levelSaves,
            [activeLevelId]: levelState,
          };
      const toStore: PlayerProgress = {
        ...progress,
        currentLevelId: savedFrontier,
        levelSaves: nextLevelSaves,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress, activeLevelId, levelState]);

  const checkedCluesSet = useMemo(
    () => new Set<string>(levelState.checkedClues),
    [levelState.checkedClues]
  );
  const unlockedOverrideSet = useMemo(
    () => new Set<CellKey>(levelState.unlockedOverrides),
    [levelState.unlockedOverrides]
  );

  const getLockRemaining = useCallback(
    (key: CellKey): number => {
      if (unlockedOverrideSet.has(key)) return 0;
      const baseLock = level.locks[key];
      if (!baseLock) return 0;
      return Math.max(0, baseLock - levelState.correctPlacements);
    },
    [level.locks, levelState.correctPlacements, unlockedOverrideSet]
  );

  const totalRequiredItems = useMemo(() => getLevelTotalRequiredItems(level), [level]);
  const solvedItemCount = useMemo(
    () => countSolvedItems(level, levelState.revealedItems),
    [level, levelState.revealedItems]
  );

  const highlightedCols = useMemo(() => {
    const cols = new Set<number>();
    if (!hoveredClue) return cols;
    hoveredClue.tokens.forEach((tok) => {
      if (tok.type === 'column') cols.add(tok.colIndex);
    });
    return cols;
  }, [hoveredClue]);

  const clearTransientFeedback = useCallback(() => {
    setShakingCell(null);
    setJustSolvedCells(new Set());
    setJustUnlockedCells(new Set());
    setHintCell(null);
    setHighlightedClueId(null);
    setHintMessage(null);
  }, []);

  const startLevel = useCallback(
    (levelId: number, forceFresh = false) => {
      if (!isLevelUnlocked(levelId, progress.completedLevels)) {
        return;
      }
      sound.tap();
      clearTransientFeedback();
      setNotesMode(false);
      // Save current frontier in-progress state in memory before jumping away to replay another level
      if (!progress.completedLevels[activeLevelId] && activeLevelId !== levelId) {
        setProgress((prev) => ({
          ...prev,
          levelSaves: {
            ...prev.levelSaves,
            [activeLevelId]: levelState,
          },
        }));
      }

      setActiveLevelId(levelId);
      setShowLevelModal(false);

      const isAlreadySolved = Boolean(progress.completedLevels[levelId]);
      // Replaying an already-solved level always starts clean without erasing completion or frontier progress
      const saved =
        !forceFresh && !isAlreadySolved ? progress.levelSaves[levelId] : undefined;
      const nextState =
        saved && saved.revealedItems && saved.hearts > 0
          ? saved
          : createFreshLevelState(levelId);

      const targetLvl = getLevelById(levelId);
      const targetRequired = getLevelTotalRequiredItems(targetLvl);
      const savedSolved = countSolvedItems(targetLvl, nextState.revealedItems);
      const finalState =
        savedSolved >= targetRequired ? createFreshLevelState(levelId) : nextState;

      setLevelState(finalState);
      setGameState('PLAYING');
      setSelectedCell(null);
    },
    [activeLevelId, clearTransientFeedback, levelState, progress.completedLevels, progress.levelSaves]
  );

  const handleGoHome = useCallback(() => {
    sound.tap();
    if (!progress.completedLevels[activeLevelId]) {
      setProgress((prev) => ({
        ...prev,
        levelSaves: {
          ...prev.levelSaves,
          [activeLevelId]: levelState,
        },
      }));
    }
    clearTransientFeedback();
    setSelectedCell(null);
    setShowLevelModal(false);
    setShowSettings(false);
    setShowHowToPlay(false);
    setGameState('TITLE_MENU');
  }, [activeLevelId, clearTransientFeedback, levelState, progress.completedLevels]);

  const handleSelectCell = useCallback(
    (key: CellKey) => {
      sound.tap();
      setSelectedCell((prev) => (prev === key ? null : key));
      if (hintCell === key) {
        setHintCell(null);
      }
    },
    [hintCell]
  );

  const applyCorrectReveal = useCallback(
    (key: CellKey, specificValue?: CellValue, isFromHint = false) => {
      const { row, col } = parseCellKey(key);
      const cellSol = level.solution[row]?.[col];
      const solVals = getSolutionValues(cellSol);
      if (solVals.length === 0) return;

      const isSplit = isSplitSolution(cellSol);
      const nextRevealedItems: Partial<Record<CellKey, CellValue[]>> = {
        ...levelState.revealedItems,
      };
      const keysToAnimate: CellKey[] = [];
      let newlyPlacedCount = 0;

      // Determine the item being placed into the clicked square
      const existingInClicked = nextRevealedItems[key] ?? [];
      const valToPlace =
        specificValue &&
        solVals.includes(specificValue) &&
        !existingInClicked.includes(specificValue)
          ? specificValue
          : solVals.find((v) => !existingInClicked.includes(v));

      if (!valToPlace) return;

      // Helper: check if a cell is currently locked given a placement count and override set
      const isCellLockedAt = (
        ck: CellKey,
        placements: number,
        overrides: Set<CellKey>
      ): boolean => {
        if (overrides.has(ck)) return false;
        const threshold = level.locks[ck];
        return Boolean(threshold && threshold - placements > 0);
      };

      const nextUnlockedOverrides = [...levelState.unlockedOverrides];
      const overrideSet = new Set<CellKey>(nextUnlockedOverrides);

      // Place valToPlace into this square AND auto-fill into any currently UNLOCKED matching
      // partner squares in the same row. Locked squares stay hidden until their lock limit ends!
      const rowSol = level.solution[row] ?? [];
      rowSol.forEach((partnerSol, cIdx) => {
        const partnerVals = getSolutionValues(partnerSol);
        if (!partnerVals.includes(valToPlace)) return;

        const partnerKey = makeCellKey(row, cIdx);
        if (
          partnerKey !== key &&
          isCellLockedAt(partnerKey, levelState.correctPlacements, overrideSet)
        ) {
          return;
        }
        const currentPlaced = nextRevealedItems[partnerKey] ?? [];
        if (currentPlaced.includes(valToPlace)) return;

        nextRevealedItems[partnerKey] = [...currentPlaced, valToPlace];
        keysToAnimate.push(partnerKey);
        newlyPlacedCount++;
      });

      if (newlyPlacedCount === 0) return;

      let nextPlacements = levelState.correctPlacements + newlyPlacedCount;
      const newlyUnlocked = new Set<CellKey>();

      // Detect padlocks that just reached 0; once a padlock unlocks, reveal any matching
      // answers that were already placed in another square in that same row!
      let unlockedChanged = true;
      while (unlockedChanged) {
        unlockedChanged = false;
        (Object.keys(level.locks) as CellKey[]).forEach((lockKey) => {
          const threshold = level.locks[lockKey];
          if (
            threshold &&
            !overrideSet.has(lockKey) &&
            !newlyUnlocked.has(lockKey) &&
            threshold - levelState.correctPlacements > 0 &&
            threshold - nextPlacements <= 0
          ) {
            newlyUnlocked.add(lockKey);
            unlockedChanged = true;

            const { row: lRow, col: lCol } = parseCellKey(lockKey);
            const lockSolVals = getSolutionValues(level.solution[lRow]?.[lCol]);
            const revealedInRow = new Set<CellValue>();
            for (let c = 0; c < level.columnNames.length; c++) {
              const otherKey = makeCellKey(lRow, c);
              if (otherKey === lockKey) continue;
              (nextRevealedItems[otherKey] ?? []).forEach((v) => revealedInRow.add(v));
            }
            const existingInLock = nextRevealedItems[lockKey] ?? [];
            const matchingToReveal = lockSolVals.filter(
              (v) => revealedInRow.has(v) && !existingInLock.includes(v)
            );
            if (matchingToReveal.length > 0) {
              nextRevealedItems[lockKey] = [...existingInLock, ...matchingToReveal];
              keysToAnimate.push(lockKey);
              nextPlacements += matchingToReveal.length;
            }
          }
        });
      }

      const nextEliminated: Partial<Record<CellKey, CellValue[]>> = {
        ...levelState.eliminated,
      };
      keysToAnimate.forEach((rk) => {
        if (isCellFullySolved(level, nextRevealedItems, rk)) {
          delete nextEliminated[rk];
        } else {
          // Keep remaining cross-out notes on a 1/2 split square, removing any placed item from eliminated
          const placedNow = nextRevealedItems[rk] ?? [];
          const prevElim = nextEliminated[rk];
          if (prevElim) {
            nextEliminated[rk] = prevElim.filter((v) => !placedNow.includes(v));
          }
        }
      });

      const nextSolvedTotal = countSolvedItems(level, nextRevealedItems);
      const isBoardComplete = nextSolvedTotal >= totalRequiredItems;

      // Auto-check off any clue cards whose answers are now solved on the board!
      const nextCheckedClues = mergeAutoCheckedClues(
        level,
        nextRevealedItems,
        levelState.checkedClues,
        isBoardComplete
      );

      const updatedLevelState: LevelSaveState = {
        ...levelState,
        revealedItems: nextRevealedItems,
        checkedClues: nextCheckedClues,
        correctPlacements: nextPlacements,
        unlockedOverrides: nextUnlockedOverrides,
        eliminated: nextEliminated,
      };

      setLevelState(updatedLevelState);
      setJustSolvedCells(new Set<CellKey>(keysToAnimate));
      scheduleTimeout(() => setJustSolvedCells(new Set()), 480);

      if (newlyUnlocked.size > 0) {
        setJustUnlockedCells(newlyUnlocked);
        sound.unlock();
        scheduleTimeout(() => setJustUnlockedCells(new Set()), 750);
      } else if (!isFromHint) {
        sound.correct();
      }

      if (isBoardComplete) {
        const starsEarned = calculateStars(updatedLevelState.mistakes);
        const perfectBonus = updatedLevelState.mistakes === 0 ? 25 : 0;
        const prevRecord = progress.completedLevels[level.id];
        const alreadySolved = Boolean(prevRecord);
        const prevBestStars = getRecordStars(prevRecord);
        const bestStars = Math.max(prevBestStars, starsEarned);
        const isNewBestStars = alreadySolved && starsEarned > prevBestStars;
        const earned = alreadySolved
          ? Math.round(level.rewardCoins * 0.4)
          : level.rewardCoins + perfectBonus;

        setLastCoinsEarned(earned);
        setLastVictoryMeta({
          starsEarned,
          bestStars,
          mistakes: updatedLevelState.mistakes,
          isNewBestStars,
        });
        setSelectedCell(null);
        setHintMessage(null);
        setHighlightedClueId(null);

        setProgress((prev) => {
          const rec = prev.completedLevels[level.id];
          const bestHearts = rec
            ? Math.max(rec.bestHearts, updatedLevelState.hearts)
            : updatedLevelState.hearts;
          const mergedBestStars = Math.max(getRecordStars(rec), starsEarned);
          const nextCompleted = {
            ...prev.completedLevels,
            [level.id]: {
              bestHearts,
              maxHearts: level.maxHearts,
              bestStars: mergedBestStars,
            },
          };
          const nextFrontier = getHighestUnlockedLevelId(nextCompleted, TOTAL_LEVELS);
          const nextSaves = { ...prev.levelSaves };
          delete nextSaves[level.id];
          return {
            ...prev,
            coins: prev.coins + earned,
            erasers: alreadySolved ? prev.erasers : prev.erasers + 1,
            currentLevelId: nextFrontier,
            completedLevels: nextCompleted,
            levelSaves: nextSaves,
          };
        });

        scheduleTimeout(() => {
          sound.victory();
          setGameState('LEVEL_COMPLETE');
        }, 650);
        return;
      }

      // If this was the 1st half of a split square, keep the pop-out open so the player can pick the 2nd item right away!
      if (isSplit && !isCellFullySolved(level, nextRevealedItems, key)) {
        setSelectedCell(key);
      } else {
        setSelectedCell(null);
      }
    },
    [
      level,
      levelState,
      progress.completedLevels,
      scheduleTimeout,
      totalRequiredItems,
      unlockedOverrideSet,
    ]
  );

  const handlePickOption = useCallback(
    (value: CellValue) => {
      if (!selectedCell || gameState !== 'PLAYING') return;
      if (
        isCellFullySolved(level, levelState.revealedItems, selectedCell) ||
        getLockRemaining(selectedCell) > 0
      ) {
        return;
      }

      const placedInCell = levelState.revealedItems[selectedCell] ?? [];
      if (placedInCell.includes(value)) return;

      const { row, col } = parseCellKey(selectedCell);

      // Lock out items already chosen in this row (unless an unlocked matching partner still needs it)
      const isPlacedInRow = level.columnNames.some((_, cIdx) =>
        (levelState.revealedItems[makeCellKey(row, cIdx)] ?? []).includes(value)
      );
      if (isPlacedInRow) {
        const hasUnplacedUnlockedPartner = level.columnNames.some((_, cIdx) => {
          const ck = makeCellKey(row, cIdx);
          if (getLockRemaining(ck) > 0) return false;
          const cellVals = getSolutionValues(level.solution[row]?.[cIdx]);
          const placed = levelState.revealedItems[ck] ?? [];
          return cellVals.includes(value) && !placed.includes(value);
        });
        if (!hasUnplacedUnlockedPartner) return;
      }

      if (notesMode) {
        sound.eliminate();
        setLevelState((prev) => {
          const current = prev.eliminated[selectedCell] ?? [];
          const next = current.includes(value)
            ? current.filter((v) => v !== value)
            : [...current, value];
          return {
            ...prev,
            eliminated: {
              ...prev.eliminated,
              [selectedCell]: next,
            },
          };
        });
        return;
      }

      // In Place mode, also prevent clicking an item already crossed out on this cell
      if ((levelState.eliminated[selectedCell] ?? []).includes(value)) return;

      const solVals = getSolutionValues(level.solution[row]?.[col]);
      if (solVals.includes(value)) {
        setHintCell(null);
        setHintMessage(null);
        setHighlightedClueId(null);
        applyCorrectReveal(selectedCell, value, false);
      } else {
        sound.wrong();
        setShakingCell(selectedCell);
        scheduleTimeout(() => setShakingCell(null), 380);

        const nextHearts = Math.max(0, levelState.hearts - 1);
        setLevelState((prev) => {
          const currentElim = prev.eliminated[selectedCell] ?? [];
          return {
            ...prev,
            hearts: nextHearts,
            mistakes: prev.mistakes + 1,
            eliminated: {
              ...prev.eliminated,
              [selectedCell]: currentElim.includes(value)
                ? currentElim
                : [...currentElim, value],
            },
          };
        });

        if (nextHearts <= 0) {
          scheduleTimeout(() => setGameState('OUT_OF_HEARTS'), 360);
        }
      }
    },
    [
      applyCorrectReveal,
      gameState,
      getLockRemaining,
      level,
      levelState.eliminated,
      levelState.hearts,
      levelState.revealedItems,
      notesMode,
      scheduleTimeout,
      selectedCell,
    ]
  );

  const handleToggleClue = useCallback((clueId: string) => {
    setLevelState((prev) => {
      const exists = prev.checkedClues.includes(clueId);
      sound.checkClue(!exists);
      return {
        ...prev,
        checkedClues: exists
          ? prev.checkedClues.filter((id) => id !== clueId)
          : [...prev.checkedClues, clueId],
      };
    });
  }, []);

  const handleUseHint = useCallback(() => {
    if (gameState !== 'PLAYING') return;
    if (progress.freeHints <= 0) return;

    let targetKey: CellKey | null = null;
    if (
      selectedCell &&
      !isCellFullySolved(level, levelState.revealedItems, selectedCell) &&
      getLockRemaining(selectedCell) === 0
    ) {
      targetKey = selectedCell;
    }

    if (!targetKey) {
      for (const clue of level.clues) {
        if (!clue.helpsCells) continue;
        for (const ck of clue.helpsCells) {
          if (
            !isCellFullySolved(level, levelState.revealedItems, ck) &&
            getLockRemaining(ck) === 0
          ) {
            targetKey = ck;
            break;
          }
        }
        if (targetKey) break;
      }
    }

    if (!targetKey) {
      for (const r of level.rows) {
        for (let c = 0; c < level.columnNames.length; c++) {
          const k = makeCellKey(r, c);
          if (
            !isCellFullySolved(level, levelState.revealedItems, k) &&
            getLockRemaining(k) === 0
          ) {
            targetKey = k;
            break;
          }
        }
        if (targetKey) break;
      }
    }

    if (!targetKey) return;

    const { row, col } = parseCellKey(targetKey);
    const solVals = getSolutionValues(level.solution[row]?.[col]);
    const alreadyPlaced = levelState.revealedItems[targetKey] ?? [];
    const nextVal = solVals.find((v) => !alreadyPlaced.includes(v));
    if (!nextVal) return;

    setProgress((prev) => ({ ...prev, freeHints: Math.max(0, prev.freeHints - 1) }));

    const matchingClue = level.clues.find((c) => c.helpsCells?.includes(targetKey!));
    const colName = level.columnNames[col];

    sound.hint();
    setHighlightedClueId(matchingClue?.id ?? null);
    setHintCell(targetKey);
    setHintMessage(
      `Hint placed ${getUnifiedItemMeta(row, nextVal).name} in ${colName} (${ROW_LABELS[row]})${
        matchingClue ? ' — see highlighted clue below.' : '.'
      }`
    );

    applyCorrectReveal(targetKey, nextVal, true);
  }, [
    applyCorrectReveal,
    gameState,
    getLockRemaining,
    level,
    levelState.revealedItems,
    progress.freeHints,
    selectedCell,
  ]);

  const handleBuyHint = useCallback((qty: number, cost: number) => {
    setProgress((prev) => {
      if (prev.coins < cost) return prev;
      return {
        ...prev,
        coins: prev.coins - cost,
        freeHints: prev.freeHints + qty,
      };
    });
  }, []);

  const handleBuyEraser = useCallback((qty: number, cost: number) => {
    setProgress((prev) => {
      if (prev.coins < cost) return prev;
      return {
        ...prev,
        coins: prev.coins - cost,
        erasers: prev.erasers + qty,
      };
    });
  }, []);

  const handleUseEraser = useCallback(() => {
    if (gameState !== 'PLAYING' || progress.erasers <= 0) return;

    if (selectedCell && getLockRemaining(selectedCell) > 0) {
      sound.unlock();
      setProgress((prev) => ({ ...prev, erasers: prev.erasers - 1 }));

      const nextRevealed: Partial<Record<CellKey, CellValue[]>> = {
        ...levelState.revealedItems,
      };
      const nextOverrides = [...levelState.unlockedOverrides, selectedCell];
      const overrideSet = new Set<CellKey>(nextOverrides);
      const newlyUnlocked = new Set<CellKey>([selectedCell]);
      const newlyAnimated: CellKey[] = [];
      let nextPlacements = levelState.correctPlacements;

      const revealMatchingForUnlocked = (ck: CellKey) => {
        const { row: lRow, col: lCol } = parseCellKey(ck);
        const lockSolVals = getSolutionValues(level.solution[lRow]?.[lCol]);
        const revealedInRow = new Set<CellValue>();
        for (let c = 0; c < level.columnNames.length; c++) {
          const otherKey = makeCellKey(lRow, c);
          if (otherKey === ck) continue;
          (nextRevealed[otherKey] ?? []).forEach((v) => revealedInRow.add(v));
        }
        const existingInLock = nextRevealed[ck] ?? [];
        const matchingToReveal = lockSolVals.filter(
          (v) => revealedInRow.has(v) && !existingInLock.includes(v)
        );
        if (matchingToReveal.length > 0) {
          nextRevealed[ck] = [...existingInLock, ...matchingToReveal];
          newlyAnimated.push(ck);
          nextPlacements += matchingToReveal.length;
        }
      };

      revealMatchingForUnlocked(selectedCell);

      let unlockedChanged = true;
      while (unlockedChanged) {
        unlockedChanged = false;
        (Object.keys(level.locks) as CellKey[]).forEach((lockKey) => {
          const threshold = level.locks[lockKey];
          if (
            threshold &&
            !overrideSet.has(lockKey) &&
            !newlyUnlocked.has(lockKey) &&
            threshold - levelState.correctPlacements > 0 &&
            threshold - nextPlacements <= 0
          ) {
            newlyUnlocked.add(lockKey);
            unlockedChanged = true;
            revealMatchingForUnlocked(lockKey);
          }
        });
      }

      const nextSolved = countSolvedItems(level, nextRevealed);
      const isComplete = nextSolved >= totalRequiredItems;

      setLevelState((prev) => ({
        ...prev,
        revealedItems: nextRevealed,
        correctPlacements: nextPlacements,
        checkedClues: mergeAutoCheckedClues(level, nextRevealed, prev.checkedClues, isComplete),
        unlockedOverrides: nextOverrides,
      }));
      setJustUnlockedCells(newlyUnlocked);
      scheduleTimeout(() => setJustUnlockedCells(new Set()), 700);
      if (newlyAnimated.length > 0) {
        setJustSolvedCells(new Set<CellKey>(newlyAnimated));
        scheduleTimeout(() => setJustSolvedCells(new Set()), 480);
      }
      setHintMessage('Padlock unlocked early with Magic Eraser!');

      if (isComplete) {
        const starsEarned = calculateStars(levelState.mistakes);
        const perfectBonus = levelState.mistakes === 0 ? 25 : 0;
        const prevRecord = progress.completedLevels[level.id];
        const alreadySolved = Boolean(prevRecord);
        const prevBestStars = getRecordStars(prevRecord);
        const bestStars = Math.max(prevBestStars, starsEarned);
        const isNewBestStars = alreadySolved && starsEarned > prevBestStars;
        const earned = alreadySolved
          ? Math.round(level.rewardCoins * 0.4)
          : level.rewardCoins + perfectBonus;

        setLastCoinsEarned(earned);
        setLastVictoryMeta({
          starsEarned,
          bestStars,
          mistakes: levelState.mistakes,
          isNewBestStars,
        });
        setSelectedCell(null);
        setProgress((prev) => {
          const rec = prev.completedLevels[level.id];
          const bestHearts = rec
            ? Math.max(rec.bestHearts, levelState.hearts)
            : levelState.hearts;
          const mergedBestStars = Math.max(getRecordStars(rec), starsEarned);
          const nextCompleted = {
            ...prev.completedLevels,
            [level.id]: {
              bestHearts,
              maxHearts: level.maxHearts,
              bestStars: mergedBestStars,
            },
          };
          const nextFrontier = getHighestUnlockedLevelId(nextCompleted, TOTAL_LEVELS);
          const nextSaves = { ...prev.levelSaves };
          delete nextSaves[level.id];
          return {
            ...prev,
            coins: prev.coins + earned,
            currentLevelId: nextFrontier,
            completedLevels: nextCompleted,
            levelSaves: nextSaves,
          };
        });
        scheduleTimeout(() => {
          sound.victory();
          setGameState('LEVEL_COMPLETE');
        }, 420);
      }
      return;
    }

    let targetKey: CellKey | null =
      selectedCell &&
      !isCellFullySolved(level, levelState.revealedItems, selectedCell) &&
      getLockRemaining(selectedCell) === 0
        ? selectedCell
        : null;

    if (!targetKey) {
      for (const r of level.rows) {
        for (let c = 0; c < level.columnNames.length; c++) {
          const k = makeCellKey(r, c);
          if (
            !isCellFullySolved(level, levelState.revealedItems, k) &&
            getLockRemaining(k) === 0
          ) {
            targetKey = k;
            break;
          }
        }
        if (targetKey) break;
      }
    }

    if (!targetKey) return;

    const { row, col } = parseCellKey(targetKey);
    const solVals = getSolutionValues(level.solution[row]?.[col]);
    const currentElim = levelState.eliminated[targetKey] ?? [];
    const wrongCandidates = (level.options[row] ?? []).filter(
      (opt) => !solVals.includes(opt) && !currentElim.includes(opt)
    );

    if (wrongCandidates.length === 0) {
      setHintMessage('Only the correct choices remain for this cell!');
      return;
    }

    const toCrossOut = wrongCandidates.slice(0, Math.min(2, wrongCandidates.length));
    sound.eliminate();
    setSelectedCell(targetKey);
    setProgress((prev) => ({ ...prev, erasers: prev.erasers - 1 }));
    setLevelState((prev) => ({
      ...prev,
      eliminated: {
        ...prev.eliminated,
        [targetKey!]: [...(prev.eliminated[targetKey!] ?? []), ...toCrossOut],
      },
    }));
    setHintMessage(
      `Magic Eraser crossed out ${toCrossOut.length} wrong ${
        toCrossOut.length === 1 ? 'option' : 'options'
      } for ${level.columnNames[col]}!`
    );
  }, [
    gameState,
    getLockRemaining,
    level,
    levelState.correctPlacements,
    levelState.eliminated,
    levelState.hearts,
    levelState.mistakes,
    levelState.revealedItems,
    levelState.unlockedOverrides,
    progress.completedLevels,
    progress.erasers,
    scheduleTimeout,
    selectedCell,
    totalRequiredItems,
  ]);

  const handleRefillHearts = useCallback(() => {
    if (progress.coins < REFILL_COST) return;
    sound.unlock();
    setProgress((prev) => ({ ...prev, coins: prev.coins - REFILL_COST }));
    setLevelState((prev) => ({ ...prev, hearts: level.maxHearts }));
    setGameState('PLAYING');
  }, [level.maxHearts, progress.coins]);

  useEffect(() => {
    if (gameState !== 'PLAYING' || showLevelModal || showHowToPlay || showSettings) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setNotesMode((m) => !m);
        sound.tap();
        return;
      }

      if (selectedCell && ['1', '2', '3', '4', '5'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const { row } = parseCellKey(selectedCell);
        const opt = level.options[row]?.[idx];
        if (opt) {
          e.preventDefault();
          handlePickOption(opt);
        }
        return;
      }

      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        const current = selectedCell
          ? parseCellKey(selectedCell)
          : { row: level.rows[0], col: 0 };
        let rIdx = level.rows.indexOf(current.row);
        let cIdx = current.col;

        if (e.key === 'ArrowUp') rIdx = (rIdx - 1 + level.rows.length) % level.rows.length;
        if (e.key === 'ArrowDown') rIdx = (rIdx + 1) % level.rows.length;
        if (e.key === 'ArrowLeft')
          cIdx = (cIdx - 1 + level.columnNames.length) % level.columnNames.length;
        if (e.key === 'ArrowRight') cIdx = (cIdx + 1) % level.columnNames.length;

        const targetRow = level.rows[rIdx];
        setSelectedCell(makeCellKey(targetRow, cIdx));
        sound.tap();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, handlePickOption, level, selectedCell, showHowToPlay, showLevelModal, showSettings]);

  const storyBadge =
    storyProgress.unlockedEndings.length > 0
      ? `${storyProgress.unlockedEndings.length}/3 Endings`
      : storyProgress.highestChapter > 1
      ? `Ch. ${storyProgress.highestChapter}/${STORY_CHAPTERS.length}`
      : '6 Chapters';

  const candyFrontier = getHighestUnlockedCandyLevel(candyProgress.completedLevels);
  const candyClearedCount = Object.keys(candyProgress.completedLevels).length;
  const candyBadge =
    candyClearedCount > 0 ? `Lvl ${candyFrontier}/${TOTAL_CANDY_LEVELS}` : 'Match-3';

  if (gameState === 'TITLE_MENU') {
    return (
      <>
        <TitleScreen
          levels={PUZZLE_LEVELS}
          progress={progress}
          onStartLevel={(id) => startLevel(id)}
          onOpenStory={() => {
            sound.tap();
            setGameState('STORY_MODE');
          }}
          storyBadge={storyBadge}
          onOpenCandyPop={() => {
            sound.tap();
            setGameState('CANDY_POP');
          }}
          candyBadge={candyBadge}
          onOpenLevels={() => {
            sound.tap();
            setShowLevelModal(true);
          }}
          onOpenHowToPlay={() => {
            sound.tap();
            setShowHowToPlay(true);
          }}
          onOpenSettings={() => {
            sound.tap();
            setShowSettings(true);
          }}
        />
        {showLevelModal && (
          <LevelSelectModal
            levels={PUZZLE_LEVELS}
            progress={progress}
            activeLevelId={activeLevelId}
            onSelectLevel={(id) => startLevel(id)}
            onClose={() => setShowLevelModal(false)}
          />
        )}
        {showSettings && (
          <SettingsModal
            soundEnabled={progress.soundEnabled}
            musicEnabled={musicEnabled}
            musicVolume={musicVolume}
            activeTrackId={autoTrackId}
            previewTrackId={previewTrackId}
            onToggleSound={() => {
              setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
            }}
            onToggleMusic={() => {
              sound.tap();
              setProgress((prev) => ({ ...prev, musicEnabled: !(prev.musicEnabled ?? true) }));
            }}
            onChangeMusicVolume={(vol) => {
              setProgress((prev) => ({ ...prev, musicVolume: vol }));
            }}
            onSelectPreviewTrack={(id) => {
              sound.tap();
              setPreviewTrackId(id);
            }}
            onOpenHowToPlay={() => setShowHowToPlay(true)}
            onClose={() => setShowSettings(false)}
          />
        )}
        {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
      </>
    );
  }

  if (gameState === 'CANDY_POP') {
    return (
      <>
        <CandyPopGame
          candyProgress={candyProgress}
          onUpdateCandyProgress={setCandyProgress}
          coins={progress.coins}
          onAddCoins={(amount) =>
            setProgress((prev) => ({ ...prev, coins: prev.coins + amount }))
          }
          onSpendCoins={(amount) => {
            if (progress.coins < amount) return false;
            setProgress((prev) => ({ ...prev, coins: Math.max(0, prev.coins - amount) }));
            return true;
          }}
          musicEnabled={musicEnabled}
          musicVolume={musicVolume}
          isSynthPreviewing={Boolean(previewTrackId)}
          onToggleMusic={() => {
            sound.tap();
            setProgress((prev) => ({ ...prev, musicEnabled: !(prev.musicEnabled ?? true) }));
          }}
          onOpenSettings={() => {
            sound.tap();
            setShowSettings(true);
          }}
          onGoHome={handleGoHome}
        />
        {showSettings && (
          <SettingsModal
            soundEnabled={progress.soundEnabled}
            musicEnabled={musicEnabled}
            musicVolume={musicVolume}
            activeTrackId={autoTrackId}
            previewTrackId={previewTrackId}
            onToggleSound={() => {
              setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
            }}
            onToggleMusic={() => {
              sound.tap();
              setProgress((prev) => ({ ...prev, musicEnabled: !(prev.musicEnabled ?? true) }));
            }}
            onChangeMusicVolume={(vol) => {
              setProgress((prev) => ({ ...prev, musicVolume: vol }));
            }}
            onSelectPreviewTrack={(id) => {
              sound.tap();
              setPreviewTrackId(id);
            }}
            onOpenHowToPlay={() => setShowHowToPlay(true)}
            onGoHome={handleGoHome}
            onClose={() => setShowSettings(false)}
          />
        )}
        {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
      </>
    );
  }

  if (gameState === 'STORY_MODE') {
    return (
      <>
        <StoryMode
          storyProgress={storyProgress}
          onUpdateStoryProgress={setStoryProgress}
          onChangeChapterMusic={setStoryMusicTheme}
          coins={progress.coins}
          freeHints={progress.freeHints}
          hintCost={HINT_COST}
          eraserCost={ERASER_COST}
          erasers={progress.erasers}
          refillCost={REFILL_COST}
          onConsumeHint={() =>
            setProgress((prev) => ({ ...prev, freeHints: Math.max(0, prev.freeHints - 1) }))
          }
          onConsumeEraser={() =>
            setProgress((prev) => ({ ...prev, erasers: Math.max(0, prev.erasers - 1) }))
          }
          onBuyHint={handleBuyHint}
          onBuyEraser={handleBuyEraser}
          onSpendRefillCoins={() =>
            setProgress((prev) => ({ ...prev, coins: Math.max(0, prev.coins - REFILL_COST) }))
          }
          onAwardStoryCoins={(amount) =>
            setProgress((prev) => ({ ...prev, coins: prev.coins + amount }))
          }
          musicEnabled={musicEnabled}
          onToggleMusic={() => {
            sound.tap();
            setProgress((prev) => ({ ...prev, musicEnabled: !(prev.musicEnabled ?? true) }));
          }}
          onOpenSettings={() => {
            sound.tap();
            setShowSettings(true);
          }}
          onGoHome={handleGoHome}
          onPlayMainLevels={() => startLevel(frontierLevelId)}
        />
        {showSettings && (
          <SettingsModal
            soundEnabled={progress.soundEnabled}
            musicEnabled={musicEnabled}
            musicVolume={musicVolume}
            activeTrackId={autoTrackId}
            previewTrackId={previewTrackId}
            onToggleSound={() => {
              setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
            }}
            onToggleMusic={() => {
              sound.tap();
              setProgress((prev) => ({ ...prev, musicEnabled: !(prev.musicEnabled ?? true) }));
            }}
            onChangeMusicVolume={(vol) => {
              setProgress((prev) => ({ ...prev, musicVolume: vol }));
            }}
            onSelectPreviewTrack={(id) => {
              sound.tap();
              setPreviewTrackId(id);
            }}
            onOpenHowToPlay={() => setShowHowToPlay(true)}
            onGoHome={handleGoHome}
            onClose={() => setShowSettings(false)}
          />
        )}
        {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
      </>
    );
  }

  const liveStars = calculateStars(levelState.mistakes);
  const allLevelsSolved =
    frontierLevelId >= TOTAL_LEVELS && Boolean(progress.completedLevels[TOTAL_LEVELS]);
  const isReplayingSolvedLevel =
    Boolean(progress.completedLevels[level.id]) && level.id < frontierLevelId;
  // After finishing any level: always continue to the player's latest unlocked frontier level (never goes backwards!)
  const targetNextLevelId = allLevelsSolved ? null : frontierLevelId;
  const targetNextIsHard = targetNextLevelId !== null && targetNextLevelId % 5 === 0;
  const isReturningToFrontier =
    targetNextLevelId !== null && targetNextLevelId > level.id + 1;

  return (
    <div
      className={`min-h-screen ${themeStyle.wallpaperClass} flex flex-col transition-colors duration-300`}
    >
      {/* Top Game HUD Bar — wraps cleanly into 2 non-overlapping rows on phones */}
      <header className="w-full max-w-[1260px] mx-auto px-3 sm:px-6 pt-[calc(0.75rem+env(safe-area-inset-top))] sm:pt-[calc(1rem+env(safe-area-inset-top))] pb-2 flex flex-wrap sm:flex-nowrap items-center sm:items-start justify-between gap-x-2 gap-y-2">
        <div className="order-1 flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={handleGoHome}
            title="Exit to Home"
            aria-label="Go home"
            className="w-10 h-10 rounded-2xl bg-white/95 hover:bg-white text-[#2B2524] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 flex items-center justify-center transition-all"
          >
            <Home className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              sound.tap();
              setShowLevelModal(true);
            }}
            className="inline-flex items-center gap-1.5 h-10 px-3 sm:px-3.5 rounded-2xl bg-[#8E6443] hover:bg-[#7A5437] text-white font-display font-semibold text-[14px] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all whitespace-nowrap"
            aria-label="Open level map"
          >
            <Map className="w-4 h-4" />
            <span className="hidden sm:inline">Levels</span>
          </button>

          <button
            type="button"
            onClick={() => startLevel(level.id, true)}
            title="Restart this level"
            aria-label="Restart level"
            className="hidden sm:flex w-10 h-10 rounded-2xl bg-white/90 hover:bg-white text-[#496275] hover:text-[#231F20] border-2 border-[#C2D8E6] shadow-[0_2px_0_rgba(148,184,209,0.4)] items-center justify-center transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Center: Scenario-Colored Level Bar + Hearts (drops onto its own clean row on narrow phones) */}
        <div className="order-3 sm:order-2 w-full sm:w-auto sm:flex-1 min-w-0 flex flex-col items-center">
          <button
            type="button"
            onClick={() => {
              sound.tap();
              setShowLevelModal(true);
            }}
            className={`max-w-full inline-flex items-center gap-1.5 px-4 sm:px-6 py-1 rounded-full text-white font-display font-bold text-[14px] sm:text-[17px] tracking-wide border-2 border-[#231F20] shadow-[0_2px_0_#231F20] transition-colors ${
              level.isHardLevel
                ? 'bg-[#B91C1C] hover:bg-[#991B1B]'
                : `${themeStyle.levelPillBg} ${themeStyle.levelPillHover}`
            }`}
          >
            {level.isHardLevel && (
              <Flame className="w-4 h-4 fill-[#FDE047] text-[#FDE047] shrink-0" />
            )}
            <span className="truncate">
              Level {level.id} · {level.title}
            </span>
          </button>
          <div className="mt-1.5 flex items-center gap-3">
            <div
              className="flex items-center gap-1"
              aria-label={`${levelState.hearts} of ${level.maxHearts} hearts remaining`}
            >
              {Array.from({ length: level.maxHearts }).map((_, idx) => (
                <HeartIcon key={idx} filled={idx < levelState.hearts} size={21} />
              ))}
            </div>
            <span aria-hidden="true" className="w-px h-4 bg-[#231F20]/15" />
            <div
              className="flex items-center gap-0.5"
              title={
                levelState.mistakes === 0
                  ? '3 Stars (No errors!)'
                  : `${liveStars} ${liveStars === 1 ? 'Star' : 'Stars'} (${levelState.mistakes} ${
                      levelState.mistakes === 1 ? 'error' : 'errors'
                    })`
              }
              aria-label={`${liveStars} of 3 stars`}
            >
              {[1, 2, 3].map((starIdx) => (
                <StarIcon key={starIdx} filled={starIdx <= liveStars} size={18} />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Coin Balance + Music Quick Toggle + Settings */}
        <div className="order-2 sm:order-3 flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            className="h-10 px-2.5 sm:px-3 rounded-full bg-[#242424] border-2 border-[#231F20] text-white flex items-center gap-1.5 shadow-[0_2px_0_rgba(0,0,0,0.2)]"
            title="Coins earned from solving missions"
          >
            <CoinIcon size={20} />
            <span className="font-display font-bold text-[14px] sm:text-[15px] tabular-nums">
              {progress.coins.toLocaleString()}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.tap();
              setProgress((prev) => ({ ...prev, musicEnabled: !(prev.musicEnabled ?? true) }));
            }}
            aria-label={musicEnabled ? 'Mute scenario music' : 'Enable scenario music'}
            title={musicEnabled ? 'Music On' : 'Music Off'}
            className={`w-10 h-10 rounded-2xl border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 flex items-center justify-center transition-all ${
              musicEnabled
                ? 'bg-[#0D6E6E] hover:bg-[#095959] text-white'
                : 'bg-white/90 hover:bg-white text-[#64748B]'
            }`}
          >
            <Music className={`w-4 h-4 ${musicEnabled ? '' : 'opacity-45'}`} />
          </button>

          <button
            type="button"
            onClick={() => {
              sound.tap();
              setShowSettings(true);
            }}
            aria-label="Open settings"
            title="Settings & Rules"
            className="w-10 h-10 rounded-2xl bg-[#8E6443] hover:bg-[#7A5437] text-white border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 flex items-center justify-center transition-all"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Responsive Puzzle Workspace */}
      <main className="flex-1 w-full max-w-[1260px] mx-auto px-3 sm:px-6 pt-2 pb-[calc(2rem+env(safe-area-inset-bottom))] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between gap-2 text-[12.5px] font-extrabold text-[#576F80] mb-1 px-1">
            <span className="truncate">{level.subtitle}</span>
            <div className="flex items-center gap-2 shrink-0">
              {isReplayingSolvedLevel && (
                <button
                  type="button"
                  onClick={() => startLevel(frontierLevelId)}
                  className="px-2 py-0.5 rounded-lg bg-[#FEF3C7] hover:bg-[#FDE68A] border border-[#D97706] text-[#92400E] text-[11px] font-extrabold whitespace-nowrap transition-colors"
                >
                  Back to Lv {frontierLevelId} →
                </button>
              )}
              <span className="tabular-nums whitespace-nowrap">
                {solvedItemCount}/{totalRequiredItems} solved
              </span>
            </div>
          </div>

          <RocketGrid
            level={level}
            revealedItems={levelState.revealedItems}
            selectedCell={selectedCell}
            onSelectCell={handleSelectCell}
            getLockRemaining={getLockRemaining}
            eliminatedMap={levelState.eliminated}
            shakingCell={shakingCell}
            justSolvedCells={justSolvedCells}
            justUnlockedCells={justUnlockedCells}
            hintCell={hintCell}
            highlightedCols={highlightedCols}
            isCelebrating={gameState === 'LEVEL_COMPLETE'}
          />

          <ChoiceDock
            level={level}
            selectedCell={selectedCell}
            revealedItems={levelState.revealedItems}
            getLockRemaining={getLockRemaining}
            eliminatedList={selectedCell ? levelState.eliminated[selectedCell] ?? [] : []}
            notesMode={notesMode}
            onToggleNotesMode={() => {
              sound.tap();
              setNotesMode((m) => !m);
            }}
            onPickOption={handlePickOption}
            onUnlockWithEraser={handleUseEraser}
            erasersLeft={progress.erasers}
            onCloseSelection={() => setSelectedCell(null)}
          />
        </div>

        <div className="lg:col-span-5 lg:pt-6">
          <ClueBoard
            level={level}
            checkedClues={checkedCluesSet}
            onToggleClue={handleToggleClue}
            onHoverClue={setHoveredClue}
            highlightedClueId={highlightedClueId}
            onUseHint={handleUseHint}
            onUseEraser={handleUseEraser}
            onBuyHint={handleBuyHint}
            onBuyEraser={handleBuyEraser}
            freeHints={progress.freeHints}
            hintCost={HINT_COST}
            eraserCost={ERASER_COST}
            coins={progress.coins}
            erasers={progress.erasers}
            hintMessage={hintMessage}
          />
        </div>
      </main>

      {/* Modals */}
      {showLevelModal && (
        <LevelSelectModal
          levels={PUZZLE_LEVELS}
          progress={progress}
          activeLevelId={activeLevelId}
          onSelectLevel={(id) => startLevel(id)}
          onClose={() => setShowLevelModal(false)}
        />
      )}

      {showSettings && (
        <SettingsModal
          soundEnabled={progress.soundEnabled}
          musicEnabled={musicEnabled}
          musicVolume={musicVolume}
          activeTrackId={autoTrackId}
          previewTrackId={previewTrackId}
          onToggleSound={() => {
            setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
          }}
          onToggleMusic={() => {
            sound.tap();
            setProgress((prev) => ({ ...prev, musicEnabled: !(prev.musicEnabled ?? true) }));
          }}
          onChangeMusicVolume={(vol) => {
            setProgress((prev) => ({ ...prev, musicVolume: vol }));
          }}
          onSelectPreviewTrack={(id) => {
            sound.tap();
            setPreviewTrackId(id);
          }}
            onOpenHowToPlay={() => setShowHowToPlay(true)}
            onRestartLevel={() => startLevel(level.id, true)}
            onGoHome={handleGoHome}
            onClose={() => setShowSettings(false)}
          />
        )}

      {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}

      {gameState === 'LEVEL_COMPLETE' && (
        <VictoryModal
          level={level}
          heartsRemaining={levelState.hearts}
          starsEarned={lastVictoryMeta.starsEarned}
          bestStars={lastVictoryMeta.bestStars}
          mistakes={lastVictoryMeta.mistakes}
          isNewBestStars={lastVictoryMeta.isNewBestStars}
          coinsEarned={lastCoinsEarned}
          targetNextLevelId={targetNextLevelId}
          targetNextIsHard={targetNextIsHard}
          isReturningToFrontier={isReturningToFrontier}
          onNextLevel={() => {
            if (targetNextLevelId !== null) {
              startLevel(targetNextLevelId);
            }
          }}
          onReplay={() => startLevel(level.id, true)}
          onOpenLevels={() => {
            setGameState('PLAYING');
            setShowLevelModal(true);
          }}
          onGoHome={handleGoHome}
        />
      )}

      {gameState === 'OUT_OF_HEARTS' && (
        <OutOfHeartsModal
          coins={progress.coins}
          refillCost={REFILL_COST}
          onRefillWithCoins={handleRefillHearts}
          onRestartLevel={() => startLevel(level.id, true)}
          onGoHome={handleGoHome}
        />
      )}
    </div>
  );
}
