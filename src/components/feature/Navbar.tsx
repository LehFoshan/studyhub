import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

const links = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.learn', to: '/learn' },
  { key: 'nav.classroom', to: '/classroom' },
  { key: 'nav.calendar', to: '/calendar' },
  { key: 'nav.practice', to: '/practice' },
  { key: 'nav.flashcards', to: '/flashcards' },
  { key: 'nav.resources', to: '/resources' },
];

export default function Navbar() {
  const { user, isAdmin } = useAuth();
  const { t } = useTranslation();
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
                {t(link.key)}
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
                    {t('nav.dashboard')}
                  </Link>
                  <Link
                    to="/classroom"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-team-line"></i>
                    {t('nav.classroom')}
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-primary-800 hover:bg-primary-50"
                    >
                      <i className="ri-shield-user-line"></i>
                      {t('nav.adminConsole')}
                    </Link>
                  )}
                  <Link
                    to="/calendar"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-calendar-2-line"></i>
                    {t('nav.studyCalendar')}
                  </Link>
                  <Link
                    to="/plan"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-calendar-check-line"></i>
                    {t('nav.studyPlan')}
                  </Link>
                  <Link
                    to="/papers"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-file-text-line"></i>
                    {t('nav.pastPapers')}
                  </Link>
                  <Link
                    to="/subjects"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-book-2-line"></i>
                    {t('nav.subjects')}
                  </Link>
                  <Link
                    to="/progress"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-line-chart-line"></i>
                    {t('nav.myProgress')}
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100"
                  >
                    <i className="ri-settings-3-line"></i>
                    {t('nav.accountSettings')}
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100 text-left"
                  >
                    <i className="ri-logout-box-line"></i>
                    {t('nav.signOut')}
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
                {t('nav.signIn')}
              </Link>
              <Link
                to="/auth?mode=signup"
                className="px-4 py-2 rounded-full bg-primary-500 text-background-50 text-sm font-semibold hover:bg-primary-600 whitespace-nowrap transition-colors"
              >
                {t('nav.getStarted')}
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden w-10 h-10 flex items-center justify-center text-foreground-800"
          onClick={() => setOpen((v) => !v)}
          aria-label={t('nav.toggleMenu')}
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
              {t(link.key)}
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
                  {t('nav.dashboard')}
                </Link>
                <Link
                  to="/classroom"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  {t('nav.classroom')}
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className="px-3 py-2.5 rounded-lg text-sm font-semibold text-primary-800 bg-primary-50"
                  >
                    {t('nav.adminConsole')}
                  </Link>
                )}
                <Link
                  to="/calendar"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  {t('nav.studyCalendar')}
                </Link>
                <Link
                  to="/plan"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  {t('nav.studyPlan')}
                </Link>
                <Link
                  to="/papers"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  {t('nav.pastPapers')}
                </Link>
                <Link
                  to="/subjects"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  {t('nav.subjects')}
                </Link>
                <Link
                  to="/progress"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  {t('nav.myProgress')}
                </Link>
                <Link
                  to="/settings"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-primary-700 hover:bg-primary-50"
                >
                  {t('nav.accountSettings')}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-foreground-700 hover:bg-background-100 text-left"
                >
                  {t('nav.signOut')}
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-semibold text-primary-700 hover:bg-primary-50"
              >
                {t('nav.signIn')} / {t('nav.getStarted')}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}