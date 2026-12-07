import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';

export default function Auth() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<'signin' | 'signup'>(
    searchParams.get('mode') === 'signup' ? 'signup' : 'signin'
  );
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'signup') {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { display_name: displayName } },
        });
        if (signUpError) throw signUpError;

        if (data.user) {
          await supabase.from('profiles').insert({
            id: data.user.id,
            display_name: displayName,
            level: 'igcse',
          });
        }
        if (data.session) {
          navigate('/dashboard');
        } else {
          setError('Please check your email to confirm your account, then sign in.');
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        navigate('/dashboard');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Brand panel */}
      <div className="hidden lg:flex relative flex-col justify-between p-12 bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-700 overflow-hidden">
        <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-background-50/10 blur-3xl"></div>
        <div className="absolute bottom-0 -left-20 w-96 h-96 rounded-full bg-accent-400/20 blur-3xl"></div>
        <div className="absolute top-1/3 left-1/2 w-40 h-40 rounded-2xl bg-background-50/5 rotate-12"></div>

        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-lg bg-white/20 text-white flex items-center justify-center font-heading font-bold text-lg">
              S
            </span>
            <span className="font-heading font-bold text-lg text-white">StudyHub</span>
          </Link>
        </div>

        <div className="relative z-10">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white leading-tight">
            Your personal study plan for IGCSE & A Level.
          </h2>
          <p className="mt-4 text-white/80 max-w-md">
            Pick your level, choose your subjects, and let a diagnostic exam build the study plan that gets you to your goals.
          </p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center px-4 md:px-6 py-12 bg-background-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <span className="w-9 h-9 rounded-lg bg-primary-500 text-white flex items-center justify-center font-heading font-bold text-lg">
              S
            </span>
            <span className="font-heading font-bold text-lg text-foreground-950">StudyHub</span>
          </div>

          <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950">
            {mode === 'signin' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="mt-2 text-foreground-600">
            {mode === 'signin'
              ? 'Sign in to continue your study plan.'
              : 'Start your IGCSE or A Level journey in seconds.'}
          </p>

          <div className="mt-6 flex rounded-full bg-background-100 p-1">
            <button
              onClick={() => setMode('signin')}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                mode === 'signin' ? 'bg-white text-foreground-950' : 'text-foreground-500'
              }`}
            >
              Sign in
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                mode === 'signup' ? 'bg-white text-foreground-950' : 'text-foreground-500'
              }`}
            >
              Sign up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-foreground-700 mb-1.5">
                  Full name
                </label>
                <input
                  type="text"
                  name="display_name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-md border border-background-300 bg-white text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-md border border-background-300 bg-white text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="At least 6 characters"
                className="w-full px-4 py-3 rounded-md border border-background-300 bg-white text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            </div>

            {error && (
              <div className="rounded-md bg-accent-100 border border-accent-300 text-accent-900 text-sm px-4 py-3">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-md bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap disabled:opacity-60"
            >
              {loading
                ? 'Please wait...'
                : mode === 'signin'
                ? 'Sign in'
                : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-foreground-500">
            <Link to="/" className="text-foreground-600 hover:text-foreground-900">
              ← Back to home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}