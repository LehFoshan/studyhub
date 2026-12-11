import { useCallback, useEffect, useState } from 'react';
import { callFunction } from '@/lib/adminApi';

export default function TeacherCodeCard() {
  const [code, setCode] = useState('');
  const [date, setDate] = useState('');
  const [hidden, setHidden] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await callFunction<{ code: string; date: string }>('admin-api', {
        action: 'get-teacher-code',
      });
      setCode(data.code);
      setDate(data.date);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load the teacher code.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard may be blocked; the code stays visible
    }
  }

  return (
    <section className="rounded-2xl border border-primary-200 bg-primary-50 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-800">
            <i className="ri-shield-keyhole-line"></i>
            Admin only
          </span>
          <h2 className="mt-2 font-heading text-lg font-bold text-primary-950">
            Today&apos;s teacher sign-up code
          </h2>
          <p className="mt-1 text-sm text-primary-900/70">
            Changes every day at midnight UTC. Teachers enter it once, when they create their account.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => void load()}
            className="w-9 h-9 rounded-full border border-primary-300 bg-background-50 text-primary-800 flex items-center justify-center hover:bg-primary-100 transition-colors cursor-pointer"
            aria-label="Refresh teacher code"
          >
            <i className={`ri-refresh-line ${loading ? 'animate-spin' : ''}`}></i>
          </button>
        </div>
      </div>

      {error ? (
        <p className="mt-4 rounded-lg border border-accent-300 bg-accent-50 px-4 py-3 text-sm text-accent-900">
          {error}
        </p>
      ) : (
        <div className="mt-5 flex flex-wrap items-end gap-4">
          <div className="flex items-center gap-2">
            <span className="font-heading text-3xl md:text-4xl font-bold tracking-[0.35em] text-primary-950 tabular-nums">
              {loading ? '••••••' : hidden ? '••••••' : code}
            </span>
            <button
              onClick={() => setHidden((v) => !v)}
              className="w-8 h-8 flex items-center justify-center rounded-full text-primary-700 hover:bg-primary-100 cursor-pointer"
              aria-label={hidden ? 'Show code' : 'Hide code'}
            >
              <i className={hidden ? 'ri-eye-line' : 'ri-eye-off-line'}></i>
            </button>
          </div>
          <button
            onClick={() => void copy()}
            disabled={loading || hidden}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-600 text-white text-xs font-semibold hover:bg-primary-700 transition-colors whitespace-nowrap disabled:opacity-50 cursor-pointer"
          >
            <i className={copied ? 'ri-check-line' : 'ri-file-copy-line'}></i>
            {copied ? 'Copied' : 'Copy code'}
          </button>
          <span className="text-xs text-primary-900/60">
            <i className="ri-calendar-line mr-1"></i>
            {date || '—'}
          </span>
        </div>
      )}
    </section>
  );
}