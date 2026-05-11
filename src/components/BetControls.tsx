import { motion } from 'framer-motion';
import type { BetChoice } from '../game/types';

interface BetControlsProps {
  onBet: (choice: BetChoice) => void;
  currentTotal: number;
  disabled?: boolean;
}

interface BetButtonProps {
  direction: BetChoice;
  currentTotal: number;
  disabled: boolean;
  onBet: (choice: BetChoice) => void;
}

const BUTTON_THEME = {
  higher: {
    color: '#4ade80',
    bg: 'rgba(74, 222, 128, 0.10)',
    border: 'rgba(74, 222, 128, 0.28)',
    glow: '0 0 32px rgba(74, 222, 128, 0.22)',
    arrow: '↑',
    label: 'Higher',
  },
  lower: {
    color: '#ff8fa3',
    bg: 'rgba(255, 143, 163, 0.10)',
    border: 'rgba(255, 143, 163, 0.28)',
    glow: '0 0 32px rgba(255, 143, 163, 0.22)',
    arrow: '↓',
    label: 'Lower',
  },
};

function BetButton({ direction, currentTotal, disabled, onBet }: BetButtonProps) {
  const t = BUTTON_THEME[direction];
  const subtext = direction === 'higher' ? `next > ${currentTotal}` : `next < ${currentTotal}`;

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.02, boxShadow: t.glow }}
      whileTap={disabled ? {} : { scale: 0.96 }}
      onClick={() => !disabled && onBet(direction)}
      disabled={disabled}
      className="flex flex-col items-center justify-center gap-1.5 sm:gap-2 py-5 sm:py-7 rounded-2xl cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed w-full"
      style={{ background: t.bg, border: `1px solid ${t.border}` }}
    >
      <span className="text-2xl sm:text-3xl leading-none" style={{ color: t.color }}>
        {t.arrow}
      </span>
      <span
        className="text-sm sm:text-base font-bold uppercase tracking-[0.15em]"
        style={{ color: t.color, fontFamily: 'var(--font-display)' }}
      >
        {t.label}
      </span>
      <span
        className="hidden sm:block text-[10px] uppercase tracking-wider"
        style={{ color: 'rgba(255, 230, 235, 0.35)' }}
      >
        {subtext}
      </span>
    </motion.button>
  );
}

export function BetControls({ onBet, currentTotal, disabled = false }: BetControlsProps) {
  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="text-center">
        <p
          className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] mb-1 sm:mb-1.5"
          style={{ color: 'var(--muted)' }}
        >
          Current Total
        </p>
        <motion.span
          key={currentTotal}
          initial={{ scale: 1.3, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 20 }}
          className="text-4xl sm:text-5xl font-black leading-none block"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--accent-strong)' }}
        >
          {currentTotal}
        </motion.span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <BetButton direction="higher" currentTotal={currentTotal} disabled={disabled} onBet={onBet} />
        <BetButton direction="lower"  currentTotal={currentTotal} disabled={disabled} onBet={onBet} />
      </div>
    </div>
  );
}
