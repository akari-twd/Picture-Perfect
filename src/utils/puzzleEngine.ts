import {
  CellKey,
  CellValue,
  LevelSaveState,
  PuzzleLevel,
  getSolutionValues,
  makeCellKey,
  parseCellKey,
} from '../types/game';

export function getLevelTotalRequiredItems(lvl: PuzzleLevel): number {
  let count = 0;
  for (const row of lvl.rows) {
    for (let col = 0; col < lvl.columnNames.length; col++) {
      count += getSolutionValues(lvl.solution[row]?.[col]).length;
    }
  }
  return count;
}

export function countSolvedItems(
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

export function isCellFullySolved(
  lvl: PuzzleLevel,
  revealedItems: Partial<Record<CellKey, CellValue[]>>,
  key: CellKey
): boolean {
  const { row, col } = parseCellKey(key);
  const solVals = getSolutionValues(lvl.solution[row]?.[col]);
  if (solVals.length === 0) return true;
  return (revealedItems[key]?.length ?? 0) >= solVals.length;
}

export function mergeAutoCheckedClues(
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

export function createFreshStateForLevel(lvl: PuzzleLevel): LevelSaveState {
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
