import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import {
  acknowledgeNotice,
  formatRemaining,
  isTimedOut,
  timeoutRemainingMs,
} from '@/lib/account';

export default function AccountGuard({ children }: { children: React.ReactNode }) {
  const { user, account, accountLoaded, refreshAccount, signOut } = useAuth();
  const [remaining, setRemaining] = useState(0);
  const [acking, setAcking] = useState(false);

  const timedOut = isTimedOut(account);

  useEffect(() => {
    if (!timedOut || !account) {
      setRemaining(0);
      return;
    }
    const tick = () => {
      const ms = timeoutRemainingMs(account);
      setRemaining(ms);
      if (ms <= 0) void refreshAccount();
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [timedOut, account, refreshAccount]);

  if (!user || !accountLoaded || !account) {
    return <>{children}</>;
  }

  if (account.status === 'banned') {
    return (
      <div className="min-h-screen bg-foreground-950 text-background-50 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md text-center">
          <span className="mx-auto w-16 h-16 rounded-full bg-accent-500/20 text-accent-400 flex items-center justify-center">
            <i className="ri-forbid-2-line text-3xl"></i>
          </span>
          <h1 className="mt-6 font-heading text-2xl font-bold">This account is banned</h1>
          <p className="mt-3 text-sm text-background-300 leading-relaxed">
            {account.ban_reason || 'You can no longer use StudyHub with this account.'}
          </p>
          <p className="mt-2 text-xs text-background-400">
            If you think this is a mistake, speak to your teacher or the site administrator.
          </p>
          <button
            onClick={() => void signOut()}
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-background-50 text-foreground-950 text-sm font-semibold hover:bg-background-200 transition-colors whitespace-nowrap cursor-pointer"
          >
            <i className="ri-logout-box-line"></i>
            Sign out
          </button>
        </div>
      </div>
    );
  }

  if (timedOut) {
    const noticeKey = `studyhub-timeout-${account.user_id}-${account.moderation_at ?? ''}`;
    return (
      <div className="min-h-screen bg-background-50 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md text-center rounded-2xl border border-background-200 bg-white p-8 shadow-sm">
          <span className="mx-auto w-16 h-16 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center">
            <i className="ri-timer-line text-3xl"></i>
          </span>
          <h1 className="mt-6 font-heading text-2xl font-bold text-foreground-950">
            You&apos;re timed out
          </h1>
          <p className="mt-3 text-sm text-foreground-600 leading-relaxed">
            {account.moderation_note || 'Your account is paused for a short while.'}
          </p>
          <p className="mt-6 font-heading text-3xl font-bold text-accent-700 tabular-nums">
            {formatRemaining(remaining)}
          </p>
          <p className="mt-1 text-xs text-foreground-500">Left until you can study again</p>
          <button
            onClick={() => {
              localStorage.setItem(noticeKey, '1');
              void refreshAccount();
            }}
            className="mt-8 px-6 py-3 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap cursor-pointer"
          >
            Check again
          </button>
        </div>
      </div>
    );
  }

  const noticeKey = `studyhub-notice-${account.user_id}-${account.moderation_at ?? ''}`;
  const showNotice =
    !!account.moderation_note &&
    !!account.moderation_at &&
    localStorage.getItem(noticeKey) !== '1';

  async function handleAcknowledge() {
    if (!account) return;
    setAcking(true);
    try {
      localStorage.setItem(noticeKey, '1');
      await acknowledgeNotice(account.user_id);
      await refreshAccount();
    } finally {
      setAcking(false);
    }
  }

  return (
    <>
      {children}
      {showNotice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-foreground-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-background-200 bg-background-50 p-7 shadow-xl">
            <div className="flex items-start gap-3">
              <span className="w-11 h-11 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center shrink-0">
                <i className="ri-alert-line text-xl"></i>
              </span>
              <div>
                <h2 className="font-heading text-lg font-bold text-foreground-950">
                  Message from your administrator
                </h2>
                <p className="mt-1 text-xs text-foreground-500">
                  {account.moderation_at
                    ? new Date(account.moderation_at).toLocaleString()
                    : 'Just now'}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-foreground-700 leading-relaxed whitespace-pre-line">
              {account.moderation_note}
            </p>
            <button
              onClick={() => void handleAcknowledge()}
              disabled={acking}
              className="mt-6 w-full py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap disabled:opacity-60 cursor-pointer"
            >
              {acking ? 'Saving...' : 'I understand'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}