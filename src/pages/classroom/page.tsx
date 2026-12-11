import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useAuth } from '@/context/AuthContext';
import TeacherWorkspace from './components/TeacherWorkspace';
import StudentWorkspace from './components/StudentWorkspace';

export default function ClassroomPage() {
  const { user, account, accountLoaded } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!accountLoaded) return;
    if (!user) navigate('/auth');
  }, [accountLoaded, user, navigate]);

  const role = account?.role ?? 'student';
  const displayName =
    (user?.user_metadata?.display_name as string | undefined) ||
    (user?.email ?? '').split('@')[0] ||
    'Teacher';

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-secondary-800">
              <i className="ri-team-line"></i>
              {role === 'teacher' ? 'Teacher' : 'Student'} classroom
            </span>
            <h1 className="mt-2 font-heading text-2xl md:text-3xl font-bold text-foreground-950">
              {role === 'teacher' ? 'Your class' : 'My class'}
            </h1>
            <p className="mt-1 text-sm text-foreground-600">
              {role === 'teacher'
                ? 'Share your class code, follow your roster and set tasks for the students you teach.'
                : 'Join your teacher\u2019s class and keep track of the tasks they set you.'}
            </p>
          </div>
        </div>

        <div className="mt-6">
          {!accountLoaded || !user ? (
            <div className="rounded-xl border border-background-200 bg-white p-8 text-center text-sm text-foreground-500">
              Loading your classroom…
            </div>
          ) : role === 'teacher' ? (
            <TeacherWorkspace teacherId={user.id} displayName={displayName} />
          ) : (
            <StudentWorkspace studentId={user.id} />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}