import { supabase } from '@/lib/supabase';

export type AccountRole = 'student' | 'teacher' | 'admin';
export type AccountStatus = 'active' | 'timed_out' | 'banned';

export type AccountState = {
  user_id: string;
  role: AccountRole;
  status: AccountStatus;
  timeout_until: string | null;
  moderation_note: string | null;
  moderation_at: string | null;
  ban_reason: string | null;
  signup_code_used: boolean;
  last_active_at: string | null;
  email: string | null;
  created_at: string | null;
};

export function emptyAccount(userId: string, email?: string | null): AccountState {
  return {
    user_id: userId,
    role: 'student',
    status: 'active',
    timeout_until: null,
    moderation_note: null,
    moderation_at: null,
    ban_reason: null,
    signup_code_used: false,
    last_active_at: null,
    email: email ?? null,
    created_at: null,
  };
}

export function isTimedOut(account: AccountState | null): boolean {
  if (!account) return false;
  if (account.status !== 'timed_out' || !account.timeout_until) return false;
  return new Date(account.timeout_until).getTime() > Date.now();
}

export function timeoutRemainingMs(account: AccountState | null): number {
  if (!account?.timeout_until) return 0;
  return Math.max(0, new Date(account.timeout_until).getTime() - Date.now());
}

export function formatRemaining(ms: number): string {
  const total = Math.ceil(ms / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  if (hours > 0) {
    return `${hours}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
  }
  return `${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
}

export async function fetchAccountState(
  userId: string,
  email?: string | null
): Promise<AccountState> {
  const { data, error } = await supabase
    .from('account_state')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  return (data as AccountState | null) ?? emptyAccount(userId, email);
}

export async function fetchIsAdmin(userId: string): Promise<boolean> {
  const { data } = await supabase
    .from('platform_admins')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle();
  return !!data;
}

export async function logAccountEvent(userId: string, kind: string, detail?: string) {
  try {
    await supabase.from('account_events').insert({ user_id: userId, kind, detail: detail ?? null });
  } catch {
    // activity logging must never break the page
  }
}

export async function touchActivity(userId: string) {
  try {
    await supabase
      .from('account_state')
      .update({ last_active_at: new Date().toISOString() })
      .eq('user_id', userId);
  } catch {
    // ignore
  }
}

export async function acknowledgeNotice(userId: string) {
  await supabase
    .from('account_state')
    .update({ moderation_note: null, moderation_at: null })
    .eq('user_id', userId);
  await logAccountEvent(userId, 'notice-ack', 'Read the administrator message');
}