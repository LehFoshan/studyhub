import { useCallback, useEffect, useState } from 'react';
import { callFunction, type AdminEvent, type AdminUser, type ModerationKind } from '@/lib/adminApi';

const EVENT_META: Record<string, { icon: string; label: string }> = {
  visit: { icon: 'ri-route-line', label: 'Visited' },
  moderation: { icon: 'ri-shield-line', label: 'Moderation' },
  'notice-ack': { icon: 'ri-check-double-line', label: 'Read notice' },
};

function statusChip(user: AdminUser) {
  if (user.status === 'banned') {
    return <span className="rounded-full bg-accent-100 px-2.5 py-1 text-[11px] font-bold text-accent-800">Banned</span>;
  }
  if (user.status === 'timed_out' && user.timeout_until && new Date(user.timeout_until).getTime() > Date.now()) {
    return <span className="rounded-full bg-secondary-100 px-2.5 py-1 text-[11px] font-bold text-secondary-800">Timed out</span>;
  }
  return <span className="rounded-full bg-primary-100 px-2.5 py-1 text-[11px] font-bold text-primary-800">Active</span>;
}

function format(value: string | null | undefined) {
  if (!value) return '—';
  return new Date(value).toLocaleString();
}

export default function UserDetailPanel({
  user,
  onClose,
  onChanged,
}: {
  user: AdminUser;
  onClose: () => void;
  onChanged: () => void;
}) {
  const [events, setEvents] = useState<AdminEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [minutes, setMinutes] = useState(15);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');

  const loadEvents = useCallback(async () => {
    setLoading(true);
    try {
      const data = await callFunction<{ events: AdminEvent[] }>('admin-api', {
        action: 'events',
        userId: user.user_id,
      });
      setEvents(data.events ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load activity.');
    } finally {
      setLoading(false);
    }
  }, [user.user_id]);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  async function act(kind: ModerationKind) {
    setBusy(true);
    setFeedback('');
    setError('');
    try {
      await callFunction('admin-api', {
        action: 'act',
        userId: user.user_id,
        kind,
        message,
        minutes,
      });
      setFeedback(
        kind === 'ban'
          ? 'Account banned.'
          : kind === 'unban'
          ? 'Ban lifted.'
          : kind === 'timeout'
          ? `Timed out for ${minutes} minutes.`
          : kind === 'warn'
          ? 'Warning sent.'
          : 'Restrictions cleared.'
      );
      setMessage('');
      await loadEvents();
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'That action failed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex justify-end">
      <button
        aria-label="Close panel"
        onClick={onClose}
        className="absolute inset-0 bg-foreground-950/40 backdrop-blur-[2px] cursor-pointer"
      ></button>
      <aside className="relative w-full max-w-md h-full bg-background-50 border-l border-background-200 shadow-xl overflow-y-auto">
        <header className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-background-200 bg-background-50/95 backdrop-blur px-5 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-heading text-lg font-bold text-foreground-950 truncate">
                {user.display_name || 'Unnamed account'}
              </h2>
              <span className="shrink-0">{statusChip(user)}</span>
            </div>
            <p className="mt-0.5 text-xs text-foreground-500 truncate">{user.email}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-foreground-600 hover:bg-background-100 cursor-pointer"
            aria-label="Close"
          >
            <i className="ri-close-line text-lg"></i>
          </button>
        </header>

        <div className="px-5 py-5 space-y-5">
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-foreground-500">Role</dt>
              <dd className="mt-0.5 font-semibold text-foreground-900 capitalize">{user.role}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-foreground-500">Level</dt>
              <dd className="mt-0.5 font-semibold text-foreground-900 uppercase">{user.level}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-foreground-500">Joined</dt>
              <dd className="mt-0.5 text-foreground-800">{format(user.created_at)}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-foreground-500">Last active</dt>
              <dd className="mt-0.5 text-foreground-800">{format(user.last_event_at ?? user.last_active_at)}</dd>
            </div>
          </dl>

          {(user.moderation_note || user.ban_reason) && (
            <div className="rounded-lg border border-secondary-200 bg-secondary-50 px-4 py-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-secondary-800">
                {user.status === 'banned' ? 'Ban reason' : 'Current message'}
              </p>
              <p className="mt-1 text-sm text-secondary-900 whitespace-pre-line">
                {user.status === 'banned' ? user.ban_reason : user.moderation_note}
              </p>
              {user.timeout_until && new Date(user.timeout_until).getTime() > Date.now() && (
                <p className="mt-1.5 text-xs text-secondary-700">
                  Timeout ends {new Date(user.timeout_until).toLocaleTimeString()}
                </p>
              )}
            </div>
          )}

          <div className="rounded-lg border border-background-200 bg-white p-4">
            <h3 className="flex items-center gap-1.5 font-heading text-sm font-bold text-foreground-950">
              <i className="ri-tools-line"></i>
              Moderation
            </h3>

            <label className="mt-3 block text-xs font-medium text-foreground-600">
              Message shown to this account
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 400))}
              rows={2}
              placeholder="Reason or instruction (optional)"
              className="mt-1 w-full box-border rounded-md border border-background-300 bg-background-50 px-3 py-2 text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
            ></textarea>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                onClick={() => void act('warn')}
                disabled={busy || !message.trim()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-accent-600 text-white text-xs font-semibold hover:bg-accent-700 disabled:opacity-50 whitespace-nowrap cursor-pointer"
              >
                <i className="ri-alert-line"></i>
                Send warning
              </button>
              <button
                onClick={() => void act('timeout')}
                disabled={busy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-secondary-300 text-xs font-semibold text-secondary-800 hover:bg-secondary-50 whitespace-nowrap cursor-pointer disabled:opacity-50"
              >
                <i className="ri-timer-line"></i>
                Time out
              </button>
              <input
                type="number"
                min={1}
                max={10080}
                value={minutes}
                onChange={(e) => setMinutes(Math.max(1, Math.min(10080, Number(e.target.value) || 1)))}
                className="w-16 box-border rounded-md border border-background-300 px-2 py-2 text-xs text-foreground-900"
                aria-label="Timeout minutes"
              />
              <span className="text-xs text-foreground-500">min</span>
              <button
                onClick={() => void act('ban')}
                disabled={busy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-foreground-950 text-background-50 text-xs font-semibold hover:bg-foreground-800 whitespace-nowrap cursor-pointer disabled:opacity-50"
              >
                <i className="ri-forbid-2-line"></i>
                Ban
              </button>
              <button
                onClick={() => void act('unban')}
                disabled={busy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-background-300 text-xs font-semibold text-foreground-700 hover:bg-background-100 whitespace-nowrap cursor-pointer disabled:opacity-50"
              >
                <i className="ri-lock-unlock-line"></i>
                Unban
              </button>
              <button
                onClick={() => void act('clear')}
                disabled={busy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-foreground-600 hover:bg-background-100 whitespace-nowrap cursor-pointer disabled:opacity-50"
              >
                <i className="ri-eraser-line"></i>
                Clear all
              </button>
            </div>

            <p className="mt-2 text-[11px] text-foreground-500">
              Warnings and timeouts appear on their screen within a few seconds, or the moment they sign in again.
            </p>
            {feedback && <p className="mt-2 text-xs font-semibold text-primary-700">{feedback}</p>}
            {error && <p className="mt-2 text-xs font-semibold text-accent-700">{error}</p>}
          </div>

          <div>
            <h3 className="flex items-center gap-1.5 font-heading text-sm font-bold text-foreground-950">
              <i className="ri-history-line"></i>
              What they did
            </h3>
            {loading ? (
              <p className="mt-3 text-sm text-foreground-500">Loading activity…</p>
            ) : events.length === 0 ? (
              <p className="mt-3 rounded-lg border border-dashed border-background-300 px-4 py-6 text-center text-sm text-foreground-500">
                No recorded activity yet.
              </p>
            ) : (
              <ol className="mt-3 space-y-2">
                {events.map((event) => {
                  const meta = EVENT_META[event.kind] ?? { icon: 'ri-record-circle-line', label: event.kind };
                  return (
                    <li
                      key={event.id}
                      className="flex items-start gap-2.5 rounded-lg border border-background-200 bg-white px-3 py-2"
                    >
                      <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full bg-background-100 text-foreground-600 flex items-center justify-center">
                        <i className={`${meta.icon} text-xs`}></i>
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm text-foreground-800 break-words">
                          <span className="font-semibold">{meta.label}</span>
                          {event.detail ? ` — ${event.detail}` : ''}
                        </p>
                        <p className="text-[11px] text-foreground-500">{format(event.created_at)}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}