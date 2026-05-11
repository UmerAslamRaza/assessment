import type { Tile, TileSuit, TileValues } from './types';
import { COPIES_PER_TILE, HONOR_BASE_VALUE } from './constants';

const NUMBER_SUITS: TileSuit[] = ['bamboo', 'characters', 'circles'];
const WIND_NAMES = ['East', 'South', 'West', 'North'];
const DRAGON_NAMES = ['Red', 'Green', 'White'];

export function makeHonorKey(category: 'wind' | 'dragon', name: string): string {
  return `${category}:${name}`;
}

function makeNumberTiles(deckSerial: number): Tile[] {
  const tiles: Tile[] = [];
  NUMBER_SUITS.forEach((suit) => {
    for (let rank = 1; rank <= 9; rank++) {
      for (let copy = 0; copy < COPIES_PER_TILE; copy++) {
        tiles.push({
          id: `num-${suit}-${rank}-${copy}-d${deckSerial}`,
          label: `${rank} ${suit.charAt(0).toUpperCase() + suit.slice(1)}`,
          category: 'number',
          suit,
          rank,
        });
      }
    }
  });
  return tiles;
}

function makeWindTiles(deckSerial: number): Tile[] {
  const tiles: Tile[] = [];
  WIND_NAMES.forEach((name) => {
    const key = makeHonorKey('wind', name);
    for (let copy = 0; copy < COPIES_PER_TILE; copy++) {
      tiles.push({
        id: `wind-${name}-${copy}-d${deckSerial}`,
        label: `${name} Wind`,
        category: 'wind',
        honorKey: key,
      });
    }
  });
  return tiles;
}

function makeDragonTiles(deckSerial: number): Tile[] {
  const tiles: Tile[] = [];
  DRAGON_NAMES.forEach((name) => {
    const key = makeHonorKey('dragon', name);
    for (let copy = 0; copy < COPIES_PER_TILE; copy++) {
      tiles.push({
        id: `dragon-${name}-${copy}-d${deckSerial}`,
        label: `${name} Dragon`,
        category: 'dragon',
        honorKey: key,
      });
    }
  });
  return tiles;
}

/** Returns a fresh 140-tile deck (4 copies × 35 unique tiles). */
export function buildFreshDeck(deckSerial = 0): Tile[] {
  return [
    ...makeNumberTiles(deckSerial),
    ...makeWindTiles(deckSerial),
    ...makeDragonTiles(deckSerial),
  ];
}

/** Returns a fresh TileValues dict with all honor tiles set to base value. */
export function createInitialTileValues(): TileValues {
  const values: TileValues = {};
  WIND_NAMES.forEach((name) => {
    values[makeHonorKey('wind', name)] = HONOR_BASE_VALUE;
  });
  DRAGON_NAMES.forEach((name) => {
    values[makeHonorKey('dragon', name)] = HONOR_BASE_VALUE;
  });
  return values;
}
