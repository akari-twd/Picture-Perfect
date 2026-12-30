import { CandyColor, CandyLevelConfig, CandySpecial, CandyTile, GridPos, LineBeam } from './types';

let nextTileId = 1;

export function allocateTileId(): number {
  nextTileId += 1;
  return nextTileId;
}

export type CandyBoard = Array<Array<CandyTile | null>>;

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

export interface MatchGroup {
  positions: GridPos[];
  color: CandyColor;
  spawnPos: GridPos | null;
  spawnSpecial: CandySpecial;
}

interface RawRun {
  orientation: 'h' | 'v';
  color: CandyColor;
  positions: GridPos[];
}

/**
 * Finds all 3+ horizontal and vertical runs, merges intersecting runs of the same color,
 * and decides which special candy (striped-h, striped-v, wrapped, color-bomb) should spawn.
 */
export function findMatchGroups(
  board: CandyBoard,
  preferredPositions: GridPos[] = []
): MatchGroup[] {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;
  const runs: RawRun[] = [];

  // Horizontal runs
  for (let r = 0; r < rows; r++) {
    let c = 0;
    while (c < cols) {
      const tile = board[r][c];
      if (!tile || tile.special === 'color-bomb') {
        c++;
        continue;
      }
      let end = c + 1;
      while (
        end < cols &&
        board[r][end] &&
        board[r][end]!.special !== 'color-bomb' &&
        board[r][end]!.color === tile.color
      ) {
        end++;
      }
      if (end - c >= 3) {
        const positions: GridPos[] = [];
        for (let k = c; k < end; k++) positions.push({ row: r, col: k });
        runs.push({ orientation: 'h', color: tile.color, positions });
      }
      c = end;
    }
  }

  // Vertical runs
  for (let c = 0; c < cols; c++) {
    let r = 0;
    while (r < rows) {
      const tile = board[r][c];
      if (!tile || tile.special === 'color-bomb') {
        r++;
        continue;
      }
      let end = r + 1;
      while (
        end < rows &&
        board[end][c] &&
        board[end][c]!.special !== 'color-bomb' &&
        board[end][c]!.color === tile.color
      ) {
        end++;
      }
      if (end - r >= 3) {
        const positions: GridPos[] = [];
        for (let k = r; k < end; k++) positions.push({ row: k, col: c });
        runs.push({ orientation: 'v', color: tile.color, positions });
      }
      r = end;
    }
  }

  if (runs.length === 0) return [];

  // Group intersecting runs of the same color via BFS
  const visited = new Array(runs.length).fill(false);
  const groups: MatchGroup[] = [];

  const runSets = runs.map((run) => new Set(run.positions.map((p) => posKey(p.row, p.col))));

  for (let i = 0; i < runs.length; i++) {
    if (visited[i]) continue;
    visited[i] = true;
    const queue = [i];
    const component: number[] = [i];

    while (queue.length > 0) {
      const curr = queue.shift()!;
      for (let j = 0; j < runs.length; j++) {
        if (visited[j] || runs[j].color !== runs[curr].color) continue;
        let overlaps = false;
        for (const key of runSets[curr]) {
          if (runSets[j].has(key)) {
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
    let maxLineLen = 0;
    let maxLineOrientation: 'h' | 'v' = 'h';

    for (const idx of component) {
      const run = runs[idx];
      if (run.orientation === 'h') hasH = true;
      if (run.orientation === 'v') hasV = true;
      if (run.positions.length > maxLineLen) {
        maxLineLen = run.positions.length;
        maxLineOrientation = run.orientation;
      }
      for (const p of run.positions) {
        uniquePosMap.set(posKey(p.row, p.col), p);
      }
    }

    const positions = Array.from(uniquePosMap.values());
    let spawnSpecial: CandySpecial = 'none';
    if (maxLineLen >= 5) {
      spawnSpecial = 'color-bomb';
    } else if (hasH && hasV) {
      spawnSpecial = 'wrapped';
    } else if (maxLineLen === 4) {
      // Classic Candy Crush feel: 4-in-a-row horizontal creates a vertical/horizontal stripe
      spawnSpecial = maxLineOrientation === 'h' ? 'striped-v' : 'striped-h';
    }

    let spawnPos: GridPos | null = null;
    if (spawnSpecial !== 'none') {
      // Prefer whichever swapped tile belongs to this match
      const preferred = preferredPositions.find((pp) => uniquePosMap.has(posKey(pp.row, pp.col)));
      spawnPos = preferred ?? positions[Math.floor(positions.length / 2)];
    }

    groups.push({
      positions,
      color: runs[component[0]].color,
      spawnPos,
      spawnSpecial,
    });
  }

  return groups;
}

/**
 * Checks if swapping a and b is a legal move (either triggers a special combo or creates a 3+ match).
 */
export function isValidSwap(
  board: CandyBoard,
  a: GridPos,
  b: GridPos,
  blockedSet: Set<string>
): boolean {
  if (!isAdjacent(a, b)) return false;
  if (blockedSet.has(posKey(a.row, a.col)) || blockedSet.has(posKey(b.row, b.col))) return false;
  const tileA = board[a.row]?.[a.col];
  const tileB = board[b.row]?.[b.col];
  if (!tileA || !tileB) return false;

  // Swapping a Color Bomb with ANY candy is always valid!
  if (tileA.special === 'color-bomb' || tileB.special === 'color-bomb') {
    return true;
  }

  // Swapping ANY two special candies (Striped/Wrapped) triggers a super combo!
  if (tileA.special !== 'none' && tileB.special !== 'none') {
    return true;
  }

  const testBoard = cloneBoard(board);
  testBoard[a.row][a.col] = tileB;
  testBoard[b.row][b.col] = tileA;
  return findMatchGroups(testBoard).length > 0;
}

/**
 * Finds the first available valid swap on the board (used for hints and deadlock detection).
 */
export function findAnyValidMove(
  board: CandyBoard,
  blockedSet: Set<string>
): [GridPos, GridPos] | null {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;

  // First prefer special combos for great hints
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = { row: r, col: c };
      const neighbors = [
        { row: r, col: c + 1 },
        { row: r + 1, col: c },
      ];
      for (const b of neighbors) {
        if (b.row >= rows || b.col >= cols) continue;
        const ta = board[a.row][a.col];
        const tb = board[b.row][b.col];
        if (ta && tb && (ta.special !== 'none' || tb.special !== 'none')) {
          if (isValidSwap(board, a, b, blockedSet)) return [a, b];
        }
      }
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = { row: r, col: c };
      if (c + 1 < cols && isValidSwap(board, a, { row: r, col: c + 1 }, blockedSet)) {
        return [a, { row: r, col: c + 1 }];
      }
      if (r + 1 < rows && isValidSwap(board, a, { row: r + 1, col: c }, blockedSet)) {
        return [a, { row: r + 1, col: c }];
      }
    }
  }

  return null;
}

/**
 * Generates an opening board with zero pre-existing matches and at least one guaranteed valid move.
 */
export function generateInitialBoard(level: CandyLevelConfig): CandyBoard {
  const blockedSet = new Set(level.blocked);
  const { rows, cols, colors } = level;

  for (let attempt = 0; attempt < 40; attempt++) {
    const board: CandyBoard = Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => null)
    );

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (blockedSet.has(posKey(r, c))) continue;

        const forbidden = new Set<CandyColor>();
        if (
          c >= 2 &&
          board[r][c - 1] &&
          board[r][c - 2] &&
          board[r][c - 1]!.color === board[r][c - 2]!.color
        ) {
          forbidden.add(board[r][c - 1]!.color);
        }
        if (
          r >= 2 &&
          board[r - 1][c] &&
          board[r - 2][c] &&
          board[r - 1][c]!.color === board[r - 2][c]!.color
        ) {
          forbidden.add(board[r - 1][c]!.color);
        }

        const candidates = colors.filter((col) => !forbidden.has(col));
        const chosen = pickRandomColor(candidates.length > 0 ? candidates : colors);
        board[r][c] = createCandyTile(chosen, 'none', 0, false);
      }
    }

    if (findAnyValidMove(board, blockedSet)) {
      return board;
    }
  }

  // Fallback: force a guaranteed matchable pattern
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
 * Shuffles existing non-special tiles in place so there are zero immediate matches
 * and at least one valid move.
 */
