import React, { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CellValue, ClueDefinition, ClueToken, PuzzleLevel, RowId } from '../types/game';
import { CoinIcon, EraserIcon, LightbulbIcon } from './GameIcons';
import { UnifiedCellGraphic, getUnifiedItemMeta } from './ScenarioIcons';
import { sound } from '../utils/sound';

interface ClueBoardProps {
  level: PuzzleLevel;
  checkedClues: Set<string>;
  onToggleClue: (clueId: string) => void;
  onHoverClue: (clue: ClueDefinition | null) => void;
  highlightedClueId: string | null;
  onUseHint: () => void;
  onUseEraser: () => void;
  onBuyHint: (qty: number, cost: number) => void;
  onBuyEraser: (qty: number, cost: number) => void;
  freeHints: number;
  hintCost: number;
  eraserCost: number;
  coins: number;
  erasers: number;
  hintMessage: string | null;
}

const ClueTokenSpan: React.FC<{ token: ClueToken; large?: boolean }> = ({
  token,
  large = false,
}) => {
  switch (token.type) {
    case 'text':
      return <span>{token.value}</span>;

    case 'item': {
      const meta = getUnifiedItemMeta(token.row, token.id);
      if (token.row === 'duration') {
        return (
          <span className="inline-flex align-middle mx-0.5 -mt-0.5">
            <UnifiedCellGraphic row={token.row} value={token.id} size={large ? 22 : 16} />
          </span>
        );
      }
      return (
        <span
          className="inline-flex items-center gap-1 align-baseline font-extrabold"
          style={{ color: meta.textHex }}
        >
          <span className="inline-flex align-middle -mt-0.5">
            <UnifiedCellGraphic row={token.row} value={token.id} size={large ? 24 : 16} />
          </span>
          <span>{token.label ?? meta.name}</span>
        </span>
      );
    }

    case 'column':
      return <span className="font-extrabold text-[#1E3A5F]">{token.label}</span>;
  }
};

/** Extract unique visual references with descriptors for the Clue Pop-Up legend */
function extractClueReferences(clue: ClueDefinition) {
  const seen = new Set<string>();
  const refs: Array<{ row: RowId; id: CellValue; name: string; descriptor: string }> = [];

  for (const tok of clue.tokens) {
    if (tok.type === 'item') {
      const meta = getUnifiedItemMeta(tok.row, tok.id);
      if (!meta.descriptor) continue;
      const k = `${tok.row}:${tok.id}`;
      if (!seen.has(k)) {
        seen.add(k);
        refs.push({
          row: tok.row,
          id: tok.id,
          name: meta.name,
          descriptor: meta.descriptor,
        });
      }
    }
  }
  return refs;
}

