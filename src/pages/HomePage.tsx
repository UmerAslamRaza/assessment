import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/useGameStore';
import { Leaderboard } from '../components/Leaderboard';

const RULES = [
  { icon: '↑↓', label: 'Bet each round', detail: 'Higher or Lower than the current total' },
  { icon: '◈', label: 'Honor tiles shift', detail: 'Dragon & Wind values drift ±1 each round' },
  { icon: '✕', label: 'Game ends when', detail: 'Any tile hits 0 or 10, or deck exhausted 3×' },
];

export function HomePage() {
  const navigate = useNavigate();
  const { leaderboard, startGame } = useGameStore();

  function handleNewGame() {
    startGame();
    navigate('/game');
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm flex flex-col items-center text-center gap-8"
      >
        {/* Title block */}
        <div>
          <p
            className="text-[9px] uppercase tracking-[0.5em] mb-4"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-display)' }}
          >
            Mahjong
          </p>
          <h1
            className="leading-none mb-2"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 9vw, 5rem)',
              fontWeight: 900,
              color: '#fff8f9',
            }}
          >
            Hand
          </h1>
          <h1
            className="leading-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 9vw, 5rem)',
              fontWeight: 900,
              color: 'var(--accent-strong)',
            }}
          >
            Betting
          </h1>

          <p className="text-sm leading-relaxed mt-5 max-w-xs mx-auto" style={{ color: 'var(--muted)' }}>
            Read the tiles. Call the next hand. Stay ahead before
            the honor values rewrite the odds against you.
          </p>
        </div>

        {/* Deal button */}
        <motion.button
          type="button"
          onClick={handleNewGame}
          whileHover={{ scale: 1.04, boxShadow: '0 0 44px rgba(217,160,48,0.38)' }}
          whileTap={{ scale: 0.96 }}
          className="px-10 py-4 rounded-xl font-bold text-sm cursor-pointer uppercase tracking-[0.25em]"
          style={{
            background: 'linear-gradient(135deg, var(--accent-strong), var(--accent))',
            color: '#3d0917',
            fontFamily: 'var(--font-display)',
          }}
        >
          Deal Cards
        </motion.button>

        {/* Rules */}
        <div className="w-full space-y-2">
          {RULES.map(({ icon, label, detail }) => (
            <div
              key={label}
              className="flex items-start gap-3 px-4 py-3 rounded-xl text-left"
              style={{ background: 'var(--panel)', border: '1px solid var(--stroke)' }}
            >
              <span
                className="text-base w-5 shrink-0 text-center mt-px"
                style={{ color: 'var(--accent-strong)' }}
              >
                {icon}
              </span>
              <div>
                <p className="text-xs font-bold leading-none mb-0.5">{label}</p>
                <p className="text-[11px] leading-snug" style={{ color: 'var(--muted)' }}>{detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Leaderboard */}
        <div className="w-full">
          <Leaderboard entries={leaderboard} />
        </div>
      </motion.div>
    </main>
  );
}
