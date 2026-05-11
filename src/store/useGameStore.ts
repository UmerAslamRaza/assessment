import { create } from 'zustand';
import type { GameState, BetChoice, LeaderboardEntry } from '../game/types';
import { buildShuffledDeck, drawTiles } from '../game/deckBuilder';
import { createInitialTileValues } from '../game/tileDefinitions';
import { processBet } from '../game/gameEngine';
import { HAND_SIZE, LEADERBOARD_LIMIT } from '../game/constants';

const LEADERBOARD_KEY = 'hand-betting-leaderboard';

function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLeaderboard(entries: LeaderboardEntry[]): void {
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries));
}

function addToLeaderboard(existing: LeaderboardEntry[], score: number): LeaderboardEntry[] {
  const updated = [...existing, { score, date: new Date().toISOString() }]
    .sort((a, b) => b.score - a.score)
    .slice(0, LEADERBOARD_LIMIT);
  saveLeaderboard(updated);
  return updated;
}

interface GameActions {
  startGame: () => void;
  placeBet: (bet: BetChoice) => void;
  endGame: () => void;
  goHome: () => void;
}

const blankState: GameState = {
  currentHand: [],
  previousHand: [],
  history: [],
  drawPile: [],
  discardPile: [],
  tileValues: {},
  score: 0,
  round: 1,
  reshuffleCount: 0,
  gameStatus: 'idle',
  gameOverReason: '',
  leaderboard: loadLeaderboard(),
};

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  ...blankState,

  startGame() {
    const deck = buildShuffledDeck();
    const { drawn: currentHand, remaining: drawPile } = drawTiles(deck, HAND_SIZE);

    set({
      currentHand,
      previousHand: [],
      history: [],
      drawPile,
      discardPile: [],
      tileValues: createInitialTileValues(),
      score: 0,
      round: 1,
      reshuffleCount: 0,
      gameStatus: 'playing',
      gameOverReason: '',
    });
  },

  placeBet(bet: BetChoice) {
    const state = get();
    if (state.gameStatus !== 'playing') return;

    const updates = processBet(state, bet);
    set(updates as Partial<GameState & GameActions>);

    if (updates.gameStatus === 'game-over') {
      const finalScore = updates.score ?? state.score;
      const leaderboard = addToLeaderboard(state.leaderboard, finalScore);
      set({ leaderboard });
    }
  },

  endGame() {
    const state = get();
    if (state.gameStatus !== 'playing') return;
    const leaderboard = addToLeaderboard(state.leaderboard, state.score);
    set({ gameStatus: 'game-over', gameOverReason: 'Player exited early.', leaderboard });
  },

  goHome() {
    set({ gameStatus: 'idle' });
  },
}));
