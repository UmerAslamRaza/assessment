import type { Tile } from './types';
import { buildFreshDeck } from './tileDefinitions';
import { shuffle } from '../utils/shuffle';
import { HAND_SIZE } from './constants';

let deckSerial = 0;

function nextSerial(): number {
  deckSerial += 1;
  return deckSerial;
}

export function buildShuffledDeck(): Tile[] {
  return shuffle(buildFreshDeck(nextSerial()));
}

export function drawTiles(
  drawPile: Tile[],
  count: number = HAND_SIZE
): { drawn: Tile[]; remaining: Tile[] } {
  return {
    drawn: drawPile.slice(0, count),
    remaining: drawPile.slice(count),
  };
}

/** Combines discard pile with a fresh deck and shuffles into a new draw pile. */
export function reshuffle(discardPile: Tile[]): Tile[] {
  return shuffle([...discardPile, ...buildFreshDeck(nextSerial())]);
}
