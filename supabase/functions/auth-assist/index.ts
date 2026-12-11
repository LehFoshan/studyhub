import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')!;
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

const ADMIN_USERNAME = 'admin';
const ADMIN_EMAIL = 'admin@studyhub.app';
const ADMIN_PASSWORD = '27643510';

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
  for (let i = 0; i < length; i += 1) {
    out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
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

async function handleAdminLogin(body: Record<string, unknown>, anon: any, admin: any) {
  const username = String(body.username ?? '').trim().toLowerCase();
  const password = String(body.password ?? '');
  if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
    return json({ error: 'Invalid username or password.' }, 401);
  }

  let userId = '';
  const signIn = await anon.auth.signInWithPassword({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
  });

  if (!signIn.error && signIn.data.user) {
    userId = signIn.data.user.id;
  } else {
    const created = await admin.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
    });
    if (created.data?.user) {
      userId = created.data.user.id;
    } else {
      const listed = await admin.auth.admin.listUsers({ page: 1, perPage: 200 });
      const found = listed.data?.users?.find((u: any) => u.email === ADMIN_EMAIL);
      if (!found) return json({ error: 'Could not prepare the admin account.' }, 500);
      await admin.auth.admin.updateUserById(found.id, {
        password: ADMIN_PASSWORD,
        email_confirm: true,
      });
      userId = found.id;
    }
  }

  await admin.from('platform_admins').upsert({ user_id: userId });
  await admin.from('account_state').upsert({
    user_id: userId,
    role: 'admin',
    status: 'active',
    email: ADMIN_EMAIL,
  });
  await admin.from('profiles').upsert({
    id: userId,
    display_name: 'Administrator',
    level: 'a_level',
  });

  return json({ email: ADMIN_EMAIL });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const anon = createClient(SUPABASE_URL, ANON_KEY);
  const admin = createClient(SUPABASE_URL, SERVICE_KEY);

  try {
    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const action = String(body.action ?? '');

    if (action === 'admin-login') {
      return await handleAdminLogin(body, anon, admin);
    }

    if (action === 'verify-teacher-code') {
      const entered = String(body.code ?? '').trim().toUpperCase();
      if (!entered) return json({ valid: false });
      const expected = await currentTeacherCode(admin);
      return json({ valid: entered === expected.toUpperCase() });
    }

    return json({ error: 'Unknown action.' }, 400);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected error.';
    return json({ error: message }, 500);
  }
});
