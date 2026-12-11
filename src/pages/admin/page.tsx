import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useAuth } from '@/context/AuthContext';
import { callFunction, type AdminUser } from '@/lib/adminApi';
import TeacherCodeCard from './components/TeacherCodeCard';
import UserDetailPanel from './components/UserDetailPanel';

type Filter = 'all' | 'student' | 'teacher' | 'banned';

function pillClass(active: boolean) {
  return `px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
    active ? 'bg-primary-500 text-white' : 'text-foreground-600 hover:bg-background-100'
  }`;
}

function statusBadge(user: AdminUser) {
  if (user.status === 'banned') {
    return <span className="rounded-full bg-accent-100 px-2 py-0.5 text-[10px] font-bold text-accent-800">Banned</span>;
  }
  if (user.status === 'timed_out' && user.timeout_until && new Date(user.timeout_until).getTime() > Date.now()) {
    return <span className="rounded-full bg-secondary-100 px-2 py-0.5 text-[10px] font-bold text-secondary-800">Timed out</span>;
  }
  return <span className="rounded-full bg-primary-100 px-2 py-0.5 text-[10px] font-bold text-primary-800">Active</span>;
}

export default function AdminPage() {
  const { user, accountLoaded, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<AdminUser | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await callFunction<{ users: AdminUser[] }>('admin-api', { action: 'users' });
      setUsers(data.users ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load accounts.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!accountLoaded) return;
    if (!user) {
      navigate('/auth');
      return;
    }
    if (!isAdmin) {
      setLoading(false);
      return;
    }
    void loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountLoaded, user, isAdmin]);

  const stats = useMemo(() => {
    return {
      total: users.length,
      students: users.filter((u) => u.role === 'student').length,
      teachers: users.filter((u) => u.role === 'teacher').length,
      banned: users.filter((u) => u.status === 'banned').length,
    };
  }, [users]);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return users.filter((u) => {
      if (filter === 'banned' && u.status !== 'banned') return false;
      if ((filter === 'student' || filter === 'teacher') && u.role !== filter) return false;
      if (!term) return true;
      return (
        (u.display_name ?? '').toLowerCase().includes(term) ||
        (u.email ?? '').toLowerCase().includes(term)
      );
    });
  }, [users, search, filter]);

  if (accountLoaded && user && !isAdmin) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 md:px-6 py-16 text-center">
          <span className="mx-auto w-16 h-16 rounded-full bg-background-200 text-foreground-600 flex items-center justify-center">
            <i className="ri-lock-line text-2xl"></i>
          </span>
          <h1 className="mt-4 font-heading text-2xl font-bold text-foreground-950">
            Admins only
          </h1>
          <p className="mt-2 text-sm text-foreground-600">
            This console is reserved for the site administrator.
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground-950 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-background-50">
              <i className="ri-shield-user-line"></i>
              Administrator
            </span>
            <h1 className="mt-2 font-heading text-2xl md:text-3xl font-bold text-foreground-950">
              Account console
            </h1>
            <p className="mt-1 text-sm text-foreground-600">
              Everyone on StudyHub, what they have been doing, and account controls.
            </p>
          </div>
          <button
            onClick={() => void loadUsers()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap cursor-pointer"
          >
            <i className={`ri-refresh-line ${loading ? 'animate-spin' : ''}`}></i>
            Refresh
          </button>
        </div>

        <div className="mt-6">
          <TeacherCodeCard />
        </div>

        <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Accounts', value: stats.total, icon: 'ri-group-line' },
            { label: 'Students', value: stats.students, icon: 'ri-graduation-cap-line' },
            { label: 'Teachers', value: stats.teachers, icon: 'ri-user-star-line' },
            { label: 'Banned', value: stats.banned, icon: 'ri-forbid-2-line' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-background-200 bg-white p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-foreground-500">
                <i className={item.icon}></i>
                {item.label}
              </div>
              <p className="mt-1 font-heading text-2xl font-bold text-foreground-950">{item.value}</p>
            </div>
          ))}
        </div>

        <section className="mt-6 rounded-xl border border-background-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-background-200 px-4 md:px-5 py-3">
            <div className="relative w-full sm:w-72">
              <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-foreground-400 text-sm"></i>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name or email"
                className="w-full box-border pl-9 pr-3 py-2 rounded-full border border-background-300 bg-background-50 text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1 rounded-full bg-background-100 p-1">
              {([
                ['all', 'All'],
                ['student', 'Students'],
                ['teacher', 'Teachers'],
                ['banned', 'Banned'],
              ] as [Filter, string][]).map(([key, label]) => (
                <button key={key} onClick={() => setFilter(key)} className={pillClass(filter === key)}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="m-4 rounded-lg border border-accent-300 bg-accent-50 px-4 py-3 text-sm text-accent-900">
              {error}{' '}
              <button onClick={() => void loadUsers()} className="font-semibold underline cursor-pointer">
                Try again
              </button>
            </div>
          )}

          {loading ? (
            <div className="p-8 text-center text-sm text-foreground-500">Loading accounts…</div>
          ) : visible.length === 0 ? (
            <div className="p-10 text-center text-sm text-foreground-500">No accounts match that view.</div>
          ) : (
            <ul className="divide-y divide-background-200">
              {visible.map((u) => (
                <li key={u.user_id}>
                  <button
                    onClick={() => setSelected(u)}
                    className="w-full text-left flex items-center gap-3 px-4 md:px-5 py-3 hover:bg-background-50 transition-colors cursor-pointer"
                  >
                    <span className="w-9 h-9 shrink-0 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center text-sm font-bold">
                      {(u.display_name || u.email || '?')[0]?.toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-foreground-950 truncate">
                          {u.display_name || 'Unnamed account'}
                        </span>
                        {statusBadge(u)}
                        {u.role !== 'student' && (
                          <span className="rounded-full bg-background-200 px-2 py-0.5 text-[10px] font-bold text-foreground-700 capitalize">
                            {u.role}
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block text-xs text-foreground-500 truncate">{u.email}</span>
                    </span>
                    <span className="hidden sm:block text-right text-xs text-foreground-500 whitespace-nowrap">
                      {u.last_event_at
                        ? new Date(u.last_event_at).toLocaleDateString()
                        : 'No activity'}
                    </span>
                    <i className="ri-arrow-right-s-line text-foreground-400"></i>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="mt-4 text-xs text-foreground-500">
          Open any account to see its activity trail, send a warning, apply a timeout or ban it. Only this console can ban.
        </p>
      </main>
      <Footer />

      {selected && (
        <UserDetailPanel
          user={selected}
          onClose={() => setSelected(null)}
          onChanged={() => void loadUsers()}
        />
      )}
    </div>
  );
}