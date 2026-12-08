import { Link } from 'react-router-dom';
import { breakdownBySubject, formatClock, type PoolQuestion } from '@/lib/practice';

type Props = {
  questions: PoolQuestion[];
  answers: number[];
  mode: 'cram' | 'daily';
  durationSeconds: number;
  saved: boolean;
  onRetry: () => void;
};

function verdict(pct: number): { title: string; text: string; tone: string } {
  if (pct >= 85) {
    return {
      title: 'Outstanding',
      text: 'Exam-ready on these topics. Keep this momentum going.',
      tone: 'bg-primary-100 text-primary-700',
    };
  }
  if (pct >= 70) {
    return {
      title: 'Strong work',
      text: 'A solid score. Review the misses and you are nearly there.',
      tone: 'bg-primary-100 text-primary-700',
    };
  }
  if (pct >= 45) {
    return {
      title: 'Getting there',
      text: 'Good foundations — target the topics below in your next session.',
      tone: 'bg-accent-100 text-accent-700',
    };
  }
  return {
    title: 'Keep going',
    text: 'This is exactly what practice is for. Re-read the notes, then try again.',
    tone: 'bg-secondary-100 text-secondary-700',
  };
}

export default function SessionResults({
  questions,
  answers,
  mode,
  durationSeconds,
  saved,
  onRetry,
}: Props) {
  const correct = questions.reduce((n, q, i) => (answers[i] === q.answer ? n + 1 : n), 0);
  const total = questions.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const breakdown = breakdownBySubject(questions, answers);
  const strong = breakdown[0];
  const weak = breakdown[breakdown.length - 1];
  const result = verdict(pct);

  return (
    <div className="animate-fade-in">
      <div className="rounded-xl border border-background-200 bg-white p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary-600 to-secondary-700 text-white flex flex-col items-center justify-center shrink-0">
            <span className="font-heading text-3xl font-extrabold leading-none">{pct}%</span>
            <span className="text-xs text-white/80 mt-1">
              {correct}/{total}
            </span>
          </div>
          <div className="flex-1">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${result.tone}`}>
              <i className="ri-award-line"></i>
              {result.title}
            </span>
            <h1 className="mt-2 font-heading text-2xl md:text-3xl font-bold text-foreground-950">
              {mode === 'cram' ? 'Cram test complete' : 'Daily practice complete'}
            </h1>
            <p className="mt-1 text-sm text-foreground-600">{result.text}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-foreground-500">
              <span>
                <i className="ri-timer-line mr-1"></i>
                {formatClock(durationSeconds)} taken
              </span>
              <span>
                <i className="ri-question-line mr-1"></i>
                {total} questions
              </span>
              <span>
                <i className={saved ? 'ri-cloud-line' : 'ri-cloud-off-line'}></i>{' '}
                {saved ? 'Saved to your progress' : 'Save unavailable'}
              </span>
            </div>
          </div>
        </div>

        {breakdown.length > 1 && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {strong && (
              <div className="rounded-lg bg-primary-50 border border-primary-200 p-4">
                <p className="text-xs font-semibold text-primary-800 uppercase tracking-wide">
                  Strongest
                </p>
                <p className="mt-1 text-sm font-bold text-primary-900">
                  {strong.subjectName} · {strong.pct}%
                </p>
              </div>
            )}
            {weak && weak.subjectCode !== strong?.subjectCode && (
              <div className="rounded-lg bg-accent-50 border border-accent-200 p-4">
                <p className="text-xs font-semibold text-accent-800 uppercase tracking-wide">
                  Needs work
                </p>
                <p className="mt-1 text-sm font-bold text-accent-900">
                  {weak.subjectName} · {weak.pct}%
                </p>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
          >
            <i className="ri-refresh-line mr-1"></i>
            Try a fresh set
          </button>
          <Link
            to="/practice"
            className="px-6 py-3 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap text-center"
          >
            Back to practice
          </Link>
          <Link
            to="/calendar"
            className="px-6 py-3 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-secondary-400 transition-colors whitespace-nowrap text-center"
          >
            Study calendar
          </Link>
        </div>
      </div>

      {/* Question review */}
      <div className="mt-6">
        <h2 className="font-heading text-lg font-bold text-foreground-950">
          Review every question
        </h2>
        <div className="mt-3 space-y-3">
          {questions.map((q, i) => {
            const ok = answers[i] === q.answer;
            const chosen = answers[i];
            return (
              <div
                key={q.key}
                className={`rounded-lg border bg-white p-4 md:p-5 ${
                  ok ? 'border-primary-200' : 'border-accent-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-foreground-500">
                      {q.subjectName} · {q.topic}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground-900">
                      {i + 1}. {q.q}
                    </p>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      ok ? 'bg-primary-100 text-primary-700' : 'bg-accent-100 text-accent-700'
                    }`}
                  >
                    <i className={ok ? 'ri-check-line' : 'ri-close-line'}></i>
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-sm">
                  {!ok && chosen >= 0 && (
                    <p className="text-accent-800">
                      <i className="ri-close-circle-line mr-1"></i>
                      Your answer: {q.options[chosen]}
                    </p>
                  )}
                  <p className="text-primary-800">
                    <i className="ri-checkbox-circle-line mr-1"></i>
                    Correct: {q.options[q.answer]}
                  </p>
                </div>

                {q.explanation && (
                  <p className="mt-2 flex items-start gap-1.5 rounded-md bg-background-50 px-3 py-2 text-xs text-foreground-600">
                    <i className="ri-lightbulb-line text-accent-500 mt-0.5 shrink-0"></i>
                    <span>{q.explanation}</span>
                  </p>
                )}

                <Link
                  to={`/learn/${q.subjectCode}/${q.topicIndex}`}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-secondary-700 hover:text-secondary-800"
                >
                  <i className="ri-book-open-line"></i>
                  Revisit this topic
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}