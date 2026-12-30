import {
  CandyColor,
  CandyLevelConfig,
  CandySpecial,
  CandyTile,
  FishFlight,
  GridPos,
  LineBeam,
} from './types';

let nextTileId = 1;

export function allocateTileId(): number {
  nextTileId += 1;
  return nextTileId;
}

export type CandyBoard = Array<Array<CandyTile | null>>;

export interface TargetContext {
  level: CandyLevelConfig;
  frosting: Record<string, number>;
  collected: Partial<Record<CandyColor, number>>;
}

export function posKey(r: number, c: number): string {
  return `${r},${c}`;
}

export function isAdjacent(a: GridPos, b: GridPos): boolean {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col) === 1;
}

export function cloneBoard(board: CandyBoard): CandyBoard {
  return board.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
}

function pickRandomColor(colors: CandyColor[]): CandyColor {
  return colors[Math.floor(Math.random() * colors.length)];
}

export function createCandyTile(
  color: CandyColor,
  special: CandySpecial = 'none',
  dropRows = 0,
  justCreated = false
): CandyTile {
  return {
    id: allocateTileId(),
    color,
    special,
    dropRows,
    justCreated,
  };
}

/**
 * Smart Candy Fish targeting: ranks every cell on the board by what the player needs MOST right now!
 * Priority order:
 *   1. Double-layer frosting tiles (highest priority)
 *   2. Single-layer frosting tiles
 *   3. Candies whose color is still needed for an unfinished Candy Order goal
 *   4. Special candies (to spark bonus chain reactions)
 *   5. Any remaining normal candy on the board
 */
export function pickBestFishTargets(
  board: CandyBoard,
  ctx: TargetContext,
  blockedSet: Set<string>,
  excludeKeys: Set<string>,
  count = 1
): GridPos[] {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;

  const neededColors = new Map<CandyColor, number>();
  for (const goal of ctx.level.goals) {
    if (goal.type === 'collect') {
      const rem = goal.target - (ctx.collected[goal.color] ?? 0);
      if (rem > 0) {
        neededColors.set(goal.color, rem);
      }
    }
  }

  const scored: Array<{ pos: GridPos; score: number }> = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = posKey(r, c);
      if (blockedSet.has(key) || excludeKeys.has(key)) continue;
      const tile = board[r][c];
      if (!tile) continue;

      let priority = 20 + Math.random() * 15;
      const frostLayers = ctx.frosting[key] ?? 0;

      if (frostLayers >= 2) {
        priority += 1100;
      } else if (frostLayers === 1) {
        priority += 850;
      }

      if (tile.special !== 'color-bomb' && tile.special !== 'coconut-wheel') {
        const remForColor = neededColors.get(tile.color) ?? 0;
        if (remForColor > 0) {
          priority += 520 + Math.min(100, remForColor * 3);
        }
      }

      if (tile.special !== 'none') {
        priority += 210;
      }

      scored.push({ pos: { row: r, col: c }, score: priority });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, count).map((entry) => entry.pos);
}

/**
 * Picks the smartest color for a directly-clicked Color Bomb to wipe
 * (prefers an unfinished Candy Order color, then a color sitting on frosting, then the most plentiful).
 */
export function pickSmartColorForBomb(
  board: CandyBoard,
  ctx: TargetContext,
  blockedSet: Set<string>
): CandyColor {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;

  const neededColors = new Set<CandyColor>();
  for (const goal of ctx.level.goals) {
    if (goal.type === 'collect' && (ctx.collected[goal.color] ?? 0) < goal.target) {
      neededColors.add(goal.color);
    }
  }

  const scores: Partial<Record<CandyColor, number>> = {};
  let bestColor: CandyColor = ctx.level.colors[0] ?? 'red';
  let bestScore = -1;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = posKey(r, c);
      if (blockedSet.has(key)) continue;
      const tile = board[r][c];
      if (!tile || tile.special === 'color-bomb' || tile.special === 'coconut-wheel') continue;

      let add = 10;
      if (neededColors.has(tile.color)) add += 45;
      if ((ctx.frosting[key] ?? 0) > 0) add += 35;
      if (tile.special !== 'none') add += 18;

      const nextScore = (scores[tile.color] ?? 0) + add;
      scores[tile.color] = nextScore;
      if (nextScore > bestScore) {
        bestScore = nextScore;
        bestColor = tile.color;
      }
    }
  }

  return bestColor;
}

export interface MatchGroup {
  positions: GridPos[];
  color: CandyColor;
  spawnPos: GridPos | null;
  spawnSpecial: CandySpecial;
}

interface RawShape {
  kind: 'h' | 'v' | 'square';
  color: CandyColor;
  positions: GridPos[];
}

/**
 * Finds all 3+ horizontal runs, 3+ vertical runs, AND 2×2 squares of the same color!
 * Merges overlapping shapes of the same color and decides the resulting special candy:
 *   - 5+ in a line          => color-bomb
 *   - Intersecting H+V 3+   => wrapped
 *   - 2×2 square            => fish (Candy Fish that seeks what you need most!)
 *   - 4 in a straight line  => striped-h / striped-v
 */
