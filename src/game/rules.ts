import type { Tile, TileValues } from './types';
import { TILE_VALUE_MIN, TILE_VALUE_MAX } from './constants';

/**
 * Shifts honor tile values based on which hand was higher (not the player's bet).
 * The HIGHER total hand is the "winning hand" — its honor tiles go up.
 * The LOWER total hand is the "losing hand" — its honor tiles go down.
 * On a tie, no values change.
 */
export function applyHonorValueShift(
  tileValues: TileValues,
  winningHand: Tile[],
  losingHand: Tile[]
): TileValues {
  const next = { ...tileValues };

  winningHand.forEach((tile) => {
    if (tile.honorKey) next[tile.honorKey] += 1;
  });

  losingHand.forEach((tile) => {
    if (tile.honorKey) next[tile.honorKey] -= 1;
  });

  return next;
}

/** Returns the honor key of the first tile that has hit 0 or 10, or undefined. */
export function findLimitBreachedKey(tileValues: TileValues): string | undefined {
  return Object.keys(tileValues).find(
    (key) => tileValues[key] <= TILE_VALUE_MIN || tileValues[key] >= TILE_VALUE_MAX
  );
}

export function hasTileHitLimit(tileValues: TileValues): boolean {
  return findLimitBreachedKey(tileValues) !== undefined;
}
