export type TileCategory = 'number' | 'wind' | 'dragon';
export type TileSuit = 'bamboo' | 'characters' | 'circles';

export interface Tile {
  id: string;
  label: string;        // "East Wind", "3 Bamboo", "Red Dragon"
  category: TileCategory;
  suit?: TileSuit;      // number tiles only
  rank?: number;        // number tiles only (1–9)
  honorKey?: string;    // wind/dragon only — key into the tileValues dict
}

// Stores live values for all wind/dragon tiles.
// Number tile values never change (rank = value), so they're not here.
export type TileValues = Record<string, number>;

export type BetChoice = 'higher' | 'lower';
export type BetOutcome = 'win' | 'loss' | 'tie';

export interface HandResult {
  id: string;
  tiles: Tile[];
  total: number;       // total of the hand that was showing when the bet was placed
  nextTotal: number;   // total of the hand that was drawn after the bet
  bet: BetChoice;
  outcome: BetOutcome;
}

export type GameStatus = 'idle' | 'playing' | 'game-over';

export interface LeaderboardEntry {
  score: number;
  date: string;
}

export interface GameState {
  currentHand: Tile[];
  previousHand: Tile[];
  history: HandResult[];
  drawPile: Tile[];
  discardPile: Tile[];
  tileValues: TileValues;
  score: number;
  round: number;
  reshuffleCount: number;
  gameStatus: GameStatus;
  gameOverReason: string;
  leaderboard: LeaderboardEntry[];
}
