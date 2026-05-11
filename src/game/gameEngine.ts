import type { BetChoice, HandResult, GameState } from './types';
import { HAND_SIZE, MAX_RESHUFFLES } from './constants';
import { drawTiles, reshuffle } from './deckBuilder';
import { calculateHandTotal, evaluateBet } from './scoring';
import { applyHonorValueShift, hasTileHitLimit, findLimitBreachedKey } from './rules';

function drawNextHand(state: GameState) {
  let { drawPile, discardPile, reshuffleCount } = state;
  let didReshuffle = false;

  if (drawPile.length < HAND_SIZE) {
    // Only reshuffle the discard pile — currentHand is still in play and will
    // be added to the discard pile by processBet after the round resolves.
    drawPile = reshuffle(discardPile);
    discardPile = [];
    reshuffleCount += 1;
    didReshuffle = true;
  }

  const { drawn: hand, remaining: newDrawPile } = drawTiles(drawPile, HAND_SIZE);

  return { hand, newDrawPile, newDiscardPile: discardPile, reshuffleCount, didReshuffle };
}

export function processBet(state: GameState, bet: BetChoice): Partial<GameState> {
  const previousTotal = calculateHandTotal(state.currentHand, state.tileValues);

  const { hand: nextHand, newDrawPile, newDiscardPile, reshuffleCount, didReshuffle } =
    drawNextHand(state);

  const nextTotal = calculateHandTotal(nextHand, state.tileValues);
  const outcome = evaluateBet(previousTotal, nextTotal, bet);

  // Determine which hand was higher — that hand's honor tiles go up, the other goes down.
  // On a tie, no tile values change.
  let nextTileValues = state.tileValues;
  if (outcome !== 'tie') {
    const higherHand = nextTotal > previousTotal ? nextHand : state.currentHand;
    const lowerHand  = nextTotal > previousTotal ? state.currentHand : nextHand;
    nextTileValues = applyHonorValueShift(state.tileValues, higherHand, lowerHand);
  }

  const historyEntry: HandResult = {
    id: `${Date.now()}-${Math.random()}`,
    tiles: state.currentHand,
    total: previousTotal,
    nextTotal,
    bet,
    outcome,
  };

  const newScore = outcome === 'win' ? state.score + 1 : state.score;

  if (didReshuffle && reshuffleCount >= MAX_RESHUFFLES) {
    return {
      currentHand: nextHand,
      previousHand: state.currentHand,
      drawPile: newDrawPile,
      discardPile: newDiscardPile,
      tileValues: nextTileValues,
      reshuffleCount,
      score: newScore,
      round: state.round + 1,
      history: [historyEntry, ...state.history],
      gameStatus: 'game-over',
      gameOverReason: `The draw pile was exhausted ${MAX_RESHUFFLES} times.`,
    };
  }

  if (hasTileHitLimit(nextTileValues)) {
    const breachedKey = findLimitBreachedKey(nextTileValues);
    const tileName = breachedKey ? breachedKey.split(':')[1] : 'An honor tile';
    return {
      currentHand: nextHand,
      previousHand: state.currentHand,
      drawPile: newDrawPile,
      discardPile: newDiscardPile,
      tileValues: nextTileValues,
      reshuffleCount,
      score: newScore,
      round: state.round + 1,
      history: [historyEntry, ...state.history],
      gameStatus: 'game-over',
      gameOverReason: `${tileName} reached a terminal value of ${nextTileValues[breachedKey!]}.`,
    };
  }

  return {
    currentHand: nextHand,
    previousHand: state.currentHand,
    drawPile: newDrawPile,
    discardPile: [...newDiscardPile, ...state.currentHand],
    tileValues: nextTileValues,
    reshuffleCount,
    score: newScore,
    round: state.round + 1,
    history: [historyEntry, ...state.history],
    gameStatus: 'playing',
  };
}
