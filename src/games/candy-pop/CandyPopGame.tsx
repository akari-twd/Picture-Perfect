import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Home,
  Lock,
  Map,
  Music,
  RotateCcw,
  Settings,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CandyBoosterType,
  CandyColor,
  CandyLevelConfig,
  CandyProgress,
  CandySpecial,
  FishFlight,
  FloatingScore,
  GridPos,
  LineBeam,
} from './types';
import {
  CANDY_COLOR_HEX,
  CANDY_COLOR_NAMES,
  CANDY_LEVELS,
  CANDY_STAGES,
  TOTAL_CANDY_LEVELS,
  getCandyLevelById,
  getHighestUnlockedCandyLevel,
  isCandyLevelUnlocked,
} from './levels';
import {
  CandyBoard,
  CandyTransform,
  applyGravityAndRefill,
  cloneBoard,
  createCandyTile,
  evaluateSingleSpecialActivation,
  evaluateSpecialSwap,
  expandChainReactions,
  findAnyValidMove,
  findMatchGroups,
  generateInitialBoard,
  isAdjacent,
  isValidSwap,
  posKey,
  shuffleBoard,
} from './engine';
import { CandySprite, FrostingTileIcon, LicoriceCageOverlay, LollipopHammerIcon } from './CandyArt';
import { CoinIcon } from '../../components/GameIcons';
import { StarIcon } from '../../components/Modals';
import { sound } from '../../utils/sound';
import {
  candyMusic,
  playComboVoice,
  playSugarCrush,
  preloadCandyAudio,
  stopCandyVoice,
} from './audio';

const HAMMER_COST = 30;
const SHUFFLE_COST = 25;
const COLOR_BOMB_COST = 40;
const COCONUT_WHEEL_COST = 45;
const EXTRA_MOVES_COST = 50;

const COMBO_CALLOUTS = [
  '',
  'Sweet!',
  'Sweet!',
  'Tasty!',
  'Juicy!',
  'Delicious!',
  'Divine!',
  'Marvelous!',
];

interface CandyPopGameProps {
  candyProgress: CandyProgress;
  onUpdateCandyProgress: React.Dispatch<React.SetStateAction<CandyProgress>>;
  coins: number;
  onAddCoins: (amount: number) => void;
  onSpendCoins: (amount: number) => boolean;
  musicEnabled: boolean;
  musicVolume: number;
  isSynthPreviewing?: boolean;
  onToggleMusic: () => void;
  onOpenSettings: () => void;
  onGoHome: () => void;
}

type ModalPhase = 'PLAYING' | 'VICTORY' | 'OUT_OF_MOVES';

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function computeStars(score: number, thresholds: [number, number, number]): number {
  if (score >= thresholds[2]) return 3;
  if (score >= thresholds[1]) return 2;
  if (score >= thresholds[0]) return 1;
  return 1; // Always award at least 1 star for completing all level goals
}

interface CandyCellProps {
  row: number;
  col: number;
  tileId: number | null;
  color: CandyColor | null;
  special: CandySpecial;
  dropRows: number;
  justCreated: boolean;
  frostLayers: number;
  isLocked: boolean;
  isHardLevel: boolean;
  isSelected: boolean;
  isWrong: boolean;
  isClearing: boolean;
  isTransforming: boolean;
  isWrappedArmed: boolean;
  isHinted: boolean;
  hammerArmed: boolean;
  onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLButtonElement>) => void;
  onPointerUp: () => void;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const CandyCell: React.FC<CandyCellProps> = React.memo(
  ({
    row,
    col,
    tileId,
    color,
    special,
    dropRows,
    justCreated,
    frostLayers,
    isLocked,
    isHardLevel,
    isSelected,
    isWrong,
    isClearing,
    isTransforming,
    isWrappedArmed,
    isHinted,
    hammerArmed,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onClick,
  }) => {
    const isCheckerAlt = (row + col) % 2 === 0;
    const cellBg =
      frostLayers === 2
        ? 'bg-[#7DD3FC] border-[#0369A1] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]'
        : frostLayers === 1
        ? 'bg-[#CFEFFF] border-[#38BDF8] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)]'
        : isHardLevel
        ? isCheckerAlt
          ? 'bg-[#465375] border-[#2C3754]'
          : 'bg-[#3C4868] border-[#28324D]'
        : isCheckerAlt
        ? 'bg-[#FFF9FC]/92 border-[#F4CFE0]'
        : 'bg-[#FEEBF4]/92 border-[#F0C1D6]';

    const animClass = isClearing
      ? 'animate-candy-pop'
      : isTransforming
      ? 'animate-candy-transform'
      : justCreated
      ? 'animate-pop-in'
      : dropRows > 0
      ? 'animate-candy-drop'
      : isHinted
      ? 'animate-candy-hint'
      : '';

    const dropStyle =
      dropRows > 0
        ? ({ '--candy-drop-y': `${-Math.min(dropRows, 5) * 44}px` } as React.CSSProperties)
        : undefined;

    return (
      <button
        type="button"
        data-r={row}
        data-c={col}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onClick={onClick}
        aria-label={
          color
            ? `${CANDY_COLOR_NAMES[color]}${special !== 'none' ? ` (${special})` : ''}${
                isLocked ? ' locked' : ''
              } row ${row + 1} column ${col + 1}`
            : `Empty square row ${row + 1} column ${col + 1}`
        }
        className={`relative rounded-xl sm:rounded-2xl border-2 flex items-center justify-center p-0.5 sm:p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${cellBg} ${
          isSelected ? 'ring-3 ring-[#FACC15] border-[#231F20] scale-[1.06] z-10' : ''
        } ${isTransforming ? 'ring-3 ring-[#FEF08A] z-10' : ''} ${
          isWrappedArmed ? 'ring-3 ring-[#FB923C] animate-candy-hint z-10' : ''
        } ${isWrong ? 'animate-shake-wrong' : ''} ${
          hammerArmed ? 'hover:ring-2 hover:ring-[#E11D48] cursor-crosshair' : ''
        }`}
      >
        {frostLayers === 2 && (
          <span
            aria-hidden="true"
            className="absolute inset-0.5 rounded-lg border-2 border-white/75 pointer-events-none"
          />
        )}

        {tileId !== null && color !== null && (
          <div
            key={tileId}
            style={dropStyle}
            className={`w-full h-full flex items-center justify-center pointer-events-none ${animClass}`}
          >
            <CandySprite color={color} special={special} className="w-full h-full" />
          </div>
        )}

        {isLocked && <LicoriceCageOverlay />}
      </button>
    );
  }
);

CandyCell.displayName = 'CandyCell';

