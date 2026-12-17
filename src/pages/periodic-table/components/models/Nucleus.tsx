interface NucleusProps {
  symbol: string;
  protons: number;
  neutrons: number;
  size?: number;
}

/** Dense nucleus ball used by the shell, nuclear and cloud models. */
export default function Nucleus({ symbol, protons, neutrons, size = 64 }: NucleusProps) {
  const compact = size < 52;

  return (
    <div
      className="absolute left-1/2 top-1/2 z-10 rounded-full flex flex-col items-center justify-center text-background-50 shadow-md -translate-x-1/2 -translate-y-1/2"
      style={{
        width: size,
        height: size,
        background:
          'radial-gradient(circle at 34% 28%, oklch(var(--primary-500)) 0%, oklch(var(--primary-700)) 62%, oklch(var(--primary-900)) 100%)',
      }}
    >
      <span
        className="font-heading font-bold leading-none"
        style={{ fontSize: Math.round(size * 0.32) }}
      >
        {symbol}
      </span>
      {!compact && (
        <span
          className="mt-1 leading-none opacity-90 font-semibold whitespace-nowrap"
          style={{ fontSize: Math.max(8, Math.round(size * 0.15)) }}
        >
          {protons}p⁺ · {neutrons}n⁰
        </span>
      )}
    </div>
  );
}