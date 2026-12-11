import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { logAccountEvent, touchActivity } from '@/lib/account';

/**
 * Records which pages a signed-in account visits so the admin console can show
 * a real activity trail. Writes are throttled so the feed stays useful.
 */
export default function ActivityTracker() {
  const { user } = useAuth();
  const location = useLocation();
  const last = useRef<{ path: string; at: number }>({ path: '', at: 0 });

  useEffect(() => {
    if (!user) return;
    const now = Date.now();
    if (last.current.path === location.pathname && now - last.current.at < 60000) return;
    last.current = { path: location.pathname, at: now };
    void logAccountEvent(user.id, 'visit', location.pathname);
    void touchActivity(user.id);
  }, [user, location.pathname]);

  return null;
}