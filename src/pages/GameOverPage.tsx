import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/useGameStore';
import { Leaderboard } from '../components/Leaderboard';

export function GameOverPage() {
  const navigate = useNavigate();
  const { gameStatus, score, gameOverReason, leaderboard, startGame, goHome } = useGameStore();

  useEffect(() => {
    if (gameStatus === 'idle') navigate('/');
  }, [gameStatus, navigate]);

  function handlePlayAgain() {
    startGame();
    navigate('/game');
  }

  function handleHome() {
    goHome();
    navigate('/');
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="w-full max-w-md space-y-5"
      >
        {/* Score card */}
        <div
          className="rounded-3xl p-8 text-center"
          style={{ background: 'var(--panel)', border: '1px solid var(--stroke)', boxShadow: '0 24px 80px rgba(0,0,0,0.32)' }}
        >
          <p
            className="text-[10px] uppercase tracking-[0.35em] font-semibold mb-4"
            style={{ color: 'var(--muted)', fontFamily: 'var(--font-display)' }}
          >
            Session Ended
          </p>

          <motion.h1
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
            className="font-black mb-2 leading-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(4rem, 10vw, 6rem)',
              color: 'var(--accent-strong)',
            }}
          >
            {score}
          </motion.h1>

          <p className="text-sm font-semibold mb-1 uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
            {score === 1 ? '1 point' : `${score} points`}
          </p>

          {gameOverReason && (
            <p className="text-sm leading-relaxed mt-3" style={{ color: 'var(--muted)' }}>
              {gameOverReason}
            </p>
          )}

          <div className="flex gap-3 justify-center mt-7">
            <button
              type="button"
              onClick={handlePlayAgain}
              className="px-7 py-3 rounded-xl font-bold text-xs cursor-pointer hover:opacity-90 transition-opacity uppercase tracking-widest"
              style={{ background: 'linear-gradient(135deg, var(--accent-strong), var(--accent))', color: '#3d0917', fontFamily: 'var(--font-display)' }}
            >
              Play Again
            </button>
            <button
              type="button"
              onClick={handleHome}
              className="px-7 py-3 rounded-xl font-semibold text-xs cursor-pointer hover:opacity-80 transition-opacity uppercase tracking-widest"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.18)', color: '#fff8f9', fontFamily: 'var(--font-display)' }}
            >
              Home
            </button>
          </div>
        </div>

        <Leaderboard entries={leaderboard} />
      </motion.div>
    </main>
  );
}
