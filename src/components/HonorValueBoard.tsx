import { useRef } from 'react';
import { motion } from 'framer-motion';
import type { TileValues } from '../game/types';
import { TILE_VALUE_MIN, TILE_VALUE_MAX } from '../game/constants';

interface HonorValueBoardProps {
  tileValues: TileValues;
}

function getDangerLevel(value: number): 'critical' | 'warning' | 'safe' {
  if (value <= TILE_VALUE_MIN + 1 || value >= TILE_VALUE_MAX - 1) return 'critical';
  if (value <= TILE_VALUE_MIN + 2 || value >= TILE_VALUE_MAX - 2) return 'warning';
  return 'safe';
}

const DANGER_STYLES = {
  critical: { color: '#ff5c7a', border: 'rgba(255, 92, 122, 0.35)', bg: 'rgba(255, 92, 122, 0.10)' },
  warning:  { color: '#ffd166', border: 'rgba(255, 209, 102, 0.30)', bg: 'rgba(255, 209, 102, 0.07)' },
  safe:     { color: '#fff8f9', border: 'rgba(255, 255, 255, 0.14)', bg: 'rgba(255, 255, 255, 0.04)' },
};

function shortName(key: string): string {
  return key.split(':')[1];
}

export function HonorValueBoard({ tileValues }: HonorValueBoardProps) {
  const prevRef = useRef<TileValues>({});

  return (
    <div>
      <p className="text-[9px] uppercase tracking-[0.3em] mb-2" style={{ color: 'var(--muted)' }}>
        Honor Tile Values · reaches 0 or 10 → game over
      </p>

      <div className="flex flex-wrap gap-2">
        {Object.entries(tileValues).map(([key, value]) => {
          const danger = getDangerLevel(value);
          const s = DANGER_STYLES[danger];
          const prev = prevRef.current[key];
          const flashColor =
            prev === undefined || prev === value
              ? s.color
              : value > prev
              ? '#4ade80'
              : '#ff5c7a';

          prevRef.current[key] = value;

          return (
            <div
              key={key}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5"
              style={{ background: s.bg, border: `1px solid ${s.border}` }}
            >
              <span
                className="text-[9px] uppercase tracking-wider leading-none"
                style={{ color: 'var(--muted)' }}
              >
                {shortName(key)}
              </span>
              <motion.strong
                key={value}
                initial={{ scale: 1.5, color: flashColor }}
                animate={{ scale: 1, color: s.color }}
                transition={{ duration: 0.4 }}
                className="text-sm font-black leading-none"
              >
                {value}
              </motion.strong>
            </div>
          );
        })}
      </div>
    </div>
  );
}
