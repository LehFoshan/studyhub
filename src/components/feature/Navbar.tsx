import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Learn', to: '/learn' },
  { label: 'Classroom', to: '/classroom' },
  { label: 'Calendar', to: '/calendar' },
  { label: 'Practice', to: '/practice' },
  { label: 'Flashcards', to: '/flashcards' },
  { label: 'Resources', to: '/resources' },
];

export default function Navbar() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleSignOut() {
    await supabase.auth.signOut();
    setMenuOpen(false);
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-50 bg-background-50/90 backdrop-blur-md border-b border-background-200">
      <nav className="flex items-center justify-between px-4 md:px-6 h-16">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="w-9 h-9 rounded-lg bg-primary-500 text-background-50 flex items-center justify-center font-heading font-bold text-lg">
            S
          </span>
          <span className="font-heading font-bold text-lg text-foreground-950 whitespace-nowrap">
            StudyHub
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const active =
              location.pathname === link.to ||
              (link.to !== '/' && location.pathname.startsWith(`${link.to}/`));
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-primary-100 text-primary-800'
                    : 'text-foreground-600 hover:text-foreground-900 hover:bg-background-100'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-background-300 hover:bg-background-100 transition-colors whitespace-nowrap"
              >
                <span className="w-6 h-6 rounded-full bg-accent-500 text-background-50 flex items-center justify-center text-xs font-bold">
                  {user.email?.[0]?.toUpperCase() ?? 'U'}
                </span>
                <span className="text-sm font-medium text-foreground-800 max-w-[120px] truncate">
                  {user.email}
                </span>
                <i className="ri-arrow-down-s-line text-foreground-500"></i>
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-lg border border-background-200 bg-background-50 py-1 shadow-sm">
                  <Link
                    to="/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-dashboard-line"></i>
                    Dashboard
                  </Link>
                  <Link
                    to="/classroom"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-team-line"></i>
                    Classroom
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-primary-800 hover:bg-primary-50"
                    >
                      <i className="ri-shield-user-line"></i>
                      Admin console
                    </Link>
                  )}
                  <Link
                    to="/calendar"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-calendar-2-line"></i>
                    Study calendar
                  </Link>
                  <Link
                    to="/plan"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-calendar-check-line"></i>
                    Study plan
                  </Link>
                  <Link
                    to="/papers"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-file-text-line"></i>
                    Past papers
                  </Link>
                  <Link
                    to="/subjects"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-book-2-line"></i>
                    Subjects
                  </Link>
                  <Link
                    to="/progress"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-line-chart-line"></i>
                    My progress
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100 text-left"
                  >
                    <i className="ri-logout-box-line"></i>
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/auth"
                className="px-4 py-2 rounded-full text-sm font-semibold text-foreground-700 hover:text-foreground-900 whitespace-nowrap"
              >
                Sign in
              </Link>
              <Link
                to="/auth?mode=signup"
                className="px-4 py-2 rounded-full bg-primary-500 text-background-50 text-sm font-semibold hover:bg-primary-600 whitespace-nowrap transition-colors"
              >
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden w-10 h-10 flex items-center justify-center text-foreground-800"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <i className={`text-xl ${open ? 'ri-close-line' : 'ri-menu-line'}`}></i>
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-background-200 bg-background-50 px-4 py-3 flex flex-col gap-1">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-foreground-700 hover:bg-background-100"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-background-200 mt-1">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  Dashboard
                </Link>
                <Link
                  to="/classroom"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  Classroom
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className="px-3 py-2.5 rounded-lg text-sm font-semibold text-primary-800 bg-primary-50"
                  >
                    Admin console
                  </Link>
                )}
                <Link
                  to="/calendar"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  Study calendar
                </Link>
                <Link
                  to="/plan"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  Study plan
                </Link>
                <Link
                  to="/papers"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  Past papers
                </Link>
                <Link
                  to="/subjects"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  Subjects
                </Link>
                <Link
                  to="/progress"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  My progress
                </Link>
                <button
                  onClick={handleSignOut}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-foreground-700 hover:bg-background-100 text-left"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-semibold text-primary-700 hover:bg-primary-50"
              >
                Sign in / Get started
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}