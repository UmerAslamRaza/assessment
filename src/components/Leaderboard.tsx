import type { LeaderboardEntry } from '../game/types';
import { formatDate } from '../utils/format';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export function Leaderboard({ entries }: LeaderboardProps) {
  return (
    <div
      className="rounded-3xl p-6"
      style={{ background: 'var(--panel)', border: '1px solid var(--stroke)' }}
    >
      <p className="text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: 'var(--muted)' }}>
        Top Sessions
      </p>
      <h2 className="text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
        Leaderboard
      </h2>

      {entries.length === 0 ? (
        <div
          className="rounded-2xl px-4 py-4 text-sm"
          style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--muted)' }}
        >
          Play a run to establish the first benchmark.
        </div>
      ) : (
        <ol className="space-y-2">
          {entries.map((entry, index) => (
            <li
              key={`${entry.score}-${entry.date}`}
              className="flex items-center justify-between rounded-2xl px-4 py-3"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(244,223,174,0.12)',
              }}
            >
              <div className="flex items-center gap-3">
                <strong
                  className="text-sm font-bold w-5 text-center"
                  style={{ color: index === 0 ? 'var(--accent-strong)' : 'var(--muted)' }}
                >
                  #{index + 1}
                </strong>
                <strong className="text-lg font-black">{entry.score} pts</strong>
              </div>
              <p className="text-xs" style={{ color: 'var(--muted)' }}>{formatDate(entry.date)}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
