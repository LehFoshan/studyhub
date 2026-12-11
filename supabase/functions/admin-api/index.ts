import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')!;
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function randomCode(length = 6) {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < length; i += 1) out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  return out;
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

async function currentTeacherCode(admin: any) {
  const day = todayIso();
  const existing = await admin
    .from('teacher_codes')
    .select('code')
    .eq('code_date', day)
    .maybeSingle();
  if (existing.data?.code) return existing.data.code as string;

  const generated = randomCode();
  await admin.from('teacher_codes').insert({ code_date: day, code: generated });
  const again = await admin
    .from('teacher_codes')
    .select('code')
    .eq('code_date', day)
    .maybeSingle();
  return (again.data?.code as string) ?? generated;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const anon = createClient(SUPABASE_URL, ANON_KEY);
  const admin = createClient(SUPABASE_URL, SERVICE_KEY);

  try {
    const token = (req.headers.get('Authorization') ?? '').replace('Bearer ', '').trim();
    // Auth identity is only ever checked with the anon client.
    const auth = await anon.auth.getUser(token);
    const caller = auth.data?.user;
    if (!caller) return json({ error: 'You need to sign in.' }, 401);

    const adminRow = await admin
      .from('platform_admins')
      .select('user_id')
      .eq('user_id', caller.id)
      .maybeSingle();
    if (!adminRow.data) return json({ error: 'Admins only.' }, 403);

    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const action = String(body.action ?? '');

    if (action === 'get-teacher-code') {
      const code = await currentTeacherCode(admin);
      return json({ date: todayIso(), code });
    }

    if (action === 'users') {
      const [stateRes, profileRes, authRes] = await Promise.all([
        admin.from('account_state').select('*'),
        admin.from('profiles').select('id, display_name, level, created_at'),
        admin.auth.admin.listUsers({ page: 1, perPage: 1000 }),
      ]);

      const states = new Map<string, any>();
      (stateRes.data ?? []).forEach((s: any) => states.set(s.user_id, s));
      const profiles = new Map<string, any>();
      (profileRes.data ?? []).forEach((p: any) => profiles.set(p.id, p));

      const users = (authRes.data?.users ?? []).map((u: any) => {
        const state = states.get(u.id) ?? {};
        const profile = profiles.get(u.id) ?? {};
        return {
          user_id: u.id,
          email: state.email ?? u.email ?? '',
          display_name: profile.display_name ?? (u.email ?? '').split('@')[0],
          level: profile.level ?? 'igcse',
          role: state.role ?? 'student',
          status: state.status ?? 'active',
          timeout_until: state.timeout_until ?? null,
          moderation_note: state.moderation_note ?? null,
          moderation_at: state.moderation_at ?? null,
          ban_reason: state.ban_reason ?? null,
          last_active_at: state.last_active_at ?? null,
          created_at: state.created_at ?? u.created_at ?? null,
        };
      });

      const events = await admin
        .from('account_events')
        .select('user_id, created_at')
        .order('created_at', { ascending: false })
        .limit(2000);
      const lastEvent = new Map<string, string>();
      (events.data ?? []).forEach((e: any) => {
        if (!lastEvent.has(e.user_id)) lastEvent.set(e.user_id, e.created_at);
      });

      return json({
        date: todayIso(),
        users: users.map((u: any) => ({
          ...u,
          last_event_at: lastEvent.get(u.user_id) ?? null,
        })),
      });
    }

    if (action === 'events') {
      const userId = String(body.userId ?? '');
      if (!userId) return json({ error: 'Missing account.' }, 400);
      const [eventsRes, tasksRes] = await Promise.all([
        admin
          .from('account_events')
          .select('id, kind, detail, created_at')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(120),
        admin.from('account_state').select('*').eq('user_id', userId).maybeSingle(),
      ]);
      return json({ events: eventsRes.data ?? [], state: tasksRes.data ?? null });
    }

    if (action === 'act') {
      const userId = String(body.userId ?? '');
      const kind = String(body.kind ?? '');
      const message = String(body.message ?? '').slice(0, 400);
      const minutes = Number(body.minutes ?? 0);
      if (!userId) return json({ error: 'Missing account.' }, 400);
      if (userId === caller.id) {
        return json({ error: 'You cannot moderate your own account.' }, 400);
      }

      const now = new Date().toISOString();
      const patch: Record<string, unknown> = { user_id: userId, updated_at: now };

      if (kind === 'ban') {
        patch.status = 'banned';
        patch.ban_reason = message || 'You have been banned by the administrator.';
      } else if (kind === 'unban') {
        patch.status = 'active';
        patch.ban_reason = null;
        patch.timeout_until = null;
      } else if (kind === 'timeout') {
        if (!minutes || minutes < 1 || minutes > 10080) {
          return json({ error: 'Choose a timeout between 1 minute and 7 days.' }, 400);
        }
        patch.status = 'timed_out';
        patch.timeout_until = new Date(Date.now() + minutes * 60000).toISOString();
        patch.moderation_note = message || `You are timed out for ${minutes} minutes.`;
        patch.moderation_at = now;
      } else if (kind === 'warn') {
        patch.moderation_note = message || 'Please follow the classroom rules.';
        patch.moderation_at = now;
      } else if (kind === 'clear') {
        patch.moderation_note = null;
        patch.moderation_at = null;
        patch.timeout_until = null;
        patch.status = 'active';
        patch.ban_reason = null;
      } else if (kind === 'role') {
        const role = String(body.role ?? 'student');
        if (!['student', 'teacher', 'admin'].includes(role)) {
          return json({ error: 'Unknown role.' }, 400);
        }
        patch.role = role;
      } else {
        return json({ error: 'Unknown action.' }, 400);
      }

      const saved = await admin.from('account_state').upsert(patch);
      if (saved.error) return json({ error: saved.error.message }, 400);

      await admin.from('account_events').insert({
        user_id: userId,
        kind: 'moderation',
        detail: `${kind}${message ? `: ${message}` : ''}${minutes ? ` (${minutes} min)` : ''}`,
      });

      const fresh = await admin.from('account_state').select('*').eq('user_id', userId).maybeSingle();
      return json({ state: fresh.data ?? null });
    }

    return json({ error: 'Unknown action.' }, 400);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected error.';
    return json({ error: message }, 500);
  }
});
