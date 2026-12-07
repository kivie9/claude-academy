import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  Globe,
  Laptop,
  Pause,
  Play,
  Send,
  Smartphone,
} from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

/* 1. TaskPatternsExplorer */
type PatternKey = 'multistep' | 'filebased' | 'multitool';
const PATTERNS: PatternKey[] = ['multistep', 'filebased', 'multitool'];

export const TaskPatternsExplorer: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TaskPatternsExplorer', readingMode);
  const [tab, setTab] = useState<PatternKey>('multistep');

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="mb-4 flex flex-wrap gap-2">
          {PATTERNS.map((p) => {
            const active = tab === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setTab(p)}
                className="cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {t(`pattern.${p}.num`)} · {t(`pattern.${p}.tab`)}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h4 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
              {t(`pattern.${tab}.name`)}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              <strong style={{ color: 'var(--ink)' }}>{t(`pattern.${tab}.def.lead`)}</strong>{' '}
              {t(`pattern.${tab}.def`, { lead: '' }).trim()}
            </p>
            <div
              className="mt-3 text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('forExample')}
            </div>
            <ul
              className="mt-1.5 list-disc space-y-1 pl-4 text-xs"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <li>{t(`pattern.${tab}.example.1`)}</li>
              <li>{t(`pattern.${tab}.example.2`)}</li>
            </ul>
            <div
              className="mt-3 rounded-lg border-l-2 py-1 pl-3 text-xs"
              style={{ borderColor: 'var(--accent)', color: 'var(--ink-secondary)' }}
            >
              <strong style={{ color: 'var(--ink)' }}>{t(`pattern.${tab}.tellHeading`)}:</strong>{' '}
              {t(`pattern.${tab}.caption.lead`)}
            </div>
          </div>

          {/* Visual diagram per pattern */}
          <div
            className="rounded-xl border p-3.5 text-xs"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
          >
            {tab === 'multistep' && (
              <div>
                <div className="mb-2 font-semibold" style={{ color: 'var(--ink)' }}>
                  {t('progress.title')}
                </div>
                <div className="space-y-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div key={n} className="flex items-center gap-2" style={{ color: 'var(--ink-secondary)' }}>
                      <span
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                          n <= 3
                            ? 'bg-emerald-600 text-white'
                            : 'border border-neutral-400 text-neutral-500'
                        }`}
                      >
                        {n <= 3 ? <Check className="h-2.5 w-2.5" /> : n}
                      </span>
                      <span>{t(`progress.step.${n}`)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'filebased' && (
              <div>
                <div className="mb-2 flex items-center justify-between font-semibold" style={{ color: 'var(--ink)' }}>
                  <span>{t('finder.window')}</span>
                  <span className="text-[11px] font-normal" style={{ color: 'var(--ink-muted)' }}>
                    {t('finder.justNow')}
                  </span>
                </div>
                <div className="space-y-1.5 font-mono text-[11px]">
                  {[
                    { f: 'Q3-report.pdf', d: t('finder.date.1'), s: '1.8 MB' },
                    { f: 'pricing-sheet.xlsx', d: t('finder.date.2'), s: '420 KB' },
                    { f: 'exec-summary.docx', d: t('finder.date.4'), s: '84 KB', out: true },
                  ].map((row) => (
                    <div
                      key={row.f}
                      className="flex items-center justify-between rounded border px-2 py-1"
                      style={{
                        borderColor: row.out ? '#16a34a' : 'var(--border)',
                        backgroundColor: row.out ? 'rgba(22,163,74,0.08)' : 'var(--surface)',
                        color: 'var(--ink)',
                      }}
                    >
                      <span className="flex items-center gap-1.5">
                        <FileText className="h-3 w-3 opacity-70" />
                        <span>{row.f}</span>
                      </span>
                      <span style={{ color: 'var(--ink-muted)' }}>{row.s}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'multitool' && (
              <div className="space-y-2">
                {['gmail', 'slack', 'm365'].map((c) => (
                  <div
                    key={c}
                    className="flex items-center justify-between rounded-lg border px-3 py-2"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                  >
                    <span className="font-medium" style={{ color: 'var(--ink)' }}>
                      {t(`connector.${c}`)}
                    </span>
                    <span className="rounded-full bg-emerald-600/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                      {t('connector.on.aria')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 2. CloudTaskSurfaces */
export const CloudTaskSurfaces: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('CloudTaskSurfaces', readingMode);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % 3);
    }, 2200);
    return () => window.clearInterval(id);
  }, [playing]);

  const nodes = [
    {
      id: 'phone',
      icon: <Smartphone className="h-5 w-5" />,
      title: t('cap.phone.title'),
      sub: t('cap.phone.sub'),
      badge: t('phone.started'),
      detail: `${t('phone.prompt.1')} ${t('phone.prompt.2')} ${t('phone.prompt.3')} ${t('phone.prompt.4')}`,
    },
    {
      id: 'browser',
      icon: <Globe className="h-5 w-5" />,
      title: t('cap.browser.title'),
      sub: t('cap.browser.sub'),
      badge: t('browser.working'),
      detail: t('browser.detail'),
    },
    {
      id: 'desk',
      icon: <Laptop className="h-5 w-5" />,
      title: t('cap.desk.title'),
      sub: t('cap.desk.sub'),
      badge: t('desk.done'),
      detail: `${t('thread.1')} · ${t('thread.2')}`,
    },
  ];

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
            {t('thread.1')} → {t('thread.2')}
          </span>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface-subtle)',
              color: 'var(--ink)',
            }}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? (lang === 'vi' ? 'Tạm dừng' : 'Pause') : lang === 'vi' ? 'Chạy thử' : 'Play'}</span>
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {nodes.map((n, i) => {
            const active = step === i;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep(i);
                }}
                className="flex cursor-pointer flex-col items-start rounded-xl border p-3.5 text-left transition-all"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                }}
              >
                <div className="flex items-center gap-2" style={{ color: active ? 'var(--accent)' : 'var(--ink-secondary)' }}>
                  {n.icon}
                  <span className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                    {n.title}
                  </span>
                </div>
                <div className="mt-1 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                  {n.sub}
                </div>
                <span
                  className="mt-2.5 rounded-full border px-2 py-0.5 text-[10.5px] font-medium"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    color: active ? 'var(--accent)' : 'var(--ink-muted)',
                  }}
                >
                  {n.badge}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className="mt-3 rounded-xl border p-3 text-xs leading-relaxed"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-subtle)',
            color: 'var(--ink)',
          }}
        >
          {nodes[step].detail}
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 3. TaskLoopPromptBuilder */
const DEL_IDS = ['del-memo', 'del-slide', 'del-list'] as const;
const INP_IDS = ['inp-folder', 'inp-connectors', 'inp-pdfs'] as const;
const NUA_IDS = ['nua-tone', 'nua-ref', 'nua-ask'] as const;

export const TaskLoopPromptBuilder: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TaskLoopPromptBuilder', readingMode);
  const [del, setDel] = useState<string | null>('del-memo');
  const [inp, setInp] = useState<string | null>('inp-folder');
  const [nua, setNua] = useState<string | null>(null);

  const assembled = [del, inp, nua]
    .filter(Boolean)
    .map((id) => t(`frag.${id}.text`))
    .join(' ');
  const isComplete = Boolean(del && inp && nua);

  const renderRow = (label: string, ids: readonly string[], current: string | null, setFn: (v: string) => void) => (
    <div className="space-y-1.5">
      <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
        {label}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {ids.map((id) => {
          const active = current === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setFn(id)}
              className="cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors"
              style={{
                borderColor: active ? 'var(--accent)' : 'var(--border)',
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                color: active ? 'var(--accent)' : 'var(--ink)',
              }}
            >
              {t(`frag.${id}.chip`)}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={() => {
        setDel(null);
        setInp(null);
        setNua(null);
      }}
      resetLabel={t('reset')}
    >
      <div
        className="space-y-4 rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        {renderRow(t('row.del'), DEL_IDS, del, setDel)}
        {renderRow(t('row.inp'), INP_IDS, inp, setInp)}
        {renderRow(t('row.nua'), NUA_IDS, nua, setNua)}

        <div
          className="rounded-xl border p-4"
          style={{
            borderColor: isComplete ? '#16a34a' : 'var(--border-strong)',
            backgroundColor: 'var(--surface-subtle)',
          }}
        >
          <p className="text-sm leading-relaxed" style={{ color: assembled ? 'var(--ink)' : 'var(--ink-muted)' }}>
            {assembled || t('promptPlaceholder')}
          </p>
          {isComplete && (
            <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" />
              <span>{t('completeNote')}</span>
            </div>
          )}
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 4. TaskLoopClarifyingQuestions */
export const TaskLoopClarifyingQuestions: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('TaskLoopClarifyingQuestions', readingMode);
  const total = 4;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<({ choice: string | null; skipped: boolean } | null)[]>(
    () => [null, null, null, null]
  );
  const [customText, setCustomText] = useState('');
  const [done, setDone] = useState(false);

  const qNum = step + 1;
  const currentAns = answers[step];

  const getOpts = (q: number): string[] => {
    if (q === 1) {
      return [
        t('opt.1.2', { memoB: 'Q2-board-memo-FINAL.docx' }),
        t('opt.1.3', { memoA: 'Q2-board-memo.docx' }),
        t('opt.1.other'),
      ];
    }
    return [t(`opt.${q}.1`), t(`opt.${q}.2`), t(`opt.${q}.3`)];
  };

  const selectChoice = (label: string) => {
    setAnswers((prev) => prev.map((a, i) => (i === step ? { choice: label, skipped: false } : a)));
  };

  const handleSkip = () => {
    setAnswers((prev) => prev.map((a, i) => (i === step ? { choice: null, skipped: true } : a)));
  };

  const handleNext = () => {
    setCustomText('');
    if (step < total - 1) setStep((s) => s + 1);
    else setDone(true);
  };

  const handleReset = () => {
    setStep(0);
    setAnswers([null, null, null, null]);
    setCustomText('');
    setDone(false);
  };

  const answeredCount = answers.filter((a) => a && !a.skipped).length;

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang} onReset={handleReset}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        {done ? (
          <div className="py-3 text-center">
            <h4 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              {t('doneTitle')}
            </h4>
            <p className="mt-1.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {t('doneSummary', { answered: answeredCount, total })}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-3 cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {t('restart')}
            </button>
          </div>
        ) : (
          <>
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="text-sm font-medium" style={{ color: 'var(--ink)' }}>
                {qNum === 1
                  ? t('q1', {
                      memoA: 'Q2-board-memo.docx',
                      memoB: 'Q2-board-memo-FINAL.docx',
                      ask: t('q1.ask'),
                    })
                  : t(`q${qNum}`)}
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  aria-label={t('prevAria')}
                  className="cursor-pointer rounded border p-1 disabled:opacity-35"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono-tabular px-1.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {t('pager', { num: qNum, total })}
                </span>
                <button
                  type="button"
                  disabled={step === total - 1}
                  onClick={() => setStep((s) => Math.min(total - 1, s + 1))}
                  aria-label={t('nextAria')}
                  className="cursor-pointer rounded border p-1 disabled:opacity-35"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {getOpts(qNum).map((opt) => {
                const active = currentAns?.choice === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => selectChoice(opt)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors"
                    style={{
                      borderColor: active ? 'var(--accent)' : 'var(--border)',
                      backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                      color: 'var(--ink)',
                    }}
                  >
                    <span>{opt}</span>
                    {active && <Check className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />}
                  </button>
                );
              })}

              <div className="flex gap-2">
                <input
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && customText.trim()) selectChoice(customText.trim());
                  }}
                  placeholder={t('typeOwn')}
                  className="flex-1 rounded-xl border px-3 py-2 text-xs outline-none"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface-subtle)',
                    color: 'var(--ink)',
                  }}
                />
                {customText.trim() && (
                  <button
                    type="button"
                    onClick={() => selectChoice(customText.trim())}
                    className="cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    OK
                  </button>
                )}
              </div>
            </div>

            {currentAns && (
              <div
                className="mt-3 rounded-lg border px-3 py-2 text-xs"
                style={{
                  borderColor: currentAns.skipped ? 'var(--border)' : 'rgba(22,163,74,0.35)',
                  backgroundColor: currentAns.skipped
                    ? 'var(--surface-subtle)'
                    : 'rgba(22,163,74,0.08)',
                  color: currentAns.skipped ? 'var(--ink-secondary)' : '#15803d',
                }}
              >
                {currentAns.skipped ? t('skippedNote') : t('answeredNote')}
              </div>
            )}

            <div className="mt-3 flex items-center justify-between">
              <button
                type="button"
                onClick={handleSkip}
                className="cursor-pointer text-xs underline-offset-2 hover:underline"
                style={{ color: 'var(--ink-muted)' }}
              >
                {t('skip')}
              </button>
              <button
                type="button"
                disabled={!currentAns}
                onClick={handleNext}
                className="cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white disabled:cursor-default disabled:opacity-40"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                {step < total - 1 ? t('next') : t('finish')}
              </button>
            </div>
          </>
        )}
      </div>
    </WidgetFrame>
  );
};

/* 5. TaskLoopMidTaskSteering */
export const TaskLoopMidTaskSteering: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('TaskLoopMidTaskSteering', readingMode);
  const [steered, setSteered] = useState(false);

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={() => setSteered(false)}
      resetLabel={t('btn.reset')}
    >
      <div
        className="grid gap-4 rounded-2xl border p-4 sm:p-5 md:grid-cols-[1.3fr_1fr]"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        {/* Conversation stream */}
        <div className="space-y-2.5 text-xs">
          <div
            className="rounded-xl border p-3"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
          >
            {t('msg.user')}
          </div>
          <div className="pl-2" style={{ color: 'var(--ink-secondary)' }}>
            {t('msg.plan')}
          </div>
          <div className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            · {t('activity.read')}
            <br />· {t('activity.writing')}
          </div>

          {steered ? (
            <>
              <div
                className="rounded-xl border p-3 font-medium"
                style={{
                  borderColor: 'var(--accent)',
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--ink)',
                }}
              >
                {t('steerText')}
              </div>
              <div style={{ color: 'var(--ink)' }}>{t('msg.switch')}</div>
              <div className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                · {t('activity.rewriting')}
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setSteered(true)}
              className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Send className="h-3.5 w-3.5" />
              <span>{t('btn.steer')}</span>
            </button>
          )}
        </div>

        {/* Live plan panel */}
        <div
          className="rounded-xl border p-3.5 text-xs"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
        >
          <div className="mb-2 font-semibold" style={{ color: 'var(--ink)' }}>
            {t('planTitle')}
          </div>
          <ol className="space-y-2">
            <li className="flex items-start gap-2" style={{ color: 'var(--ink-secondary)' }}>
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>{t('step1')}</span>
            </li>
            <li className="flex items-start gap-2" style={{ color: 'var(--ink)' }}>
              <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-sky-500" />
              <span>{steered ? t('step2.after') : t('step2.before')}</span>
            </li>
            <li className="flex items-start gap-2" style={{ color: 'var(--ink-muted)' }}>
              <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-neutral-400" />
              <span>{steered ? t('step3.after') : t('step3.before')}</span>
            </li>
          </ol>
          <p className="mt-3 border-t pt-2 text-[11px]" style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}>
            {steered ? t('status.steered') : t('status.running')}
          </p>
        </div>
      </div>
    </WidgetFrame>
  );
};
