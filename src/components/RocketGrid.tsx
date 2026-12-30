import React, { useMemo } from 'react';
import {
  CellKey,
  CellValue,
  PuzzleLevel,
  RowId,
  getSolutionValues,
  isSplitSolution,
  makeCellKey,
} from '../types/game';
import { PadlockIcon } from './GameIcons';
import {
  LiveColumnPortrait,
  ROW_LABELS,
  THEME_STYLE,
  UnifiedCellGraphic,
  getUnifiedItemMeta,
} from './ScenarioIcons';

export interface SameValueGroupInfo {
  colorHex: string;
  colorName: string;
  partnerCols: number[];
}

export interface CellSameGroupInfo {
  /** Present on single-item cells that share their value with at least 1 other cell in the row */
  single?: SameValueGroupInfo;
  /** Present on 2-item split cells: [topLeftMatch, bottomRightMatch] */
  split?: [SameValueGroupInfo | null, SameValueGroupInfo | null];
}

const SAME_GROUP_PALETTE = [
  { hex: '#0D6E6E', name: 'Teal' },
  { hex: '#2563EB', name: 'Blue' },
  { hex: '#8B2626', name: 'Crimson' },
  { hex: '#15803D', name: 'Emerald' },
  { hex: '#7C3AED', name: 'Violet' },
  { hex: '#C2410C', name: 'Amber' },
];

/**
 * Finds EVERY value in each row that appears in 2+ squares — including single cells AND
 * halves of diagonally split 2-object cells — and assigns each shared value a crisp line color!
 */
export function getSameValueGroupMap(level: PuzzleLevel): Map<CellKey, CellSameGroupInfo> {
  const map = new Map<CellKey, CellSameGroupInfo>();
  let paletteIdx = 0;

  for (const row of level.rows) {
    const rowSol = level.solution[row] ?? [];
    const byValue = new Map<CellValue, Array<{ colIdx: number; slotIdx: 0 | 1 | null }>>();

    rowSol.forEach((sol, colIdx) => {
      if (!sol) return;
      if (isSplitSolution(sol)) {
        const [v0, v1] = sol;
        const l0 = byValue.get(v0) ?? [];
        l0.push({ colIdx, slotIdx: 0 });
        byValue.set(v0, l0);

        const l1 = byValue.get(v1) ?? [];
        l1.push({ colIdx, slotIdx: 1 });
        byValue.set(v1, l1);
      } else {
        const list = byValue.get(sol) ?? [];
        list.push({ colIdx, slotIdx: null });
        byValue.set(sol, list);
      }
    });

    for (const entries of byValue.values()) {
      const distinctCols = Array.from(new Set(entries.map((e) => e.colIdx)));
      if (distinctCols.length < 2) continue;

      const swatch = SAME_GROUP_PALETTE[paletteIdx % SAME_GROUP_PALETTE.length];
      paletteIdx++;

      for (const entry of entries) {
        const key = makeCellKey(row, entry.colIdx);
        const info: SameValueGroupInfo = {
          colorHex: swatch.hex,
          colorName: swatch.name,
          partnerCols: distinctCols.filter((c) => c !== entry.colIdx),
        };

        const existing = map.get(key) ?? {};
        if (entry.slotIdx === null) {
          existing.single = info;
        } else {
          const splitTuple: [SameValueGroupInfo | null, SameValueGroupInfo | null] =
            existing.split ?? [null, null];
          splitTuple[entry.slotIdx] = info;
          existing.split = splitTuple;
        }
        map.set(key, existing);
      }
    }
  }

  return map;
}

interface RocketGridProps {
  level: PuzzleLevel;
  revealedItems: Partial<Record<CellKey, CellValue[]>>;
  selectedCell: CellKey | null;
  onSelectCell: (key: CellKey) => void;
  getLockRemaining: (key: CellKey) => number;
  eliminatedMap: Partial<Record<CellKey, CellValue[]>>;
  shakingCell: CellKey | null;
  justSolvedCells: Set<CellKey>;
  justUnlockedCells: Set<CellKey>;
  hintCell: CellKey | null;
  highlightedCols: Set<number>;
  isCelebrating: boolean;
}