export function shuffleBoard(board: CandyBoard, level: CandyLevelConfig): CandyBoard {
  const blockedSet = new Set(level.blocked);
  const { rows, cols, colors } = level;

  for (let attempt = 0; attempt < 30; attempt++) {
    const next = cloneBoard(board);
    const movablePositions: GridPos[] = [];
    const movableTiles: CandyTile[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tile = next[r][c];
        if (tile && !blockedSet.has(posKey(r, c))) {
          movablePositions.push({ row: r, col: c });
          movableTiles.push(tile);
        }
      }
    }

    // Fisher-Yates shuffle
    for (let i = movableTiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = movableTiles[i];
      movableTiles[i] = movableTiles[j];
      movableTiles[j] = tmp;
    }

    movablePositions.forEach((p, idx) => {
      next[p.row][p.col] = { ...movableTiles[idx], dropRows: 0, justCreated: false };
    });

    if (findMatchGroups(next).length === 0 && findAnyValidMove(next, blockedSet)) {
      return next;
    }
  }

  // Guaranteed fresh non-matching solvable board preserving specials
  const fresh = generateInitialBoard(level);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const existing = board[r][c];
      if (existing && existing.special !== 'none' && !blockedSet.has(posKey(r, c))) {
        fresh[r][c] = { ...existing, dropRows: 0 };
      }
    }
  }
  return fresh;
}

