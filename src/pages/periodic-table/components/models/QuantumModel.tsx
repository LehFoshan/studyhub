import type { AtomViewProps } from './types';
import { MODEL_SIZE } from './types';
import Nucleus from './Nucleus';

const HALF = MODEL_SIZE / 2;

const LOBES = [
  { angle: 0, size: 152, offset: 44, duration: 9 },
  { angle: 180, size: 152, offset: 44, duration: 9 },
  { angle: 62, size: 128, offset: 38, duration: 11 },
  { angle: 242, size: 128, offset: 38, duration: 11 },
  { angle: 122, size: 104, offset: 30, duration: 13 },
  { angle: 302, size: 104, offset: 30, duration: 13 },
];

/** Deterministic golden-angle scatter so the cloud looks random but never flashes on re-render. */
const SPECKLES = Array.from({ length: 34 }, (_, index) => {
  const angle = index * 137.5 * (Math.PI / 180);
  const distance = 26 + ((index * 41) % 96);
  return {
    left: HALF + Math.cos(angle) * distance,
    top: HALF + Math.sin(angle) * distance,
    opacity: 0.16 + ((index % 5) * 0.09),
    delay: (index % 7) * 0.35,
  };
});

export default function QuantumModel({ symbol, protons, neutrons }: AtomViewProps) {
  return (
    <div className="relative mx-auto" style={{ width: MODEL_SIZE, height: MODEL_SIZE }}>
      {LOBES.map((lobe, index) => (
        <div
          key={`lobe-${index}`}
          className="absolute left-1/2 top-1/2 rounded-full"
          style={{
            width: lobe.size,
            height: lobe.size * 0.52,
            marginLeft: -lobe.size / 2,
            marginTop: -(lobe.size * 0.52) / 2,
            transform: `rotate(${lobe.angle}deg) translateX(${lobe.offset}px)`,
          }}
        >
          <div
            className="atom-cloud atom-anim absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, oklch(var(--primary-400) / 0.62) 0%, oklch(var(--primary-300) / 0.24) 46%, transparent 74%)',
              filter: 'blur(3px)',
              animationDuration: `${lobe.duration}s`,
              animationDelay: `${index * 0.5}s`,
            }}
          />
        </div>
      ))}

      {SPECKLES.map((speckle, index) => (
        <span
          key={`speckle-${index}`}
          className="atom-float atom-anim absolute rounded-full bg-accent-700"
          style={{
            width: 4,
            height: 4,
            left: speckle.left,
            top: speckle.top,
            opacity: speckle.opacity,
            animationDuration: `${6 + (index % 4)}s`,
            animationDelay: `${speckle.delay}s`,
          }}
        />
      ))}

      <Nucleus symbol={symbol} protons={protons} neutrons={neutrons} size={34} />

      <span className="absolute left-1/2 bottom-0 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wide text-foreground-400">
        shaded = likely electron position
      </span>
    </div>
  );
}