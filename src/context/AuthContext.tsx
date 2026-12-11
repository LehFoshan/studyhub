import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import {
  emptyAccount,
  fetchAccountState,
  fetchIsAdmin,
  type AccountState,
} from '@/lib/account';
import { ensureTeacherClass } from '@/lib/classroom';

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  account: AccountState | null;
  accountLoaded: boolean;
  isAdmin: boolean;
  isTeacher: boolean;
  refreshAccount: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  account: null,
  accountLoaded: false,
  isAdmin: false,
  isTeacher: false,
  refreshAccount: async () => {},
  signOut: async () => {},
});

const PROFILE_POLL_MS = 7000;

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [account, setAccount] = useState<AccountState | null>(null);
  const [accountLoaded, setAccountLoaded] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const loadAccount = useCallback(async (nextUser: User | null) => {
    if (!nextUser) {
      setAccount(null);
      setIsAdmin(false);
      setAccountLoaded(true);
      return;
    }

    try {
      const state = await fetchAccountState(nextUser.id, nextUser.email);

      if (!state.created_at) {
        // First time this account is seen: create its state row from signup data.
        const rawRole = (nextUser.user_metadata?.role as string | undefined) ?? 'student';
        const role = ['student', 'teacher', 'admin'].includes(rawRole) ? rawRole : 'student';
        const displayName =
          (nextUser.user_metadata?.display_name as string | undefined) ??
          (nextUser.email ?? '').split('@')[0];

        await supabase.from('account_state').upsert(
          {
            user_id: nextUser.id,
            role,
            status: 'active',
            email: nextUser.email ?? null,
            signup_code_used: role === 'teacher',
          },
          { onConflict: 'user_id' }
        );
        await supabase.from('profiles').upsert(
          { id: nextUser.id, display_name: displayName, level: 'igcse' },
          { onConflict: 'id', ignoreDuplicates: true }
        );
        await ensureTeacherClass(nextUser.id, displayName, role);

        const created = await fetchAccountState(nextUser.id, nextUser.email);
        setAccount(created);
        setIsAdmin(await fetchIsAdmin(nextUser.id));
      } else {
        setAccount(state);
        setIsAdmin(await fetchIsAdmin(nextUser.id));
      }
    } catch {
      setAccount((prev) => prev ?? emptyAccount(nextUser.id, nextUser.email));
    } finally {
      setAccountLoaded(true);
    }
  }, []);

  const refreshAccount = useCallback(async () => {
    await loadAccount(user);
  }, [loadAccount, user]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    setAccount(null);
    setIsAdmin(false);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const nextUser = data.session?.user ?? null;
      setUser(nextUser);
      setLoading(false);
      void loadAccount(nextUser);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      // Keep this synchronous: no Supabase calls inside the callback.
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [loadAccount]);

  useEffect(() => {
    if (!user) {
      setAccountLoaded(true);
      return;
    }
    void loadAccount(user);

    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') void loadAccount(user);
    }, PROFILE_POLL_MS);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, loadAccount]);

  const value: AuthContextValue = {
    user,
    loading,
    account,
    accountLoaded,
    isAdmin,
    isTeacher: account?.role === 'teacher',
    refreshAccount,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}