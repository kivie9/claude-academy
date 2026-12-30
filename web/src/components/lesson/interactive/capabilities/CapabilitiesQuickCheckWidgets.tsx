import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

interface QuickCheckQuestionSpec {
  id: 'q1' | 'q2' | 'q3';
  correctIndex: 0 | 1 | 2 | 3;
}

const OPTION_INDICES: (0 | 1 | 2 | 3)[] = [0, 1, 2, 3];

interface QuickCheckCardProps {
  widgetId: string;
  readingMode: ReadingMode;
  questions: QuickCheckQuestionSpec[];
}

const QuickCheckCard: React.FC<QuickCheckCardProps> = ({
  widgetId,
  readingMode,
  questions,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy(widgetId, readingMode);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const finished = step >= questions.length;
  const current = finished ? null : questions[step];
  const picked = current ? answers[current.id] : undefined;
  const score = questions.filter((q) => answers[q.id] === q.correctIndex).length;

  const handleReset = () => {
    setStep(0);
    setAnswers({});
  };

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={handleReset}
    >
      <div
        className="rounded-2xl border p-4 sm:p-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3
            className="font-serif-editorial text-lg font-medium"
            style={{ color: 'var(--ink)' }}
          >
            {t('title')}
          </h3>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              {questions.map((q, i) => {
                const a = answers[q.id];
                const bg =
                  a === undefined
                    ? i === step
                      ? 'var(--accent)'
                      : 'var(--border-strong)'
                    : a === q.correctIndex
                      ? '#16a34a'
                      : '#dc2626';
                return (
                  <span
                    key={q.id}
                    className="h-2 w-4 rounded-full transition-colors"
                    style={{ backgroundColor: bg }}
                  />
                );
              })}
            </div>
            <span className="font-mono-tabular text-xs" style={{ color: 'var(--ink-muted)' }}>
              {finished
                ? `${score}/${questions.length}`
                : t('counter', { current: step + 1, total: questions.length })}
            </span>
          </div>
        </div>

        {finished ? (
          <div className="mt-4 space-y-4">
            <div
              className="rounded-xl border p-4"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-tint)',
              }}
            >
              <div className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                {t('done.title', { score, total: questions.length })}
              </div>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {score === questions.length ? t('done.perfect') : t('done.review')}
              </p>
            </div>

            <div className="space-y-3">
              {questions.map((q, idx) => {
                const userAns = answers[q.id];
                const ok = userAns === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border p-3.5 text-xs space-y-1.5"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface-subtle)',
                    }}
                  >
                    <div className="flex items-start justify-between gap-2 font-semibold" style={{ color: 'var(--ink)' }}>
                      <span>
                        {idx + 1}. {t(`${q.id}.prompt`)}
                      </span>
                      {ok ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </div>
                    <div style={{ color: '#15803d' }}>
                      ✓ {t(`${q.id}.opt.${q.correctIndex}`)}
                    </div>
                    <p className="leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {t(`${q.id}.explain`)}
                    </p>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-85"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-subtle)',
                color: 'var(--ink)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t('tryAgain')}</span>
            </button>
          </div>
        ) : (
          current && (
            <div className="mt-4">
              <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--ink)' }}>
                {t(`${current.id}.prompt`)}
              </p>

              <div className="mt-3.5 space-y-2">
                {OPTION_INDICES.map((optIdx) => {
                  const answered = picked !== undefined;
                  const isPicked = picked === optIdx;
                  const isCorrect = optIdx === current.correctIndex;

                  let borderColor = 'var(--border)';
                  let bgColor = 'var(--surface-subtle)';
                  if (answered) {
                    if (isCorrect) {
                      borderColor = '#16a34a';
                      bgColor = 'rgba(22, 163, 74, 0.1)';
                    } else if (isPicked) {
                      borderColor = '#dc2626';
                      bgColor = 'rgba(220, 38, 38, 0.08)';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={answered}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [current.id]: optIdx }))
                      }
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-[13px] transition-colors ${
                        answered ? '' : 'hover:opacity-85'
                      }`}
                      style={{
                        borderColor,
                        backgroundColor: bgColor,
                        color: 'var(--ink)',
                      }}
                    >
                      <span>{t(`${current.id}.opt.${optIdx}`)}</span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {answered && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {picked !== undefined && (
                <div className="mt-4 space-y-3">
                  <div
                    className="rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed"
                    style={{
                      borderColor:
                        picked === current.correctIndex
                          ? 'rgba(22, 163, 74, 0.35)'
                          : 'rgba(201, 100, 66, 0.35)',
                      backgroundColor:
                        picked === current.correctIndex
                          ? 'rgba(22, 163, 74, 0.08)'
                          : 'var(--surface-tint)',
                      color: 'var(--ink-prose)',
                    }}
                  >
                    {t(`${current.id}.explain`)}
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <span>
                      {step + 1 < questions.length ? t('nextQuestion') : t('seeResults')}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </WidgetFrame>
  );
};

export const QuickCheckNextToken: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => (
  <QuickCheckCard
    widgetId="QuickCheckNextToken"
    readingMode={readingMode}
    questions={[
      { id: 'q1', correctIndex: 2 },
      { id: 'q2', correctIndex: 0 },
      { id: 'q3', correctIndex: 3 },
    ]}
  />
);

export const QuickCheckKnowledge: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => (
  <QuickCheckCard
    widgetId="QuickCheckKnowledge"
    readingMode={readingMode}
    questions={[
      { id: 'q1', correctIndex: 1 },
      { id: 'q2', correctIndex: 2 },
      { id: 'q3', correctIndex: 3 },
    ]}
  />
);

export const QuickCheckWorkingMemory: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => (
  <QuickCheckCard
    widgetId="QuickCheckWorkingMemory"
    readingMode={readingMode}
    questions={[
      { id: 'q1', correctIndex: 2 },
      { id: 'q2', correctIndex: 0 },
      { id: 'q3', correctIndex: 1 },
    ]}
  />
);

export const QuickCheckSteerability: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => (
  <QuickCheckCard
    widgetId="QuickCheckSteerability"
    readingMode={readingMode}
    questions={[
      { id: 'q1', correctIndex: 3 },
      { id: 'q2', correctIndex: 1 },
      { id: 'q3', correctIndex: 0 },
    ]}
  />
);
