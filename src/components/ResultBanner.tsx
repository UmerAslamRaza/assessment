import { motion, AnimatePresence } from 'framer-motion';
import type { BetChoice, BetOutcome } from '../game/types';

interface ResultBannerProps {
  outcome: BetOutcome | null;
  bet: BetChoice | null;
  previousTotal: number | null;
  nextTotal: number | null;
  roundKey: number;
}

function getMessage(
  outcome: BetOutcome | null,
  bet: BetChoice | null,
  prev: number | null,
  next: number | null
): string {
  if (!outcome || !bet || prev === null || next === null) {
    return 'Place your bet — will the next hand be higher or lower?';
  }

  if (outcome === 'tie') {
    return `Both hands scored ${prev}. Tied totals count as a loss.`;
  }

  const direction = next > prev ? 'went up' : 'went down';

  if (outcome === 'win') {
    return `Correct. Your hand was ${prev}, the next hand scored ${next} — it ${direction}.`;
  }

  const expected = bet === 'higher' ? 'go up' : 'go down';
  const actual   = next > prev ? 'went up' : 'went down';
  return `Wrong. You expected it to ${expected}. Your hand was ${prev}, but the next hand scored ${next} — it ${actual}.`;
}

const STYLES = {
  win:     { bg: 'rgba(74, 222, 128, 0.08)',  border: 'rgba(74, 222, 128, 0.22)',   color: '#4ade80' },
  loss:    { bg: 'rgba(255, 143, 163, 0.08)', border: 'rgba(255, 143, 163, 0.22)',  color: '#ff8fa3' },
  tie:     { bg: 'rgba(255, 209, 102, 0.07)', border: 'rgba(255, 209, 102, 0.20)',  color: '#ffd166' },
  neutral: { bg: 'rgba(255, 255, 255, 0.04)', border: 'rgba(255, 255, 255, 0.10)',  color: 'var(--muted)' },
};

export function ResultBanner({ outcome, bet, previousTotal, nextTotal, roundKey }: ResultBannerProps) {
  const styleKey = outcome ?? 'neutral';
  const s = STYLES[styleKey];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={roundKey}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.2 }}
        className="rounded-2xl px-3 sm:px-4 py-3 sm:py-3.5 text-xs sm:text-sm leading-relaxed"
        style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.color }}
      >
        {getMessage(outcome, bet, previousTotal, nextTotal)}
      </motion.div>
    </AnimatePresence>
  );
}
