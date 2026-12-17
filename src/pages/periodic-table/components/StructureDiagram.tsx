import type { DisplayedStructure } from '@/data/periodicTable/structures';

const STRUCTURE_ATOM = 38;
const STEP_X = 64;
const STEP_Y = 56;
const PADDING = 16;

const METAL_SYMBOLS = new Set([
  'Li', 'Na', 'K', 'Rb', 'Cs', 'Fr',
  'Be', 'Mg', 'Ca', 'Sr', 'Ba', 'Ra',
  'Al', 'Ga', 'In', 'Sn', 'Tl', 'Pb', 'Bi',
  'Fe', 'Cu', 'Zn', 'Ag', 'Au', 'Hg', 'Mn', 'Cr', 'Ni', 'Co', 'Ti', 'Pt',
]);

function atomTone(symbol: string): string {
  if (symbol === 'H') return 'bg-background-100 text-foreground-800 border-background-400';
  if (symbol === 'C') return 'bg-foreground-900 text-background-50 border-foreground-900';
  if (METAL_SYMBOLS.has(symbol)) return 'bg-secondary-300 text-secondary-950 border-secondary-500';
  return 'bg-accent-300 text-accent-950 border-accent-500';
}

interface StructureDiagramProps {
  structure: DisplayedStructure;
}

/** Draws a displayed (structural) formula from grid coordinates. */
export default function StructureDiagram({ structure }: StructureDiagramProps) {
  const { atoms, bonds, caption } = structure;
  const cols = atoms.map((atom) => atom.col);
  const rows = atoms.map((atom) => atom.row);
  const minCol = Math.min(...cols);
  const maxCol = Math.max(...cols);
  const minRow = Math.min(...rows);
  const maxRow = Math.max(...rows);

  const width = (maxCol - minCol) * STEP_X + STRUCTURE_ATOM + PADDING * 2;
  const height = (maxRow - minRow) * STEP_Y + STRUCTURE_ATOM + PADDING * 2;

  const centerOf = (id: string) => {
    const atom = atoms.find((item) => item.id === id);
    if (!atom) return null;
    return {
      x: (atom.col - minCol) * STEP_X + PADDING + STRUCTURE_ATOM / 2,
      y: (atom.row - minRow) * STEP_Y + PADDING + STRUCTURE_ATOM / 2,
    };
  };

  const strokes = bonds.flatMap((bond, bondIndex) => {
    const start = centerOf(bond.from);
    const end = centerOf(bond.to);
    if (!start || !end) return [];
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const distance = Math.hypot(dx, dy);
    if (distance === 0) return [];
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    const length = Math.max(distance - STRUCTURE_ATOM, 8);
    const order = bond.order ?? 1;
    const offsets = order === 3 ? [-4, 0, 4] : order === 2 ? [-3, 3] : [0];

    return offsets.map((offset, offsetIndex) => (
      <span
        key={`bond-${bondIndex}-${offsetIndex}`}
        className="absolute"
        style={{
          left: (start.x + end.x) / 2,
          top: (start.y + end.y) / 2,
          width: 0,
          height: 0,
          transform: `rotate(${angle}deg)`,
        }}
      >
        <span
          className="absolute bg-foreground-500"
          style={{ left: -length / 2, top: offset - 1, width: length, height: 2 }}
        ></span>
      </span>
    ));
  });

  return (
    <figure className="min-w-0">
      <div className="overflow-x-auto rounded-lg border border-background-200 bg-background-50 p-2">
        <div className="relative mx-auto" style={{ width, height }}>
          {strokes}
          {atoms.map((atom) => (
            <span
              key={atom.id}
              className={`absolute flex items-center justify-center rounded-full border font-heading text-sm font-bold ${atomTone(atom.symbol)}`}
              style={{
                left: (atom.col - minCol) * STEP_X + PADDING,
                top: (atom.row - minRow) * STEP_Y + PADDING,
                width: STRUCTURE_ATOM,
                height: STRUCTURE_ATOM,
              }}
            >
              {atom.symbol}
              {atom.charge && (
                <span className="absolute -right-1 -top-1 text-[10px] font-bold leading-none">
                  {atom.charge}
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="mt-2 text-xs leading-relaxed text-foreground-600">{caption}</figcaption>
    </figure>
  );
}