export function findMatchGroups(
  board: CandyBoard,
  preferredPositions: GridPos[] = [],
  lastSwipeDir: 'h' | 'v' | null = null
): MatchGroup[] {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;
  const shapes: RawShape[] = [];

  // 1. Horizontal runs (3+)
  for (let r = 0; r < rows; r++) {
    let c = 0;
    while (c < cols) {
      const tile = board[r][c];
      if (!tile || tile.special === 'color-bomb' || tile.special === 'coconut-wheel') {
        c++;
        continue;
      }
      let end = c + 1;
      while (
        end < cols &&
        board[r][end] &&
        board[r][end]!.special !== 'color-bomb' &&
        board[r][end]!.special !== 'coconut-wheel' &&
        board[r][end]!.color === tile.color
      ) {
        end++;
      }
      if (end - c >= 3) {
        const positions: GridPos[] = [];
        for (let k = c; k < end; k++) positions.push({ row: r, col: k });
        shapes.push({ kind: 'h', color: tile.color, positions });
      }
      c = end;
    }
  }

  // 2. Vertical runs (3+)
  for (let c = 0; c < cols; c++) {
    let r = 0;
    while (r < rows) {
      const tile = board[r][c];
      if (!tile || tile.special === 'color-bomb' || tile.special === 'coconut-wheel') {
        r++;
        continue;
      }
      let end = r + 1;
      while (
        end < rows &&
        board[end][c] &&
        board[end][c]!.special !== 'color-bomb' &&
        board[end][c]!.special !== 'coconut-wheel' &&
        board[end][c]!.color === tile.color
      ) {
        end++;
      }
      if (end - r >= 3) {
        const positions: GridPos[] = [];
        for (let k = r; k < end; k++) positions.push({ row: k, col: c });
        shapes.push({ kind: 'v', color: tile.color, positions });
      }
      r = end;
    }
  }

  // 3. 2×2 squares (creates a Candy Fish!)
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = board[r][c];
      const b = board[r][c + 1];
      const d = board[r + 1][c];
      const e = board[r + 1][c + 1];
      if (
        a &&
        b &&
        d &&
        e &&
        a.special !== 'color-bomb' &&
        b.special !== 'color-bomb' &&
        d.special !== 'color-bomb' &&
        e.special !== 'color-bomb' &&
        a.special !== 'coconut-wheel' &&
        b.special !== 'coconut-wheel' &&
        d.special !== 'coconut-wheel' &&
        e.special !== 'coconut-wheel' &&
        a.color === b.color &&
        a.color === d.color &&
        a.color === e.color
      ) {
        shapes.push({
          kind: 'square',
          color: a.color,
          positions: [
            { row: r, col: c },
            { row: r, col: c + 1 },
            { row: r + 1, col: c },
            { row: r + 1, col: c + 1 },
          ],
        });
      }
    }
  }

  if (shapes.length === 0) return [];

  // Group overlapping shapes of the same color via BFS
  const visited = new Array(shapes.length).fill(false);
  const groups: MatchGroup[] = [];
  const shapeSets = shapes.map((s) => new Set(s.positions.map((p) => posKey(p.row, p.col))));

  for (let i = 0; i < shapes.length; i++) {
    if (visited[i]) continue;
    visited[i] = true;
    const queue = [i];
    const component: number[] = [i];

    while (queue.length > 0) {
      const curr = queue.shift()!;
      for (let j = 0; j < shapes.length; j++) {
        if (visited[j] || shapes[j].color !== shapes[curr].color) continue;
        let overlaps = false;
        for (const key of shapeSets[curr]) {
          if (shapeSets[j].has(key)) {
            overlaps = true;
            break;
          }
        }
        if (overlaps) {
          visited[j] = true;
          queue.push(j);
          component.push(j);
        }
      }
    }

    const uniquePosMap = new Map<string, GridPos>();
    let hasH = false;
    let hasV = false;
    let hasSquare = false;
    let maxLineLen = 0;
    let maxLineOrientation: 'h' | 'v' = 'h';

    for (const idx of component) {
      const s = shapes[idx];
      if (s.kind === 'h') {
        hasH = true;
        if (s.positions.length > maxLineLen) {
          maxLineLen = s.positions.length;
          maxLineOrientation = 'h';
        }
      } else if (s.kind === 'v') {
        hasV = true;
        if (s.positions.length > maxLineLen) {
          maxLineLen = s.positions.length;
          maxLineOrientation = 'v';
        }
      } else if (s.kind === 'square') {
        hasSquare = true;
      }

      for (const p of s.positions) {
        uniquePosMap.set(posKey(p.row, p.col), p);
      }
    }

    const preferredMatch = preferredPositions.find((pp) => uniquePosMap.has(posKey(pp.row, pp.col)));
    const positions = Array.from(uniquePosMap.values());
    let spawnSpecial: CandySpecial = 'none';
    if (maxLineLen >= 5) {
      spawnSpecial = 'color-bomb';
    } else if (hasH && hasV) {
      spawnSpecial = 'wrapped';
    } else if (hasSquare) {
      spawnSpecial = 'fish';
    } else if (maxLineLen === 4) {
      // Exact Candy Crush rule: Striped Candy direction follows your last swipe direction!
      if (preferredMatch && lastSwipeDir) {
        spawnSpecial = lastSwipeDir === 'h' ? 'striped-h' : 'striped-v';
      } else {
        spawnSpecial = maxLineOrientation === 'h' ? 'striped-v' : 'striped-h';
      }
    }

    let spawnPos: GridPos | null = null;
    if (spawnSpecial !== 'none') {
      spawnPos = preferredMatch ?? positions[Math.floor(positions.length / 2)];
    }

    groups.push({
      positions,
      color: shapes[component[0]].color,
      spawnPos,
      spawnSpecial,
    });
  }

  return groups;
}

