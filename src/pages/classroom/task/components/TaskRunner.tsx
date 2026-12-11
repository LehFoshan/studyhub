import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Question } from '@/data/questions';
import { saveTaskResult } from '@/lib/classroom';

export default function TaskRunner({
  taskId,
  title,
  label,
  details,
  dueDate,
  questions,
  studentId,
}: {
  taskId: number;
  title: string;
  label: string;
  details: string | null;
  dueDate: string | null;
  questions: Question[];
  studentId: string;
}) {
  const [answers, setAnswers] = useState<number[]>(() => new Array(questions.length).fill(-1));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState('');

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const savedRef = useRef(false);

  const current = questions[index];
  const answered = !!current && answers[index] !== -1;
  const progressPct = questions.length ? ((index + 1) / questions.length) * 100 : 0;

  const correctCount = questions.reduce(
    (n, q, i) => (answers[i] === q.answer ? n + 1 : n),
    0
  );
  const scorePct = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;

  function selectAnswer(optionIndex: number) {
    if (answers[index] !== -1) return;
    const next = [...answers];
    next[index] = optionIndex;
    setAnswers(next);
  }

  function nextQuestion() {
    if (!answered) return;
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
    } else {
      finish();
    }
  }

  function finish() {
    if (savedRef.current) return;
    savedRef.current = true;
    setFinished(true);

    const currentAnswers = answersRef.current;
    const correct = questions.reduce(
      (n, q, i) => (currentAnswers[i] === q.answer ? n + 1 : n),
      0
    );

    (async () => {
      try {
        await saveTaskResult({
          taskId,
          studentId,
          correct,
          total: questions.length,
        });
        setSaved(true);
      } catch (err) {
        setSaveError(err instanceof Error ? err.message : 'Your score could not be saved.');
      }
    })();
  }

  if (finished) {
    return (
      <div className="space-y-5">
        <section className="rounded-xl border border-background-200 bg-white p-6 md:p-8 text-center">
          <span
            className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${
              scorePct >= 70
                ? 'bg-primary-100 text-primary-700'
                : scorePct >= 40
                  ? 'bg-secondary-100 text-secondary-700'
                  : 'bg-accent-100 text-accent-700'
            }`}
          >
            <i className={scorePct >= 70 ? 'ri-trophy-line text-3xl' : 'ri-flag-2-line text-3xl'}></i>
          </span>
          <h2 className="mt-4 font-heading text-2xl font-bold text-foreground-950">
            {correctCount} out of {questions.length}
          </h2>
          <p className="mt-1 text-sm text-foreground-600">
            {scorePct >= 70
              ? 'Strong work — your teacher will see this score.'
              : 'Every question you review below is one you will get right next time.'}
          </p>
          <div className="mt-4 h-2 max-w-sm mx-auto rounded-full bg-background-100 overflow-hidden">
            <div
              className={`h-full transition-all ${
                scorePct >= 70 ? 'bg-primary-500' : scorePct >= 40 ? 'bg-secondary-500' : 'bg-accent-500'
              }`}
              style={{ width: `${scorePct}%` }}
            ></div>
          </div>
          <p className="mt-3 text-xs text-foreground-500">
            {saved ? (
              <span className="inline-flex items-center gap-1 text-primary-700 font-semibold">
                <i className="ri-check-line"></i> Score sent to your teacher
              </span>
            ) : saveError ? (
              <span className="text-accent-700">{saveError}</span>
            ) : (
              'Saving your score…'
            )}
          </p>
          <div className="mt-5 flex flex-col sm:flex-row justify-center gap-2">
            <Link
              to="/classroom"
              className="inline-flex items-center justify-center gap-1 px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              <i className="ri-arrow-left-line"></i>
              Back to class
            </Link>
          </div>
        </section>

        <section className="rounded-xl border border-background-200 bg-white p-5">
          <h3 className="flex items-center gap-2 font-heading font-bold text-foreground-950">
            <i className="ri-list-check-2"></i>
            Review your answers
          </h3>
          <ul className="mt-3 divide-y divide-background-100">
            {questions.map((q, i) => {
              const right = answers[i] === q.answer;
              return (
                <li key={i} className="py-3">
                  <div className="flex items-start gap-2">
                    <span
                      className={`mt-0.5 w-6 h-6 shrink-0 rounded-md flex items-center justify-center text-xs ${
                        right ? 'bg-primary-100 text-primary-700' : 'bg-accent-100 text-accent-700'
                      }`}
                    >
                      <i className={right ? 'ri-check-line' : 'ri-close-line'}></i>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground-900">{q.q}</p>
                      <p className="mt-1 text-xs text-foreground-600">
                        Correct answer:{' '}
                        <strong className="text-foreground-900">{q.options[q.answer]}</strong>
                        {!right && answers[i] !== -1 && (
                          <>
                            {' · '}you chose{' '}
                            <span className="text-accent-700">{q.options[answers[i]]}</span>
                          </>
                        )}
                        {!right && answers[i] === -1 && (
                          <span className="text-foreground-500"> · skipped</span>
                        )}
                      </p>
                      {q.explanation && (
                        <p className="mt-1.5 rounded-md bg-background-50 px-3 py-2 text-xs text-foreground-600">
                          <i className="ri-lightbulb-line mr-1 text-primary-600"></i>
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-background-200 bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-800">
              <i className="ri-task-line"></i>
              Class task
            </span>
            <h1 className="mt-2 font-heading text-xl font-bold text-foreground-950">{title}</h1>
            <p className="mt-1 text-sm text-foreground-600">{label}</p>
            {details && <p className="mt-1 text-xs text-foreground-600 whitespace-pre-line">{details}</p>}
          </div>
          {dueDate && (
            <span className="rounded-full bg-background-100 px-3 py-1.5 text-[11px] font-semibold text-foreground-600 whitespace-nowrap">
              Due {new Date(dueDate).toLocaleDateString()}
            </span>
          )}
        </div>
      </section>

      <div className="flex items-center gap-3">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-medium text-foreground-500 mb-1.5">
            <span>
              Question {index + 1} of {questions.length}
            </span>
            <span>{Math.round((index / questions.length) * 100)}% done</span>
          </div>
          <div className="h-2 rounded-full bg-background-200 overflow-hidden">
            <div
              className="h-full bg-primary-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            ></div>
          </div>
        </div>
      </div>

      <section className="rounded-xl border border-background-200 bg-white p-6 md:p-8">
        <h2 className="font-heading text-lg md:text-xl font-semibold leading-relaxed text-foreground-950">
          {current.q}
        </h2>

        <div className="mt-5 space-y-2.5">
          {current.options.map((option, i) => {
            const chosen = answers[index] === i;
            const correctOption = i === current.answer;
            let tone = 'border-background-300 text-foreground-700 hover:border-primary-300';
            if (answered) {
              if (correctOption) tone = 'border-primary-500 bg-primary-50 text-foreground-900';
              else if (chosen) tone = 'border-accent-500 bg-accent-50 text-foreground-900';
              else tone = 'border-background-200 text-foreground-400';
            }
            return (
              <button
                key={i}
                type="button"
                onClick={() => selectAnswer(i)}
                disabled={answered}
                className={`w-full text-left rounded-lg border px-4 py-3.5 text-sm transition-colors flex items-start gap-3 ${tone} ${
                  answered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${
                    answered && correctOption
                      ? 'bg-primary-500 text-white'
                      : answered && chosen
                        ? 'bg-accent-500 text-white'
                        : 'bg-background-100 text-foreground-600'
                  }`}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">{option}</span>
                {answered && correctOption && <i className="ri-check-line text-primary-600 mt-0.5"></i>}
                {answered && chosen && !correctOption && (
                  <i className="ri-close-line text-accent-600 mt-0.5"></i>
                )}
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            className={`mt-4 rounded-lg px-4 py-3 text-sm font-medium flex items-start gap-2 ${
              answers[index] === current.answer
                ? 'bg-primary-50 text-primary-800'
                : 'bg-accent-50 text-accent-800'
            }`}
          >
            <i
              className={`${
                answers[index] === current.answer ? 'ri-checkbox-circle-line' : 'ri-lightbulb-line'
              } mt-0.5`}
            ></i>
            <span>
              {answers[index] === current.answer
                ? 'Correct — nice one.'
                : `Not quite. The answer is ${current.options[current.answer]}.`}
              {current.explanation && (
                <span className="block mt-1 text-xs font-normal opacity-90">
                  {current.explanation}
                </span>
              )}
            </span>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            className="px-4 py-2 rounded-full border border-background-300 text-sm font-medium text-foreground-600 hover:border-primary-400 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
          >
            <i className="ri-arrow-left-line mr-1"></i>Back
          </button>
          <button
            type="button"
            onClick={nextQuestion}
            disabled={!answered}
            className="px-6 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
          >
            {index === questions.length - 1 ? 'Finish and send' : 'Next question'}
            <i className="ri-arrow-right-line ml-1"></i>
          </button>
        </div>
      </section>
    </div>
  );
}