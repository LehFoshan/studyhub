import { supabase } from '@/lib/supabase';

type FunctionName = 'auth-assist' | 'admin-api';

/**
 * Calls a server function and surfaces the real server message instead of a
 * generic failure, so the UI can show what actually went wrong.
 */
export async function callFunction<T>(name: FunctionName, body: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.functions.invoke(name, { body });

  if (error) {
    let message = 'The server could not complete that request.';
    const context = (error as unknown as { context?: Response }).context;
    if (context) {
      try {
        const parsed = await context.json();
        if (parsed?.error) message = String(parsed.error);
      } catch {
        // keep the fallback message
      }
    }
    throw new Error(message);
  }

  const payload = data as { error?: string } | null;
  if (payload?.error) throw new Error(payload.error);
  return data as T;
}

export type AdminUser = {
  user_id: string;
  email: string;
  display_name: string;
  level: string;
  role: string;
  status: string;
  timeout_until: string | null;
  moderation_note: string | null;
  moderation_at: string | null;
  ban_reason: string | null;
  last_active_at: string | null;
  created_at: string | null;
  last_event_at: string | null;
};

export type AdminEvent = {
  id: number;
  kind: string;
  detail: string | null;
  created_at: string;
};

export type ModerationKind = 'ban' | 'unban' | 'timeout' | 'warn' | 'clear' | 'role';