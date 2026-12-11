import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '@/i18n';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';

export type AppLanguage = {
  code: string;
  label: string;
  native: string;
  dir: 'ltr' | 'rtl';
};

// Navigation and interface languages. Subject content is intentionally not
// translated: the English subject stays English and the Chinese subject stays
// Chinese, while every other subject keeps English because exams are in English.
export const APP_LANGUAGES: AppLanguage[] = [
  { code: 'en', label: 'English', native: 'English', dir: 'ltr' },
  { code: 'zh', label: 'Chinese', native: '中文', dir: 'ltr' },
  { code: 'es', label: 'Spanish', native: 'Español', dir: 'ltr' },
  { code: 'fr', label: 'French', native: 'Français', dir: 'ltr' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', native: 'العربية', dir: 'rtl' },
];

const STORAGE_KEY = 'studyhub.language';

type LanguageContextValue = {
  language: string;
  setLanguage: (code: string) => Promise<boolean>;
  saving: boolean;
  saveError: string;
};

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: async () => false,
  saving: false,
  saveError: '',
});

function readStoredLanguage(): string {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && APP_LANGUAGES.some((l) => l.code === stored)) return stored;
  } catch {
    // ignore storage access failures
  }
  return 'en';
}

function applyLanguage(code: string) {
  const entry = APP_LANGUAGES.find((l) => l.code === code) ?? APP_LANGUAGES[0];
  void i18n.changeLanguage(entry.code);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = entry.code;
    document.documentElement.dir = entry.dir;
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const { i18n: i18nInstance } = useTranslation();
  const [language, setLanguageState] = useState<string>(() => readStoredLanguage());
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  // Apply the current language whenever it changes.
  useEffect(() => {
    applyLanguage(language);
  }, [language]);

  // Load the language saved on the account once the user is known.
  useEffect(() => {
    if (!user) return;
    let active = true;

    async function loadLanguage() {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('language')
          .eq('id', user!.id)
          .maybeSingle();
        if (error) throw error;
        const saved = (data?.language as string | null) ?? null;
        if (active && saved && APP_LANGUAGES.some((l) => l.code === saved)) {
          setLanguageState(saved);
        }
      } catch {
        // keep the locally stored language if the profile is unavailable
      }
    }

    void loadLanguage();
    return () => {
      active = false;
    };
  }, [user]);

  const setLanguage = useCallback(
    async (code: string) => {
      const entry = APP_LANGUAGES.find((l) => l.code === code);
      if (!entry) return false;
      setSaveError('');
      setLanguageState(entry.code);
      setSaving(true);
      try {
        localStorage.setItem(STORAGE_KEY, entry.code);
        if (user) {
          const { error } = await supabase
            .from('profiles')
            .update({ language: entry.code })
            .eq('id', user.id);
          if (error) throw error;
        }
        return true;
      } catch (err) {
        setSaveError(err instanceof Error ? err.message : 'Could not save your language.');
        return false;
      } finally {
        setSaving(false);
      }
    },
    [user]
  );

  // Keep the language in sync if i18n is changed from elsewhere.
  useEffect(() => {
    const handler = (next: string) => {
      if (next !== language && APP_LANGUAGES.some((l) => l.code === next)) {
        setLanguageState(next);
      }
    };
    i18nInstance.on('languageChanged', handler);
    return () => {
      i18nInstance.off('languageChanged', handler);
    };
  }, [i18nInstance, language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, saving, saveError }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function getLanguageNative(code: string): string {
  return APP_LANGUAGES.find((l) => l.code === code)?.native ?? code;
}