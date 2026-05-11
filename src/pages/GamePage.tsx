import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/useGameStore';
import { HandDisplay } from '../components/HandDisplay';
import { BetControls } from '../components/BetControls';
import { HistoryPanel } from '../components/HistoryPanel';
import { HonorValueBoard } from '../components/HonorValueBoard';
import { ResultBanner } from '../components/ResultBanner';
import { calculateHandTotal } from '../game/scoring';
import { MAX_RESHUFFLES } from '../game/constants';

export function GamePage() {
  const navigate = useNavigate();
  const {
    gameStatus,
    currentHand,
    previousHand,
    history,
    drawPile,
    discardPile,
    tileValues,
    reshuffleCount,
    score,
    round,
    placeBet,
    endGame,
  } = useGameStore();

  useEffect(() => {
    if (gameStatus === 'game-over') navigate('/game-over');
    if (gameStatus === 'idle') navigate('/');
  }, [gameStatus, navigate]);

  function handleExit() {
    endGame();
    navigate('/game-over');
  }

  const lastEntry = history[0] ?? null;
  const currentTotal = calculateHandTotal(currentHand, tileValues);
  const previousTotal = previousHand.length > 0 ? calculateHandTotal(previousHand, tileValues) : 0;
  const reshuffleWarning = reshuffleCount >= MAX_RESHUFFLES - 1;

  return (
    <main className="min-h-screen flex flex-col">

      {/* ── Header: Round + Score (always) + deck stats (sm+) + Exit ── */}
      <header
        className="shrink-0 flex items-center justify-between gap-2 px-4 sm:px-5 py-2.5"
        style={{ borderBottom: '1px solid var(--stroke)', background: 'rgba(0,0,0,0.30)' }}
      >
        {/* Round number */}
        <div className="flex items-baseline gap-1.5 shrink-0">
          <span className="text-[9px] uppercase tracking-[0.28em]" style={{ color: 'var(--muted)' }}>
            Rnd
          </span>
          <span
            className="text-base font-black leading-none"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--accent-strong)' }}
          >
            {round}
          </span>
        </div>

        {/* Stats row — Score always, deck stats hidden on mobile */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
          <HeaderStat label="Score" value={score} highlight />

          {/* Only visible on sm+ (640px+) */}
          <span className="hidden sm:block w-px h-3.5 shrink-0" style={{ background: 'var(--stroke)' }} />
          <HeaderStat label="Draw"    value={drawPile.length}   className="hidden sm:block" />
          <HeaderStat label="Discard" value={discardPile.length} className="hidden sm:block" />
          <HeaderStat
            label="Reshuffles"
            value={`${reshuffleCount}/${MAX_RESHUFFLES}`}
            warn={reshuffleWarning}
            className="hidden sm:block"
          />
        </div>

        {/* Exit */}
        <button
          type="button"
          onClick={handleExit}
          className="shrink-0 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[9px] sm:text-[10px] font-bold cursor-pointer transition-opacity hover:opacity-70 uppercase tracking-widest"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.18)',
            color: '#fff8f9',
            fontFamily: 'var(--font-display)',
          }}
        >
          Exit
        </button>
      </header>

      {/* ── Mobile-only secondary bar: deck stats ── */}
      <div
        className="sm:hidden shrink-0 flex items-center gap-4 px-4 py-1.5"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', background: 'rgba(0,0,0,0.14)' }}
      >
        <HeaderStat label="Draw"       value={drawPile.length} />
        <HeaderStat label="Discard"    value={discardPile.length} />
        <HeaderStat
          label="Reshuffles"
          value={`${reshuffleCount}/${MAX_RESHUFFLES}`}
          warn={reshuffleWarning}
        />
      </div>

      {/* ── Content area ── */}
      <div className="flex-1 max-w-5xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-5">
        {/*
          Mobile / tablet  (<lg): single centered column, max-w-lg
          Desktop (lg+):          flex row — game column left, sidebar right
        */}
        <div className="lg:flex lg:gap-6 lg:justify-center lg:items-start">

          {/* ── Main game column ── */}
          <div className="w-full max-w-lg mx-auto lg:mx-0 lg:w-[520px] lg:shrink-0 space-y-3 sm:space-y-4">

            {currentHand.length > 0 && (
              <HandDisplay
                tiles={currentHand}
                tileValues={tileValues}
                animate
              />
            )}

            <ResultBanner
              outcome={lastEntry?.outcome ?? null}
              bet={lastEntry?.bet ?? null}
              previousTotal={lastEntry?.total ?? null}
              nextTotal={lastEntry?.nextTotal ?? null}
              roundKey={history.length}
            />

            <BetControls
              onBet={placeBet}
              currentTotal={currentTotal}
              disabled={gameStatus !== 'playing'}
            />

            {/* Previous hand — compact text strip */}
            {previousHand.length > 0 && (
              <div
                className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  opacity: 0.65,
                }}
              >
                <span
                  className="text-[8px] sm:text-[9px] uppercase tracking-[0.22em] shrink-0"
                  style={{ color: 'var(--muted)' }}
                >
                  Last
                </span>
                <span className="text-xs font-medium flex-1 truncate">
                  {previousHand.map(t => t.label).join(' · ')}
                </span>
                <span
                  className="text-sm font-black shrink-0"
                  style={{ color: 'var(--muted)', fontFamily: 'var(--font-display)' }}
                >
                  {previousTotal}
                </span>
              </div>
            )}

            {/* Mobile / tablet: secondary info below game content */}
            <div className="lg:hidden space-y-4 pt-1">
              <HonorValueBoard tileValues={tileValues} />
              <div>
                <p
                  className="text-[9px] uppercase tracking-[0.28em] mb-2"
                  style={{ color: 'var(--muted)' }}
                >
                  Round History
                </p>
                <HistoryPanel history={history} tileValues={tileValues} />
              </div>
            </div>
          </div>

          {/* ── Desktop sidebar (lg+) ── */}
          <div className="hidden lg:flex lg:flex-col lg:gap-5 lg:w-56 lg:shrink-0 lg:sticky lg:top-4">
            <HonorValueBoard tileValues={tileValues} />
            <div>
              <p
                className="text-[9px] uppercase tracking-[0.28em] mb-2"
                style={{ color: 'var(--muted)' }}
              >
                Round History
              </p>
              <HistoryPanel history={history} tileValues={tileValues} />
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

interface HeaderStatProps {
  label: string;
  value: string | number;
  highlight?: boolean;
  warn?: boolean;
  className?: string;
}

function HeaderStat({ label, value, highlight, warn, className = '' }: HeaderStatProps) {
  const color = warn ? 'var(--bad)' : highlight ? 'var(--accent-strong)' : '#fff8f9';
  return (
    <div className={`text-center shrink-0 ${className}`}>
      <p
        className="text-[8px] uppercase tracking-[0.18em] leading-none mb-0.5"
        style={{ color: 'var(--muted)' }}
      >
        {label}
      </p>
      <strong
        className="text-xs font-black leading-none"
        style={{ color, fontFamily: highlight ? 'var(--font-display)' : undefined }}
      >
        {value}
      </strong>
    </div>
  );
}