/**
 * Checks if swapping a and b is a legal move (any special candy move, special combo, 3+ line, or 2×2 square).
 */
export function isValidSwap(
  board: CandyBoard,
  a: GridPos,
  b: GridPos,
  blockedSet: Set<string>,
  lockedSet: Set<string> = new Set()
): boolean {
  if (!isAdjacent(a, b)) return false;
  const keyA = posKey(a.row, a.col);
  const keyB = posKey(b.row, b.col);
  if (blockedSet.has(keyA) || blockedSet.has(keyB)) return false;
  if (lockedSet.has(keyA) || lockedSet.has(keyB)) return false;
  const tileA = board[a.row]?.[a.col];
  const tileB = board[b.row]?.[b.col];
  if (!tileA || !tileB) return false;

  // Any special candy (Striped, Wrapped, Fish, Color Bomb) can be moved directly to trigger/combine!
  if (tileA.special !== 'none' || tileB.special !== 'none') {
    return true;
  }

  const testBoard = cloneBoard(board);
  testBoard[a.row][a.col] = tileB;
  testBoard[b.row][b.col] = tileA;
  return findMatchGroups(testBoard).length > 0;
}

/**
 * Finds the best available valid swap on the board (used for hints and deadlock detection).
 * Priority: (1) Special+Special or Color Bomb combo, (2) Real 3+/2x2 match, (3) Single special move.
 */
export function findAnyValidMove(
  board: CandyBoard,
  blockedSet: Set<string>,
  lockedSet: Set<string> = new Set()
): [GridPos, GridPos] | null {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;

  // 1. Prefer special combos (two specials or Color Bomb + any)
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = { row: r, col: c };
      const keyA = posKey(a.row, a.col);
      if (blockedSet.has(keyA) || lockedSet.has(keyA)) continue;
      const neighbors = [
        { row: r, col: c + 1 },
        { row: r + 1, col: c },
      ];
      for (const b of neighbors) {
        if (b.row >= rows || b.col >= cols) continue;
        const keyB = posKey(b.row, b.col);
        if (blockedSet.has(keyB) || lockedSet.has(keyB)) continue;
        const ta = board[a.row][a.col];
        const tb = board[b.row][b.col];
        if (!ta || !tb) continue;
        if (
          ta.special === 'color-bomb' ||
          tb.special === 'color-bomb' ||
          ta.special === 'coconut-wheel' ||
          tb.special === 'coconut-wheel' ||
          (ta.special !== 'none' && tb.special !== 'none')
        ) {
          return [a, b];
        }
      }
    }
  }

  // 2. Prefer swaps that form a real 3+ or 2×2 match
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = { row: r, col: c };
      const keyA = posKey(a.row, a.col);
      if (blockedSet.has(keyA) || lockedSet.has(keyA)) continue;
      const neighbors = [
        { row: r, col: c + 1 },
        { row: r + 1, col: c },
      ];
      for (const b of neighbors) {
        if (b.row >= rows || b.col >= cols) continue;
        const keyB = posKey(b.row, b.col);
        if (blockedSet.has(keyB) || lockedSet.has(keyB)) continue;
        const ta = board[a.row][a.col];
        const tb = board[b.row][b.col];
        if (!ta || !tb) continue;
        const testBoard = cloneBoard(board);
        testBoard[a.row][a.col] = tb;
        testBoard[b.row][b.col] = ta;
        if (findMatchGroups(testBoard).length > 0) {
          return [a, b];
        }
      }
    }
  }

  // 3. Fallback: moving a single special candy anywhere adjacent
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = { row: r, col: c };
      if (c + 1 < cols && isValidSwap(board, a, { row: r, col: c + 1 }, blockedSet, lockedSet)) {
        return [a, { row: r, col: c + 1 }];
      }
      if (r + 1 < rows && isValidSwap(board, a, { row: r + 1, col: c }, blockedSet, lockedSet)) {
        return [a, { row: r + 1, col: c }];
      }
    }
  }

  return null;
}

/**
 * Generates an opening board with zero pre-existing matches (including 2×2 squares!)
 * and at least one guaranteed valid move.
 */