export interface SpecialComboResult {
  clearedKeys: Set<string>;
  beams: LineBeam[];
  label: string;
  bonusPoints: number;
  transformedBoard?: CandyBoard;
}

/**
 * Evaluates a direct swap between two special candies (or Color Bomb + any candy).
 */
export function evaluateSpecialSwap(
  board: CandyBoard,
  a: GridPos,
  b: GridPos,
  blockedSet: Set<string>,
  beamIdStart: number
): SpecialComboResult | null {
  const tileA = board[a.row]?.[a.col];
  const tileB = board[b.row]?.[b.col];
  if (!tileA || !tileB) return null;

  const rows = board.length;
  const cols = board[0]?.length ?? 0;
  const cleared = new Set<string>();
  const beams: LineBeam[] = [];
  let beamId = beamIdStart;

  const addCell = (r: number, c: number) => {
    const k = posKey(r, c);
    if (r >= 0 && r < rows && c >= 0 && c < cols && !blockedSet.has(k) && board[r][c]) {
      cleared.add(k);
    }
  };

  const isBombA = tileA.special === 'color-bomb';
  const isBombB = tileB.special === 'color-bomb';
  const isStripeA = tileA.special === 'striped-h' || tileA.special === 'striped-v';
  const isStripeB = tileB.special === 'striped-h' || tileB.special === 'striped-v';
  const isWrapA = tileA.special === 'wrapped';
  const isWrapB = tileB.special === 'wrapped';

  // 1. Color Bomb + Color Bomb => Clear ENTIRE board!
  if (isBombA && isBombB) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) addCell(r, c);
    }
    return { clearedKeys: cleared, beams, label: 'MEGA SUGAR CRUSH!', bonusPoints: 1200 };
  }

  // 2. Color Bomb + Any Candy (including Striped/Wrapped!)
  if (isBombA || isBombB) {
    const other = isBombA ? tileB : tileA;
    const targetColor = other.color;
    addCell(a.row, a.col);
    addCell(b.row, b.col);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const t = board[r][c];
        if (!t || t.color !== targetColor) continue;
        addCell(r, c);

        if (other.special === 'striped-h' || other.special === 'striped-v') {
          const horiz = (r + c) % 2 === 0;
          if (horiz) {
            beams.push({ id: beamId++, orientation: 'h', index: r, color: targetColor });
            for (let cc = 0; cc < cols; cc++) addCell(r, cc);
          } else {
            beams.push({ id: beamId++, orientation: 'v', index: c, color: targetColor });
            for (let rr = 0; rr < rows; rr++) addCell(rr, c);
          }
        } else if (other.special === 'wrapped') {
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) addCell(r + dr, c + dc);
          }
        }
      }
    }

    const label =
      other.special === 'none'
        ? 'Color Bomb!'
        : other.special === 'wrapped'
        ? 'Color Bomb Blast!'
        : 'Striped Rainbow!';
    return {
      clearedKeys: cleared,
      beams,
      label,
      bonusPoints: other.special === 'none' ? 500 : 900,
    };
  }

  // 3. Striped + Striped => Giant Cross!
  if (isStripeA && isStripeB) {
    beams.push({ id: beamId++, orientation: 'h', index: b.row, color: tileB.color });
    beams.push({ id: beamId++, orientation: 'v', index: b.col, color: tileA.color });
    for (let c = 0; c < cols; c++) addCell(b.row, c);
    for (let r = 0; r < rows; r++) addCell(r, b.col);
    return { clearedKeys: cleared, beams, label: 'Cross Blast!', bonusPoints: 450 };
  }

  // 4. Striped + Wrapped => 3-Row + 3-Column Mega Cross!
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
    return { clearedKeys: cleared, beams, label: 'Mega Cross!', bonusPoints: 700 };
  }

  // 5. Wrapped + Wrapped => 5x5 Explosion!
  if (isWrapA && isWrapB) {
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        addCell(b.row + dr, b.col + dc);
      }
    }
    return { clearedKeys: cleared, beams, label: 'Super Bomb!', bonusPoints: 650 };
  }

  return null;
}