export const ClueBoard: React.FC<ClueBoardProps> = ({
  level,
  checkedClues,
  onToggleClue,
  onHoverClue,
  highlightedClueId,
  onUseHint,
  onUseEraser,
  onBuyHint,
  onBuyEraser,
  freeHints,
  hintCost,
  eraserCost,
  coins,
  erasers,
  hintMessage,
}) => {
  const [openClueIndex, setOpenClueIndex] = useState<number | null>(null);
  const [shopModal, setShopModal] = useState<'hint' | 'eraser' | null>(null);

  useEffect(() => {
    setOpenClueIndex(null);
    setShopModal(null);
  }, [level.id]);

  useEffect(() => {
    if (openClueIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setOpenClueIndex(null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        sound.tap();
        setOpenClueIndex((idx) =>
          idx === null ? null : (idx - 1 + level.clues.length) % level.clues.length
        );
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        sound.tap();
        setOpenClueIndex((idx) =>
          idx === null ? null : (idx + 1) % level.clues.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [openClueIndex, level.clues.length]);

  const totalClues = level.clues.length;
  const checkedCount = checkedClues.size;
  const pct = totalClues > 0 ? Math.round((checkedCount / totalClues) * 100) : 0;

  const activeClue = openClueIndex !== null ? level.clues[openClueIndex] ?? null : null;
  const activeClueChecked = activeClue ? checkedClues.has(activeClue.id) : false;
  const activeRefs = activeClue ? extractClueReferences(activeClue) : [];

  const handleHintClick = () => {
    if (freeHints > 0) {
      onUseHint();
    } else {
      sound.tap();
      setShopModal('hint');
    }
  };

  const handleEraserClick = () => {
    if (erasers > 0) {
      onUseEraser();
    } else {
      sound.tap();
      setShopModal('eraser');
    }
  };

  const hintPack3Cost = Math.round(hintCost * 2.5);
  const eraserPack3Cost = Math.round(eraserCost * 2.5);

  return (
    <section className="w-full flex flex-col">
      {/* Top Action Strip: Clues Counter Bar + Floating Red Hint & Eraser Power-Ups */}
      <div className="flex items-end justify-between gap-3 mb-2.5 px-0.5">
        <div className="relative flex items-center">
          <div className="relative z-10 w-11 h-11 rounded-full bg-[#3A6EA5] border-[3px] border-[#231F20] shadow-[0_2px_0_#231F20] flex items-center justify-center shrink-0">
            <span className="font-display font-bold text-[22px] text-white leading-none drop-shadow-[0_1px_0_#231F20]">
              ?
            </span>
          </div>
          <div className="relative -ml-4 pl-6 pr-4 h-9 min-w-[152px] sm:min-w-[168px] rounded-r-full bg-[#242424] border-2 border-[#231F20] overflow-hidden flex items-center shadow-[0_2px_0_rgba(0,0,0,0.2)]">
            <div
              className="absolute inset-y-0 left-0 bg-[#52C41A] transition-transform duration-300 origin-left"
              style={{
                width: '100%',
                transform: `scaleX(${pct / 100})`,
              }}
            />
            <span className="relative z-10 font-display font-semibold text-[14px] text-white tracking-wide tabular-nums whitespace-nowrap drop-shadow-[0_1px_1px_rgba(0,0,0,0.65)]">
              Clues: {checkedCount}/{totalClues}
            </span>
          </div>
        </div>

        {/* Floating Power-Up Buttons: Lightbulb Hint + Eraser (number badge disappears when 0; tap to buy with coins!) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleHintClick}
            title={
              freeHints > 0
                ? `Smart Hint (${freeHints} left)`
                : `No Smart Hints left — tap to buy with coins (${hintCost} coins)`
            }
            aria-label={
              freeHints > 0
                ? `Use smart hint, ${freeHints} remaining`
                : `Buy smart hints with coins`
            }
            className={`relative w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-full border-[3px] border-white shadow-[0_3px_0_rgba(0,0,0,0.28)] flex items-center justify-center transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6E6E] ${
              freeHints > 0
                ? 'bg-[#D93829] hover:bg-[#C42B1D]'
                : 'bg-[#7A8B9C] hover:bg-[#64748B]'
            }`}
          >
            <LightbulbIcon size={28} />
            {freeHints > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 rounded-full bg-[#4BB543] border-2 border-white text-white flex items-center justify-center font-display font-bold text-[11px] tabular-nums leading-none shadow-xs">
                {freeHints}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={handleEraserClick}
            title={
              erasers > 0
                ? `Magic Eraser (${erasers} left): eliminates 2 wrong options or unlocks a padlock`
                : `No Magic Erasers left — tap to buy with coins (${eraserCost} coins)`
            }
            aria-label={
              erasers > 0
                ? `Use magic eraser, ${erasers} remaining`
                : `Buy magic erasers with coins`
            }
            className={`relative w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-full border-[3px] border-white shadow-[0_3px_0_rgba(0,0,0,0.28)] flex items-center justify-center transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6E6E] ${
              erasers > 0
                ? 'bg-[#D93829] hover:bg-[#C42B1D]'
                : 'bg-[#7A8B9C] hover:bg-[#64748B]'
            }`}
          >
            <EraserIcon size={27} />
            {erasers > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 rounded-full bg-[#231F20] border-2 border-white text-white flex items-center justify-center font-display font-bold text-[11px] tabular-nums leading-none shadow-xs">
                {erasers}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Live Hint Nudge Banner */}
      {hintMessage && (
        <div className="mb-2.5 px-3.5 py-2.5 rounded-xl bg-[#FEF3C7] border-2 border-[#D97706] text-[#78350F] text-[13px] font-bold flex items-center justify-between gap-2 animate-pop-in">
          <span>{hintMessage}</span>
        </div>
      )}

      {/* Warm Kraft/Cork Wooden Clue Board */}
      <div className="relative rounded-2xl bg-[#BA9163] border-[4px] border-[#8F673E] p-2.5 sm:p-3.5 shadow-[0_6px_0_rgba(110,75,42,0.32),inset_0_2px_0_rgba(255,244,220,0.35)]">
        <span aria-hidden="true" className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-[#F5E7C6]" />
        <span aria-hidden="true" className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#F5E7C6]" />
        <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-[#F5E7C6]" />
        <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#F5E7C6]" />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2 pt-1.5 pl-1">
          {level.clues.map((clue, index) => {
            const isChecked = checkedClues.has(clue.id);
            const isHighlighted = highlightedClueId === clue.id;

            return (
              <div
                key={clue.id}
                onMouseEnter={() => onHoverClue(clue)}
                onMouseLeave={() => onHoverClue(null)}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => {
                    sound.tap();
                    setOpenClueIndex(index);
                  }}
                  aria-label={`Inspect clue ${index + 1}`}
                  className={`w-full h-full relative text-center rounded-xl px-2 sm:px-2.5 pt-3.5 pb-2.5 min-h-[82px] flex items-center justify-center border-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#231F20] ${
                    isHighlighted
                      ? 'bg-[#FFFBEB] border-[#D97706] ring-2 ring-[#F59E0B] shadow-[0_3px_0_#B45309] -translate-y-0.5'
                      : isChecked
                      ? 'bg-[#EFE6C7] border-[#8A6D4E]/60 opacity-65 hover:opacity-85'
                      : 'bg-[#FDF7DF] border-[#6A4A2E] shadow-[0_3px_0_rgba(78,51,28,0.4)] hover:bg-[#FFFBF0] hover:-translate-y-0.5'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[3px] rounded-[9px] border border-[#D4C39A]/80"
                  />

                  <p
                    className={`relative z-10 text-[12.5px] sm:text-[13.5px] leading-[1.38] font-bold text-[#251E19] ${
                      isChecked ? 'line-through decoration-[#6A4A2E]/60 text-[#5C4E3F]' : ''
                    }`}
                  >
                    {clue.tokens.map((tok, i) => (
                      <ClueTokenSpan key={i} token={tok} />
                    ))}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleClue(clue.id);
                  }}
                  aria-pressed={isChecked}
                  aria-label={isChecked ? `Uncheck clue ${index + 1}` : `Check off clue ${index + 1}`}
                  title={isChecked ? 'Mark as unused' : 'Check off clue'}
                  className={`absolute -top-1.5 -left-1.5 z-20 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-transform active:scale-90 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6E6E] ${
                    isChecked
                      ? 'bg-[#4BB543] border-[#231F20] text-white'
                      : 'bg-[#5B3D24] border-[#FCF6DB] text-transparent hover:bg-[#734E2E]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Enlarged Clue Pop-up Modal */}
      {activeClue && openClueIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#1B2630]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setOpenClueIndex(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Clue ${openClueIndex + 1} of ${totalClues}`}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[460px] rounded-3xl bg-[#BA9163] border-[4px] border-[#6A4A2E] p-3.5 sm:p-4 shadow-[0_12px_0_rgba(45,30,16,0.36)] animate-pop-in"
          >
            <div className="flex items-center justify-between gap-2 mb-3 px-1">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    sound.tap();
                    setOpenClueIndex((openClueIndex - 1 + totalClues) % totalClues);
                  }}
                  aria-label="Previous clue"
                  className="w-9 h-9 rounded-xl bg-[#FDF7DF] hover:bg-white border-2 border-[#5B3D24] text-[#3B2E1E] flex items-center justify-center shadow-[0_2px_0_#5B3D24] active:translate-y-0.5 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="font-display font-bold text-[15px] text-[#FFFDF5] px-2 tabular-nums drop-shadow-[0_1px_0_rgba(59,46,30,0.65)]">
                  Clue {openClueIndex + 1} / {totalClues}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    sound.tap();
                    setOpenClueIndex((openClueIndex + 1) % totalClues);
                  }}
                  aria-label="Next clue"
                  className="w-9 h-9 rounded-xl bg-[#FDF7DF] hover:bg-white border-2 border-[#5B3D24] text-[#3B2E1E] flex items-center justify-center shadow-[0_2px_0_#5B3D24] active:translate-y-0.5 transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setOpenClueIndex(null)}
                aria-label="Close clue pop-up"
                className="w-9 h-9 rounded-xl bg-[#FDF7DF] hover:bg-white border-2 border-[#5B3D24] text-[#3B2E1E] flex items-center justify-center shadow-[0_2px_0_#5B3D24] active:translate-y-0.5 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-2xl bg-[#FDF7DF] border-[3px] border-[#5B3D24] px-5 sm:px-7 py-7 text-center shadow-[inset_0_2px_0_rgba(255,255,255,0.6)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[5px] rounded-[12px] border border-[#D4C39A]"
              />

              <p
                className={`relative z-10 text-[19px] sm:text-[22px] leading-[1.45] font-bold text-[#251E19] text-balance ${
                  activeClueChecked ? 'line-through decoration-[#6A4A2E]/60 text-[#6B5B4A]' : ''
                }`}
              >
                {activeClue.tokens.map((tok, i) => (
                  <ClueTokenSpan key={i} token={tok} large />
                ))}
              </p>

              {activeRefs.length > 0 && (
                <div className="relative z-10 mt-5 pt-4 border-t border-[#DFCFA6] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[12.5px] font-bold text-[#5C4A35]">
                  {activeRefs.map((ref) => (
                    <div key={`${ref.row}-${ref.id}`} className="inline-flex items-center gap-1.5">
                      <UnifiedCellGraphic row={ref.row} value={ref.id} size={22} />
                      <span>
                        <strong className="text-[#2B2524]">{ref.name}</strong>
                        {' · '}
                        {ref.descriptor}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onToggleClue(activeClue.id)}
                className={`flex-1 py-2.5 px-4 rounded-xl font-display font-bold text-[15px] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
                  activeClueChecked
                    ? 'bg-[#EFE6C7] text-[#3B2E1E] hover:bg-[#E7DAB0]'
                    : 'bg-[#4BB543] text-white hover:bg-[#3FA138]'
                }`}
              >
                <Check className="w-4 h-4 stroke-[3.5]" />
                {activeClueChecked ? 'Checked Off (Undo)' : 'Check Off Clue'}
              </button>

              <button
                type="button"
                onClick={() => setOpenClueIndex(null)}
                className="py-2.5 px-5 rounded-xl bg-[#FDF7DF] hover:bg-white text-[#3B2E1E] font-display font-bold text-[15px] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all whitespace-nowrap"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Buy Smart Hints / Magic Erasers with Coins Modal */}
      {shopModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1B2630]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setShopModal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={shopModal === 'hint' ? 'Buy Smart Hints' : 'Buy Magic Erasers'}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[390px] rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.24)] p-5 sm:p-6 text-center animate-pop-in"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#242424] text-white font-display font-bold text-[13px] tabular-nums">
                <CoinIcon size={16} />
                {coins.toLocaleString()}
              </div>
              <button
                type="button"
                onClick={() => setShopModal(null)}
                aria-label="Close shop"
                className="w-8 h-8 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] flex items-center justify-center text-[#2B2524]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mx-auto w-14 h-14 rounded-full bg-[#D93829] border-[3px] border-[#231F20] shadow-[0_3px_0_#231F20] flex items-center justify-center mb-3">
              {shopModal === 'hint' ? <LightbulbIcon size={30} /> : <EraserIcon size={29} />}
            </div>

            <h3 className="font-display font-bold text-[22px] text-[#2B2524] leading-tight">
              {shopModal === 'hint' ? 'Out of Smart Hints!' : 'Out of Magic Erasers!'}
            </h3>
            <p className="mt-1 text-[13.5px] font-bold text-[#5D7282]">
              {shopModal === 'hint'
                ? 'Buy more Smart Hints with your coins to reveal any square.'
                : 'Buy more Magic Erasers with your coins to cross out wrong items or unlock padlocks.'}
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              {shopModal === 'hint' ? (
                <>
                  <button
                    type="button"
                    disabled={coins < hintCost}
                    onClick={() => {
                      if (coins < hintCost) return;
                      sound.unlock();
                      onBuyHint(1, hintCost);
                      setShopModal(null);
                    }}
                    className={`w-full py-3 px-4 rounded-2xl font-display font-bold text-[15.5px] border-2 border-[#231F20] inline-flex items-center justify-between transition-all ${
                      coins >= hintCost
                        ? 'bg-[#4BB543] hover:bg-[#3EA137] text-white shadow-[0_3px_0_#231F20] active:translate-y-0.5'
                        : 'bg-[#E2E8F0] text-[#94A3B8] border-[#CBD5E1] cursor-not-allowed'
                    }`}
                  >
                    <span>+1 Smart Hint</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <CoinIcon size={17} /> {hintCost}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={coins < hintPack3Cost}
                    onClick={() => {
                      if (coins < hintPack3Cost) return;
                      sound.unlock();
                      onBuyHint(3, hintPack3Cost);
                      setShopModal(null);
                    }}
                    className={`w-full py-3 px-4 rounded-2xl font-display font-bold text-[15.5px] border-2 border-[#231F20] inline-flex items-center justify-between transition-all ${
                      coins >= hintPack3Cost
                        ? 'bg-[#0D6E6E] hover:bg-[#095959] text-white shadow-[0_3px_0_#231F20] active:translate-y-0.5'
                        : 'bg-[#E2E8F0] text-[#94A3B8] border-[#CBD5E1] cursor-not-allowed'
                    }`}
                  >
                    <span>+3 Smart Hints (Save!)</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <CoinIcon size={17} /> {hintPack3Cost}
                    </span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={coins < eraserCost}
                    onClick={() => {
                      if (coins < eraserCost) return;
                      sound.unlock();
                      onBuyEraser(1, eraserCost);
                      setShopModal(null);
                    }}
                    className={`w-full py-3 px-4 rounded-2xl font-display font-bold text-[15.5px] border-2 border-[#231F20] inline-flex items-center justify-between transition-all ${
                      coins >= eraserCost
                        ? 'bg-[#4BB543] hover:bg-[#3EA137] text-white shadow-[0_3px_0_#231F20] active:translate-y-0.5'
                        : 'bg-[#E2E8F0] text-[#94A3B8] border-[#CBD5E1] cursor-not-allowed'
                    }`}
                  >
                    <span>+1 Magic Eraser</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <CoinIcon size={17} /> {eraserCost}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={coins < eraserPack3Cost}
                    onClick={() => {
                      if (coins < eraserPack3Cost) return;
                      sound.unlock();
                      onBuyEraser(3, eraserPack3Cost);
                      setShopModal(null);
                    }}
                    className={`w-full py-3 px-4 rounded-2xl font-display font-bold text-[15.5px] border-2 border-[#231F20] inline-flex items-center justify-between transition-all ${
                      coins >= eraserPack3Cost
                        ? 'bg-[#0D6E6E] hover:bg-[#095959] text-white shadow-[0_3px_0_#231F20] active:translate-y-0.5'
                        : 'bg-[#E2E8F0] text-[#94A3B8] border-[#CBD5E1] cursor-not-allowed'
                    }`}
                  >
                    <span>+3 Magic Erasers (Save!)</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <CoinIcon size={17} /> {eraserPack3Cost}
                    </span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setShopModal(null)}
                className="w-full py-2.5 rounded-xl bg-[#F4F9FD] hover:bg-[#E4F0F8] text-[#496275] font-display font-bold text-[14px] border-2 border-[#CBDCE7]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