export function generateInitialBoard(level: CandyLevelConfig): CandyBoard {
  const blockedSet = new Set(level.blocked);
  const { rows, cols, colors } = level;

  for (let attempt = 0; attempt < 50; attempt++) {
    const board: CandyBoard = Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => null)
    );

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (blockedSet.has(posKey(r, c))) continue;

        const forbidden = new Set<CandyColor>();
        // Prevent horizontal 3-in-a-row
        if (
          c >= 2 &&
          board[r][c - 1] &&
          board[r][c - 2] &&
          board[r][c - 1]!.color === board[r][c - 2]!.color
        ) {
          forbidden.add(board[r][c - 1]!.color);
        }
        // Prevent vertical 3-in-a-row
        if (
          r >= 2 &&
          board[r - 1][c] &&
          board[r - 2][c] &&
          board[r - 1][c]!.color === board[r - 2][c]!.color
        ) {
          forbidden.add(board[r - 1][c]!.color);
        }
        // Prevent initial 2×2 square
        if (
          r >= 1 &&
          c >= 1 &&
          board[r - 1][c] &&
          board[r][c - 1] &&
          board[r - 1][c - 1] &&
          board[r - 1][c]!.color === board[r][c - 1]!.color &&
          board[r - 1][c]!.color === board[r - 1][c - 1]!.color
        ) {
          forbidden.add(board[r - 1][c]!.color);
        }

        const candidates = colors.filter((col) => !forbidden.has(col));
        const chosen = pickRandomColor(candidates.length > 0 ? candidates : colors);
        board[r][c] = createCandyTile(chosen, 'none', 0, false);
      }
    }

    if (findMatchGroups(board).length === 0 && findAnyValidMove(board, blockedSet)) {
      return board;
    }
  }

  const fallback: CandyBoard = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) =>
      blockedSet.has(posKey(r, c))
        ? null
        : createCandyTile(colors[(r * 2 + c) % colors.length], 'none', 0, false)
    )
  );
  return fallback;
}

/**
 * Shuffles existing tiles in place so there are zero immediate matches and at least one valid move.
 */
export function shuffleBoard(
  board: CandyBoard,
  level: CandyLevelConfig,
  lockedSet: Set<string> = new Set()
): CandyBoard {
  const blockedSet = new Set(level.blocked);
  const { rows, cols } = level;

  for (let attempt = 0; attempt < 35; attempt++) {
    const next = cloneBoard(board);
    const movablePositions: GridPos[] = [];
    const movableTiles: CandyTile[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const key = posKey(r, c);
        const tile = next[r][c];
        if (tile && !blockedSet.has(key) && !lockedSet.has(key)) {
          movablePositions.push({ row: r, col: c });
          movableTiles.push(tile);
        }
      }
    }

    for (let i = movableTiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = movableTiles[i];
      movableTiles[i] = movableTiles[j];
      movableTiles[j] = tmp;
    }

    movablePositions.forEach((p, idx) => {
      next[p.row][p.col] = { ...movableTiles[idx], dropRows: 0, justCreated: false };
    });

    if (findMatchGroups(next).length === 0 && findAnyValidMove(next, blockedSet, lockedSet)) {
      return next;
    }
  }

  const fresh = generateInitialBoard(level);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = posKey(r, c);
      const existing = board[r][c];
      if (existing && (existing.special !== 'none' || lockedSet.has(key)) && !blockedSet.has(key)) {
        fresh[r][c] = { ...existing, dropRows: 0 };
      }
    }
  }
  return fresh;
}

export interface CandyTransform {
  row: number;
  col: number;
  fromRow: number;
  fromCol: number;
  color: CandyColor;
  special: CandySpecial;
}

export interface SpecialBlastResult {
  clearedKeys: Set<string>;
  beams: LineBeam[];
  fishFlights: FishFlight[];
  label: string;
  bonusPoints: number;
  transforms?: CandyTransform[];
}

/**
 * Direct click/tap activation of any single special candy!
 */
export function evaluateSingleSpecialActivation(
  board: CandyBoard,
  pos: GridPos,
  ctx: TargetContext,
  blockedSet: Set<string>,
  beamIdStart: number,
  fishIdStart: number
): SpecialBlastResult | null {
  const tile = board[pos.row]?.[pos.col];
  if (!tile || tile.special === 'none') return null;

  const rows = board.length;
  const cols = board[0]?.length ?? 0;
  const cleared = new Set<string>();
  const beams: LineBeam[] = [];
  const fishFlights: FishFlight[] = [];
  let beamId = beamIdStart;
  let fishId = fishIdStart;

  const addCell = (r: number, c: number) => {
    const k = posKey(r, c);
    if (r >= 0 && r < rows && c >= 0 && c < cols && !blockedSet.has(k) && board[r][c]) {
      cleared.add(k);
    }
  };

  addCell(pos.row, pos.col);

  if (tile.special === 'striped-h') {
    beams.push({ id: beamId++, orientation: 'h', index: pos.row, color: tile.color });
    for (let c = 0; c < cols; c++) addCell(pos.row, c);
    return { clearedKeys: cleared, beams, fishFlights, label: 'Striped Blast!', bonusPoints: 180 };
  }

  if (tile.special === 'striped-v') {
    beams.push({ id: beamId++, orientation: 'v', index: pos.col, color: tile.color });
    for (let r = 0; r < rows; r++) addCell(r, pos.col);
    return { clearedKeys: cleared, beams, fishFlights, label: 'Striped Blast!', bonusPoints: 180 };
  }

  if (tile.special === 'wrapped') {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) addCell(pos.row + dr, pos.col + dc);
    }
    return { clearedKeys: cleared, beams, fishFlights, label: 'Wrapped Bomb!', bonusPoints: 240 };
  }

  if (tile.special === 'fish') {
    // Delete orthogonal beside candies (up, down, left, right) around the moved/tapped Fish
    addCell(pos.row - 1, pos.col);
    addCell(pos.row + 1, pos.col);
    addCell(pos.row, pos.col - 1);
    addCell(pos.row, pos.col + 1);

    // Classic Jelly Fish effect: swims to 3 priority targets (removing 1 layer from each!)
    const targets = pickBestFishTargets(board, ctx, blockedSet, cleared, 3);
    for (const target of targets) {
      addCell(target.row, target.col);
      fishFlights.push({
        id: fishId++,
        fromRow: pos.row,
        fromCol: pos.col,
        toRow: target.row,
        toCol: target.col,
        color: tile.color,
        payload: 'none',
      });
    }
    return { clearedKeys: cleared, beams, fishFlights, label: 'Jelly Fish!', bonusPoints: 260 };
  }

  if (tile.special === 'coconut-wheel') {
    // Direct tap rolls horizontally to the right, clearing its path & converting first 3 candies to Striped!
    const wheelRes = evaluateCoconutWheelRoll(
      board,
      pos,
      0,
      1,
      blockedSet,
      beamId
    );
    return {
      clearedKeys: wheelRes.clearedKeys,
      beams: wheelRes.beams,
      fishFlights,
      transforms: wheelRes.transforms,
      label: 'Coconut Wheel!',
      bonusPoints: 480,
    };
  }

  if (tile.special === 'color-bomb') {
    const targetColor = pickSmartColorForBomb(board, ctx, blockedSet);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const t = board[r][c];
        // Leave other special candies untouched unless caught in a separate blast/chain
        if (t && t.color === targetColor && t.special === 'none') addCell(r, c);
      }
    }
    return { clearedKeys: cleared, beams, fishFlights, label: 'Color Bomb!', bonusPoints: 450 };
  }

  return null;
}

