import type { AtomViewProps } from './types';
import { MODEL_SIZE } from './types';

/** Fixed electron positions inside the positive sphere, in percent of the ball. */
const POSITIONS: Array<{ left: number; top: number }> = [
  { left: 30, top: 24 },
  { left: 58, top: 18 },
  { left: 74, top: 38 },
  { left: 22, top: 46 },
  { left: 48, top: 42 },
  { left: 66, top: 62 },
  { left: 36, top: 68 },
  { left: 18, top: 70 },
  { left: 52, top: 84 },
  { left: 80, top: 76 },
  { left: 44, top: 56 },
  { left: 26, top: 86 },
];

export default function PlumPuddingModel({ symbol, shells }: AtomViewProps) {
  const totalElectrons = shells.reduce((sum, value) => sum + value, 0);
  const shown = Math.min(POSITIONS.length, Math.max(3, totalElectrons));

  return (
    <div className="relative mx-auto" style={{ width: MODEL_SIZE, height: MODEL_SIZE }}>
      <div
        className="absolute left-1/2 top-1/2 w-[176px] h-[176px] rounded-full -translate-x-1/2 -translate-y-1/2 shadow-inner"
        style={{
          background:
            'radial-gradient(circle at 32% 26%, oklch(var(--primary-200)) 0%, oklch(var(--primary-400)) 58%, oklch(var(--primary-600)) 100%)',
        }}
      >
        {POSITIONS.slice(0, shown).map((position, index) => (
          <span
            key={`plum-${index}`}
            className="atom-float atom-anim absolute rounded-full bg-accent-600 shadow-sm"
            style={{
              width: 12,
              height: 12,
              left: `${position.left}%`,
              top: `${position.top}%`,
              marginLeft: -6,
              marginTop: -6,
              animationDuration: `${5 + (index % 4)}s`,
              animationDelay: `${(index % 5) * 0.4}s`,
            }}
          />
        ))}
      </div>

      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-heading text-lg font-bold text-primary-900/70">
        {symbol}
      </span>

      <span className="absolute left-1/2 bottom-0 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wide text-foreground-400">
        electrons set in positive charge
      </span>
    </div>
  );
}