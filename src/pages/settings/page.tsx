import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useAuth } from '@/context/AuthContext';
import { APP_LANGUAGES, useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';

type Profile = {
  id: string;
  display_name: string | null;
  created_at: string | null;
};

export default function SettingsPage() {
  const { user, loading: authLoading, account } = useAuth();
  const { t } = useTranslation();
  const { language, setLanguage, saving, saveError } = useLanguage();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/auth');
      return;
    }
    let active = true;

    async function loadProfile() {
      setLoading(true);
      setError('');
      try {
        const { data, error: profileError } = await supabase
          .from('profiles')
          .select('id, display_name, created_at')
          .eq('id', user!.id)
          .maybeSingle();
        if (profileError) throw profileError;
        if (active) setProfile((data as Profile | null) ?? null);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : 'Could not load your settings.');
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadProfile();
    return () => {
      active = false;
    };
  }, [user, authLoading, navigate]);

  const roleLabel =
    account?.role === 'admin'
      ? t('settings.roleAdmin')
      : account?.role === 'teacher'
        ? t('settings.roleTeacher')
        : t('settings.roleStudent');

  const memberSince = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '—';

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1 text-sm font-medium text-foreground-600 hover:text-primary-700"
        >
          <i className="ri-arrow-left-line"></i>
          {t('settings.back')}
        </Link>

        <header className="mt-5">
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950">
            {t('settings.title')}
          </h1>
          <p className="mt-2 text-foreground-600">{t('settings.subtitle')}</p>
        </header>

        {error && (
          <div className="mt-6 rounded-md bg-accent-100 border border-accent-300 text-accent-900 text-sm px-4 py-3">
            {error || t('settings.loadError')}
          </div>
        )}

        {/* Language */}
        <section className="mt-8 rounded-xl border border-background-200 bg-white p-6">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center shrink-0">
              <i className="ri-translate-2 text-lg"></i>
            </span>
            <div>
              <h2 className="font-heading font-semibold text-lg text-foreground-950">
                {t('settings.languageTitle')}
              </h2>
              <p className="mt-1 text-sm text-foreground-600">{t('settings.languageDesc')}</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {APP_LANGUAGES.map((entry) => {
              const active = language === entry.code;
              return (
                <button
                  key={entry.code}
                  onClick={async () => {
                    setJustSaved(false);
                    const ok = await setLanguage(entry.code);
                    setJustSaved(ok);
                  }}
                  disabled={saving}
                  aria-pressed={active}
                  className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors ${
                    active
                      ? 'border-primary-400 bg-primary-50'
                      : 'border-background-200 bg-background-50 hover:border-primary-300'
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground-900 truncate">
                      {entry.native}
                    </span>
                    <span className="block text-xs text-foreground-500 truncate">
                      {entry.label}
                    </span>
                  </span>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-primary-500 text-white'
                        : 'border border-background-300 text-transparent'
                    }`}
                  >
                    <i className="ri-check-line text-sm"></i>
                  </span>
                </button>
              );
            })}
          </div>

          {saving && (
            <p className="mt-3 text-xs text-foreground-500 inline-flex items-center gap-1.5">
              <i className="ri-loader-4-line animate-spin"></i>
              …
            </p>
          )}
          {!saving && saveError && (
            <p className="mt-3 text-xs text-accent-800">{saveError || t('settings.saveError')}</p>
          )}
          {!saving && !saveError && justSaved && (
            <p className="mt-3 text-xs text-primary-700 inline-flex items-center gap-1.5">
              <i className="ri-checkbox-circle-line"></i>
              {t('settings.savedNote')}
            </p>
          )}

          <div className="mt-4 rounded-lg bg-background-100 px-4 py-3 text-xs leading-relaxed text-foreground-600">
            <i className="ri-information-line mr-1.5 text-foreground-500"></i>
            {t('settings.languageNote')}
          </div>
        </section>

        {/* Account info */}
        <section className="mt-6 rounded-xl border border-background-200 bg-white p-6">
          <h2 className="font-heading font-semibold text-lg text-foreground-950">
            {t('settings.accountTitle')}
          </h2>

          {loading ? (
            <div className="mt-4 space-y-3">
              <div className="h-4 w-1/2 rounded bg-background-100 animate-pulse"></div>
              <div className="h-4 w-2/3 rounded bg-background-100 animate-pulse"></div>
              <div className="h-4 w-1/3 rounded bg-background-100 animate-pulse"></div>
            </div>
          ) : (
            <dl className="mt-4 divide-y divide-background-100">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-sm text-foreground-500">{t('settings.displayName')}</dt>
                <dd className="text-sm font-medium text-foreground-900 text-right truncate">
                  {profile?.display_name || '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-sm text-foreground-500">{t('settings.email')}</dt>
                <dd className="text-sm font-medium text-foreground-900 text-right truncate">
                  {user?.email || '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-sm text-foreground-500">{t('settings.role')}</dt>
                <dd className="text-sm font-medium text-foreground-900">{roleLabel}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-sm text-foreground-500">{t('settings.memberSince')}</dt>
                <dd className="text-sm font-medium text-foreground-900">{memberSince}</dd>
              </div>
            </dl>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}