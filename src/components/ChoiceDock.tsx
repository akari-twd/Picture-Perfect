import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Pencil, CheckCircle2, Lock, X, Check } from 'lucide-react';
import {
  CellKey,
  CellValue,
  PuzzleLevel,
  getSolutionValues,
  isSplitSolution,
  makeCellKey,
  parseCellKey,
} from '../types/game';
import { ROW_LABELS, UnifiedCellGraphic, getUnifiedItemMeta } from './ScenarioIcons';
import { getSameValueGroupMap } from './RocketGrid';

interface ChoiceDockProps {
  level: PuzzleLevel;
  selectedCell: CellKey | null;
  revealedItems: Partial<Record<CellKey, CellValue[]>>;
  getLockRemaining: (key: CellKey) => number;
  eliminatedList: CellValue[];
  notesMode: boolean;
  onToggleNotesMode: () => void;
  onPickOption: (value: CellValue) => void;
  onUnlockWithEraser: () => void;
  erasersLeft: number;
  onCloseSelection: () => void;
}

interface PopoverPos {
  top: number;
  left: number;
  arrowLeft: number;
  placement: 'above' | 'below';
}

export const ChoiceDock: React.FC<ChoiceDockProps> = ({
  level,
  selectedCell,
  revealedItems,
  getLockRemaining,
  eliminatedList,
  notesMode,
  onToggleNotesMode,
  onPickOption,
  onUnlockWithEraser,
  erasersLeft,
  onCloseSelection,
}) => {
  const sameGroupMap = useMemo(() => getSameValueGroupMap(level), [level]);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<PopoverPos | null>(null);

  // Measure the selected grid cell and position the floating pop-out cleanly above or below it
  const recomputePosition = React.useCallback(() => {
    if (!selectedCell) {
      setPos(null);
      return;
    }
    const anchor = document.querySelector<HTMLElement>(
      `[data-cell-key="${selectedCell}"]`
    );
    if (!anchor) {
      setPos(null);
      return;
    }

    const rect = anchor.getBoundingClientRect();
    const popWidth = popoverRef.current?.offsetWidth ?? 310;
    const popHeight = popoverRef.current?.offsetHeight ?? 155;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 10;
    const gap = 10;

    const spaceAbove = rect.top - margin;
    const spaceBelow = vh - rect.bottom - margin;
    const placement: 'above' | 'below' =
      spaceAbove >= popHeight + gap || spaceAbove >= spaceBelow ? 'above' : 'below';

    const rawTop =
      placement === 'above' ? rect.top - popHeight - gap : rect.bottom + gap;
    const top = Math.max(margin, Math.min(vh - popHeight - margin, rawTop));

    const anchorCenterX = rect.left + rect.width / 2;
    const rawLeft = anchorCenterX - popWidth / 2;
    const left = Math.max(margin, Math.min(vw - popWidth - margin, rawLeft));
    const arrowLeft = Math.max(20, Math.min(popWidth - 20, anchorCenterX - left));

    setPos({ top, left, arrowLeft, placement });
  }, [selectedCell]);

  useLayoutEffect(() => {
    recomputePosition();
    const raf = requestAnimationFrame(recomputePosition);
    return () => cancelAnimationFrame(raf);
  }, [recomputePosition, notesMode, revealedItems, eliminatedList.length]);

  useEffect(() => {
    if (!selectedCell) return;
    window.addEventListener('resize', recomputePosition);
    window.addEventListener('scroll', recomputePosition, true);
    return () => {
      window.removeEventListener('resize', recomputePosition);
      window.removeEventListener('scroll', recomputePosition, true);
    };
  }, [selectedCell, recomputePosition]);

  // Dismiss when clicking outside the pop-out AND outside any grid cell
  useEffect(() => {
    if (!selectedCell) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (popoverRef.current?.contains(target)) return;
      if (target.closest('[data-cell-key]')) return;
      onCloseSelection();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseSelection();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCell, onCloseSelection]);

  if (!selectedCell) return null;

  const { row, col } = parseCellKey(selectedCell);
  const colName = level.columnNames[col] ?? `Column ${col + 1}`;
  const cellSol = level.solution[row]?.[col];
  const solValues = getSolutionValues(cellSol);
  const isSplit = isSplitSolution(cellSol);
  const placedInCell = revealedItems[selectedCell] ?? [];
  const isFullySolved = solValues.length > 0 && placedInCell.length >= solValues.length;
  const lockRemaining = getLockRemaining(selectedCell);
  const options = level.options[row] ?? [];
  const cellGroup = sameGroupMap.get(selectedCell);
  const singleGroup = cellGroup?.single;
  const splitTopLeftGroup = cellGroup?.split?.[0] ?? null;
  const splitBottomRightGroup = cellGroup?.split?.[1] ?? null;
  const partnerNames = singleGroup
    ? singleGroup.partnerCols.map((c) => level.columnNames[c]).join(' & ')
    : '';

  const placedCounts = new Map<CellValue, number>();
  level.columnNames.forEach((_, cIdx) => {
    const k = makeCellKey(row, cIdx);
    const items = revealedItems[k] ?? [];
    for (const v of items) {
      placedCounts.set(v, (placedCounts.get(v) ?? 0) + 1);
    }
  });

  const hasUnplacedUnlockedPartner = (opt: CellValue): boolean =>
    level.columnNames.some((_, cIdx) => {
      const ck = makeCellKey(row, cIdx);
      if (getLockRemaining(ck) > 0) return false;
      const cellVals = getSolutionValues(level.solution[row]?.[cIdx]);
      const placed = revealedItems[ck] ?? [];
      return cellVals.includes(opt) && !placed.includes(opt);
    });

  const style: React.CSSProperties = pos
    ? {
        position: 'fixed',
        top: pos.top,
        left: pos.left,
        zIndex: 45,
      }
    : {
        position: 'fixed',
        top: -9999,
        left: -9999,
        zIndex: 45,
        visibility: 'hidden',
      };

  const arrowPointer = pos && (
    <span
      aria-hidden="true"
      className={`absolute w-3.5 h-3.5 rotate-45 border-[#231F20] pointer-events-none ${
        lockRemaining > 0 && !isFullySolved ? 'bg-[#FBF6E2]' : 'bg-white'
      } ${
        pos.placement === 'above'
          ? '-bottom-[8px] border-r-[2.5px] border-b-[2.5px]'
          : '-top-[8px] border-l-[2.5px] border-t-[2.5px]'
      }`}
      style={{ left: pos.arrowLeft - 7 }}
    />
  );

  // Compact pop-out for an already-solved box (single or 2-item split square)
  if (isFullySolved) {
    const solvedNames = placedInCell
      .map((v) => getUnifiedItemMeta(row, v).name)
      .join(' & ');

    return createPortal(
      <div
        ref={popoverRef}
        style={style}
        role="dialog"
        aria-label={`${colName} ${ROW_LABELS[row]}`}
        className="w-max max-w-[300px] rounded-2xl bg-white border-[2.5px] border-[#231F20] px-3.5 py-2.5 shadow-[0_6px_18px_rgba(27,38,48,0.22)] animate-pop-in"
      >
        {arrowPointer}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1 shrink-0">
            {placedInCell.map((val, idx) => (
              <React.Fragment key={val}>
                {idx > 0 && <span className="text-[#94A3B8] font-bold text-[12px]">/</span>}
                <UnifiedCellGraphic row={row} value={val} size={isSplit ? 26 : 30} />
              </React.Fragment>
            ))}
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold text-[13.5px] text-[#2B2524] leading-tight whitespace-nowrap">
              {colName} · {ROW_LABELS[row]}
            </p>
            <p className="text-[12px] font-extrabold text-[#0D6E6E] truncate">
              {solvedNames}
            </p>
          </div>
          <button
            type="button"
            onClick={onCloseSelection}
            className="ml-1 p-1 rounded-lg text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#2B2524]"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>,
      document.body
    );
  }

  // Compact pop-out for a locked padlock box
  if (lockRemaining > 0) {
    return createPortal(
      <div
        ref={popoverRef}
        style={style}
        role="dialog"
        aria-label={`${colName} ${ROW_LABELS[row]} is locked`}
        className="w-[290px] sm:w-[310px] rounded-2xl bg-[#FBF6E2] border-[2.5px] border-[#231F20] p-3.5 shadow-[0_8px_22px_rgba(27,38,48,0.26)] animate-pop-in"
      >
        {arrowPointer}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FACC15] border-2 border-[#231F20] flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4 text-[#231F20]" />
            </div>
            <div>
              <p className="font-display font-bold text-[14px] text-[#3B2E1E] leading-tight">
                Locked ({lockRemaining} left)
              </p>
              <p className="text-[12px] font-bold text-[#6E5634] leading-snug mt-0.5">
                Solve {lockRemaining} more {lockRemaining === 1 ? 'item' : 'items'} to unlock
                {isSplit ? ' this 2-item split square.' : '.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseSelection}
            className="p-1 rounded-lg text-[#6E5634] hover:bg-[#EFE4BC]"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {singleGroup && (
          <p className="mt-2 text-[11.5px] font-extrabold" style={{ color: singleGroup.colorHex }}>
            Same {singleGroup.colorName} border as {partnerNames}.
          </p>
        )}

        <button
          type="button"
          onClick={onUnlockWithEraser}
          disabled={erasersLeft <= 0}
          className={`w-full mt-2.5 py-2 px-3 rounded-xl font-display font-bold text-[13px] border-2 border-[#231F20] transition-transform active:scale-95 ${
            erasersLeft > 0
              ? 'bg-[#EF4444] text-white shadow-[0_2px_0_#231F20] hover:bg-[#DC2626]'
              : 'bg-[#E2E8F0] text-[#94A3B8] border-[#CBD5E1] cursor-not-allowed'
          }`}
        >
          Unlock Early with Eraser ({erasersLeft})
        </button>
      </div>,
      document.body
    );
  }

  const remainingToPlace = Math.max(0, solValues.length - placedInCell.length);

  // Main Floating Pop-Out Choice Bubble right beside the clicked grid box
  return createPortal(
    <div
      ref={popoverRef}
      style={style}
      role="dialog"
      aria-label={`Choose ${ROW_LABELS[row]} for ${colName}`}
      className="w-[min(94vw,376px)] rounded-2xl bg-white border-[2.5px] border-[#231F20] p-3 shadow-[0_10px_28px_rgba(27,38,48,0.28)] animate-pop-in"
    >
      {arrowPointer}

      {/* Compact Top Bar: Box Label + Place/Cross Out Toggle + Close */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="font-display font-bold text-[14px] text-[#2B2524] truncate">
            {colName}
          </span>
          <span className="text-[#94A3B8]" aria-hidden="true">·</span>
          <span className="text-[12.5px] font-extrabold text-[#0D6E6E] whitespace-nowrap">
            {ROW_LABELS[row]}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <div className="flex items-center p-0.5 rounded-lg bg-[#EEF5F7] border border-[#CBDCE3]">
            <button
              type="button"
              onClick={() => notesMode && onToggleNotesMode()}
              className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-extrabold whitespace-nowrap transition-colors ${
                !notesMode
                  ? 'bg-[#0D6E6E] text-white'
                  : 'text-[#526B7A] hover:text-[#2B2524]'
              }`}
            >
              <CheckCircle2 className="w-3 h-3" />
              Place
            </button>
            <button
              type="button"
              onClick={() => !notesMode && onToggleNotesMode()}
              className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-extrabold whitespace-nowrap transition-colors ${
                notesMode
                  ? 'bg-[#B45309] text-white'
                  : 'text-[#526B7A] hover:text-[#2B2524]'
              }`}
            >
              <Pencil className="w-3 h-3" />
              Cross Out
            </button>
          </div>

          <button
            type="button"
            onClick={onCloseSelection}
            className="p-1 rounded-lg text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#2B2524]"
            aria-label="Close choices"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Split-Square 2-Object Indicator Strip */}
      {isSplit && (
        <div className="mb-2 px-2.5 py-1.5 rounded-lg border border-[#0D6E6E]/35 bg-[#ECFDF5] text-[#065F46] text-[11.5px] font-extrabold flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5">
            <svg viewBox="0 0 18 18" className="w-4 h-4 shrink-0" aria-hidden="true">
              <rect
                x="1.5"
                y="1.5"
                width="15"
                height="15"
                rx="3"
                fill="#FFFFFF"
                stroke="#0D6E6E"
                strokeWidth="1.8"
              />
              <line x1="2" y1="16" x2="16" y2="2" stroke="#0D6E6E" strokeWidth="1.8" />
            </svg>
            <span>
              Split Square · Pick {remainingToPlace} {remainingToPlace === 1 ? 'more item' : 'items'}
            </span>
          </span>
          <span className="px-1.5 py-0.5 rounded bg-white border border-[#0D6E6E]/30 text-[#0D6E6E] tabular-nums">
            {placedInCell.length}/2
          </span>
        </div>
      )}

      {/* Same-Value Border Visual Clue Strip (single cell OR split halves!) */}
      {singleGroup && (
        <div
          className="mb-2 px-2.5 py-1 rounded-lg border text-[11px] font-extrabold flex items-center gap-1.5"
          style={{
            borderColor: singleGroup.colorHex,
            color: singleGroup.colorHex,
            backgroundColor: `${singleGroup.colorHex}12`,
          }}
        >
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-[2px] shrink-0 border-2"
            style={{
              borderColor: singleGroup.colorHex,
              backgroundColor: `${singleGroup.colorHex}33`,
            }}
          />
          <span className="truncate">
            Same {singleGroup.colorName} border as {partnerNames}
          </span>
        </div>
      )}

      {(splitTopLeftGroup || splitBottomRightGroup) && (
        <div className="mb-2 flex flex-col gap-1">
          {splitTopLeftGroup && (
            <div
              className="px-2.5 py-1 rounded-lg border text-[11px] font-extrabold flex items-center gap-1.5"
              style={{
                borderColor: splitTopLeftGroup.colorHex,
                color: splitTopLeftGroup.colorHex,
                backgroundColor: `${splitTopLeftGroup.colorHex}12`,
              }}
            >
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-[2px] shrink-0 border-2"
                style={{
                  borderColor: splitTopLeftGroup.colorHex,
                  backgroundColor: `${splitTopLeftGroup.colorHex}33`,
                }}
              />
              <span className="truncate">
                Top-left half matches{' '}
                {splitTopLeftGroup.partnerCols.map((c) => level.columnNames[c]).join(' & ')}
              </span>
            </div>
          )}
          {splitBottomRightGroup && (
            <div
              className="px-2.5 py-1 rounded-lg border text-[11px] font-extrabold flex items-center gap-1.5"
              style={{
                borderColor: splitBottomRightGroup.colorHex,
                color: splitBottomRightGroup.colorHex,
                backgroundColor: `${splitBottomRightGroup.colorHex}12`,
              }}
            >
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-[2px] shrink-0 border-2"
                style={{
                  borderColor: splitBottomRightGroup.colorHex,
                  backgroundColor: `${splitBottomRightGroup.colorHex}33`,
                }}
              />
              <span className="truncate">
                Bottom-right half matches{' '}
                {splitBottomRightGroup.partnerCols.map((c) => level.columnNames[c]).join(' & ')}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Tactile Choice Buttons Row */}
      <div
        className="grid gap-1.5"
        style={{
          gridTemplateColumns: `repeat(${Math.min(options.length, 5)}, minmax(0, 1fr))`,
        }}
      >
        {options.map((opt, idx) => {
          const isAlreadyInThisCell = placedInCell.includes(opt);
          const placedCount = placedCounts.get(opt) ?? 0;
          const isAlreadyChosen =
            isAlreadyInThisCell || (placedCount > 0 && !hasUnplacedUnlockedPartner(opt));
          const isEliminated = !isAlreadyChosen && eliminatedList.includes(opt);
          const isDisabled = isAlreadyChosen || (!notesMode && isEliminated);
          const label = getUnifiedItemMeta(row, opt).name;

          return (
            <button
              key={opt}
              type="button"
              disabled={isDisabled}
              aria-disabled={isDisabled}
              onClick={() => {
                if (!isDisabled) onPickOption(opt);
              }}
              onContextMenu={(e) => {
                e.preventDefault();
                if (!notesMode && !isAlreadyChosen) onToggleNotesMode();
              }}
              className={`group relative flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl border-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6E6E] ${
                isAlreadyInThisCell
                  ? 'bg-[#DCFCE7] border-[#4BB543] opacity-75 cursor-not-allowed'
                  : isAlreadyChosen
                  ? 'bg-[#EEF2F6] border-[#CBD5E1] opacity-45 grayscale-[35%] cursor-not-allowed'
                  : isEliminated
                  ? notesMode
                    ? 'bg-[#F8FAFC] border-[#CBD5E1] opacity-55 hover:opacity-85 active:scale-95'
                    : 'bg-[#F8FAFC] border-[#CBD5E1] opacity-40 cursor-not-allowed'
                  : notesMode
                  ? 'bg-[#FFFBEB] border-[#D97706]/55 hover:border-[#B45309] hover:bg-[#FEF3C7] active:scale-95'
                  : 'bg-[#F4FAF8] border-[#B6D2CC] hover:border-[#0D6E6E] hover:bg-[#E6F7F4] shadow-[0_2px_0_rgba(13,110,110,0.16)] active:scale-95'
              }`}
            >
              <span
                aria-hidden="true"
                className="hidden sm:inline-block absolute top-0.5 left-1 text-[9.5px] font-bold text-[#94A3B8] tabular-nums"
              >
                {idx + 1}
              </span>

              {isAlreadyInThisCell ? (
                <span
                  title="Placed in this split square"
                  className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#4BB543] text-white flex items-center justify-center"
                >
                  <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                </span>
              ) : isAlreadyChosen ? (
                <span
                  title="Already chosen"
                  className="absolute top-0.5 right-0.5 text-[9.5px] font-extrabold text-[#475569] bg-[#E2E8F0] px-1 rounded tabular-nums"
                >
                  {placedCount > 1 ? `${placedCount}×` : '✓'}
                </span>
              ) : placedCount > 0 ? (
                <span
                  title={`Placed ${placedCount}× in this row`}
                  className="absolute top-0.5 right-0.5 text-[9.5px] font-extrabold text-[#0D6E6E] bg-[#CCFBF1] px-1 rounded tabular-nums"
                >
                  {placedCount > 1 ? `${placedCount}×` : '✓'}
                </span>
              ) : null}

              <div className="relative flex items-center justify-center">
                <UnifiedCellGraphic row={row} value={opt} size={34} />
                {isEliminated && (
                  <svg
                    viewBox="0 0 40 40"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <line
                      x1="6"
                      y1="6"
                      x2="34"
                      y2="34"
                      stroke="#DC2626"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <line
                      x1="34"
                      y1="6"
                      x2="6"
                      y2="34"
                      stroke="#DC2626"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>

              <span
                className={`text-[10.5px] sm:text-[11px] font-extrabold leading-none text-center truncate max-w-full ${
                  isAlreadyInThisCell
                    ? 'text-[#15803D]'
                    : isAlreadyChosen || isEliminated
                    ? 'line-through text-[#94A3B8]'
                    : 'text-[#2B2524]'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>,
    document.body
  );
};
