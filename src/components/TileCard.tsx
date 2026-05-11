import { motion } from 'framer-motion';
import type { Tile, TileValues } from '../game/types';
import { getTileValue } from '../game/scoring';

interface TileCardProps {
  tile: Tile;
  tileValues: TileValues;
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
  dealDelay?: number; // seconds — used to stagger tiles in a hand
}

// Ivory background — each suit/category gets a subtle color tint
const TILE_BACKGROUNDS: Record<string, string> = {
  bamboo:     'radial-gradient(circle at top left, rgba(63,131,76,0.22), transparent 55%), linear-gradient(160deg, #fffef7 0%, #e5f1df 100%)',
  characters: 'radial-gradient(circle at top left, rgba(150,48,49,0.18), transparent 55%), linear-gradient(160deg, #fffaf4 0%, #f0e0d9 100%)',
  circles:    'radial-gradient(circle at top left, rgba(191,135,29,0.20), transparent 55%), linear-gradient(160deg, #fffdf8 0%, #f4ead7 100%)',
  wind:       'radial-gradient(circle at top left, rgba(43,103,162,0.20), transparent 55%), linear-gradient(160deg, #fefbf4 0%, #dfe7ef 100%)',
  dragon:     'radial-gradient(circle at top left, rgba(192,35,36,0.22), transparent 55%), linear-gradient(160deg, #fffaf5 0%, #f6e0d8 100%)',
};

// Real Mahjong tile characters — these ARE the actual markings on physical tiles
const DRAGON_FACE: Record<string, { char: string; color: string }> = {
  'Red Dragon':   { char: '中', color: '#c02323' },  // zhōng — "middle/center"
  'Green Dragon': { char: '發', color: '#2a7a2a' },  // fā — "prosperity"
  'White Dragon': { char: '白', color: '#888888' },  // bái — "white/blank"
};

const WIND_FACE: Record<string, { char: string; color: string }> = {
  'East Wind':  { char: '東', color: '#1a5c8a' },
  'South Wind': { char: '南', color: '#1a5c8a' },
  'West Wind':  { char: '西', color: '#1a5c8a' },
  'North Wind': { char: '北', color: '#1a5c8a' },
};

const SUIT_LABEL: Record<string, string> = {
  bamboo:     'Bamboo',
  characters: 'Wan',
  circles:    'Dot',
};

interface TileFace {
  eyebrow: string;
  primary: string;
  primaryColor: string;
  secondary: string;
}

function getTileFace(tile: Tile): TileFace {
  if (tile.category === 'dragon') {
    const dragon = DRAGON_FACE[tile.label] ?? { char: '龍', color: '#c02323' };
    return { eyebrow: 'Dragon', primary: dragon.char, primaryColor: dragon.color, secondary: tile.label };
  }
  if (tile.category === 'wind') {
    const wind = WIND_FACE[tile.label] ?? { char: '風', color: '#1a5c8a' };
    return { eyebrow: 'Wind', primary: wind.char, primaryColor: wind.color, secondary: tile.label.split(' ')[0] };
  }
  return {
    eyebrow: SUIT_LABEL[tile.suit ?? ''] ?? '',
    primary: String(tile.rank),
    primaryColor: '#10211b',
    secondary: SUIT_LABEL[tile.suit ?? ''] ?? '',
  };
}

function getBackground(tile: Tile): string {
  if (tile.category === 'number' && tile.suit) return TILE_BACKGROUNDS[tile.suit];
  return TILE_BACKGROUNDS[tile.category] ?? TILE_BACKGROUNDS.circles;
}

const SIZES = {
  sm: { card: 'min-h-[110px] p-2',   primary: 'text-3xl',  sub: 'text-[9px]',  val: 'text-xs font-bold' },
  md: { card: 'min-h-[160px] p-3',   primary: 'text-5xl',  sub: 'text-[10px]', val: 'text-sm font-bold' },
  lg: { card: 'min-h-[190px] p-3.5', primary: 'text-6xl',  sub: 'text-[11px]', val: 'text-base font-bold' },
};

export function TileCard({ tile, tileValues, size = 'md', animate = true, dealDelay = 0 }: TileCardProps) {
  const s = SIZES[size];
  const face = getTileFace(tile);
  const value = getTileValue(tile, tileValues);

  const card = (
    <div
      className={`relative rounded-2xl overflow-hidden ${s.card} flex flex-col justify-between text-[#10211b]`}
      style={{
        background: getBackground(tile),
        boxShadow: '0 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.8)',
      }}
    >
      {/* Subtle inner chrome border */}
      <div
        className="absolute inset-2 rounded-xl pointer-events-none"
        style={{ border: '1px solid rgba(16,33,27,0.1)' }}
      />

      {/* Top: tile name */}
      <p
        className={`relative z-10 font-semibold uppercase tracking-wider ${s.sub} leading-tight`}
        style={{ color: 'rgba(16,33,27,0.5)' }}
      >
        {tile.label}
      </p>

      {/* Center: the actual tile character */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <span
          className={`${s.primary} leading-none font-black`}
          style={{ color: face.primaryColor }}
        >
          {face.primary}
        </span>
        <span className={`${s.sub} uppercase tracking-widest mt-1 opacity-55`}>
          {face.secondary}
        </span>
      </div>

      {/* Bottom: current value */}
      <div className="relative z-10 flex justify-end">
        <span className={`${s.val} tabular-nums`} style={{ color: 'rgba(16,33,27,0.65)' }}>
          {value}
        </span>
      </div>
    </div>
  );

  if (!animate) return card;

  return (
    <div style={{ perspective: 700 }}>
      <motion.div
        initial={{ rotateY: -90, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22, delay: dealDelay }}
      >
        {card}
      </motion.div>
    </div>
  );
}