function evaluateCoconutWheelRoll(
  board: CandyBoard,
  origin: GridPos,
  dr: number,
  dc: number,
  blockedSet: Set<string>,
  beamIdStart: number
): { clearedKeys: Set<string>; beams: LineBeam[]; transforms: CandyTransform[] } {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;
  const cleared = new Set<string>();
  const beams: LineBeam[] = [];
  const transforms: CandyTransform[] = [];
  let beamId = beamIdStart;

  const isHorizontal = dc !== 0;
  const addCell = (r: number, c: number) => {
    const k = posKey(r, c);
    if (r >= 0 && r < rows && c >= 0 && c < cols && !blockedSet.has(k) && board[r][c]) {
      cleared.add(k);
    }
  };

  // Visual beam for the Coconut Wheel's own roll path
  addCell(origin.row, origin.col);
  beams.push({
    id: beamId++,
    orientation: isHorizontal ? 'h' : 'v',
    index: isHorizontal ? origin.row : origin.col,
    color: 'red',
  });

  // Walk in direction (dr, dc), clearing every tile & converting first 3 candies to perpendicular Striped Candies!
  let r = origin.row + dr;
  let c = origin.col + dc;
  let converted = 0;
  while (r >= 0 && r < rows && c >= 0 && c < cols) {
    const k = posKey(r, c);
    if (!blockedSet.has(k) && board[r][c]) {
      const tile = board[r][c]!;
      addCell(r, c);
      if (converted < 3) {
        converted += 1;
        const stripeSpecial: CandySpecial = isHorizontal ? 'striped-v' : 'striped-h';
        transforms.push({
          row: r,
          col: c,
          fromRow: origin.row,
          fromCol: origin.col,
          color: tile.color,
          special: stripeSpecial,
        });
        if (isHorizontal) {
          beams.push({ id: beamId++, orientation: 'v', index: c, color: tile.color });
          for (let rr = 0; rr < rows; rr++) addCell(rr, c);
        } else {
          beams.push({ id: beamId++, orientation: 'h', index: r, color: tile.color });
          for (let cc = 0; cc < cols; cc++) addCell(r, cc);
        }
      }
    }
    r += dr;
    c += dc;
  }

  return { clearedKeys: cleared, beams, transforms };
}

/**
 * Evaluates a direct swap between two special candies (or Color Bomb + any candy),
 * including full Candy Fish super combos!
 */
