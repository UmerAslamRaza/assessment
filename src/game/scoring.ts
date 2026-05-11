import type { Tile, TileValues, BetChoice, BetOutcome } from './types';
import { HONOR_BASE_VALUE } from './constants';

export function getTileValue(tile: Tile, tileValues: TileValues): number {
  if (tile.category === 'number') return tile.rank!;
  return tileValues[tile.honorKey!] ?? HONOR_BASE_VALUE;
}

export function calculateHandTotal(tiles: Tile[], tileValues: TileValues): number {
  return tiles.reduce((sum, tile) => sum + getTileValue(tile, tileValues), 0);
}

export function evaluateBet(
  previousTotal: number,
  nextTotal: number,
  bet: BetChoice
): BetOutcome {
  if (nextTotal === previousTotal) return 'tie';
  if (bet === 'higher') return nextTotal > previousTotal ? 'win' : 'loss';
  return nextTotal < previousTotal ? 'win' : 'loss';
}
