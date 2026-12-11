import type { MathMcq } from '../types';

export type Draft = { q: string; correct: string; wrong: string[]; ex: string };
export type Rng = () => number;

export function rng(seed: number): Rng {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export const ri = (r: Rng, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
export const pick = <T,>(r: Rng, xs: T[]): T => xs[Math.floor(r() * xs.length)];
export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export const dp = (n: number, d = 0) => (d ? n.toFixed(d) : String(Math.round(n)));
export const sgn = (n: number) => (n < 0 ? `\u2212${Math.abs(n)}` : String(n));

export function hash(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) | 0;
  return Math.abs(h) || 1;
}

export function uniq(list: string[]): string[] {
  const out: string[] = [];
  list.forEach((v) => {
    if (!out.includes(v)) out.push(v);
  });
  return out;
}

export function mk(q: string, correct: string, wrongs: string[], ex: string): Draft {
  const wrong = uniq(wrongs.filter((w) => w !== correct)).slice(0, 3);
  while (wrong.length < 3) wrong.push(`${correct} `);
  return { q, correct, wrong: wrong.map((w) => w.trim()), ex };
}

export const num = (q: string, correct: number, wrongs: number[], ex: string, d = 0): Draft =>
  mk(q, dp(correct, d), uniq(wrongs.map((w) => dp(w, d))), ex);

export const LEVEL_DIFF = (level: string): MathMcq['difficulty'] => {
  if (level.includes('8-9') || level.includes('6-7')) return 'hard';
  if (level.includes('4-5')) return 'medium';
  return 'easy';
};