export function evaluateSpecialSwap(
  board: CandyBoard,
  a: GridPos,
  b: GridPos,
  ctx: TargetContext,
  blockedSet: Set<string>,
  beamIdStart: number,
  fishIdStart: number
): SpecialBlastResult | null {
  const tileA = board[a.row]?.[a.col];
  const tileB = board[b.row]?.[b.col];
  if (!tileA || !tileB) return null;

  const rows = board.length;
  const cols = board[0]?.length ?? 0;
  const cleared = new Set<string>();
  const beams: LineBeam[] = [];
  const fishFlights: FishFlight[] = [];
  let beamId = beamIdStart;
  let fishId = fishIdStart;

  const addCell = (r: number, c: number) => {
    const k = posKey(r, c);
    if (r >= 0 && r < rows && c >= 0 && c < cols && !blockedSet.has(k) && board[r][c]) {
      cleared.add(k);
    }
  };

  const isBombA = tileA.special === 'color-bomb';
  const isBombB = tileB.special === 'color-bomb';
  const isWheelA = tileA.special === 'coconut-wheel';
  const isWheelB = tileB.special === 'coconut-wheel';
  const isStripeA = tileA.special === 'striped-h' || tileA.special === 'striped-v';
  const isStripeB = tileB.special === 'striped-h' || tileB.special === 'striped-v';
  const isWrapA = tileA.special === 'wrapped';
  const isWrapB = tileB.special === 'wrapped';
  const isFishA = tileA.special === 'fish';
  const isFishB = tileB.special === 'fish';

  // 0. Coconut Wheel + any candy (rolls in the exact swipe direction!)
  if (isWheelA || isWheelB) {
    // tileA is at b after swap? Note: caller passes `swapped` where moved wheel sits at a or b.
    const wheelPos = isWheelA ? a : b;
    const otherPos = isWheelA ? b : a;
    // Roll toward the direction the wheel moved (from otherPos -> wheelPos)
    const dr = Math.sign(wheelPos.row - otherPos.row);
    const dc = Math.sign(wheelPos.col - otherPos.col);
    const roll = evaluateCoconutWheelRoll(
      board,
      wheelPos,
      dr === 0 && dc === 0 ? 0 : dr,
      dr === 0 && dc === 0 ? 1 : dc,
      blockedSet,
      beamId
    );
    roll.clearedKeys.add(posKey(otherPos.row, otherPos.col));
    return {
      clearedKeys: roll.clearedKeys,
      beams: roll.beams,
      fishFlights,
      transforms: roll.transforms,
      label: 'Coconut Wheel!',
      bonusPoints: 520,
    };
  }

  // 1. Color Bomb + Color Bomb => Clear ENTIRE board!
  if (isBombA && isBombB) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) addCell(r, c);
    }
    return { clearedKeys: cleared, beams, fishFlights, label: 'MEGA SUGAR CRUSH!', bonusPoints: 1200 };
  }

  // 2. Color Bomb + Fish => Transform regular candies of that color (+ the swapped Fish) into Candy Fish!
  // Pre-existing special candies are left untouched unless hit by a fish target.
  if ((isBombA && isFishB) || (isFishA && isBombB)) {
    const bombPos = isBombA ? a : b;
    const fishPos = isFishA ? a : b;
    const fishTile = isFishA ? tileA : tileB;
    const targetColor = fishTile.color;
    const transforms: CandyTransform[] = [];
    const origins: GridPos[] = [];

    addCell(a.row, a.col);
    addCell(b.row, b.col);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const k = posKey(r, c);
        if (blockedSet.has(k)) continue;
        const t = board[r][c];
        if (!t || t.color !== targetColor) continue;
        const isSourceFish = r === fishPos.row && c === fishPos.col;
        // Do NOT overwrite or detonate pre-existing special candies unless hit by a fish target
        if (!isSourceFish && t.special !== 'none') continue;
        addCell(r, c);
        transforms.push({
          row: r,
          col: c,
          fromRow: bombPos.row,
          fromCol: bombPos.col,
          color: targetColor,
          special: 'fish',
        });
        origins.push({ row: r, col: c });
      }
    }

    // Ensure at least 3 fish launch even if very few candies of that color are on the board
    const fishCount = Math.max(origins.length, 3);
    const targets = pickBestFishTargets(board, ctx, blockedSet, cleared, fishCount);
    // If fewer remaining non-cleared tiles than fish, fall back to random occupied non-blocked cells
    const extraPool: GridPos[] = [];
    if (targets.length < fishCount) {
      const usedKeys = new Set(targets.map((t) => posKey(t.row, t.col)));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const k = posKey(r, c);
          if (!blockedSet.has(k) && board[r][c] && !usedKeys.has(k) && k !== posKey(bombPos.row, bombPos.col)) {
            extraPool.push({ row: r, col: c });
          }
        }
      }
      // Shuffle extraPool slightly
      for (let i = extraPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [extraPool[i], extraPool[j]] = [extraPool[j], extraPool[i]];
      }
    }

    const combinedTargets = [...targets, ...extraPool];
    for (let i = 0; i < fishCount; i++) {
      const origin = origins[i % origins.length] ?? bombPos;
      const target = combinedTargets[i % Math.max(1, combinedTargets.length)];
      if (!target) continue;
      addCell(target.row, target.col);
      fishFlights.push({
        id: fishId++,
        fromRow: origin.row,
        fromCol: origin.col,
        toRow: target.row,
        toCol: target.col,
        color: targetColor,
        payload: 'none',
      });
    }

    return {
      clearedKeys: cleared,
      beams,
      fishFlights,
      label: 'Fish Swarm!',
      bonusPoints: 800 + origins.length * 40,
      transforms,
    };
  }

  // 3. Color Bomb + Any Candy (including Striped / Wrapped transformation!)
  if (isBombA || isBombB) {
    const bombPos = isBombA ? a : b;
    const otherPos = isBombA ? b : a;
    const other = isBombA ? tileB : tileA;
    const targetColor = other.color;
    const isStripeCombo = other.special === 'striped-h' || other.special === 'striped-v';
    const isWrapCombo = other.special === 'wrapped';
    const transforms: CandyTransform[] = [];

    addCell(a.row, a.col);
    addCell(b.row, b.col);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const k = posKey(r, c);
        if (blockedSet.has(k)) continue;
        const t = board[r][c];
        if (!t || t.color !== targetColor) continue;
        const isSourceTile = r === otherPos.row && c === otherPos.col;
        // Do NOT overwrite or explode other pre-existing special candies unless hit by a beam/blast!
        if (!isSourceTile && t.special !== 'none') continue;
        addCell(r, c);

        if (isStripeCombo) {
          const assignedSpecial: CandySpecial = isSourceTile
            ? other.special
            : (r + c) % 2 === 0
            ? 'striped-h'
            : 'striped-v';
          transforms.push({
            row: r,
            col: c,
            fromRow: bombPos.row,
            fromCol: bombPos.col,
            color: targetColor,
            special: assignedSpecial,
          });
          if (assignedSpecial === 'striped-h') {
            beams.push({ id: beamId++, orientation: 'h', index: r, color: targetColor });
            for (let cc = 0; cc < cols; cc++) addCell(r, cc);
          } else {
            beams.push({ id: beamId++, orientation: 'v', index: c, color: targetColor });
            for (let rr = 0; rr < rows; rr++) addCell(rr, c);
          }
        } else if (isWrapCombo) {
          transforms.push({
            row: r,
            col: c,
            fromRow: bombPos.row,
            fromCol: bombPos.col,
            color: targetColor,
            special: 'wrapped',
          });
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) addCell(r + dr, c + dc);
          }
        }
      }
    }

    const label =
      other.special === 'none'
        ? 'Color Bomb!'
        : isWrapCombo
        ? 'Wrapped Rainbow!'
        : 'Striped Rainbow!';
    return {
      clearedKeys: cleared,
      beams,
      fishFlights,
      label,
      bonusPoints: other.special === 'none' ? 500 : 900,
      transforms: transforms.length > 0 ? transforms : undefined,
    };
  }

  // 4. Fish + Fish => Triple Fish Strike!
  if (isFishA && isFishB) {
    addCell(a.row, a.col);
    addCell(b.row, b.col);
    const targets = pickBestFishTargets(board, ctx, blockedSet, cleared, 3);
    targets.forEach((t, idx) => {
      addCell(t.row, t.col);
      fishFlights.push({
        id: fishId++,
        fromRow: b.row,
        fromCol: b.col,
        toRow: t.row,
        toCol: t.col,
        color: idx % 2 === 0 ? tileA.color : tileB.color,
        payload: 'none',
      });
    });
    return { clearedKeys: cleared, beams, fishFlights, label: 'Triple Fish!', bonusPoints: 420 };
  }

  // 5. Fish + Striped => Fish swims to #1 needed tile and blasts its entire row/column!
  if ((isFishA && isStripeB) || (isStripeA && isFishB)) {
    addCell(a.row, a.col);
    addCell(b.row, b.col);
    const fishColor = isFishA ? tileA.color : tileB.color;
    const stripeTile = isStripeA ? tileA : tileB;
    const targets = pickBestFishTargets(board, ctx, blockedSet, cleared, 1);
    for (const t of targets) {
      addCell(t.row, t.col);
      fishFlights.push({
        id: fishId++,
        fromRow: b.row,
        fromCol: b.col,
        toRow: t.row,
        toCol: t.col,
        color: fishColor,
        payload: 'striped',
      });
      if (stripeTile.special === 'striped-h') {
        beams.push({ id: beamId++, orientation: 'h', index: t.row, color: fishColor });
        for (let c = 0; c < cols; c++) addCell(t.row, c);
      } else {
        beams.push({ id: beamId++, orientation: 'v', index: t.col, color: fishColor });
        for (let r = 0; r < rows; r++) addCell(r, t.col);
      }
    }
    return { clearedKeys: cleared, beams, fishFlights, label: 'Striped Fish!', bonusPoints: 520 };
  }

  // 6. Fish + Wrapped => Fish swims to #1 needed tile and detonates a 3×3 bomb there!
  if ((isFishA && isWrapB) || (isWrapA && isFishB)) {
    addCell(a.row, a.col);
    addCell(b.row, b.col);
    const fishColor = isFishA ? tileA.color : tileB.color;
    const targets = pickBestFishTargets(board, ctx, blockedSet, cleared, 1);
    for (const t of targets) {
      fishFlights.push({
        id: fishId++,
        fromRow: b.row,
        fromCol: b.col,
        toRow: t.row,
        toCol: t.col,
        color: fishColor,
        payload: 'wrapped',
      });
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) addCell(t.row + dr, t.col + dc);
      }
    }
    return { clearedKeys: cleared, beams, fishFlights, label: 'Wrapped Fish!', bonusPoints: 560 };
  }

  // 7. Striped + Striped => Giant Cross!
  if (isStripeA && isStripeB) {
    beams.push({ id: beamId++, orientation: 'h', index: b.row, color: tileB.color });
    beams.push({ id: beamId++, orientation: 'v', index: b.col, color: tileA.color });
    for (let c = 0; c < cols; c++) addCell(b.row, c);
    for (let r = 0; r < rows; r++) addCell(r, b.col);
    return { clearedKeys: cleared, beams, fishFlights, label: 'Cross Blast!', bonusPoints: 450 };
  }

  // 8. Striped + Wrapped => 3-Row + 3-Column Mega Cross!
  if ((isStripeA && isWrapB) || (isWrapA && isStripeB)) {
    for (let d = -1; d <= 1; d++) {
      const rr = b.row + d;
      const cc = b.col + d;
      if (rr >= 0 && rr < rows) {
        beams.push({ id: beamId++, orientation: 'h', index: rr, color: tileB.color });
        for (let c = 0; c < cols; c++) addCell(rr, c);
      }
      if (cc >= 0 && cc < cols) {
        beams.push({ id: beamId++, orientation: 'v', index: cc, color: tileA.color });
        for (let r = 0; r < rows; r++) addCell(r, cc);
      }
    }
    return { clearedKeys: cleared, beams, fishFlights, label: 'Mega Cross!', bonusPoints: 700 };
  }

  // 9. Wrapped + Wrapped => 5×5 Explosion!
  if (isWrapA && isWrapB) {
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        addCell(b.row + dr, b.col + dc);
      }
    }
    return { clearedKeys: cleared, beams, fishFlights, label: 'Super Bomb!', bonusPoints: 650 };
  }

  return null;
}

