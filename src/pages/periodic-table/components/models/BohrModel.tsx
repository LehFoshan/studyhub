import type { AtomViewProps } from './types';
import { MODEL_SIZE } from './types';
import Nucleus from './Nucleus';

const MAX_RADIUS = 110;
const MIN_RADIUS = 32;

function shellRadii(shellCount: number): number[] {
  if (shellCount <= 1) return [88];
  const step = (MAX_RADIUS - MIN_RADIUS) / (shellCount - 1);
  return Array.from({ length: shellCount }, (_, index) => MIN_RADIUS + step * index);
}

/** Bohr shells: every electron travels around its own ring, each shell at its own speed. */
export default function BohrModel({ symbol, protons, neutrons, shells }: AtomViewProps) {
  const radii = shellRadii(shells.length);

  return (
    <div className="relative mx-auto" style={{ width: MODEL_SIZE, height: MODEL_SIZE }}>
      <div
        className="absolute left-1/2 top-1/2 w-[190px] h-[190px] rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            'radial-gradient(circle, oklch(var(--primary-300) / 0.28) 0%, oklch(var(--primary-200) / 0.08) 55%, transparent 72%)',
        }}
      />

      {shells.map((electronCount, shellIndex) => {
        const radius = radii[shellIndex];
        const duration = 11 + shellIndex * 5;

        return (
          <div key={`shell-${shellIndex}`}>
            <div
              className="absolute left-1/2 top-1/2 rounded-full border border-dashed border-primary-400/70"
              style={{
                width: radius * 2,
                height: radius * 2,
                marginLeft: -radius,
                marginTop: -radius,
              }}
            />

            <div
              className="atom-orbit atom-anim absolute left-1/2 top-1/2"
              style={{
                width: radius * 2,
                height: radius * 2,
                marginLeft: -radius,
                marginTop: -radius,
                animationDuration: `${duration}s`,
              }}
            >
              {Array.from({ length: electronCount }).map((_, electronIndex) => {
                const angle = (360 / electronCount) * electronIndex;
                return (
                  <span
                    key={`electron-${shellIndex}-${electronIndex}`}
                    className="absolute left-1/2 top-1/2 rounded-full bg-accent-600 shadow-sm"
                    style={{
                      width: 9,
                      height: 9,
                      marginLeft: -4.5,
                      marginTop: -4.5,
                      transform: `rotate(${angle}deg) translateX(${radius}px)`,
                    }}
                  />
                );
              })}
            </div>

            <span
              className="absolute left-1/2 top-1/2 rounded-full border border-primary-200 bg-background-50 px-1.5 py-[1px] text-[9px] font-bold leading-[13px] text-primary-800"
              style={{ transform: `translate(-50%, -50%) translateY(${-radius}px)` }}
            >
              {electronCount}
            </span>
          </div>
        );
      })}

      <Nucleus symbol={symbol} protons={protons} neutrons={neutrons} size={64} />

      <span className="absolute left-1/2 bottom-0 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wide text-foreground-400">
        electron count per shell
      </span>
    </div>
  );
}