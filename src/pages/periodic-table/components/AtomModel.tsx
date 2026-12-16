interface AtomModelProps {
  symbol: string;
  protons: number;
  neutrons: number;
  shells: number[];
}

const MAX_RADIUS = 106;
const MIN_RADIUS = 28;

/** Nested-shell atomic model built from CSS rings and positioned electrons. */
export default function AtomModel({ symbol, protons, neutrons, shells }: AtomModelProps) {
  const shellCount = shells.length;
  const step = shellCount > 1 ? (MAX_RADIUS - MIN_RADIUS) / (shellCount - 1) : 0;

  return (
    <div className="w-[232px] h-[232px] mx-auto relative" aria-label={`${symbol} atomic model`}>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[74px] h-[74px] rounded-full bg-primary-600 text-background-50 flex flex-col items-center justify-center shadow-sm">
        <span className="font-heading text-base font-bold leading-none">{symbol}</span>
        <span className="mt-1 text-[9px] leading-none opacity-90">{protons}p · {neutrons}n</span>
      </div>

      {shells.map((electronCount, shellIndex) => {
        const radius = MIN_RADIUS + step * shellIndex;
        return (
          <div
            key={`shell-${shellIndex}`}
            className="absolute left-1/2 top-1/2 rounded-full border border-dashed border-primary-300/80"
            style={{
              width: radius * 2,
              height: radius * 2,
              marginLeft: -radius,
              marginTop: -radius,
            }}
          >
            {Array.from({ length: electronCount }).map((_, electronIndex) => {
              const angle = (360 / electronCount) * electronIndex;
              return (
                <span
                  key={`electron-${shellIndex}-${electronIndex}`}
                  className="absolute left-1/2 top-1/2 w-[6px] h-[6px] rounded-full bg-accent-600"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(${radius}px)`,
                  }}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}