/**
 * Expands a set of cleared cells by triggering any special candies caught inside the blast.
 */
export function expandChainReactions(
  board: CandyBoard,
  initialClearedKeys: Set<string>,
  blockedSet: Set<string>,
  beamIdStart: number
): { clearedKeys: Set<string>; beams: LineBeam[] } {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;
  const cleared = new Set<string>(initialClearedKeys);
  const triggeredSpecials = new Set<string>();
  const queue = Array.from(initialClearedKeys);
  const beams: LineBeam[] = [];
  let beamId = beamIdStart;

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
    } else if (tile.special === 'color-bomb') {
      // Pick the most plentiful color on board to wipe
      const counts: Partial<Record<CandyColor, number>> = {};
      let bestColor: CandyColor = 'red';
      let bestCount = -1;
      for (let rr = 0; rr < rows; rr++) {
        for (let cc = 0; cc < cols; cc++) {
          const t = board[rr][cc];
          if (t && t.special !== 'color-bomb') {
            const nextCount = (counts[t.color] ?? 0) + 1;
            counts[t.color] = nextCount;
            if (nextCount > bestCount) {
              bestCount = nextCount;
              bestColor = t.color;
            }
          }
        }
      }
      for (let rr = 0; rr < rows; rr++) {
        for (let cc = 0; cc < cols; cc++) {
          const t = board[rr][cc];
          if (t && t.color === bestColor) enqueueCell(rr, cc);
        }
      }
    }
  }

  return { clearedKeys: cleared, beams };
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
    // Gather open row indices from bottom to top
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

    // Place surviving tiles into lowest open slots
    surviving.forEach((entry, idx) => {
      const targetRow = openRows[idx];
      const dropRows = Math.max(0, targetRow - entry.fromRow);
      next[targetRow][c] = {
        ...entry.tile,
        dropRows,
        justCreated: false,
      };
    });

    // Spawn new candies for remaining open slots at the top
    const missingCount = openRows.length - surviving.length;
    for (let i = 0; i < missingCount; i++) {
      const targetRow = openRows[surviving.length + i];
      const dropRows = missingCount - i + 1;
      next[targetRow][c] = createCandyTile(pickRandomColor(colors), 'none', dropRows, false);
    }
  }

  return next;
}
