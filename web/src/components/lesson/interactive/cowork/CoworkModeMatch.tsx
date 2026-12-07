import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

type ModeId = 'chat' | 'cowork' | 'code';
const MODES: ModeId[] = ['chat', 'cowork', 'code'];
const ANSWERS: ModeId[] = ['cowork', 'code', 'chat', 'cowork', 'chat', 'code'];

export const CoworkModeMatch: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('CoworkModeMatch', readingMode);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<ModeId | null>(null);
  const [done, setDone] = useState(false);

  const taskNum = idx + 1;
  const correctMode = ANSWERS[idx];
  const hasPicked = picked !== null;

  const handlePick = (m: ModeId) => {
    if (hasPicked || done) return;
    setPicked(m);
    if (m === correctMode) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx === ANSWERS.length - 1) {
      setDone(true);
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
  };

  const handleReset = () => {
    setIdx(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  const topBorderColor: Record<ModeId, string> = {
    chat: 'border-t-emerald-500',
    cowork: 'border-t-[var(--accent)]',
    code: 'border-t-neutral-500',
  };

  return (
    <WidgetFrame lang={lang} onToggleLang={toggleLang} onReset={handleReset}>
      {/* Part 1: Three-way comparison */}
      <div className="mb-5 grid gap-3.5 sm:grid-cols-3">
        {MODES.map((m) => (
          <div
            key={m}
            className={`flex flex-col rounded-xl border border-t-4 p-4 ${topBorderColor[m]}`}
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
            }}
          >
            <div
              className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider"
              style={{
                color:
                  m === 'chat'
                    ? '#16a34a'
                    : m === 'cowork'
                      ? 'var(--accent)'
                      : 'var(--ink-secondary)',
              }}
            >
              {t(`mode.${m}`)}
            </div>
            <h4 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              {t(`card.${m}.name`)}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t(`card.${m}.line`)}
            </p>
            <div
              className="mt-3 mb-1.5 text-[10.5px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('bestFor')}
            </div>
            <ul
              className="list-disc space-y-1 pl-4 text-xs leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {[1, 2, 3].map((n) => (
                <li key={n}>{t(`card.${m}.best.${n}`)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Part 2: 6-task challenge */}
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface-subtle)',
        }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              {t('quiz.title')}
            </h4>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {t('quiz.intro')}
            </p>
          </div>
          {!done && (
            <span
              className="font-mono-tabular text-xs font-medium"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('taskCount', { num: taskNum, total: ANSWERS.length })}
            </span>
          )}
        </div>

        {done ? (
          <div className="mt-4 rounded-xl border p-5 text-center" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
            <div
              className="text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--accent)' }}
            >
              {t('result.kicker')}
            </div>
            <div className="mt-1 text-xl font-bold" style={{ color: 'var(--ink)' }}>
              {t('result.score', { score, total: ANSWERS.length })}
            </div>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t('result.summary.lead')}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {t('tryAgain')}
            </button>
          </div>
        ) : (
          <div className="mt-4">
            <div
              className="rounded-xl border p-4 text-sm leading-relaxed"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              {t(`task.${taskNum}.text`)}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {MODES.map((m) => {
                const isCorrect = m === correctMode;
                const isSelected = m === picked;
                let border = 'var(--border)';
                let bg = 'var(--surface)';
                let text = 'var(--ink)';
                if (hasPicked) {
                  if (isCorrect) {
                    border = '#16a34a';
                    bg = 'rgba(22, 163, 74, 0.1)';
                    text = '#15803d';
                  } else if (isSelected) {
                    border = '#dc2626';
                    bg = 'rgba(220, 38, 38, 0.1)';
                    text = '#b91c1c';
                  }
                }
                return (
                  <button
                    key={m}
                    type="button"
                    disabled={hasPicked}
                    onClick={() => handlePick(m)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                      hasPicked
                        ? !isCorrect && !isSelected
                          ? 'opacity-50'
                          : ''
                        : 'cursor-pointer hover:opacity-85'
                    }`}
                    style={{ borderColor: border, backgroundColor: bg, color: text }}
                  >
                    {t(`mode.${m}`)}
                  </button>
                );
              })}
            </div>

            {hasPicked ? (
              <div
                className="mt-3 rounded-xl border p-3.5 text-xs leading-relaxed"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <div className="mb-1 flex items-center gap-1.5 font-semibold">
                  {picked === correctMode ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span className="text-emerald-700 dark:text-emerald-400">
                        {t('status.correct')}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-red-600" />
                      <span className="text-red-700 dark:text-red-400">
                        {t('status.incorrect')}
                      </span>
                    </>
                  )}
                </div>
                <p>
                  <strong style={{ color: 'var(--ink)' }}>
                    {t(`task.${taskNum}.explain.lead`)}
                  </strong>{' '}
                  {t(`task.${taskNum}.explain`, {
                    lead: '',
                    em: t(`task.${taskNum}.explain.em`),
                  }).trim()}
                </p>
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    {idx === ANSWERS.length - 1 ? t('seeResults') : t('nextTask')}
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-2.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                {t('status.pick')}
              </p>
            )}
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};
