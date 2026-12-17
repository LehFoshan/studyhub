import type { AtomViewProps } from './types';
import { MODEL_SIZE } from './types';
import Nucleus from './Nucleus';

const ORBITS = [
  { radius: 108, tilt: -16, electrons: 3, duration: 12 },
  { radius: 84, tilt: 44, electrons: 2, duration: 9 },
  { radius: 60, tilt: 84, electrons: 2, duration: 7 },
];

/** Rutherford's nuclear model: a tiny dense nucleus with electrons far away in mostly empty space. */
export default function NuclearModel({ symbol, protons, neutrons }: AtomViewProps) {
  return (
    <div className="relative mx-auto" style={{ width: MODEL_SIZE, height: MODEL_SIZE }}>
      {ORBITS.map((orbit, orbitIndex) => (
        <div
          key={`orbit-${orbitIndex}`}
          className="absolute left-1/2 top-1/2 rounded-full border border-primary-400/70"
          style={{
            width: orbit.radius * 2,
            height: orbit.radius * 2,
            marginLeft: -orbit.radius,
            marginTop: -orbit.radius,
            transform: `rotate(${orbit.tilt}deg) scaleY(0.42)`,
          }}
        >
          <div
            className="atom-orbit atom-anim absolute inset-0"
            style={{
              animationDuration: `${orbit.duration}s`,
              animationDirection: orbitIndex % 2 === 0 ? 'normal' : 'reverse',
            }}
          >
            {Array.from({ length: orbit.electrons }).map((_, electronIndex) => {
              const angle = (360 / orbit.electrons) * electronIndex;
              return (
                <span
                  key={`e-${orbitIndex}-${electronIndex}`}
                  className="absolute left-1/2 top-1/2 rounded-full bg-accent-600 shadow-sm"
                  style={{
                    width: 11,
                    height: 11,
                    marginLeft: -5.5,
                    marginTop: -5.5,
                    transform: `rotate(${angle}deg) translateX(${orbit.radius}px)`,
                  }}
                />
              );
            })}
          </div>
        </div>
      ))}

      <Nucleus symbol={symbol} protons={protons} neutrons={neutrons} size={40} />

      <span className="absolute left-1/2 bottom-0 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wide text-foreground-400">
        tiny nucleus, mostly empty space
      </span>
    </div>
  );
}