import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, RotateCcw } from 'lucide-react';
import {
  CellKey,
  CellValue,
  ClueDefinition,
  LevelSaveState,
  PuzzleLevel,
  calculateStars,
  getSolutionValues,
  isSplitSolution,
  makeCellKey,
  parseCellKey,
} from '../types/game';
import {
  countSolvedItems,
  createFreshStateForLevel,
  getLevelTotalRequiredItems,
  isCellFullySolved,
  mergeAutoCheckedClues,
} from '../utils/puzzleEngine';
import { sound } from '../utils/sound';
import { RocketGrid } from './RocketGrid';
import { ChoiceDock } from './ChoiceDock';
import { ClueBoard } from './ClueBoard';
import { ROW_LABELS, getUnifiedItemMeta } from './ScenarioIcons';
import { CoinIcon, HeartIcon } from './GameIcons';
import { StarIcon } from './Modals';

interface StoryPuzzleStageProps {
  chapterLabel: string;
  chapterTitle: string;
  chapterImage: string;
  prompt: string;
  level: PuzzleLevel;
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
  onBackToStory: () => void;
  onSolved: (result: { mistakes: number; starsEarned: number; heartsRemaining: number }) => void;
}

export const StoryPuzzleStage: React.FC<StoryPuzzleStageProps> = ({
  chapterLabel,
  chapterTitle,
  chapterImage,
  prompt,
  level,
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
  onBackToStory,
  onSolved,
}) => {
  const [levelState, setLevelState] = useState<LevelSaveState>(() =>
    createFreshStateForLevel(level)
  );
  const [selectedCell, setSelectedCell] = useState<CellKey | null>(null);
  const [notesMode, setNotesMode] = useState(false);
  const [shakingCell, setShakingCell] = useState<CellKey | null>(null);
  const [justSolvedCells, setJustSolvedCells] = useState<Set<CellKey>>(new Set());
  const [justUnlockedCells, setJustUnlockedCells] = useState<Set<CellKey>>(new Set());
  const [hintCell, setHintCell] = useState<CellKey | null>(null);
  const [highlightedClueId, setHighlightedClueId] = useState<string | null>(null);
  const [hintMessage, setHintMessage] = useState<string | null>(null);
  const [hoveredClue, setHoveredClue] = useState<ClueDefinition | null>(null);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [outOfHearts, setOutOfHearts] = useState(false);

  const timersRef = useRef<number[]>([]);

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

  // Reset board cleanly if the player jumps to another chapter
  useEffect(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
    setLevelState(createFreshStateForLevel(level));
    setSelectedCell(null);
    setNotesMode(false);
    setShakingCell(null);
    setJustSolvedCells(new Set());
    setJustUnlockedCells(new Set());
    setHintCell(null);
    setHighlightedClueId(null);
    setHintMessage(null);
    setHoveredClue(null);
    setIsCelebrating(false);
    setOutOfHearts(false);
  }, [level]);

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

  const handleRestartPuzzle = useCallback(() => {
    sound.tap();
    setLevelState(createFreshStateForLevel(level));
    setSelectedCell(null);
    setNotesMode(false);
    setShakingCell(null);
    setJustSolvedCells(new Set());
    setJustUnlockedCells(new Set());
    setHintCell(null);
    setHighlightedClueId(null);
    setHintMessage(null);
    setIsCelebrating(false);
    setOutOfHearts(false);
  }, [level]);

  const handleSelectCell = useCallback(
    (key: CellKey) => {
      if (isCelebrating || outOfHearts) return;
      sound.tap();
      setSelectedCell((prev) => (prev === key ? null : key));
      if (hintCell === key) {
        setHintCell(null);
      }
    },
    [hintCell, isCelebrating, outOfHearts]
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

      const existingInClicked = nextRevealedItems[key] ?? [];
      const valToPlace =
        specificValue &&
        solVals.includes(specificValue) &&
        !existingInClicked.includes(specificValue)
          ? specificValue
          : solVals.find((v) => !existingInClicked.includes(v));

      if (!valToPlace) return;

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
          const placedNow = nextRevealedItems[rk] ?? [];
          const prevElim = nextEliminated[rk];
          if (prevElim) {
            nextEliminated[rk] = prevElim.filter((v) => !placedNow.includes(v));
          }
        }
      });

      const nextSolvedTotal = countSolvedItems(level, nextRevealedItems);
      const isBoardComplete = nextSolvedTotal >= totalRequiredItems;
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
        setSelectedCell(null);
        setHintMessage(null);
        setHighlightedClueId(null);
        setIsCelebrating(true);
        const starsEarned = calculateStars(updatedLevelState.mistakes);
        scheduleTimeout(() => {
          sound.victory();
          onSolved({
            mistakes: updatedLevelState.mistakes,
            starsEarned,
            heartsRemaining: updatedLevelState.hearts,
          });
        }, 620);
        return;
      }

      if (isSplit && !isCellFullySolved(level, nextRevealedItems, key)) {
        setSelectedCell(key);
      } else {
        setSelectedCell(null);
      }
    },
    [level, levelState, onSolved, scheduleTimeout, totalRequiredItems]
  );

  const handlePickOption = useCallback(
    (value: CellValue) => {
      if (!selectedCell || isCelebrating || outOfHearts) return;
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
          scheduleTimeout(() => setOutOfHearts(true), 360);
        }
      }
    },
    [
      applyCorrectReveal,
      getLockRemaining,
      isCelebrating,
      level,
      levelState.eliminated,
      levelState.hearts,
      levelState.revealedItems,
      notesMode,
      outOfHearts,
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
    if (isCelebrating || outOfHearts) return;
    if (freeHints <= 0) return;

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

    onConsumeHint();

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
    freeHints,
    getLockRemaining,
    isCelebrating,
    level,
    levelState.revealedItems,
    onConsumeHint,
    outOfHearts,
    selectedCell,
  ]);

  const handleUseEraser = useCallback(() => {
    if (isCelebrating || outOfHearts || erasers <= 0) return;

    if (selectedCell && getLockRemaining(selectedCell) > 0) {
      sound.unlock();
      onConsumeEraser();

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
        setSelectedCell(null);
        setIsCelebrating(true);
        const starsEarned = calculateStars(levelState.mistakes);
        scheduleTimeout(() => {
          sound.victory();
          onSolved({
            mistakes: levelState.mistakes,
            starsEarned,
            heartsRemaining: levelState.hearts,
          });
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
    onConsumeEraser();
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
    erasers,
    getLockRemaining,
    isCelebrating,
    level,
    levelState.correctPlacements,
    levelState.eliminated,
    levelState.hearts,
    levelState.mistakes,
    levelState.revealedItems,
    levelState.unlockedOverrides,
    onConsumeEraser,
    onSolved,
    outOfHearts,
    scheduleTimeout,
    selectedCell,
    totalRequiredItems,
  ]);

  // Keyboard shortcuts (1-5 to pick options, N for notes, arrows to move cells)
  useEffect(() => {
    if (isCelebrating || outOfHearts) return;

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

        setSelectedCell(makeCellKey(level.rows[rIdx], cIdx));
        sound.tap();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePickOption, isCelebrating, level, outOfHearts, selectedCell]);

  const liveStars = calculateStars(levelState.mistakes);

  return (
    <div className="w-full space-y-4 animate-pop-in">
      {/* Compact Illustrated Chapter Objective Strip */}
      <div className="rounded-2xl bg-white/95 border-[2.5px] border-[#231F20] shadow-[0_4px_0_rgba(35,31,32,0.14)] p-2.5 sm:p-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-16 h-11 sm:w-20 sm:h-12 rounded-xl overflow-hidden border-2 border-[#231F20] shrink-0 bg-[#1E293B]">
            <img
              src={chapterImage}
              alt={chapterTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0D6E6E] truncate">
              {chapterLabel} · {chapterTitle}
            </p>
            <p className="font-display font-bold text-[14px] sm:text-[15.5px] text-[#2B2524] leading-snug">
              {prompt}
            </p>
          </div>
        </div>

        <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-2.5 pt-1.5 sm:pt-0 border-t sm:border-t-0 border-[#E2EDF4] shrink-0">
          {/* Hearts & Live Stars */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5" aria-label={`${levelState.hearts} hearts remaining`}>
              {Array.from({ length: level.maxHearts }).map((_, idx) => (
                <HeartIcon key={idx} filled={idx < levelState.hearts} size={19} />
              ))}
            </div>
            <span aria-hidden="true" className="w-px h-4 bg-[#231F20]/15" />
            <div className="flex items-center gap-0.5" aria-label={`${liveStars} of 3 stars`}>
              {[1, 2, 3].map((s) => (
                <StarIcon key={s} filled={s <= liveStars} size={16} />
              ))}
            </div>
          </div>

          {/* Story Re-read + Restart Puzzle */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onBackToStory}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] text-[#2B2524] font-display font-bold text-[12px] border border-[#CBDCE7] transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Story
            </button>
            <button
              type="button"
              onClick={handleRestartPuzzle}
              title="Restart chapter puzzle"
              aria-label="Restart chapter puzzle"
              className="w-8 h-8 rounded-xl bg-white hover:bg-[#EEF5F9] text-[#496275] border border-[#CBDCE7] flex items-center justify-center transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full Picture Perfect Logic-Grid Board + Parchment Clue Questionnaire */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between gap-2 text-[12.5px] font-extrabold text-[#576F80] mb-1 px-1">
            <span className="truncate">{level.subtitle}</span>
            <span className="tabular-nums whitespace-nowrap">
              {solvedItemCount}/{totalRequiredItems} solved
            </span>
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
            isCelebrating={isCelebrating}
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
            erasersLeft={erasers}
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
            onBuyHint={onBuyHint}
            onBuyEraser={onBuyEraser}
            freeHints={freeHints}
            hintCost={hintCost}
            eraserCost={eraserCost}
            coins={coins}
            erasers={erasers}
            hintMessage={hintMessage}
          />
        </div>
      </div>

      {/* Story Puzzle Out-of-Hearts Recovery Modal */}
      {outOfHearts && (
        <div className="fixed inset-0 z-50 bg-[#1B2630]/60 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="w-full max-w-[400px] rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.25)] p-6 text-center animate-pop-in">
            <div className="flex items-center justify-center gap-1.5 mb-3">
              <HeartIcon filled={false} size={30} />
              <HeartIcon filled={false} size={30} />
            </div>
            <h2 className="font-display font-bold text-[25px] text-[#2B2524]">
              Out of Hearts
            </h2>
            <p className="mt-1.5 text-[14px] font-bold text-[#5D7282]">
              Refill your hearts to keep your solved tiles, or retry this chapter&apos;s puzzle fresh for free.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                disabled={coins < refillCost}
                onClick={() => {
                  if (coins < refillCost) return;
                  sound.unlock();
                  onSpendRefillCoins();
                  setLevelState((prev) => ({ ...prev, hearts: level.maxHearts }));
                  setOutOfHearts(false);
                }}
                className={`w-full py-3 rounded-2xl font-display font-bold text-[15.5px] border-2 border-[#231F20] inline-flex items-center justify-center gap-2 transition-all ${
                  coins >= refillCost
                    ? 'bg-[#D94A4A] hover:bg-[#C63B3B] text-white shadow-[0_3px_0_#231F20] active:translate-y-0.5'
                    : 'bg-[#E2E8F0] text-[#94A3B8] border-[#CBD5E1] cursor-not-allowed'
                }`}
              >
                Refill Hearts for <CoinIcon size={18} /> {refillCost}
              </button>
              <button
                type="button"
                onClick={handleRestartPuzzle}
                className="w-full py-3 rounded-2xl bg-[#F4F9FD] hover:bg-[#E4F0F8] text-[#2B2524] font-display font-bold text-[15px] border-2 border-[#CBDCE7] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Retry Chapter Puzzle (Free)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
