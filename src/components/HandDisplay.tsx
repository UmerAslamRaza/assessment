import { motion } from 'framer-motion';
import type { Tile, TileValues } from '../game/types';
import { TileCard } from './TileCard';
import { calculateHandTotal } from '../game/scoring';

interface HandDisplayProps {
  tiles: Tile[];
  tileValues: TileValues;
  animate?: boolean;
}

export function HandDisplay({ tiles, tileValues, animate = true }: HandDisplayProps) {
  const total = calculateHandTotal(tiles, tileValues);

  if (tiles.length === 0) {
    return (
      <div
        className="rounded-2xl p-5 text-center"
        style={{ background: 'var(--panel)', border: '1px solid var(--stroke)' }}
      >
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          No hand recorded yet.
        </p>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl p-3.5 sm:p-5"
      style={{ background: 'var(--panel)', border: '1px solid var(--stroke)', boxShadow: '0 16px 48px rgba(0,0,0,0.28)' }}
    >
      {/* Total — top-right, animates on change */}
      <div className="flex justify-end mb-3">
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-[0.25em] mb-0.5" style={{ color: 'var(--muted)' }}>
            Total
          </p>
          <motion.strong
            key={total}
            initial={{ scale: 1.25, color: 'var(--accent-strong)' }}
            animate={{ scale: 1, color: '#fff8f9' }}
            transition={{ duration: 0.35 }}
            className="text-2xl font-black block"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {total}
          </motion.strong>
        </div>
      </div>

      {/* Tiles — md size on all screens, staggered flip animation */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {tiles.map((tile, index) => (
          <TileCard
            key={tile.id}
            tile={tile}
            tileValues={tileValues}
            size="md"
            animate={animate}
            dealDelay={animate ? index * 0.12 : 0}
          />
        ))}
      </div>
    </div>
  );
}