/**
 * Expands a set of cleared cells by triggering any special candies caught inside the blast,
 * including Candy Fish flying out to hit high-priority targets!
 */
export function expandChainReactions(
  board: CandyBoard,
  initialClearedKeys: Set<string>,
  ctx: TargetContext,
  blockedSet: Set<string>,
  beamIdStart: number,
  fishIdStart: number,
  alreadyTriggeredKeys: Set<string> = new Set()
): { clearedKeys: Set<string>; beams: LineBeam[]; fishFlights: FishFlight[] } {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;
  const cleared = new Set<string>(initialClearedKeys);
  const triggeredSpecials = new Set<string>(alreadyTriggeredKeys);
  const queue = Array.from(initialClearedKeys);
  const beams: LineBeam[] = [];
  const fishFlights: FishFlight[] = [];
  let beamId = beamIdStart;
  let fishId = fishIdStart;

  const enqueueCell = (r: number, c: number) => {
    const k = posKey(r, c);
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (blockedSet.has(k) || !board[r][c]) return;
    if (!cleared.has(k)) {
      cleared.add(k);
      queue.push(k);
    }
  };

  while (queue.length > 0) {
    const key = queue.shift()!;
    if (triggeredSpecials.has(key)) continue;

    const [rStr, cStr] = key.split(',');
    const r = Number(rStr);
    const c = Number(cStr);
    const tile = board[r]?.[c];
    if (!tile || tile.special === 'none') continue;

    triggeredSpecials.add(key);

    if (tile.special === 'striped-h') {
      beams.push({ id: beamId++, orientation: 'h', index: r, color: tile.color });
      for (let cc = 0; cc < cols; cc++) enqueueCell(r, cc);
    } else if (tile.special === 'striped-v') {
      beams.push({ id: beamId++, orientation: 'v', index: c, color: tile.color });
      for (let rr = 0; rr < rows; rr++) enqueueCell(rr, c);
    } else if (tile.special === 'wrapped') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          enqueueCell(r + dr, c + dc);
        }
      }
    } else if (tile.special === 'fish') {
      const targets = pickBestFishTargets(board, ctx, blockedSet, cleared, 3);
      for (const target of targets) {
        fishFlights.push({
          id: fishId++,
          fromRow: r,
          fromCol: c,
          toRow: target.row,
          toCol: target.col,
          color: tile.color,
          payload: 'none',
        });
        enqueueCell(target.row, target.col);
      }
    } else if (tile.special === 'coconut-wheel') {
      const roll = evaluateCoconutWheelRoll(board, { row: r, col: c }, 0, 1, blockedSet, beamId);
      beamId += roll.beams.length + 1;
      for (const bm of roll.beams) beams.push(bm);
      for (const ck of roll.clearedKeys) {
        if (!cleared.has(ck)) {
          cleared.add(ck);
          queue.push(ck);
        }
      }
    } else if (tile.special === 'color-bomb') {
      const bestColor = pickSmartColorForBomb(board, ctx, blockedSet);
      for (let rr = 0; rr < rows; rr++) {
        for (let cc = 0; cc < cols; cc++) {
          const t = board[rr][cc];
          if (t && t.color === bestColor && t.special === 'none') enqueueCell(rr, cc);
        }
      }
    }
  }

  return { clearedKeys: cleared, beams, fishFlights };
}

