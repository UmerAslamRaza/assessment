import { motion, AnimatePresence } from 'framer-motion';
import type { HandResult, TileValues } from '../game/types';
import { getTileValue } from '../game/scoring';

interface HistoryPanelProps {
  history: HandResult[];
  tileValues: TileValues;
}

const OUTCOME_STYLES = {
  win:  { color: '#4ade80', border: 'rgba(74, 222, 128, 0.20)', bg: 'rgba(74, 222, 128, 0.07)', dot: '#4ade80' },
  loss: { color: '#ff8fa3', border: 'rgba(255, 143, 163, 0.20)', bg: 'rgba(255, 143, 163, 0.07)', dot: '#ff8fa3' },
  tie:  { color: '#ffd166', border: 'rgba(255, 209, 102, 0.20)', bg: 'rgba(255, 209, 102, 0.05)', dot: '#ffd166' },
};

const OUTCOME_LABEL = { win: 'Win', loss: 'Loss', tie: 'Tie' };

export function HistoryPanel({ history, tileValues }: HistoryPanelProps) {
  if (history.length === 0) {
    return (
      <div
        className="rounded-2xl px-4 py-4 text-sm"
        style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--muted)' }}
      >
        No rounds played yet.
      </div>
    );
  }

  return (
    <div className="space-y-1.5 max-h-80 overflow-y-auto">
      <AnimatePresence initial={false}>
        {history.map((entry) => {
          const s = OUTCOME_STYLES[entry.outcome];
          const tileNames = entry.tiles.map((t) => t.label).join(' + ');
          const values = entry.tiles.map((t) => getTileValue(t, tileValues)).join('+');

          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5"
              style={{ background: s.bg, border: `1px solid ${s.border}` }}
            >
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: s.dot }} />

              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium leading-snug truncate" title={tileNames}>
                  {tileNames}
                </p>
                <p className="text-[10px] mt-0.5" style={{ color: 'var(--muted)' }}>
                  {values} = {entry.total} · bet {entry.bet}
                </p>
              </div>

              <span className="text-xs font-bold shrink-0" style={{ color: s.color }}>
                {OUTCOME_LABEL[entry.outcome]}
              </span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