export const CandyPopGame: React.FC<CandyPopGameProps> = ({
  candyProgress,
  onUpdateCandyProgress,
  coins,
  onAddCoins,
  onSpendCoins,
  musicEnabled,
  musicVolume,
  isSynthPreviewing = false,
  onToggleMusic,
  onOpenSettings,
  onGoHome,
}) => {
  const frontierLevelId = useMemo(
    () => getHighestUnlockedCandyLevel(candyProgress.completedLevels),
    [candyProgress.completedLevels]
  );

  const [activeLevelId, setActiveLevelId] = useState<number>(() => frontierLevelId);
  const level: CandyLevelConfig = useMemo(
    () => getCandyLevelById(activeLevelId),
    [activeLevelId]
  );
  const blockedSet = useMemo(() => new Set(level.blocked), [level.blocked]);
  const isHardLevel = level.difficulty === 'hard';

  const [board, setBoard] = useState<CandyBoard>(() => generateInitialBoard(level));
  const [frosting, setFrosting] = useState<Record<string, number>>(() => ({ ...level.frosting }));
  const [locks, setLocks] = useState<Set<string>>(() => new Set(level.locks));
  const [movesLeft, setMovesLeft] = useState<number>(level.moves);
  const [score, setScore] = useState<number>(0);
  const [collected, setCollected] = useState<Partial<Record<CandyColor, number>>>({});
  const [phase, setPhase] = useState<ModalPhase>('PLAYING');
  const [isBusy, setIsBusy] = useState<boolean>(false);

  const [selectedPos, setSelectedPos] = useState<GridPos | null>(null);
  const [wrongPair, setWrongPair] = useState<Set<string>>(new Set());
  const [clearingKeys, setClearingKeys] = useState<Set<string>>(new Set());
  const [transformingKeys, setTransformingKeys] = useState<Set<string>>(new Set());
  const [zapLines, setZapLines] = useState<CandyTransform[]>([]);
  const [hintPair, setHintPair] = useState<Set<string>>(new Set());
  const [beams, setBeams] = useState<LineBeam[]>([]);
  const [fishFlights, setFishFlights] = useState<FishFlight[]>([]);
  const [floatingScores, setFloatingScores] = useState<FloatingScore[]>([]);
  const [callout, setCallout] = useState<string | null>(null);
  const [hammerArmed, setHammerArmed] = useState<boolean>(false);

  const [showLevelModal, setShowLevelModal] = useState<boolean>(false);
  const [buyBoosterModal, setBuyBoosterModal] = useState<CandyBoosterType | null>(null);
  const [victoryMeta, setVictoryMeta] = useState<{
    starsEarned: number;
    moveBonus: number;
    coinsEarned: number;
    isNewBest: boolean;
  }>({ starsEarned: 3, moveBonus: 0, coinsEarned: 0, isNewBest: false });

  // Refs for cancellation-safe async animations and drag/swipe gestures
  const runTokenRef = useRef<number>(0);
  const beamIdRef = useRef<number>(1);
  const fishIdRef = useRef<number>(1);
  const floatIdRef = useRef<number>(1);
  const boardGridRef = useRef<HTMLDivElement | null>(null);
  const boardSizeRef = useRef<{ width: number; height: number }>({ width: 400, height: 400 });
  const dragOriginRef = useRef<{ row: number; col: number; x: number; y: number } | null>(null);
  const didSwipeRef = useRef<boolean>(false);
  const scoreRef = useRef<number>(0);
  const collectedRef = useRef<Partial<Record<CandyColor, number>>>({});
  const frostingRef = useRef<Record<string, number>>({ ...level.frosting });
  const locksRef = useRef<Set<string>>(new Set(level.locks));
  const movesRef = useRef<number>(level.moves);

  scoreRef.current = score;
  collectedRef.current = collected;
  frostingRef.current = frosting;
  locksRef.current = locks;
  movesRef.current = movesLeft;

  // Cache board pixel size via ResizeObserver so Fish flight animations never force layout reflow
  useEffect(() => {
    const el = boardGridRef.current;
    if (!el) return;
    const updateSize = () => {
      boardSizeRef.current = { width: el.clientWidth || 400, height: el.clientHeight || 400 };
    };
    updateSize();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateSize);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const triggerCallout = useCallback((text: string) => {
    setCallout(text);
    window.setTimeout(() => {
      setCallout((prev) => (prev === text ? null : prev));
    }, 950);
  }, []);

  const addFloatingScore = useCallback((row: number, col: number, text: string, accent?: string) => {
    const id = ++floatIdRef.current;
    setFloatingScores((prev) => [...prev.slice(-8), { id, row, col, text, accent }]);
    window.setTimeout(() => {
      setFloatingScores((prev) => prev.filter((item) => item.id !== id));
    }, 820);
  }, []);

  const startLevel = useCallback((levelId: number) => {
    runTokenRef.current += 1;
    stopCandyVoice();
    const cfg = getCandyLevelById(levelId);
    const freshBoard = generateInitialBoard(cfg);
    const freshFrosting = { ...cfg.frosting };
    const freshLocks = new Set(cfg.locks);
    setActiveLevelId(cfg.id);
    setBoard(freshBoard);
    setFrosting(freshFrosting);
    frostingRef.current = freshFrosting;
    setLocks(freshLocks);
    locksRef.current = freshLocks;
    setMovesLeft(cfg.moves);
    movesRef.current = cfg.moves;
    setScore(0);
    scoreRef.current = 0;
    setCollected({});
    collectedRef.current = {};
    setPhase('PLAYING');
    setIsBusy(false);
    setSelectedPos(null);
    setWrongPair(new Set());
    setClearingKeys(new Set());
    setTransformingKeys(new Set());
    setZapLines([]);
    setHintPair(new Set());
    setBeams([]);
    setFishFlights([]);
    setFloatingScores([]);
    setCallout(null);
    setHammerArmed(false);
    setShowLevelModal(false);
    onUpdateCandyProgress((prev) => ({ ...prev, currentLevelId: cfg.id }));
  }, [onUpdateCandyProgress]);

  // Preload voice clips & stop music/voices cleanly on unmount
  useEffect(() => {
    preloadCandyAudio();
    return () => {
      runTokenRef.current += 1;
      candyMusic.stop();
      stopCandyVoice();
    };
  }, []);

  // Keep Candy Crush Score OST synced with music toggle & volume slider
  useEffect(() => {
    candyMusic.sync(musicEnabled && !isSynthPreviewing, musicVolume);
  }, [isSynthPreviewing, musicEnabled, musicVolume]);

  // Gentle auto-hint after 4.5s of idle time so players never feel stuck
  useEffect(() => {
    if (phase !== 'PLAYING' || isBusy || hammerArmed || showLevelModal || buyBoosterModal) {
      setHintPair(new Set());
      return;
    }

    const timer = window.setTimeout(() => {
      const move = findAnyValidMove(board, blockedSet, locksRef.current);
      if (move) {
        setHintPair(new Set([posKey(move[0].row, move[0].col), posKey(move[1].row, move[1].col)]));
      }
    }, 4500);

    return () => window.clearTimeout(timer);
  }, [board, blockedSet, buyBoosterModal, hammerArmed, isBusy, phase, showLevelModal]);

  const checkAllGoalsMet = useCallback(
    (
      currScore: number,
      currFrosting: Record<string, number>,
      currCollected: Partial<Record<CandyColor, number>>
    ): boolean => {
      return level.goals.every((goal) => {
        if (goal.type === 'score') return currScore >= goal.target;
        if (goal.type === 'frosting') return Object.keys(currFrosting).length === 0;
        if (goal.type === 'collect') return (currCollected[goal.color] ?? 0) >= goal.target;
        return false;
      });
    },
    [level.goals]
  );

  const finalizeTurn = useCallback(
    async (
      currentBoard: CandyBoard,
      nextMoves: number,
      token: number
    ) => {
      if (runTokenRef.current !== token) return;

      const goalsComplete = checkAllGoalsMet(
        scoreRef.current,
        frostingRef.current,
        collectedRef.current
      );

      if (goalsComplete) {
        const moveBonus = nextMoves * 150;
        const isSuperCrush = moveBonus >= 750;
        const finalScore = scoreRef.current + moveBonus;
        playSugarCrush(isSuperCrush);
        if (moveBonus > 0) {
          setScore(finalScore);
          scoreRef.current = finalScore;
          triggerCallout(
            isSuperCrush ? 'Super Sugar Crush!' : `Sugar Crush! +${moveBonus}`
          );
          await sleep(520);
          if (runTokenRef.current !== token) return;
        } else {
          triggerCallout('Sugar Crush!');
        }

        const starsEarned = computeStars(finalScore, level.starThresholds);
        const existing = candyProgress.completedLevels[level.id];
        const isNewBest = !existing || starsEarned > existing.bestStars || finalScore > existing.bestScore;
        const coinsEarned = existing ? Math.max(10, Math.round(level.rewardCoins * 0.45)) : level.rewardCoins;

        onAddCoins(coinsEarned);
        onUpdateCandyProgress((prev) => {
          const prevRec = prev.completedLevels[level.id];
          return {
            ...prev,
            completedLevels: {
              ...prev.completedLevels,
              [level.id]: {
                bestScore: Math.max(prevRec?.bestScore ?? 0, finalScore),
                bestStars: Math.max(prevRec?.bestStars ?? 0, starsEarned),
              },
            },
          };
        });

        setVictoryMeta({ starsEarned, moveBonus, coinsEarned, isNewBest });
        setPhase('VICTORY');
        setIsBusy(false);
        return;
      }

      if (nextMoves <= 0) {
        setPhase('OUT_OF_MOVES');
        setIsBusy(false);
        sound.wrong();
        return;
      }

      // Check for deadlock and auto-shuffle cleanly
      if (!findAnyValidMove(currentBoard, blockedSet, locksRef.current)) {
        triggerCallout('No Moves — Shuffled!');
        sound.candyShuffle();
        await sleep(360);
        if (runTokenRef.current !== token) return;
        const reshuffled = shuffleBoard(currentBoard, level, locksRef.current);
        setBoard(reshuffled);
      }

      setIsBusy(false);
    },
    [
      blockedSet,
      candyProgress.completedLevels,
      checkAllGoalsMet,
      level,
      onAddCoins,
      onUpdateCandyProgress,
      triggerCallout,
    ]
  );

  /**
   * Resolves all clearing steps, special spawns, gravity drops, and chain cascades cleanly.
   */
  const runCascadeLoop = useCallback(
    async (
      startingBoard: CandyBoard,
      preferredSpawns: GridPos[],
      initialSpecialClear: {
        clearedKeys: Set<string>;
        beams: LineBeam[];
        fishFlights: FishFlight[];
        alreadyTriggeredKeys?: Set<string>;
        label: string;
        bonusPoints: number;
        focusPos: GridPos;
        skipWrappedFuse?: boolean;
      } | null,
      nextMoves: number,
      token: number,
      lastSwipeDir: 'h' | 'v' | null = null
    ) => {
      let currBoard = cloneBoard(startingBoard);
      let currFrosting = { ...frostingRef.current };
      let currLocks = new Set<string>(locksRef.current);
      let currCollected: Partial<Record<CandyColor, number>> = { ...collectedRef.current };
      let currScore = scoreRef.current;
      let comboStep = 0;
      let pendingPreferred = preferredSpawns;
      let pendingSwipeDir: 'h' | 'v' | null = lastSwipeDir;

      // Step 0: Direct special activation (tap on special) or direct special+special combo swap
      if (initialSpecialClear) {
        comboStep = 1;
        const expanded = expandChainReactions(
          currBoard,
          initialSpecialClear.clearedKeys,
          { level, frosting: currFrosting, collected: currCollected },
          blockedSet,
          beamIdRef.current,
          fishIdRef.current,
          initialSpecialClear.alreadyTriggeredKeys
        );
        beamIdRef.current += expanded.beams.length + initialSpecialClear.beams.length + 1;
        fishIdRef.current += expanded.fishFlights.length + initialSpecialClear.fishFlights.length + 1;
        const allBeams = [...initialSpecialClear.beams, ...expanded.beams];
        const allFlights = [...initialSpecialClear.fishFlights, ...expanded.fishFlights];

        sound.candySpecial();
        if (
          initialSpecialClear.label === 'MEGA SUGAR CRUSH!' ||
          expanded.clearedKeys.size >= 28
        ) {
          playSugarCrush(true);
        } else if (
          initialSpecialClear.label === 'Fish Swarm!' ||
          initialSpecialClear.label === 'Mega Cross!' ||
          initialSpecialClear.label === 'Super Bomb!' ||
          expanded.clearedKeys.size >= 18
        ) {
          playSugarCrush(false);
        }
        if (allFlights.length > 0) setFishFlights(allFlights);
        if (allBeams.length > 0) setBeams(allBeams);
        setClearingKeys(expanded.clearedKeys);
        triggerCallout(initialSpecialClear.label);

        let clearedCount = 0;
        const unlockedThisStep = new Set<string>();
        for (const key of expanded.clearedKeys) {
          const [rStr, cStr] = key.split(',');
          const r = Number(rStr);
          const c = Number(cStr);
          if (currLocks.has(key)) {
            // Matching or blasting breaks the licorice cage first, freeing the candy inside!
            currLocks.delete(key);
            unlockedThisStep.add(key);
            clearedCount += 1;
            continue;
          }
          const tile = currBoard[r]?.[c];
          if (tile) {
            clearedCount += 1;
            if (tile.special !== 'color-bomb') {
              currCollected[tile.color] = (currCollected[tile.color] ?? 0) + 1;
            }
          }
          if (currFrosting[key]) {
            if (currFrosting[key] <= 1) delete currFrosting[key];
            else currFrosting[key] -= 1;
          }
        }

        const gained = initialSpecialClear.bonusPoints + clearedCount * 35;
        currScore += gained;
        setScore(currScore);
        scoreRef.current = currScore;
        setCollected({ ...currCollected });
        collectedRef.current = { ...currCollected };
        setFrosting({ ...currFrosting });
        frostingRef.current = { ...currFrosting };
        setLocks(new Set(currLocks));
        locksRef.current = new Set(currLocks);
        addFloatingScore(
          initialSpecialClear.focusPos.row,
          initialSpecialClear.focusPos.col,
          `+${gained}`,
          '#D97706'
        );

        const fishMaxDelay =
          allFlights.length > 1 ? Math.min(allFlights.length - 1, 10) * 55 : 0;
        const beamMaxDelay =
          allBeams.length > 1 ? Math.min(allBeams.length - 1, 10) * 45 : 0;
        await sleep(
          allFlights.length > 0
            ? 560 + fishMaxDelay
            : allBeams.length > 0
            ? 380 + beamMaxDelay
            : 300
        );
        if (runTokenRef.current !== token) return;

        for (const key of expanded.clearedKeys) {
          if (unlockedThisStep.has(key)) continue;
          const [rStr, cStr] = key.split(',');
          const r = Number(rStr);
          const c = Number(cStr);
          const t = currBoard[r]?.[c];
          if (
            t &&
            t.special === 'wrapped' &&
            !t.wrappedFuse &&
            !initialSpecialClear.skipWrappedFuse
          ) {
            // Wrapped Candy activates TWICE: keep it armed in place while surrounding 8 candies fall!
            currBoard[r][c] = { ...t, wrappedFuse: true, dropRows: 0, justCreated: false };
            continue;
          }
          currBoard[r][c] = null;
        }
        setClearingKeys(new Set());
        setBeams([]);
        setFishFlights([]);

        currBoard = applyGravityAndRefill(currBoard, level);
        setBoard(currBoard);
        await sleep(270);
        if (runTokenRef.current !== token) return;
        pendingPreferred = [];
        pendingSwipeDir = null;
      }

      // Main Match & Cascade Loop (also detonates armed Wrapped Candy 2nd blasts!)
      while (true) {
        if (runTokenRef.current !== token) return;

        // First: detonate any Wrapped Candy waiting for its 2nd 3×3 explosion
        const armedWrappedPositions: GridPos[] = [];
        for (let r = 0; r < level.rows; r++) {
          for (let c = 0; c < level.cols; c++) {
            const t = currBoard[r]?.[c];
            if (t && t.special === 'wrapped' && t.wrappedFuse) {
              armedWrappedPositions.push({ row: r, col: c });
            }
          }
        }
        if (armedWrappedPositions.length > 0) {
          const secondCleared = new Set<string>();
          for (const wp of armedWrappedPositions) {
            for (let dr = -1; dr <= 1; dr++) {
              for (let dc = -1; dc <= 1; dc++) {
                const rr = wp.row + dr;
                const cc = wp.col + dc;
                const k = posKey(rr, cc);
                if (
                  rr >= 0 &&
                  rr < level.rows &&
                  cc >= 0 &&
                  cc < level.cols &&
                  !blockedSet.has(k) &&
                  currBoard[rr]?.[cc]
                ) {
                  secondCleared.add(k);
                }
              }
            }
          }
          const alreadyDetonated = new Set(armedWrappedPositions.map((p) => posKey(p.row, p.col)));
          const expanded2 = expandChainReactions(
            currBoard,
            secondCleared,
            { level, frosting: currFrosting, collected: currCollected },
            blockedSet,
            beamIdRef.current,
            fishIdRef.current,
            alreadyDetonated
          );
          beamIdRef.current += expanded2.beams.length + 1;
          fishIdRef.current += expanded2.fishFlights.length + 1;
          sound.candySpecial();
          if (expanded2.fishFlights.length > 0) setFishFlights(expanded2.fishFlights);
          if (expanded2.beams.length > 0) setBeams(expanded2.beams);
          setClearingKeys(expanded2.clearedKeys);
          triggerCallout('Wrapped Blast!');

          const unlocked2 = new Set<string>();
          let cCount2 = 0;
          for (const key of expanded2.clearedKeys) {
            const [rStr, cStr] = key.split(',');
            const r = Number(rStr);
            const c = Number(cStr);
            if (currLocks.has(key)) {
              currLocks.delete(key);
              unlocked2.add(key);
              cCount2 += 1;
              continue;
            }
            const tile = currBoard[r]?.[c];
            if (tile) {
              cCount2 += 1;
              if (tile.special !== 'color-bomb' && tile.special !== 'coconut-wheel') {
                currCollected[tile.color] = (currCollected[tile.color] ?? 0) + 1;
              }
            }
            if (currFrosting[key]) {
              if (currFrosting[key] <= 1) delete currFrosting[key];
              else currFrosting[key] -= 1;
            }
          }
          const gained2 = 220 + cCount2 * 35;
          currScore += gained2;
          setScore(currScore);
          scoreRef.current = currScore;
          setCollected({ ...currCollected });
          collectedRef.current = { ...currCollected };
          setFrosting({ ...currFrosting });
          frostingRef.current = { ...currFrosting };
          setLocks(new Set(currLocks));
          locksRef.current = new Set(currLocks);
          addFloatingScore(
            armedWrappedPositions[0].row,
            armedWrappedPositions[0].col,
            `+${gained2}`,
            '#EA580C'
          );

          await sleep(
            expanded2.fishFlights.length > 0
              ? 560
              : expanded2.beams.length > 0
              ? 380
              : 290
          );
          if (runTokenRef.current !== token) return;

          for (const key of expanded2.clearedKeys) {
            if (unlocked2.has(key)) continue;
            const [rStr, cStr] = key.split(',');
            currBoard[Number(rStr)][Number(cStr)] = null;
          }
          setClearingKeys(new Set());
          setBeams([]);
          setFishFlights([]);

          currBoard = applyGravityAndRefill(currBoard, level);
          setBoard(currBoard);
          await sleep(270);
          if (runTokenRef.current !== token) return;
          continue;
        }

        const groups = findMatchGroups(currBoard, pendingPreferred, pendingSwipeDir);
        pendingPreferred = [];
        pendingSwipeDir = null;
        if (groups.length === 0) break;

        comboStep += 1;
        const baseCleared = new Set<string>();
        type SpawnableSpecial = 'striped-h' | 'striped-v' | 'wrapped' | 'fish' | 'color-bomb';
        const spawns: Array<{ pos: GridPos; color: CandyColor; special: SpawnableSpecial }> = [];

        for (const g of groups) {
          for (const p of g.positions) {
            baseCleared.add(posKey(p.row, p.col));
          }
          if (g.spawnPos && g.spawnSpecial !== 'none') {
            spawns.push({
              pos: g.spawnPos,
              color: g.color,
              special: g.spawnSpecial as SpawnableSpecial,
            });
          }
        }

        // Trigger any existing special candies caught inside this match (including Candy Fish!)
        const expanded = expandChainReactions(
          currBoard,
          baseCleared,
          { level, frosting: currFrosting, collected: currCollected },
          blockedSet,
          beamIdRef.current,
          fishIdRef.current
        );
        beamIdRef.current += expanded.beams.length + 1;
        fishIdRef.current += expanded.fishFlights.length + 1;

        const hasSpecialBlast =
          expanded.beams.length > 0 ||
          expanded.fishFlights.length > 0 ||
          expanded.clearedKeys.size > baseCleared.size;
        if (hasSpecialBlast || spawns.length > 0) {
          sound.candySpecial();
        } else {
          sound.candyPop(comboStep);
        }

        if (expanded.fishFlights.length > 0) setFishFlights(expanded.fishFlights);
        if (expanded.beams.length > 0) setBeams(expanded.beams);
        setClearingKeys(expanded.clearedKeys);

        if (comboStep >= 2) {
          const idx = Math.min(COMBO_CALLOUTS.length - 1, comboStep);
          triggerCallout(COMBO_CALLOUTS[idx]);
          playComboVoice(comboStep);
        } else if (spawns.some((s) => s.special === 'color-bomb')) {
          triggerCallout('Color Bomb!');
        } else if (spawns.some((s) => s.special === 'wrapped')) {
          triggerCallout('Wrapped Candy!');
        } else if (spawns.some((s) => s.special === 'fish')) {
          triggerCallout('Candy Fish!');
        } else if (spawns.some((s) => s.special === 'striped-h' || s.special === 'striped-v')) {
          triggerCallout('Striped Candy!');
        }

        let clearedCount = 0;
        let sumRow = 0;
        let sumCol = 0;
        const unlockedThisWave = new Set<string>();
        for (const key of expanded.clearedKeys) {
          const [rStr, cStr] = key.split(',');
          const r = Number(rStr);
          const c = Number(cStr);
          if (currLocks.has(key)) {
            currLocks.delete(key);
            unlockedThisWave.add(key);
            clearedCount += 1;
            sumRow += r;
            sumCol += c;
            continue;
          }
          const tile = currBoard[r]?.[c];
          if (tile) {
            clearedCount += 1;
            sumRow += r;
            sumCol += c;
            if (tile.special !== 'color-bomb') {
              currCollected[tile.color] = (currCollected[tile.color] ?? 0) + 1;
            }
          }
          if (currFrosting[key]) {
            if (currFrosting[key] <= 1) delete currFrosting[key];
            else currFrosting[key] -= 1;
          }
        }

        const gained = clearedCount * 25 * comboStep + spawns.length * 80;
        currScore += gained;
        setScore(currScore);
        scoreRef.current = currScore;
        setCollected({ ...currCollected });
        collectedRef.current = { ...currCollected };
        setFrosting({ ...currFrosting });
        frostingRef.current = { ...currFrosting };
        setLocks(new Set(currLocks));
        locksRef.current = new Set(currLocks);

        if (clearedCount > 0) {
          const centerR = Math.round(sumRow / clearedCount);
          const centerC = Math.round(sumCol / clearedCount);
          const accent = groups[0] ? CANDY_COLOR_HEX[groups[0].color] : '#D94A4A';
          addFloatingScore(centerR, centerC, `+${gained}`, accent);
        }

        const chainFishDelay =
          expanded.fishFlights.length > 1 ? Math.min(expanded.fishFlights.length - 1, 8) * 55 : 0;
        const chainBeamDelay =
          expanded.beams.length > 1 ? Math.min(expanded.beams.length - 1, 8) * 45 : 0;
        await sleep(
          expanded.fishFlights.length > 0
            ? 560 + chainFishDelay
            : expanded.beams.length > 0
            ? 360 + chainBeamDelay
            : 260
        );
        if (runTokenRef.current !== token) return;

        // Clear matched cells (keeping freshly unlocked tiles & 1st-blast Wrapped Candies intact)
        const spawnKeySet = new Set(spawns.map((s) => posKey(s.pos.row, s.pos.col)));
        for (const key of expanded.clearedKeys) {
          if (unlockedThisWave.has(key)) continue;
          const [rStr, cStr] = key.split(',');
          const r = Number(rStr);
          const c = Number(cStr);
          const t = currBoard[r]?.[c];
          if (t && t.special === 'wrapped' && !t.wrappedFuse && !spawnKeySet.has(key)) {
            currBoard[r][c] = { ...t, wrappedFuse: true, dropRows: 0, justCreated: false };
            continue;
          }
          currBoard[r][c] = null;
        }
        for (const sp of spawns) {
          currBoard[sp.pos.row][sp.pos.col] = createCandyTile(sp.color, sp.special, 0, true);
        }

        setClearingKeys(new Set());
        setBeams([]);
        setFishFlights([]);

        currBoard = applyGravityAndRefill(currBoard, level);
        setBoard(currBoard);

        await sleep(270);
        if (runTokenRef.current !== token) return;
      }

      await finalizeTurn(currBoard, nextMoves, token);
    },
    [addFloatingScore, blockedSet, finalizeTurn, level, triggerCallout]
  );

  // Direct tap/click activation on any Special Candy (Striped, Wrapped, Candy Fish, or Color Bomb)!
  const activateSpecialAt = useCallback(
    async (pos: GridPos) => {
      if (isBusy || phase !== 'PLAYING') return;
      const key = posKey(pos.row, pos.col);
      if (blockedSet.has(key) || locksRef.current.has(key)) return;
      const tile = board[pos.row]?.[pos.col];
      if (!tile || tile.special === 'none') return;

      const blast = evaluateSingleSpecialActivation(
        board,
        pos,
        { level, frosting: frostingRef.current, collected: collectedRef.current },
        blockedSet,
        beamIdRef.current,
        fishIdRef.current
      );
      if (!blast) return;

      beamIdRef.current += blast.beams.length + 1;
      fishIdRef.current += blast.fishFlights.length + 1;

      const token = ++runTokenRef.current;
      setSelectedPos(null);
      setHintPair(new Set());
      setIsBusy(true);

      const nextMoves = Math.max(0, movesRef.current - 1);
      setMovesLeft(nextMoves);
      movesRef.current = nextMoves;

      await runCascadeLoop(
        board,
        [],
        {
          clearedKeys: blast.clearedKeys,
          beams: blast.beams,
          fishFlights: blast.fishFlights,
          alreadyTriggeredKeys: new Set([key]),
          label: blast.label,
          bonusPoints: blast.bonusPoints,
          focusPos: pos,
        },
        nextMoves,
        token
      );
    },
    [blockedSet, board, isBusy, level, phase, runCascadeLoop]
  );

  const attemptSwap = useCallback(
    async (a: GridPos, b: GridPos) => {
      if (isBusy || phase !== 'PLAYING') return;
      if (!isAdjacent(a, b)) return;
      if (blockedSet.has(posKey(a.row, a.col)) || blockedSet.has(posKey(b.row, b.col))) return;

      const tileA = board[a.row]?.[a.col];
      const tileB = board[b.row]?.[b.col];
      if (!tileA || !tileB) return;

      setSelectedPos(null);
      setHintPair(new Set());

      if (!isValidSwap(board, a, b, blockedSet, locksRef.current)) {
        sound.wrong();
        const pair = new Set([posKey(a.row, a.col), posKey(b.row, b.col)]);
        setWrongPair(pair);
        window.setTimeout(() => setWrongPair(new Set()), 300);
        return;
      }

      const token = ++runTokenRef.current;
      setIsBusy(true);
      sound.candySwap();

      const nextMoves = Math.max(0, movesRef.current - 1);
      setMovesLeft(nextMoves);
      movesRef.current = nextMoves;

      // Perform the swap visibly
      const swapped = cloneBoard(board);
      swapped[a.row][a.col] = { ...tileB, dropRows: 0, justCreated: false };
      swapped[b.row][b.col] = { ...tileA, dropRows: 0, justCreated: false };
      setBoard(swapped);

      await sleep(175);
      if (runTokenRef.current !== token) return;

      // Check for direct special+special combo swap (or Color Bomb + any) first
      const specialSwap = evaluateSpecialSwap(
        swapped,
        a,
        b,
        { level, frosting: frostingRef.current, collected: collectedRef.current },
        blockedSet,
        beamIdRef.current,
        fishIdRef.current
      );
      if (specialSwap) {
        let boardForBlast = swapped;
        const alreadyTriggered = new Set<string>([posKey(a.row, a.col), posKey(b.row, b.col)]);

        // Crisp Candy Crush electric ray wave: ripple outward from the Color Bomb,
        // lighting up regular candies of that color into the special candy, pause briefly, then blast!
        if (specialSwap.transforms && specialSwap.transforms.length > 0) {
          boardForBlast = cloneBoard(swapped);
          const ordered = [...specialSwap.transforms].sort(
            (t1, t2) =>
              Math.hypot(t1.row - t1.fromRow, t1.col - t1.fromCol) -
              Math.hypot(t2.row - t2.fromRow, t2.col - t2.fromCol)
          );
          const perCandyDelay = Math.max(55, Math.min(95, Math.round(740 / ordered.length)));
          const txKeys = new Set<string>();
          const activeZaps: CandyTransform[] = [];

          triggerCallout(specialSwap.label);
          sound.candySpecial();

          for (let i = 0; i < ordered.length; i++) {
            const tr = ordered[i];
            const existing = boardForBlast[tr.row]?.[tr.col];
            if (!existing) continue;

            boardForBlast = cloneBoard(boardForBlast);
            boardForBlast[tr.row][tr.col] = {
              ...existing,
              color: tr.color,
              special: tr.special,
              dropRows: 0,
              justCreated: false,
            };
            const k = posKey(tr.row, tr.col);
            txKeys.add(k);
            alreadyTriggered.add(k);
            activeZaps.push(tr);

            setBoard(boardForBlast);
            setTransformingKeys(new Set(txKeys));
            setZapLines([...activeZaps]);

            if (i % 2 === 0) {
              sound.candyPop(Math.min(i + 1, 6));
            }
            await sleep(perCandyDelay);
            if (runTokenRef.current !== token) return;
          }

          // Brief electric hold so you clearly see all transformed specials before firing
          await sleep(300);
          if (runTokenRef.current !== token) return;

          setZapLines([]);
          setTransformingKeys(new Set());
        }

        beamIdRef.current += specialSwap.beams.length + 1;
        fishIdRef.current += specialSwap.fishFlights.length + 1;
        const isColorBombCombo =
          Boolean(specialSwap.transforms && specialSwap.transforms.length > 0) &&
          (tileA.special === 'color-bomb' || tileB.special === 'color-bomb');
        await runCascadeLoop(
          boardForBlast,
          [a, b],
          {
            clearedKeys: specialSwap.clearedKeys,
            beams: specialSwap.beams,
            fishFlights: specialSwap.fishFlights,
            alreadyTriggeredKeys: alreadyTriggered,
            label: specialSwap.label,
            bonusPoints: specialSwap.bonusPoints,
            focusPos: b,
            skipWrappedFuse: isColorBombCombo,
          },
          nextMoves,
          token,
          a.row === b.row ? 'h' : 'v'
        );
        return;
      }

      // If the user moved a single special candy (tileA moved to b, or tileB moved to a):
      // - A moved Fish always clears its beside candies + flies to the top target.
      // - A moved Striped/Wrapped activates immediately if it didn't already form a normal match.
      const movedSpecialPos =
        tileA.special !== 'none' ? b : tileB.special !== 'none' ? a : null;
      if (movedSpecialPos) {
        const movedSpecialTile = swapped[movedSpecialPos.row]?.[movedSpecialPos.col];
        const createsMatch = findMatchGroups(swapped, [a, b]).length > 0;
        if (movedSpecialTile && (movedSpecialTile.special === 'fish' || !createsMatch)) {
          const blast = evaluateSingleSpecialActivation(
            swapped,
            movedSpecialPos,
            { level, frosting: frostingRef.current, collected: collectedRef.current },
            blockedSet,
            beamIdRef.current,
            fishIdRef.current
          );
          if (blast) {
            beamIdRef.current += blast.beams.length + 1;
            fishIdRef.current += blast.fishFlights.length + 1;
            await runCascadeLoop(
              swapped,
              [a, b],
              {
                clearedKeys: blast.clearedKeys,
                beams: blast.beams,
                fishFlights: blast.fishFlights,
                alreadyTriggeredKeys: new Set([posKey(movedSpecialPos.row, movedSpecialPos.col)]),
                label: blast.label,
                bonusPoints: blast.bonusPoints,
                focusPos: movedSpecialPos,
              },
              nextMoves,
              token
            );
            return;
          }
        }
      }

      await runCascadeLoop(swapped, [a, b], null, nextMoves, token, a.row === b.row ? 'h' : 'v');
    },
    [blockedSet, board, isBusy, level, phase, runCascadeLoop]
  );

  // Lollipop Hammer smash on a single tile (no move spent!)
  const applyHammerAt = useCallback(
    async (pos: GridPos) => {
      if (isBusy || phase !== 'PLAYING') return;
      const key = posKey(pos.row, pos.col);
      if (blockedSet.has(key) || !board[pos.row]?.[pos.col]) return;
      if (candyProgress.hammers <= 0) {
        setHammerArmed(false);
        setBuyBoosterModal('hammer');
        return;
      }

      const token = ++runTokenRef.current;
      setHammerArmed(false);
      setSelectedPos(null);
      setHintPair(new Set());
      setIsBusy(true);

      onUpdateCandyProgress((prev) => ({ ...prev, hammers: Math.max(0, prev.hammers - 1) }));

      await runCascadeLoop(
        board,
        [],
        {
          clearedKeys: new Set([key]),
          beams: [],
          fishFlights: [],
          label: 'Hammer Smash!',
          bonusPoints: 120,
          focusPos: pos,
        },
        movesRef.current,
        token
      );
    },
    [blockedSet, board, candyProgress.hammers, isBusy, onUpdateCandyProgress, phase, runCascadeLoop]
  );

  const handleUseShuffleBooster = () => {
    if (isBusy || phase !== 'PLAYING') return;
    if (candyProgress.shuffles <= 0) {
      sound.tap();
      setBuyBoosterModal('shuffle');
      return;
    }
    sound.candyShuffle();
    setHammerArmed(false);
    setSelectedPos(null);
    setHintPair(new Set());
    onUpdateCandyProgress((prev) => ({ ...prev, shuffles: Math.max(0, prev.shuffles - 1) }));
    setBoard((prev) => shuffleBoard(prev, level, locksRef.current));
    triggerCallout('Board Shuffled!');
  };

  const handleUseColorBombBooster = () => {
    if (isBusy || phase !== 'PLAYING') return;
    if (candyProgress.colorBombs <= 0) {
      sound.tap();
      setBuyBoosterModal('colorBomb');
      return;
    }
    const candidates: GridPos[] = [];
    for (let r = 0; r < level.rows; r++) {
      for (let c = 0; c < level.cols; c++) {
        const t = board[r][c];
        if (t && t.special === 'none' && !blockedSet.has(posKey(r, c))) {
          candidates.push({ row: r, col: c });
        }
      }
    }
    if (candidates.length === 0) return;

    const target = candidates[Math.floor(Math.random() * candidates.length)];
    sound.candySpecial();
    setHammerArmed(false);
    setSelectedPos(null);
    setHintPair(new Set());
    onUpdateCandyProgress((prev) => ({ ...prev, colorBombs: Math.max(0, prev.colorBombs - 1) }));
    setBoard((prev) => {
      const next = cloneBoard(prev);
      const curr = next[target.row][target.col];
      if (curr) {
        next[target.row][target.col] = createCandyTile(curr.color, 'color-bomb', 0, true);
      }
      return next;
    });
    triggerCallout('Color Bomb Ready!');
  };

  const handleUseCoconutWheelBooster = () => {
    if (isBusy || phase !== 'PLAYING') return;
    const count = candyProgress.coconutWheels ?? 2;
    if (count <= 0) {
      sound.tap();
      setBuyBoosterModal('coconutWheel');
      return;
    }
    const candidates: GridPos[] = [];
    for (let r = 0; r < level.rows; r++) {
      for (let c = 0; c < level.cols; c++) {
        const t = board[r][c];
        if (t && t.special === 'none' && !blockedSet.has(posKey(r, c))) {
          candidates.push({ row: r, col: c });
        }
      }
    }
    if (candidates.length === 0) return;

    const target = candidates[Math.floor(Math.random() * candidates.length)];
    sound.candySpecial();
    setHammerArmed(false);
    setSelectedPos(null);
    setHintPair(new Set());
    onUpdateCandyProgress((prev) => ({
      ...prev,
      coconutWheels: Math.max(0, (prev.coconutWheels ?? 2) - 1),
    }));
    setBoard((prev) => {
      const next = cloneBoard(prev);
      const curr = next[target.row][target.col];
      if (curr) {
        next[target.row][target.col] = createCandyTile(curr.color, 'coconut-wheel', 0, true);
      }
      return next;
    });
    triggerCallout('Coconut Wheel!');
  };

  const handleBuyBooster = (type: CandyBoosterType, qty: 1 | 3) => {
    const unitCost =
      type === 'hammer'
        ? HAMMER_COST
        : type === 'shuffle'
        ? SHUFFLE_COST
        : type === 'colorBomb'
        ? COLOR_BOMB_COST
        : COCONUT_WHEEL_COST;
    const totalCost = qty === 3 ? Math.round(unitCost * 2.5) : unitCost;
    if (coins < totalCost) {
      sound.wrong();
      return;
    }
    const ok = onSpendCoins(totalCost);
    if (!ok) return;
    sound.unlock();
    onUpdateCandyProgress((prev) => ({
      ...prev,
      hammers: type === 'hammer' ? prev.hammers + qty : prev.hammers,
      shuffles: type === 'shuffle' ? prev.shuffles + qty : prev.shuffles,
      colorBombs: type === 'colorBomb' ? prev.colorBombs + qty : prev.colorBombs,
      coconutWheels:
        type === 'coconutWheel' ? (prev.coconutWheels ?? 2) + qty : prev.coconutWheels ?? 2,
    }));
    setBuyBoosterModal(null);
  };

  const handleBuyExtraMoves = () => {
    if (coins < EXTRA_MOVES_COST) {
      sound.wrong();
      return;
    }
    const ok = onSpendCoins(EXTRA_MOVES_COST);
    if (!ok) return;
    sound.unlock();
    setMovesLeft(5);
    movesRef.current = 5;
    setPhase('PLAYING');
    triggerCallout('+5 Moves!');
  };

  // Stable ref-delegated pointer handlers so memoized CandyCell tiles never re-render needlessly
  const cellHandlersRef = useRef({
    onPointerDown: (_r: number, _c: number, _e: React.PointerEvent<HTMLButtonElement>) => {},
    onPointerMove: (_e: React.PointerEvent<HTMLButtonElement>) => {},
    onClick: (_r: number, _c: number) => {},
  });

  cellHandlersRef.current = {
    onPointerDown: (r: number, c: number, e: React.PointerEvent<HTMLButtonElement>) => {
      if (isBusy || phase !== 'PLAYING') return;
      if (blockedSet.has(posKey(r, c)) || !board[r]?.[c]) return;

      if (hammerArmed) {
        void applyHammerAt({ row: r, col: c });
        return;
      }

      didSwipeRef.current = false;
      dragOriginRef.current = { row: r, col: c, x: e.clientX, y: e.clientY };
    },
    onPointerMove: (e: React.PointerEvent<HTMLButtonElement>) => {
      const origin = dragOriginRef.current;
      if (!origin || isBusy || phase !== 'PLAYING') return;

      const dx = e.clientX - origin.x;
      const dy = e.clientY - origin.y;
      const threshold = 20;

      if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;

      dragOriginRef.current = null;
      didSwipeRef.current = true;
      let targetRow = origin.row;
      let targetCol = origin.col;
      if (Math.abs(dx) > Math.abs(dy)) {
        targetCol += dx > 0 ? 1 : -1;
      } else {
        targetRow += dy > 0 ? 1 : -1;
      }

      if (
        targetRow >= 0 &&
        targetRow < level.rows &&
        targetCol >= 0 &&
        targetCol < level.cols
      ) {
        void attemptSwap({ row: origin.row, col: origin.col }, { row: targetRow, col: targetCol });
      }
    },
    onClick: (r: number, c: number) => {
      if (didSwipeRef.current) {
        didSwipeRef.current = false;
        return;
      }
      if (isBusy || phase !== 'PLAYING' || hammerArmed) return;
      const tile = board[r]?.[c];
      const clickKey = posKey(r, c);
      if (blockedSet.has(clickKey) || !tile) return;

      dragOriginRef.current = null;

      if (locksRef.current.has(clickKey)) {
        sound.wrong();
        setWrongPair(new Set([clickKey]));
        window.setTimeout(() => setWrongPair(new Set()), 300);
        return;
      }

      if (!selectedPos) {
        if (tile.special !== 'none') {
          void activateSpecialAt({ row: r, col: c });
          return;
        }
        sound.tap();
        setSelectedPos({ row: r, col: c });
        return;
      }

      if (selectedPos.row === r && selectedPos.col === c) {
        setSelectedPos(null);
        return;
      }

      if (isAdjacent(selectedPos, { row: r, col: c })) {
        void attemptSwap(selectedPos, { row: r, col: c });
      } else if (tile.special !== 'none') {
        void activateSpecialAt({ row: r, col: c });
      } else {
        sound.tap();
        setSelectedPos({ row: r, col: c });
      }
    },
  };

  const stablePointerDown = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    const r = Number(e.currentTarget.dataset.r);
    const c = Number(e.currentTarget.dataset.c);
    cellHandlersRef.current.onPointerDown(r, c, e);
  }, []);

  const stablePointerMove = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    cellHandlersRef.current.onPointerMove(e);
  }, []);

  const stablePointerUp = useCallback(() => {
    dragOriginRef.current = null;
  }, []);

  const stableCellClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const r = Number(e.currentTarget.dataset.r);
    const c = Number(e.currentTarget.dataset.c);
    cellHandlersRef.current.onClick(r, c);
  }, []);

  const starProgressPct = Math.min(100, Math.round((score / level.starThresholds[2]) * 100));
  const star1Pct = Math.round((level.starThresholds[0] / level.starThresholds[2]) * 100);
  const star2Pct = Math.round((level.starThresholds[1] / level.starThresholds[2]) * 100);
  const currentStarsLive =
    score >= level.starThresholds[2]
      ? 3
      : score >= level.starThresholds[1]
      ? 2
      : score >= level.starThresholds[0]
      ? 1
      : 0;

  const frostingRemaining = Object.keys(frosting).length;
  const totalCandyStars = useMemo(
    () =>
      Object.values(candyProgress.completedLevels).reduce(
        (acc, rec) => acc + (rec?.bestStars ?? 0),
        0
      ),
    [candyProgress.completedLevels]
  );

  const nextTargetLevelId =
    frontierLevelId >= TOTAL_CANDY_LEVELS && candyProgress.completedLevels[TOTAL_CANDY_LEVELS]
      ? null
      : frontierLevelId;
  const isReturningToFrontier =
    Boolean(candyProgress.completedLevels[level.id]) && level.id < frontierLevelId;

  const renderGoalsList = (compact = false) => (
    <div className={compact ? 'flex items-center gap-2 flex-wrap' : 'space-y-2'}>
      {level.goals.map((goal, idx) => {
        if (goal.type === 'score') {
          const done = score >= goal.target;
          return (
            <div
              key={idx}
              className={`flex items-center justify-between gap-2 rounded-xl border-2 px-2.5 py-1.5 ${
                done
                  ? 'bg-[#ECFDF5] border-[#16A34A] text-[#15803D]'
                  : 'bg-[#FFF9FB] border-[#F3D2E0] text-[#2B2524]'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#E11D48] shrink-0" />
                <span className="text-[12.5px] font-extrabold">Target</span>
              </div>
              <span className="font-display font-bold text-[13.5px] tabular-nums inline-flex items-center gap-1">
                {done ? (
                  <Check className="w-4 h-4 stroke-[3]" />
                ) : (
                  `${score.toLocaleString()}/${goal.target.toLocaleString()}`
                )}
              </span>
            </div>
          );
        }

        if (goal.type === 'frosting') {
          const done = frostingRemaining === 0;
          return (
            <div
              key={idx}
              className={`flex items-center justify-between gap-2 rounded-xl border-2 px-2.5 py-1.5 ${
                done
                  ? 'bg-[#ECFDF5] border-[#16A34A] text-[#15803D]'
                  : 'bg-[#F0F9FF] border-[#BAE6FD] text-[#0C4A6E]'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <FrostingTileIcon className="w-5 h-5 shrink-0" />
                <span className="text-[12.5px] font-extrabold">Frosting</span>
              </div>
              <span className="font-display font-bold text-[14px] tabular-nums inline-flex items-center gap-1">
                {done ? <Check className="w-4 h-4 stroke-[3]" /> : `${frostingRemaining} left`}
              </span>
            </div>
          );
        }

        const count = collected[goal.color] ?? 0;
        const left = Math.max(0, goal.target - count);
        const done = left === 0;
        return (
          <div
            key={idx}
            className={`flex items-center justify-between gap-2 rounded-xl border-2 px-2.5 py-1.5 ${
              done
                ? 'bg-[#ECFDF5] border-[#16A34A] text-[#15803D]'
                : 'bg-[#FFF9FB] border-[#F3D2E0] text-[#2B2524]'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 shrink-0">
                <CandySprite color={goal.color} />
              </div>
              {!compact && (
                <span className="text-[12.5px] font-extrabold truncate">
                  {CANDY_COLOR_NAMES[goal.color]}
                </span>
              )}
            </div>
            <span className="font-display font-bold text-[14px] tabular-nums inline-flex items-center gap-1">
              {done ? <Check className="w-4 h-4 stroke-[3]" /> : left}
            </span>
          </div>
        );
      })}
    </div>
  );

  const renderBoosters = (compact = false) => (
    <div className={`grid grid-cols-4 gap-1.5 sm:gap-2 ${compact ? 'w-full max-w-[480px] mx-auto' : ''}`}>
      {/* Lollipop Hammer */}
      <button
        type="button"
        disabled={isBusy || phase !== 'PLAYING'}
        onClick={() => {
          sound.tap();
          if (candyProgress.hammers <= 0) {
            setHammerArmed(false);
            setBuyBoosterModal('hammer');
          } else {
            setHammerArmed((prev) => !prev);
            setSelectedPos(null);
          }
        }}
        className={`relative flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-2xl border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all disabled:opacity-55 ${
          hammerArmed
            ? 'bg-[#FFE4E6] ring-3 ring-[#E11D48] -translate-y-0.5'
            : 'bg-white hover:bg-[#FFF5F7]'
        }`}
        title="Lollipop Hammer — smash any single candy or frosting"
      >
        {candyProgress.hammers > 0 && (
          <span className="absolute -top-2 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full bg-[#E11D48] text-white font-display font-bold text-[11px] border-2 border-[#231F20] flex items-center justify-center tabular-nums">
            {candyProgress.hammers}
          </span>
        )}
        <LollipopHammerIcon className="w-6 h-6" />
        <span className="font-display font-bold text-[11.5px] text-[#2B2524] leading-none">
          {hammerArmed ? 'Tap Tile' : 'Hammer'}
        </span>
      </button>

      {/* Shuffle Wand */}
      <button
        type="button"
        disabled={isBusy || phase !== 'PLAYING'}
        onClick={handleUseShuffleBooster}
        className="relative flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-2xl bg-white hover:bg-[#F0F9FF] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all disabled:opacity-55"
        title="Shuffle Board — rearrange candies without spending a move"
      >
        {candyProgress.shuffles > 0 && (
          <span className="absolute -top-2 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full bg-[#0284C7] text-white font-display font-bold text-[11px] border-2 border-[#231F20] flex items-center justify-center tabular-nums">
            {candyProgress.shuffles}
          </span>
        )}
        <Shuffle className="w-5 h-5 text-[#0284C7] stroke-[2.6] my-0.5" />
        <span className="font-display font-bold text-[11.5px] text-[#2B2524] leading-none">
          Shuffle
        </span>
      </button>

      {/* Color Bomb Booster */}
      <button
        type="button"
        disabled={isBusy || phase !== 'PLAYING'}
        onClick={handleUseColorBombBooster}
        className="relative flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-2xl bg-white hover:bg-[#FEFCE8] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all disabled:opacity-55"
        title="Drop a Color Bomb onto the board"
      >
        {candyProgress.colorBombs > 0 && (
          <span className="absolute -top-2 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full bg-[#D97706] text-white font-display font-bold text-[11px] border-2 border-[#231F20] flex items-center justify-center tabular-nums">
            {candyProgress.colorBombs}
          </span>
        )}
        <div className="w-6 h-6">
          <CandySprite color="red" special="color-bomb" />
        </div>
        <span className="font-display font-bold text-[10.5px] text-[#2B2524] leading-none">
          Bomb
        </span>
      </button>

      {/* Coconut Wheel Booster */}
      <button
        type="button"
        disabled={isBusy || phase !== 'PLAYING'}
        onClick={handleUseCoconutWheelBooster}
        className="relative flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-2xl bg-white hover:bg-[#FDF2F8] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all disabled:opacity-55"
        title="Drop a Coconut Wheel onto the board — rolls & converts first 3 candies to Striped!"
      >
        {(candyProgress.coconutWheels ?? 2) > 0 && (
          <span className="absolute -top-2 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full bg-[#DB2777] text-white font-display font-bold text-[11px] border-2 border-[#231F20] flex items-center justify-center tabular-nums">
            {candyProgress.coconutWheels ?? 2}
          </span>
        )}
        <div className="w-6 h-6">
          <CandySprite color="red" special="coconut-wheel" />
        </div>
        <span className="font-display font-bold text-[10.5px] text-[#2B2524] leading-none">
          Wheel
        </span>
      </button>
    </div>
  );

  const stageWallpaperClass =
    level.stageTheme === 'hard-plum'
      ? 'candy-stage-hard'
      : level.stageTheme === 'swirl'
      ? 'candy-stage-swirl'
      : level.stageTheme === 'twilight'
      ? 'candy-stage-twilight'
      : level.stageTheme === 'gala'
      ? 'candy-stage-gala'
      : 'candy-stage-meadow';

  return (
    <div className={`min-h-[100dvh] ${stageWallpaperClass} flex flex-col`}>
      {/* Top Bar — dark midnight navy on Hard Levels matching uploaded screenshot */}
      <header
        className={`sticky top-0 z-30 border-b-[2.5px] px-2.5 sm:px-5 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 ${
          isHardLevel
            ? 'bg-[#1F2A44] border-[#0F172A] text-white'
            : 'bg-white border-[#231F20] text-[#2B2524]'
        }`}
      >
        <div className="max-w-[1140px] mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                sound.tap();
                onGoHome();
              }}
              aria-label="Exit to Home"
              title="Exit to Home"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FFF1F5] hover:bg-[#FFE0EB] text-[#2B2524] border-2 border-[#231F20] shadow-[0_2px_0_#231F20] active:translate-y-0.5 flex items-center justify-center shrink-0 transition-all"
            >
              <Home className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                sound.tap();
                setShowLevelModal(true);
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 h-9 sm:h-10 rounded-xl border-2 shadow-[0_2px_0_#231F20] active:translate-y-0.5 font-display font-bold text-[13.5px] sm:text-[15px] transition-all truncate ${
                isHardLevel
                  ? 'bg-[#364466] hover:bg-[#415178] text-[#FEF08A] border-[#0F172A]'
                  : 'bg-[#FCE7F3] hover:bg-[#FBCFE8] text-[#831843] border-[#231F20]'
              }`}
            >
              <Map className="w-4 h-4 shrink-0" />
              <span className="truncate">
                {isHardLevel ? 'HARD · ' : ''}Lvl {level.id} · {level.title}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Shared Coins */}
            <div className="inline-flex items-center gap-1 px-2.5 h-9 sm:h-10 rounded-xl bg-[#FEF9C3] border-2 border-[#231F20] font-display font-bold text-[14px] text-[#92400E] tabular-nums">
              <CoinIcon size={17} />
              <span>{coins}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                sound.tap();
                startLevel(level.id);
              }}
              aria-label="Restart level"
              title="Restart Level"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#9A3412] border-2 border-[#231F20] shadow-[0_2px_0_#231F20] active:translate-y-0.5 flex items-center justify-center transition-all"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={musicEnabled ? 'Mute music' : 'Play music'}
              title={musicEnabled ? 'Music On' : 'Music Off'}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-2 border-[#231F20] shadow-[0_2px_0_#231F20] active:translate-y-0.5 flex items-center justify-center transition-all ${
                musicEnabled ? 'bg-[#E6F7F4] text-[#0D6E6E]' : 'bg-[#F1F5F9] text-[#64748B]'
              }`}
            >
              <Music className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Settings"
              title="Settings"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] text-[#2B2524] border-2 border-[#231F20] shadow-[0_2px_0_#231F20] active:translate-y-0.5 flex items-center justify-center transition-all"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Play Stage */}
      <main className="flex-1 w-full max-w-[1080px] mx-auto px-3 sm:px-5 py-3 sm:py-5 pb-[calc(1rem+env(safe-area-inset-bottom))] flex flex-col lg:grid lg:grid-cols-[310px_minmax(0,1fr)] gap-3 sm:gap-6 items-center lg:items-start justify-center">
        {/* Mobile Compact HUD Strip */}
        <div
          className={`w-full max-w-[500px] lg:hidden rounded-2xl border-[2.5px] shadow-[0_4px_0_rgba(15,23,42,0.22)] p-3 space-y-2.5 ${
            isHardLevel
              ? 'bg-[#1F2A44] border-[#0F172A] text-white'
              : 'bg-white/95 border-[#231F20] text-[#2B2524]'
          }`}
        >
          <div className="flex items-center justify-between gap-2.5">
            {/* Moves Counter */}
            <div
              className={`px-3 py-1.5 rounded-xl border-2 text-center shrink-0 ${
                movesLeft <= 5
                  ? 'bg-[#FEE2E2] text-[#B91C1C] border-[#231F20]'
                  : isHardLevel
                  ? 'bg-[#2E3C5E] text-white border-[#64748B]'
                  : 'bg-[#FCE7F3] text-[#831843] border-[#231F20]'
              }`}
            >
              <p className="text-[10px] font-extrabold uppercase tracking-wider leading-none">
                Moves
              </p>
              <p className="font-display font-bold text-[22px] leading-tight tabular-nums">
                {movesLeft}
              </p>
            </div>

            {/* Goals */}
            <div className="flex-1 min-w-0">{renderGoalsList(true)}</div>

            {/* Live Score & Stars */}
            <div className="text-right shrink-0">
              <div className="flex items-center justify-end gap-0.5">
                {[1, 2, 3].map((s) => (
                  <StarIcon key={s} filled={s <= currentStarsLive} size={15} />
                ))}
              </div>
              <p
                className={`font-display font-bold text-[15px] tabular-nums ${
                  isHardLevel ? 'text-white' : 'text-[#2B2524]'
                }`}
              >
                {score.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Compact Star Progress Bar */}
          <div
            className={`relative h-2.5 rounded-full border overflow-hidden ${
              isHardLevel
                ? 'bg-[#0F172A]/70 border-[#64748B]/40'
                : 'bg-[#F3E8EE] border-[#231F20]/20'
            }`}
          >
            <div
              className="h-full bg-gradient-to-r from-[#F43F5E] via-[#FB923C] to-[#FACC15] transition-all duration-300"
              style={{ width: `${starProgressPct}%` }}
            />
          </div>
        </div>

        {/* Desktop Left Panel (HUD + Goals + Boosters + Combos Guide) */}
        <aside className="hidden lg:flex flex-col gap-4 w-full">
          <div
            className={`rounded-3xl border-[3px] shadow-[0_6px_0_rgba(15,23,42,0.22)] p-5 space-y-4 ${
              isHardLevel
                ? 'bg-[#1F2A44] border-[#0F172A] text-white'
                : 'bg-white/95 border-[#231F20] text-[#2B2524]'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p
                  className={`text-[12px] font-extrabold uppercase tracking-wide ${
                    isHardLevel ? 'text-[#FDE047]' : 'text-[#9D174D]'
                  }`}
                >
                  {isHardLevel
                    ? `Hard Level · Stage ${level.stageNumber}`
                    : `Stage ${level.stageNumber} · ${level.stageName}`}
                </p>
                <h2
                  className={`font-display font-bold text-[22px] leading-tight ${
                    isHardLevel ? 'text-white' : 'text-[#2B2524]'
                  }`}
                >
                  Level {level.id}
                </h2>
              </div>
              <div
                className={`px-4 py-2 rounded-2xl border-[2.5px] text-center shadow-[0_3px_0_#0F172A] ${
                  movesLeft <= 5
                    ? 'bg-[#FEE2E2] text-[#B91C1C] border-[#231F20]'
                    : isHardLevel
                    ? 'bg-[#2E3C5E] text-white border-[#64748B]'
                    : 'bg-[#FCE7F3] text-[#831843] border-[#231F20]'
                }`}
              >
                <p className="text-[10.5px] font-extrabold uppercase tracking-wider leading-none">
                  Moves
                </p>
                <p className="font-display font-bold text-[26px] leading-tight tabular-nums">
                  {movesLeft}
                </p>
              </div>
            </div>

            <p
              className={`text-[13px] font-bold leading-snug ${
                isHardLevel ? 'text-[#CBD5E1]' : 'text-[#5D6B78]'
              }`}
            >
              {level.subtitle}
            </p>

            {/* Score & 3-Star Progress */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[12px] font-extrabold ${
                    isHardLevel ? 'text-[#CBD5E1]' : 'text-[#5D6B78]'
                  }`}
                >
                  Score
                </span>
                <span
                  className={`font-display font-bold text-[19px] tabular-nums ${
                    isHardLevel ? 'text-white' : 'text-[#2B2524]'
                  }`}
                >
                  {score.toLocaleString()}
                </span>
              </div>
              <div
                className={`relative h-3.5 rounded-full border-2 overflow-hidden ${
                  isHardLevel
                    ? 'bg-[#0F172A]/70 border-[#64748B]/45'
                    : 'bg-[#F3E8EE] border-[#231F20]/25'
                }`}
              >
                <div
                  className="h-full bg-gradient-to-r from-[#F43F5E] via-[#FB923C] to-[#FACC15] transition-all duration-300"
                  style={{ width: `${starProgressPct}%` }}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 w-0.5 bg-[#231F20]/30"
                  style={{ left: `${star1Pct}%` }}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 w-0.5 bg-[#231F20]/30"
                  style={{ left: `${star2Pct}%` }}
                />
              </div>
              <div className="flex items-center justify-between px-1">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="inline-flex items-center gap-1">
                    <StarIcon filled={s <= currentStarsLive} size={17} />
                    <span
                      className={`text-[11px] font-extrabold tabular-nums ${
                        isHardLevel ? 'text-[#CBD5E1]' : 'text-[#64748B]'
                      }`}
                    >
                      {level.starThresholds[s - 1].toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Level Objectives */}
            <div
              className={`pt-2 border-t space-y-2 ${
                isHardLevel ? 'border-white/15' : 'border-[#F1DCE6]'
              }`}
            >
              <p
                className={`text-[12px] font-extrabold uppercase tracking-wider ${
                  isHardLevel ? 'text-[#FDE047]' : 'text-[#9D174D]'
                }`}
              >
                Level Goals
              </p>
              {renderGoalsList(false)}
            </div>

            {/* Boosters */}
            <div
              className={`pt-2 border-t space-y-2.5 ${
                isHardLevel ? 'border-white/15' : 'border-[#F1DCE6]'
              }`}
            >
              <p
                className={`text-[12px] font-extrabold uppercase tracking-wider ${
                  isHardLevel ? 'text-[#FDE047]' : 'text-[#9D174D]'
                }`}
              >
                Boosters
              </p>
              {renderBoosters(false)}
            </div>
          </div>

          {/* Compact Special Candies Cheat Sheet */}
          <div className="rounded-2xl bg-white/90 border-2 border-[#231F20]/20 px-4 py-3 text-[11.5px] font-bold text-[#4B5563] space-y-1.5">
            <p className="font-display font-bold text-[13px] text-[#2B2524]">Special Candies</p>
            <p>
              <strong className="text-[#BE123C]">Match 4:</strong> Striped Candy (clears row/col, follows swipe direction)
            </p>
            <p>
              <strong className="text-[#C2410C]">T or L Match:</strong> Wrapped Candy (3×3 blast, activates <strong>TWICE</strong>!)
            </p>
            <p>
              <strong className="text-[#7E22CE]">Match 5:</strong> Colour Bomb (clears all candies of that color)
            </p>
            <p>
              <strong className="text-[#0284C7]">2×2 Square:</strong> Jelly Fish (hits <strong>3 priority targets</strong>!)
            </p>
            <p>
              <strong className="text-[#DB2777]">Booster:</strong> Coconut Wheel (rolls straight & turns first 3 candies into Striped!)
            </p>
          </div>
        </aside>

        {/* Center / Right 8×8 Candy Board */}
        <section className="w-full flex flex-col items-center gap-3">
          {hammerArmed && (
            <div className="px-4 py-1.5 rounded-xl bg-[#FFE4E6] border-2 border-[#E11D48] text-[#9F1239] font-display font-bold text-[13.5px] flex items-center gap-2 animate-pop-in">
              <LollipopHammerIcon className="w-5 h-5" />
              <span>Tap any candy to smash it!</span>
              <button
                type="button"
                onClick={() => setHammerArmed(false)}
                className="ml-1 text-[12px] underline font-extrabold"
              >
                Cancel
              </button>
            </div>
          )}

          {/* Board Frame — frosted ice slate on Hard Levels matching uploaded screenshot */}
          <div
            className={`relative w-full max-w-[min(94vw,530px)] aspect-square rounded-3xl border-[3.5px] shadow-[0_8px_0_rgba(15,23,42,0.28)] p-2 sm:p-3 select-none touch-none candy-board-contain ${
              isHardLevel
                ? 'bg-[#2C3B5C] border-[#93C5FD]'
                : 'bg-[#FFE4EE] border-[#231F20]'
            }`}
          >
            <div
              ref={boardGridRef}
              className="relative w-full h-full grid gap-1 sm:gap-1.5"
              style={{
                gridTemplateColumns: `repeat(${level.cols}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${level.rows}, minmax(0, 1fr))`,
              }}
            >
              {board.map((rowArr, r) =>
                rowArr.map((tile, c) => {
                  const key = posKey(r, c);
                  if (blockedSet.has(key)) {
                    return <div key={key} aria-hidden="true" className="rounded-xl opacity-0" />;
                  }

                  return (
                    <CandyCell
                      key={key}
                      row={r}
                      col={c}
                      tileId={tile ? tile.id : null}
                      color={tile ? tile.color : null}
                      special={tile ? tile.special : 'none'}
                      dropRows={tile?.dropRows ?? 0}
                      justCreated={Boolean(tile?.justCreated)}
                      frostLayers={frosting[key] ?? 0}
                      isLocked={locks.has(key)}
                      isHardLevel={isHardLevel}
                      isSelected={selectedPos?.row === r && selectedPos?.col === c}
                      isWrong={wrongPair.has(key)}
                      isClearing={clearingKeys.has(key)}
                      isTransforming={transformingKeys.has(key)}
                      isWrappedArmed={Boolean(tile?.wrappedFuse)}
                      isHinted={hintPair.has(key)}
                      hammerArmed={hammerArmed}
                      onPointerDown={stablePointerDown}
                      onPointerMove={stablePointerMove}
                      onPointerUp={stablePointerUp}
                      onClick={stableCellClick}
                    />
                  );
                })
              )}

              {/* Electric Cyan-White Color Bomb Rays (matching uploaded video!) */}
              {zapLines.length > 0 && (
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full z-20 animate-candy-zap"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  {zapLines.map((tr) => {
                    const x1 = ((tr.fromCol + 0.5) / level.cols) * 100;
                    const y1 = ((tr.fromRow + 0.5) / level.rows) * 100;
                    const x2 = ((tr.col + 0.5) / level.cols) * 100;
                    const y2 = ((tr.row + 0.5) / level.rows) * 100;
                    return (
                      <g key={`${tr.row}-${tr.col}`}>
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="#38BDF8"
                          strokeWidth="2.3"
                          strokeLinecap="round"
                          opacity="0.7"
                        />
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="#E0F2FE"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          opacity="0.92"
                        />
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="#FFFFFF"
                          strokeWidth="0.6"
                          strokeLinecap="round"
                        />
                      </g>
                    );
                  })}
                </svg>
              )}

              {/* Striped Laser Beam Overlays */}
              {beams.map((beam, idx) => {
                const beamDelay = `${Math.min(idx, 10) * 45}ms`;
                return beam.orientation === 'h' ? (
                  <div
                    key={beam.id}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 z-20 rounded-full animate-candy-beam"
                    style={{
                      top: `${((beam.index + 0.5) / level.rows) * 100}%`,
                      height: '10%',
                      marginTop: '-5%',
                      animationDelay: beamDelay,
                      background: `linear-gradient(90deg, transparent, ${CANDY_COLOR_HEX[beam.color]}, #FFFFFF, ${CANDY_COLOR_HEX[beam.color]}, transparent)`,
                    }}
                  />
                ) : (
                  <div
                    key={beam.id}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 z-20 rounded-full animate-candy-beam"
                    style={{
                      left: `${((beam.index + 0.5) / level.cols) * 100}%`,
                      width: '10%',
                      marginLeft: '-5%',
                      animationDelay: beamDelay,
                      background: `linear-gradient(180deg, transparent, ${CANDY_COLOR_HEX[beam.color]}, #FFFFFF, ${CANDY_COLOR_HEX[beam.color]}, transparent)`,
                    }}
                  />
                );
              })}

              {/* Animated Candy Fish Swimming Smoothly with Sparkling Trail (matching uploaded video!) */}
              {fishFlights.map((flight, idx) => {
                const { width: gridW, height: gridH } = boardSizeRef.current;
                const dxPx = ((flight.toCol - flight.fromCol) / level.cols) * gridW;
                const dyPx = ((flight.toRow - flight.fromRow) / level.rows) * gridH;
                const dist = Math.hypot(dxPx, dyPx) || 1;
                const arcMag =
                  Math.min(34, Math.max(14, dist * 0.16)) * (flight.id % 2 === 0 ? 1 : -1);
                const arcX = (-dyPx / dist) * arcMag;
                const arcY = (dxPx / dist) * arcMag;

                const facingRight = dxPx > 0;
                const rawAngle = (Math.atan2(dyPx, dxPx) * 180) / Math.PI;
                const fishRot = Math.round(facingRight ? rawAngle - 45 : rawAngle - 135);
                const baseDelay = Math.min(idx, 10) * 55;
                const delayMs = `${baseDelay}ms`;
                const targetColorHex = CANDY_COLOR_HEX[flight.color];

                const fromXPct = ((flight.fromCol + 0.5) / level.cols) * 100;
                const fromYPct = ((flight.fromRow + 0.5) / level.rows) * 100;
                const dxPct = ((flight.toCol - flight.fromCol) / level.cols) * 100;
                const dyPct = ((flight.toRow - flight.fromRow) / level.rows) * 100;
                const arcXPct = (arcX / Math.max(1, gridW)) * 100;
                const arcYPct = (arcY / Math.max(1, gridH)) * 100;

                const trailPoints = [
                  { t: 0.25, a: 0.72, d: 75 },
                  { t: 0.52, a: 1.0, d: 165 },
                  { t: 0.78, a: 0.55, d: 260 },
                ];

                return (
                  <React.Fragment key={flight.id}>
                    {/* Glistening Sparkle Trail Dots along the Fish Arc */}
                    {trailPoints.map((pt, pIdx) => (
                      <div
                        key={pIdx}
                        aria-hidden="true"
                        className="pointer-events-none absolute z-20 rounded-full animate-candy-fish-trail"
                        style={{
                          width: pIdx === 1 ? '10px' : '7px',
                          height: pIdx === 1 ? '10px' : '7px',
                          left: `${fromXPct + dxPct * pt.t + arcXPct * pt.a}%`,
                          top: `${fromYPct + dyPct * pt.t + arcYPct * pt.a}%`,
                          backgroundColor: pIdx === 1 ? '#FFFFFF' : '#FEF08A',
                          border: `1.5px solid ${targetColorHex}`,
                          animationDelay: `${baseDelay + pt.d}ms`,
                        }}
                      />
                    ))}

                    {/* Target Impact Splash Ring */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute z-20 w-[12.5%] h-[12.5%] rounded-full border-[3px] animate-candy-fish-splash"
                      style={{
                        left: `${((flight.toCol + 0.5) / level.cols) * 100}%`,
                        top: `${((flight.toRow + 0.5) / level.rows) * 100}%`,
                        borderColor: '#FFFFFF',
                        boxShadow: `0 0 0 2px ${targetColorHex}`,
                        animationDelay: delayMs,
                      }}
                    />

                    {/* Sleek Nose-First Upright Candy Fish */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute z-30 w-[12.5%] h-[12.5%] animate-candy-fish"
                      style={
                        {
                          left: `${fromXPct}%`,
                          top: `${fromYPct}%`,
                          animationDelay: delayMs,
                          '--fish-dx': `${dxPx}px`,
                          '--fish-dy': `${dyPx}px`,
                          '--fish-arc-x': `${arcX}px`,
                          '--fish-arc-y': `${arcY}px`,
                          '--fish-rot': `${fishRot}deg`,
                        } as React.CSSProperties
                      }
                    >
                      <div
                        className="w-full h-full"
                        style={facingRight ? { transform: 'scaleX(-1)' } : undefined}
                      >
                        <CandySprite color={flight.color} special="fish" className="w-full h-full" />
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}

              {/* Floating Score Popups */}
              {floatingScores.map((fs) => (
                <div
                  key={fs.id}
                  aria-hidden="true"
                  className="pointer-events-none absolute z-30 font-display font-bold text-[16px] sm:text-[19px] animate-candy-float whitespace-nowrap"
                  style={{
                    left: `${((fs.col + 0.5) / level.cols) * 100}%`,
                    top: `${((fs.row + 0.4) / level.rows) * 100}%`,
                    color: fs.accent || '#E11D48',
                    textShadow:
                      '-1.5px -1.5px 0 #FFFFFF, 1.5px -1.5px 0 #FFFFFF, -1.5px 1.5px 0 #FFFFFF, 1.5px 1.5px 0 #FFFFFF',
                  }}
                >
                  {fs.text}
                </div>
              ))}

              {/* Classic Golden Outlined Combo Callout (Sweet! / Tasty! / Divine!) */}
              {callout && (
                <div
                  aria-live="polite"
                  className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-30 flex justify-center"
                >
                  <div
                    className="font-display font-extrabold text-[28px] sm:text-[36px] tracking-wide text-[#FDE047] animate-pop-in select-none"
                    style={{
                      textShadow:
                        '-2.5px -2.5px 0 #7C2D12, 2.5px -2.5px 0 #7C2D12, -2.5px 2.5px 0 #7C2D12, 2.5px 2.5px 0 #7C2D12, 0 4px 0 #451A03',
                    }}
                  >
                    {callout}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Boosters Bar */}
          <div className="w-full lg:hidden">{renderBoosters(true)}</div>
        </section>
      </main>

      {/* Booster Coin Shop Modal */}
      {buyBoosterModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1B2630]/65 flex items-center justify-center p-4"
          onClick={() => setBuyBoosterModal(null)}
        >
          <div
            className="w-full max-w-[390px] rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.22)] p-6 text-center animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const unitCost =
                buyBoosterModal === 'hammer'
                  ? HAMMER_COST
                  : buyBoosterModal === 'shuffle'
                  ? SHUFFLE_COST
                  : buyBoosterModal === 'colorBomb'
                  ? COLOR_BOMB_COST
                  : COCONUT_WHEEL_COST;
              const packCost = Math.round(unitCost * 2.5);
              const label =
                buyBoosterModal === 'hammer'
                  ? 'Lollipop Hammer'
                  : buyBoosterModal === 'shuffle'
                  ? 'Shuffle Wand'
                  : buyBoosterModal === 'colorBomb'
                  ? 'Color Bomb'
                  : 'Coconut Wheel';
              const desc =
                buyBoosterModal === 'hammer'
                  ? 'Smash any single candy or frosting square without using a move.'
                  : buyBoosterModal === 'shuffle'
                  ? 'Reshuffle the entire board instantly with zero move cost.'
                  : buyBoosterModal === 'colorBomb'
                  ? 'Drop a rainbow Color Bomb onto the board ready to swap!'
                  : 'Drop a pink Coconut Wheel — rolls across the path & activates 3 Striped candies!';

              return (
                <>
                  <div className="flex justify-center mb-2">
                    <div className="w-14 h-14 rounded-2xl bg-[#FFF1F5] border-2 border-[#231F20] flex items-center justify-center">
                      {buyBoosterModal === 'hammer' ? (
                        <LollipopHammerIcon className="w-9 h-9" />
                      ) : buyBoosterModal === 'shuffle' ? (
                        <Shuffle className="w-7 h-7 text-[#0284C7]" />
                      ) : buyBoosterModal === 'colorBomb' ? (
                        <div className="w-10 h-10">
                          <CandySprite color="red" special="color-bomb" />
                        </div>
                      ) : (
                        <div className="w-10 h-10">
                          <CandySprite color="red" special="coconut-wheel" />
                        </div>
                      )}
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-[22px] text-[#2B2524]">
                    Buy {label}s
                  </h3>
                  <p className="mt-1 text-[13.5px] font-bold text-[#5D7282]">{desc}</p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-[#92400E]">
                    Your Balance: <CoinIcon size={16} /> {coins}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    <button
                      type="button"
                      disabled={coins < unitCost}
                      onClick={() => handleBuyBooster(buyBoosterModal, 1)}
                      className={`w-full py-3 rounded-2xl font-display font-bold text-[15.5px] border-2 border-[#231F20] inline-flex items-center justify-center gap-2 transition-all ${
                        coins >= unitCost
                          ? 'bg-[#4BB543] hover:bg-[#3EA137] text-white shadow-[0_3px_0_#231F20] active:translate-y-0.5'
                          : 'bg-[#E2E8F0] text-[#94A3B8] border-[#CBD5E1] cursor-not-allowed'
                      }`}
                    >
                      Buy +1 for <CoinIcon size={17} /> {unitCost}
                    </button>

                    <button
                      type="button"
                      disabled={coins < packCost}
                      onClick={() => handleBuyBooster(buyBoosterModal, 3)}
                      className={`w-full py-3 rounded-2xl font-display font-bold text-[15.5px] border-2 border-[#231F20] inline-flex items-center justify-center gap-2 transition-all ${
                        coins >= packCost
                          ? 'bg-[#0D6E6E] hover:bg-[#095959] text-white shadow-[0_3px_0_#231F20] active:translate-y-0.5'
                          : 'bg-[#E2E8F0] text-[#94A3B8] border-[#CBD5E1] cursor-not-allowed'
                      }`}
                    >
                      Buy +3 Pack for <CoinIcon size={17} /> {packCost}
                    </button>

                    <button
                      type="button"
                      onClick={() => setBuyBoosterModal(null)}
                      className="w-full py-2.5 rounded-xl bg-[#F4F9FD] hover:bg-[#E4F0F8] text-[#496275] font-display font-bold text-[14px] border border-[#CBDCE7]"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Candy Pop Level Select Modal */}
      {showLevelModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1B2630]/65 flex items-center justify-center p-3 sm:p-4"
          onClick={() => setShowLevelModal(false)}
        >
          <div
            className="w-full max-w-[600px] max-h-[86dvh] flex flex-col rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.22)] overflow-hidden animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 bg-[#FFF1F5] border-b-2 border-[#F6D5E3] shrink-0">
              <div>
                <h2 className="font-display font-bold text-[21px] text-[#2B2524]">
                  Candy Pop Levels
                </h2>
                <p className="text-[12.5px] font-bold text-[#9D174D]">
                  {Object.keys(candyProgress.completedLevels).length} / {TOTAL_CANDY_LEVELS} cleared
                  {' · '}★ {totalCandyStars} / {TOTAL_CANDY_LEVELS * 3}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowLevelModal(false)}
                aria-label="Close level selector"
                className="w-9 h-9 rounded-xl bg-white border border-[#F3C8DB] hover:bg-[#FFF5F7] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-5">
              {CANDY_STAGES.map((stage) => {
                const stageLevels = CANDY_LEVELS.filter((l) => l.stageNumber === stage.number);
                return (
                  <div key={stage.number} className="space-y-2.5">
                    <div className="flex items-center justify-between border-b-2 border-[#F1DCE6] pb-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full border border-[#231F20]"
                          style={{ backgroundColor: stage.accentHex }}
                        />
                        <h3 className="font-display font-bold text-[16px] text-[#2B2524]">
                          Stage {stage.number}: {stage.name}
                        </h3>
                      </div>
                      <span className="text-[11.5px] font-extrabold text-[#64748B]">
                        {stage.rangeLabel}
                      </span>
                    </div>

                    <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5">
                      {stageLevels.map((lvl) => {
                        const unlocked = isCandyLevelUnlocked(lvl.id, candyProgress.completedLevels);
                        const rec = candyProgress.completedLevels[lvl.id];
                        const isCurrent = lvl.id === level.id;
                        const isFrontier = lvl.id === frontierLevelId && !rec;
                        const isHard = lvl.difficulty === 'hard';

                        return (
                          <button
                            key={lvl.id}
                            type="button"
                            disabled={!unlocked}
                            onClick={() => {
                              sound.tap();
                              startLevel(lvl.id);
                            }}
                            className={`relative flex flex-col items-center justify-center py-2.5 px-1 rounded-2xl border-2 transition-all ${
                              !unlocked
                                ? 'bg-[#F1F5F9] border-[#CBD5E1] text-[#94A3B8] cursor-not-allowed'
                                : isHard
                                ? isCurrent
                                  ? 'bg-[#1F2A44] border-[#FDE047] ring-2 ring-[#E11D48] text-[#FEF08A]'
                                  : 'bg-[#2C3B5C] hover:bg-[#384A73] border-[#0F172A] text-white shadow-[0_2px_0_#0F172A] active:translate-y-0.5'
                                : isCurrent
                                ? 'bg-[#FCE7F3] border-[#231F20] ring-2 ring-[#E11D48] text-[#831843]'
                                : isFrontier
                                ? 'bg-[#FEF9C3] border-[#231F20] text-[#92400E] shadow-[0_2px_0_#231F20]'
                                : 'bg-white hover:bg-[#FFF5F7] border-[#231F20] text-[#2B2524] shadow-[0_2px_0_#231F20] active:translate-y-0.5'
                            }`}
                          >
                            {isHard && unlocked && (
                              <span className="absolute -top-1.5 right-0.5 px-1 rounded bg-[#991B1B] text-[#FEF08A] text-[8.5px] font-extrabold leading-tight border border-[#0F172A]">
                                H
                              </span>
                            )}
                            <span className="font-display font-bold text-[16px] leading-none tabular-nums">
                              {unlocked ? lvl.id : <Lock className="w-4 h-4 mx-auto" />}
                            </span>
                            {unlocked && (
                              <div className="flex items-center gap-0.5 mt-1.5">
                                {[1, 2, 3].map((s) => (
                                  <StarIcon key={s} filled={s <= (rec?.bestStars ?? 0)} size={11} />
                                ))}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Victory Modal */}
      {phase === 'VICTORY' && (
        <div className="fixed inset-0 z-50 bg-[#1B2630]/65 flex items-center justify-center p-4">
          <div className="w-full max-w-[440px] rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.25)] p-6 sm:p-7 text-center animate-pop-in">
            <div className="flex items-center justify-center gap-2 mb-2.5">
              {[1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={idx === 2 ? '-translate-y-1.5 scale-110' : ''}
                >
                  <StarIcon filled={idx <= victoryMeta.starsEarned} size={idx === 2 ? 44 : 36} />
                </div>
              ))}
            </div>

            <p className="font-display font-bold text-[13px] uppercase tracking-wider text-[#BE123C]">
              Candy Pop · Level {level.id} Cleared
              {victoryMeta.isNewBest ? ' · New Best!' : ''}
            </p>
            <h2 className="mt-1 font-display font-bold text-[28px] text-[#2B2524] leading-tight">
              Sweet Victory!
            </h2>
            {victoryMeta.moveBonus > 0 && (
              <p className="mt-1 text-[13px] font-bold text-[#0F766E]">
                Includes +{victoryMeta.moveBonus.toLocaleString()} unused move bonus!
              </p>
            )}

            <div className="mt-4 rounded-2xl bg-[#FFF5F8] border-2 border-[#F6D5E3] p-3.5 flex items-center justify-around">
              <div className="flex flex-col items-center">
                <span className="text-[11.5px] font-extrabold text-[#64748B]">Final Score</span>
                <span className="font-display font-bold text-[20px] text-[#2B2524] tabular-nums">
                  {score.toLocaleString()}
                </span>
              </div>
              <div className="w-px h-9 bg-[#F3C8DB]" />
              <div className="flex flex-col items-center">
                <span className="text-[11.5px] font-extrabold text-[#64748B]">Coins Earned</span>
                <span className="inline-flex items-center gap-1 font-display font-bold text-[20px] text-[#B45309] tabular-nums">
                  <CoinIcon size={19} />+{victoryMeta.coinsEarned}
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              {nextTargetLevelId !== null ? (
                <button
                  type="button"
                  onClick={() => {
                    sound.tap();
                    startLevel(nextTargetLevelId);
                  }}
                  className="w-full py-3.5 rounded-2xl bg-[#4BB543] hover:bg-[#3EA137] text-white font-display font-bold text-[17.5px] border-[2.5px] border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 transition-all inline-flex items-center justify-center gap-2"
                >
                  <span>
                    {isReturningToFrontier
                      ? `Continue Level ${nextTargetLevelId}`
                      : `Next Level (Level ${nextTargetLevelId})`}
                  </span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowLevelModal(true)}
                  className="w-full py-3.5 rounded-2xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-display font-bold text-[17.5px] border-[2.5px] border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 transition-all"
                >
                  All 50 Candy Levels Cleared!
                </button>
              )}

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    sound.tap();
                    startLevel(level.id);
                  }}
                  className="py-2.5 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#2B2524] font-display font-bold text-[13.5px] border-2 border-[#CBD5E1]"
                >
                  Replay
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.tap();
                    setPhase('PLAYING');
                    setShowLevelModal(true);
                  }}
                  className="py-2.5 rounded-xl bg-[#FCE7F3] hover:bg-[#FBCFE8] text-[#831843] font-display font-bold text-[13.5px] border-2 border-[#F472B6]"
                >
                  Levels
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.tap();
                    onGoHome();
                  }}
                  className="py-2.5 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] text-[#2B2524] font-display font-bold text-[13.5px] border-2 border-[#CBDCE7] inline-flex items-center justify-center gap-1"
                >
                  <Home className="w-3.5 h-3.5" />
                  Home
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Out of Moves Modal */}
      {phase === 'OUT_OF_MOVES' && (
        <div className="fixed inset-0 z-50 bg-[#1B2630]/65 flex items-center justify-center p-4">
          <div className="w-full max-w-[410px] rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.25)] p-6 text-center animate-pop-in">
            <div className="flex justify-center gap-1.5 mb-2.5">
              <div className="w-10 h-10">
                <CandySprite color="red" />
              </div>
              <div className="w-10 h-10">
                <CandySprite color="yellow" />
              </div>
              <div className="w-10 h-10">
                <CandySprite color="blue" />
              </div>
            </div>
            <h2 className="font-display font-bold text-[26px] text-[#2B2524]">Out of Moves!</h2>
            <p className="mt-1 text-[14px] font-bold text-[#5D7282]">
              You were so close! Grab 5 extra moves to finish this board, or retry Level {level.id} fresh.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                disabled={coins < EXTRA_MOVES_COST}
                onClick={handleBuyExtraMoves}
                className={`w-full py-3 rounded-2xl font-display font-bold text-[16px] border-2 border-[#231F20] inline-flex items-center justify-center gap-2 transition-all ${
                  coins >= EXTRA_MOVES_COST
                    ? 'bg-[#E11D48] hover:bg-[#BE123C] text-white shadow-[0_3px_0_#231F20] active:translate-y-0.5'
                    : 'bg-[#E2E8F0] text-[#94A3B8] border-[#CBD5E1] cursor-not-allowed'
                }`}
              >
                +5 Extra Moves for <CoinIcon size={18} /> {EXTRA_MOVES_COST}
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.tap();
                  startLevel(level.id);
                }}
                className="w-full py-3 rounded-2xl bg-[#FFF1F5] hover:bg-[#FFE0EB] text-[#831843] font-display font-bold text-[15px] border-2 border-[#F472B6] inline-flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Retry Level (Free)
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.tap();
                  onGoHome();
                }}
                className="w-full py-2.5 rounded-2xl bg-white hover:bg-[#F8FAFC] text-[#496275] font-display font-bold text-[14.5px] border-2 border-[#DCE8F0] inline-flex items-center justify-center gap-1.5"
              >
                <Home className="w-4 h-4" />
                Exit to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