/**
 * Applies gravity per column (skipping blocked holes cleanly) and spawns fresh candies from the top.
 */
export function applyGravityAndRefill(
  board: CandyBoard,
  level: CandyLevelConfig
): CandyBoard {
  const blockedSet = new Set(level.blocked);
  const { rows, cols, colors } = level;
  const next: CandyBoard = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null)
  );

  for (let c = 0; c < cols; c++) {
    const openRows: number[] = [];
    const surviving: Array<{ tile: CandyTile; fromRow: number }> = [];

    for (let r = rows - 1; r >= 0; r--) {
      if (blockedSet.has(posKey(r, c))) continue;
      openRows.push(r);
      const existing = board[r][c];
      if (existing) {
        surviving.push({ tile: existing, fromRow: r });
      }
    }

    surviving.forEach((entry, idx) => {
      const targetRow = openRows[idx];
      const dropRows = Math.max(0, targetRow - entry.fromRow);
      next[targetRow][c] = {
        ...entry.tile,
        dropRows,
        justCreated: false,
      };
    });

    const missingCount = openRows.length - surviving.length;
    for (let i = 0; i < missingCount; i++) {
      const targetRow = openRows[surviving.length + i];
      const dropRows = missingCount - i + 1;
      next[targetRow][c] = createCandyTile(pickRandomColor(colors), 'none', dropRows, false);
    }
  }

  return next;
}