export const RocketGrid: React.FC<RocketGridProps> = ({
  level,
  revealedItems,
  selectedCell,
  onSelectCell,
  getLockRemaining,
  eliminatedMap,
  shakingCell,
  justSolvedCells,
  justUnlockedCells,
  hintCell,
  highlightedCols,
  isCelebrating,
}) => {
  const colCount = level.columnNames.length;
  const themeStyle = THEME_STYLE[level.theme];
  const sameGroupMap = useMemo(() => getSameValueGroupMap(level), [level]);

  const isWideBoard = colCount >= 5;

  return (
    <div className="w-full select-none pt-7 sm:pt-9">
      <div
        className="grid w-full"
        style={{
          gridTemplateColumns: isWideBoard
            ? `minmax(58px, 0.78fr) repeat(${colCount}, minmax(0, 1fr))`
            : `minmax(68px, 0.9fr) repeat(${colCount}, minmax(0, 1fr))`,
        }}
      >
        {/* Top-Left Empty Corner */}
        <div />

        {/* Dynamic Illustrated Column Headers */}
        {level.columnNames.map((name, colIdx) => {
          const solvedRowValues: Partial<Record<RowId, CellValue[]>> = {};
          const splitRows = new Set<RowId>();

          level.rows.forEach((r) => {
            const sol = level.solution[r]?.[colIdx];
            if (isSplitSolution(sol)) {
              splitRows.add(r);
            }
            const key = makeCellKey(r, colIdx);
            const placed = revealedItems[key] ?? [];
            if (placed.length > 0) {
              solvedRowValues[r] = placed;
            }
          });

          const solvedDuration = solvedRowValues.duration?.join(' / ');
          const isColHighlighted = highlightedCols.has(colIdx);

          return (
            <div
              key={name}
              className={`relative min-w-0 flex flex-col items-center justify-end pb-2 pt-8 sm:pt-10 px-0.5 sm:px-1 border-t border-l last:border-r ${themeStyle.headerBorder} rounded-t-xl transition-colors duration-150 ${
                isColHighlighted ? themeStyle.headerHighlightBg : themeStyle.headerBg
              }`}
            >
              {/* Floating Live Portrait overlapping top edge */}
              <div
                className={`absolute -top-7 sm:-top-8 left-1/2 -translate-x-1/2 z-10 origin-bottom ${
                  isWideBoard ? 'scale-[0.76] sm:scale-100' : 'scale-[0.88] sm:scale-100'
                }`}
              >
                <LiveColumnPortrait
                  theme={level.theme}
                  solvedRowValues={solvedRowValues}
                  splitRows={splitRows}
                  isCelebrating={isCelebrating}
                  colIndex={colIdx}
                />
              </div>

              <span className="max-w-full truncate font-display font-semibold text-[10.5px] sm:text-[13px] text-[#3B2E2E] tracking-tight mt-1">
                {name}
              </span>
              {solvedDuration && (
                <span className="text-[9.5px] sm:text-[10px] font-bold text-[#0D6E6E] tabular-nums leading-none mt-0.5 truncate max-w-full">
                  {solvedDuration}
                </span>
              )}
            </div>
          );
        })}

        {/* Puzzle Rows */}
        {level.rows.map((rowId, rowIdx) => {
          const isFirstRow = rowIdx === 0;
          const isLastRow = rowIdx === level.rows.length - 1;

          return (
            <React.Fragment key={rowId}>
              {/* Scenario-Tinted Row Header */}
              <div
                className={`flex items-center justify-center px-1.5 sm:px-2.5 min-h-[60px] sm:min-h-[68px] ${themeStyle.headerBg} border-l border-b border-r ${themeStyle.headerBorder} ${
                  isFirstRow ? 'border-t rounded-tl-xl' : ''
                } ${isLastRow ? 'rounded-bl-xl' : ''}`}
              >
                <span className="font-display font-semibold text-[12px] sm:text-[14px] text-[#3E2F2F] text-center leading-tight">
                  {ROW_LABELS[rowId]}
                </span>
              </div>

              {/* Row Cells */}
              {level.columnNames.map((colName, colIdx) => {
                const key = makeCellKey(rowId, colIdx);
                const cellSol = level.solution[rowId]?.[colIdx];
                const solValues = getSolutionValues(cellSol);
                const isSplit = isSplitSolution(cellSol);
                const placedItems = revealedItems[key] ?? [];
                const isFullySolved = solValues.length > 0 && placedItems.length >= solValues.length;
                const isPartiallySolved = isSplit && placedItems.length === 1;
                const lockRemaining = getLockRemaining(key);
                const isLocked = !isFullySolved && lockRemaining > 0;
                const isSelected = selectedCell === key;
                const isShaking = shakingCell === key;
                const isJustSolved = justSolvedCells.has(key);
                const isJustUnlocked = justUnlockedCells.has(key);
                const isHinted = hintCell === key;
                const cellGroup = sameGroupMap.get(key);
                const singleGroup = cellGroup?.single;
                const splitTopLeftGroup = cellGroup?.split?.[0] ?? null;
                const splitBottomRightGroup = cellGroup?.split?.[1] ?? null;
                const hasAnyColorMatch = Boolean(
                  singleGroup || splitTopLeftGroup || splitBottomRightGroup
                );
                const eliminatedList = eliminatedMap[key] ?? [];
                const totalOptions = level.options[rowId]?.length ?? 0;
                const remainingCount = Math.max(0, totalOptions - eliminatedList.length);

                const isBottomRight = isLastRow && colIdx === colCount - 1;

                // Inline box-shadow draws crisp same-value colored borders on single cells OR matching split halves!
                let borderShadow: string | undefined;
                if (singleGroup) {
                  borderShadow = isSelected
                    ? `inset 0 0 0 3px ${singleGroup.colorHex}, 0 0 0 2px #231F20`
                    : `inset 0 0 0 2.5px ${singleGroup.colorHex}`;
                } else if (splitTopLeftGroup || splitBottomRightGroup) {
                  const shadows: string[] = [];
                  if (splitTopLeftGroup) {
                    shadows.push(`inset 2.5px 2.5px 0 0 ${splitTopLeftGroup.colorHex}`);
                  }
                  if (splitBottomRightGroup) {
                    shadows.push(`inset -2.5px -2.5px 0 0 ${splitBottomRightGroup.colorHex}`);
                  }
                  if (isSelected) {
                    shadows.push('0 0 0 2px #231F20');
                  }
                  borderShadow = shadows.join(', ');
                }

                const sameBorderStyle: React.CSSProperties | undefined = borderShadow
                  ? { boxShadow: borderShadow }
                  : undefined;

                const singlePartnerNames = singleGroup
                  ? singleGroup.partnerCols.map((c) => level.columnNames[c]).join(', ')
                  : '';

                const solvedLabelText = placedItems
                  .map((v) => getUnifiedItemMeta(rowId, v).name)
                  .join(' & ');

                // For split cells, render each item in its exact matching half (slot 0 = top-left, slot 1 = bottom-right)
                const topLeftItem =
                  isSplit && placedItems.includes(cellSol[0]) ? cellSol[0] : null;
                const bottomRightItem =
                  isSplit && placedItems.includes(cellSol[1]) ? cellSol[1] : null;

                return (
                  <button
                    key={key}
                    type="button"
                    data-cell-key={key}
                    onClick={() => onSelectCell(key)}
                    style={sameBorderStyle}
                    title={
                      isSplit
                        ? `Split square (2 items): ${placedItems.length}/2 placed`
                        : singleGroup
                        ? `Matching ${singleGroup.colorName} border: shares an item with ${singlePartnerNames}`
                        : undefined
                    }
                    aria-label={
                      isFullySolved
                        ? `${colName} ${ROW_LABELS[rowId]}: ${solvedLabelText}`
                        : isLocked
                        ? `${colName} ${ROW_LABELS[rowId]}: Locked, ${lockRemaining} solves needed`
                        : isSplit
                        ? `Select split square ${colName} ${ROW_LABELS[rowId]} (${placedItems.length} of 2 placed)`
                        : `Select ${colName} ${ROW_LABELS[rowId]}${
                            singleGroup ? ` (matches ${singlePartnerNames})` : ''
                          }`
                    }
                    className={`relative flex items-center justify-center min-h-[60px] sm:min-h-[68px] p-1 border-r border-b overflow-hidden transition-transform duration-150 focus-visible:outline-none focus-visible:z-30 focus-visible:ring-2 focus-visible:ring-[#231F20] ${
                      isBottomRight ? 'rounded-br-xl' : ''
                    } ${
                      isLocked
                        ? 'bg-[#B9B4A1] border-[#96917E] hover:bg-[#C2BDAA]'
                        : isSplit
                        ? 'bg-[#F2F8F6] border-[#BFCBC7] hover:bg-[#E5F4F0]'
                        : 'bg-[#F6FBF9] border-[#BFCBC7] hover:bg-[#EAF6F3]'
                    } ${
                      hasAnyColorMatch ? 'z-10' : ''
                    } ${
                      isSelected && !hasAnyColorMatch
                        ? 'z-20 ring-[2.5px] ring-[#0D6E6E] ring-inset bg-[#E6F7F4]'
                        : isSelected && hasAnyColorMatch
                        ? 'z-20 bg-[#E6F7F4]'
                        : ''
                    } ${
                      isHinted
                        ? 'z-20 ring-[3px] ring-[#F59E0B] ring-inset bg-[#FEF9C3] animate-hint-pulse'
                        : ''
                    } ${isShaking ? 'animate-shake-wrong bg-[#FEE2E2]!' : ''} ${
                      isJustUnlocked ? 'animate-unlock-pop bg-[#FEF3C7]!' : ''
                    }`}
                  >
                    {/* Diagonal Split Line for 2-Object Duo Squares */}
                    {isSplit && (
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full pointer-events-none"
                      >
                        <line
                          x1="0"
                          y1="100"
                          x2="100"
                          y2="0"
                          stroke={isLocked ? '#8A8470' : '#B5ACA4'}
                          strokeWidth="2.4"
                        />
                      </svg>
                    )}

                    {/* Single-Cell Same-Value Top-Right Corner Fold Triangle */}
                    {singleGroup && (
                      <span
                        aria-hidden="true"
                        className="absolute top-0 right-0 w-0 h-0 pointer-events-none"
                        style={{
                          borderTopWidth: '14px',
                          borderLeftWidth: '14px',
                          borderTopStyle: 'solid',
                          borderLeftStyle: 'solid',
                          borderTopColor: singleGroup.colorHex,
                          borderLeftColor: 'transparent',
                        }}
                      />
                    )}

                    {/* Split-Square Top-Left Half Matching Corner Triangle */}
                    {splitTopLeftGroup && (
                      <span
                        aria-hidden="true"
                        className="absolute top-0 left-0 w-0 h-0 pointer-events-none"
                        style={{
                          borderTopWidth: '13px',
                          borderRightWidth: '13px',
                          borderTopStyle: 'solid',
                          borderRightStyle: 'solid',
                          borderTopColor: splitTopLeftGroup.colorHex,
                          borderRightColor: 'transparent',
                        }}
                      />
                    )}

                    {/* Split-Square Bottom-Right Half Matching Corner Triangle */}
                    {splitBottomRightGroup && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 right-0 w-0 h-0 pointer-events-none"
                        style={{
                          borderBottomWidth: '13px',
                          borderLeftWidth: '13px',
                          borderBottomStyle: 'solid',
                          borderLeftStyle: 'solid',
                          borderBottomColor: splitBottomRightGroup.colorHex,
                          borderLeftColor: 'transparent',
                        }}
                      />
                    )}

                    {/* Cell Content */}
                    {isLocked ? (
                      <PadlockIcon
                        count={lockRemaining}
                        className="relative z-10 w-9 h-10 sm:w-10 sm:h-11"
                      />
                    ) : isSplit ? (
                      /* Playable 2-Object Split Square: Top-Left half (slot 0) + Bottom-Right half (slot 1) */
                      <div className="relative z-10 w-full h-full min-h-[50px] sm:min-h-[58px]">
                        {/* Top-Left Half Slot */}
                        <div className="absolute top-0.5 left-0.5 flex items-center justify-center w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]">
                          {topLeftItem ? (
                            <div className={isJustSolved ? 'animate-pop-in' : ''}>
                              <UnifiedCellGraphic row={rowId} value={topLeftItem} size={23} />
                            </div>
                          ) : isSelected || isPartiallySolved ? (
                            <span
                              className="text-[11px] font-extrabold leading-none"
                              style={{ color: splitTopLeftGroup?.colorHex ?? '#0D6E6E' }}
                            >
                              ?
                            </span>
                          ) : null}
                        </div>

                        {/* Bottom-Right Half Slot */}
                        <div className="absolute bottom-0.5 right-0.5 flex items-center justify-center w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]">
                          {bottomRightItem ? (
                            <div className={isJustSolved ? 'animate-pop-in' : ''}>
                              <UnifiedCellGraphic row={rowId} value={bottomRightItem} size={23} />
                            </div>
                          ) : isSelected || isPartiallySolved ? (
                            <span
                              className="text-[11px] font-extrabold leading-none"
                              style={{ color: splitBottomRightGroup?.colorHex ?? '#0D6E6E' }}
                            >
                              ?
                            </span>
                          ) : null}
                        </div>

                        {/* Subtle remaining note indicator if player eliminated options before placing */}
                        {placedItems.length === 0 && eliminatedList.length > 0 && (
                          <span className="absolute bottom-0.5 left-1 text-[9px] font-extrabold text-[#0D6E6E] bg-white/80 px-1 rounded tabular-nums leading-tight">
                            {remainingCount} left
                          </span>
                        )}
                      </div>
                    ) : isFullySolved && placedItems[0] ? (
                      <div
                        className={`relative z-10 flex flex-col items-center justify-center ${
                          isJustSolved ? 'animate-pop-in' : ''
                        }`}
                      >
                        <UnifiedCellGraphic row={rowId} value={placedItems[0]} size={36} />
                      </div>
                    ) : (
                      /* Empty playable single cell — show pencil-note remaining badge if player crossed out options */
                      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
                        {eliminatedList.length > 0 ? (
                          <div className="flex flex-wrap items-center justify-center gap-0.5 max-w-[48px]">
                            {(level.options[rowId] ?? [])
                              .filter((opt) => !eliminatedList.includes(opt))
                              .slice(0, 4)
                              .map((opt) => (
                                <span
                                  key={opt}
                                  className="inline-block w-2 h-2 rounded-full bg-[#0D6E6E]/60"
                                  title={`Possible: ${getUnifiedItemMeta(rowId, opt).name}`}
                                />
                              ))}
                            <span className="w-full text-center text-[10px] font-bold text-[#0D6E6E] tabular-nums leading-none mt-0.5">
                              {remainingCount} left
                            </span>
                          </div>
                        ) : isSelected ? (
                          <span className="text-[12px] font-extrabold text-[#0D6E6E]/80">?</span>
                        ) : null}
                      </div>
                    )}
                  </button>
                );
              })}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
