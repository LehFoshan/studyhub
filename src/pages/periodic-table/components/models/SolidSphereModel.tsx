import type { AtomViewProps } from './types';
import { MODEL_SIZE } from './types';

export default function SolidSphereModel({ symbol, protons, neutrons }: AtomViewProps) {
  return (
    <div className="relative mx-auto" style={{ width: MODEL_SIZE, height: MODEL_SIZE }}>
      <div
        className="absolute left-1/2 top-1/2 w-[188px] h-[188px] rounded-full -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-background-50 shadow-lg"
        style={{
          background:
            'radial-gradient(circle at 34% 26%, oklch(var(--primary-400)) 0%, oklch(var(--primary-600)) 55%, oklch(var(--primary-900)) 100%)',
        }}
      >
        <span className="font-heading text-4xl font-bold leading-none">{symbol}</span>
        <span className="mt-2 text-[11px] font-semibold opacity-85">
          {protons + neutrons} nucleons · no inner parts
        </span>
      </div>

      <span className="absolute left-1/2 bottom-0 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wide text-foreground-400">
        one solid indivisible ball
      </span>
    </div>
  );
}