import React, { useState } from 'react';
import { Check, CheckCircle2, XCircle } from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

/* 1. ThinkingPartnerSorter */
const SORTER_ITEMS: { id: string; verdict: 's' | 'p'; trap?: boolean }[] = [
  { id: 'rate', verdict: 's' },
  { id: 'draft', verdict: 'p' },
  { id: 'qbr', verdict: 'p', trap: true },
  { id: 'complaint', verdict: 'p' },
  { id: 'po', verdict: 's' },
  { id: 'days', verdict: 's' },
];

export const ThinkingPartnerSorter: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('ThinkingPartnerSorter', readingMode);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, 's' | 'p'>>({});

  const finished = step >= SORTER_ITEMS.length;
  const current = finished ? null : SORTER_ITEMS[step];
  const picked = current ? answers[current.id] : undefined;
  const score = SORTER_ITEMS.filter((it) => answers[it.id] === it.verdict).length;

  const handleReset = () => {
    setStep(0);
    setAnswers({});
  };

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang} onReset={handleReset}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <h4 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
          {t('title')}
        </h4>
        <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
          {t('intro')}
        </p>

        {/* Progress dots */}
        <div className="my-3 flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            {SORTER_ITEMS.map((it, i) => {
              const a = answers[it.id];
              const color = !a
                ? i === step
                  ? 'bg-sky-500'
                  : 'bg-neutral-300 dark:bg-neutral-700'
                : a === it.verdict
                  ? 'bg-emerald-600'
                  : 'bg-amber-500';
              return <span key={it.id} className={`h-2 w-4 rounded-full ${color}`} />;
            })}
          </div>
          <span className="font-mono-tabular text-xs" style={{ color: 'var(--ink-muted)' }}>
            {finished
              ? t('progress.sorted', { n: SORTER_ITEMS.length, total: SORTER_ITEMS.length })
              : t('progress.request', { n: step + 1, total: SORTER_ITEMS.length })}
          </span>
        </div>

        {finished ? (
          <div className="space-y-3">
            <div
              className="rounded-xl border p-4 text-xs"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            >
              <div className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                {t('final.title')}
              </div>
              <p className="mt-1" style={{ color: 'var(--ink-secondary)' }}>
                {t('final.body', { score, total: SORTER_ITEMS.length, you: t('final.body.you') })}
              </p>
              <p className="mt-1.5 font-medium" style={{ color: 'var(--ink)' }}>
                {score === SORTER_ITEMS.length ? t('summary.all') : t('summary.some')}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              {(['s', 'p'] as const).map((col) => (
                <div
                  key={col}
                  className="rounded-xl border p-3"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                >
                  <div className="mb-2 font-semibold" style={{ color: 'var(--ink)' }}>
                    {t(`col.${col}`)}
                  </div>
                  <ul className="space-y-1.5" style={{ color: 'var(--ink-secondary)' }}>
                    {SORTER_ITEMS.filter((it) => it.verdict === col).map((it) => (
                      <li key={it.id} className="rounded border p-2" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
                        {t(`item.${it.id}.text`)}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ) : (
          current && (
            <div>
              <div
                className="rounded-xl border p-4 text-sm leading-relaxed"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-subtle)',
                  color: 'var(--ink)',
                }}
              >
                {t('quoted', { text: t(`item.${current.id}.text`) })}
              </div>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {(['s', 'p'] as const).map((opt) => {
                  const active = picked === opt;
                  const isRight = opt === current.verdict;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(picked)}
                      onClick={() => setAnswers((a) => ({ ...a, [current.id]: opt }))}
                      className={`rounded-xl border p-3 text-left text-xs transition-colors ${
                        picked ? '' : 'cursor-pointer hover:opacity-85'
                      }`}
                      style={{
                        borderColor: picked
                          ? isRight
                            ? '#16a34a'
                            : active
                              ? '#dc2626'
                              : 'var(--border)'
                          : 'var(--border)',
                        backgroundColor: picked
                          ? isRight
                            ? 'rgba(22,163,74,0.1)'
                            : active
                              ? 'rgba(220,38,38,0.08)'
                              : 'var(--surface-subtle)'
                          : 'var(--surface-subtle)',
                      }}
                    >
                      <div className="font-semibold" style={{ color: 'var(--ink)' }}>
                        {t(`opt.${opt}.label`)}
                      </div>
                      <div className="mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                        {t(`opt.${opt}.body`)}
                      </div>
                    </button>
                  );
                })}
              </div>

              {picked ? (
                <div
                  className="mt-3 rounded-xl border p-3 text-xs leading-relaxed"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                >
                  <div className="mb-1 flex items-center gap-1.5 font-semibold">
                    {picked === current.verdict ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span className="text-emerald-700 dark:text-emerald-400">
                          {t(`item.${current.id}.right`)}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-amber-600" />
                        <span className="text-amber-700 dark:text-amber-400">
                          {t(`item.${current.id}.miss`)}
                        </span>
                      </>
                    )}
                  </div>
                  <p style={{ color: 'var(--ink-secondary)' }}>{t(`item.${current.id}.why`)}</p>
                  <div className="mt-2.5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep((s) => s + 1)}
                      className="cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      {step === SORTER_ITEMS.length - 1 ? t('btn.seeAll') : t('btn.next')}
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {t('hint.pick')}
                </p>
              )}
            </div>
          )
        )}
      </div>
    </WidgetFrame>
  );
};

/* 2. ConnectorReachBuilder */
const SOURCES = ['storage', 'email', 'chat'] as const;

export const ConnectorReachBuilder: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('ConnectorReachBuilder', readingMode);
  const [on, setOn] = useState<Set<string>>(() => new Set(['storage']));

  const toggle = (s: string) => {
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
  };

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={() => setOn(new Set())}
      resetLabel={t('btn.reset')}
    >
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <h4 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
          {t('title')}
        </h4>
        <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
          {t('intro', { lead: t('intro.lead') })}
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              {t('label.toggle')} ({t(`count.${on.size}`)})
            </div>
            {SOURCES.map((s) => {
              const active = on.has(s);
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggle(s)}
                  className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border p-3 text-left text-xs transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  }}
                >
                  <div>
                    <div className="font-semibold" style={{ color: 'var(--ink)' }}>
                      {t(`source.${s}.name`)}
                    </div>
                    <div className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                      {t(`source.${s}.why`)}
                    </div>
                  </div>
                  <span
                    className="shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold"
                    style={{
                      borderColor: active ? 'var(--accent)' : 'var(--border)',
                      color: active ? 'var(--accent)' : 'var(--ink-muted)',
                    }}
                  >
                    {active ? t('state.on') : t('state.off')}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="flex flex-col justify-between rounded-xl border p-4 text-xs"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {t('label.request')}
              </div>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
                {t('baseRequest')}
                {SOURCES.filter((s) => on.has(s)).map((s) => (
                  <span
                    key={s}
                    className="rounded bg-sky-500/15 px-1 font-medium"
                    style={{ color: 'var(--ink)' }}
                  >
                    {t(`source.${s}.seg`)}
                  </span>
                ))}
                .
              </p>
            </div>
            <p className="mt-3 border-t pt-2.5 text-[11.5px]" style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
              {on.size === 0 ? t('why.none') : t('takeaway.lead')}
            </p>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 3. ResearchOrNot */
const ROUTE_QS = [
  { id: 'payroll', answer: 'research' },
  { id: 'stock', answer: 'websearch' },
  { id: 'sql', answer: 'thinking' },
  { id: 'offsite', answer: 'research' },
  { id: 'policy', answer: 'enterprise' },
] as const;
const DESTS = ['research', 'websearch', 'thinking', 'enterprise'] as const;
const UPGRADE_MOVES = [
  { id: 'goal', stronger: 'b' },
  { id: 'line', stronger: 'a' },
] as const;

export const ResearchOrNot: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('ResearchOrNot', readingMode);
  const [part, setPart] = useState<'route' | 'upgrade' | 'done'>('route');
  const [qIdx, setQIdx] = useState(0);
  const [pickedDest, setPickedDest] = useState<string | null>(null);
  const [mIdx, setMIdx] = useState(0);
  const [pickedMove, setPickedMove] = useState<'a' | 'b' | null>(null);

  const handleReset = () => {
    setPart('route');
    setQIdx(0);
    setPickedDest(null);
    setMIdx(0);
    setPickedMove(null);
  };

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang} onReset={handleReset}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
            {t('title')}
          </h4>
          {part !== 'done' && (
            <span className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
              {t('part', { n: part === 'route' ? 1 : 2 })} · {t(`part.${part}`)}
            </span>
          )}
        </div>

        {part === 'route' && (
          <div>
            <div className="mb-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
              {t('questionCount', { n: qIdx + 1, total: ROUTE_QS.length })}
            </div>
            <div
              className="rounded-xl border p-4 text-sm leading-relaxed"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
            >
              {t('quoted', { text: t(`q.${ROUTE_QS[qIdx].id}.text`) })}
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {DESTS.map((d) => {
                const isRight = d === ROUTE_QS[qIdx].answer;
                const isSel = d === pickedDest;
                return (
                  <button
                    key={d}
                    type="button"
                    disabled={Boolean(pickedDest)}
                    onClick={() => setPickedDest(d)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold ${
                      pickedDest ? '' : 'cursor-pointer hover:opacity-85'
                    }`}
                    style={{
                      borderColor: pickedDest
                        ? isRight
                          ? '#16a34a'
                          : isSel
                            ? '#dc2626'
                            : 'var(--border)'
                        : 'var(--border)',
                      backgroundColor: pickedDest
                        ? isRight
                          ? 'rgba(22,163,74,0.1)'
                          : isSel
                            ? 'rgba(220,38,38,0.08)'
                            : 'var(--surface-subtle)'
                        : 'var(--surface-subtle)',
                      color: 'var(--ink)',
                    }}
                  >
                    {t(`dest.${d}`)}
                  </button>
                );
              })}
            </div>

            {pickedDest && (
              <div
                className="mt-3 rounded-xl border p-3 text-xs"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
              >
                <div className="font-semibold" style={{ color: pickedDest === ROUTE_QS[qIdx].answer ? '#15803d' : '#b45309' }}>
                  {pickedDest === ROUTE_QS[qIdx].answer ? t('status.right') : t('status.close')}
                </div>
                <p className="mt-1" style={{ color: 'var(--ink-secondary)' }}>
                  <strong style={{ color: 'var(--ink)' }}>{t(`q.${ROUTE_QS[qIdx].id}.explain.lead`)}</strong>{' '}
                  {t(`q.${ROUTE_QS[qIdx].id}.explain`, { lead: '' }).trim()}
                </p>
                <div className="mt-2.5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setPickedDest(null);
                      if (qIdx < ROUTE_QS.length - 1) setQIdx((i) => i + 1);
                      else setPart('upgrade');
                    }}
                    className="cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    {qIdx < ROUTE_QS.length - 1 ? t('btn.nextQ') : t('btn.toUpgrade')}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {part === 'upgrade' && (
          <div>
            <p className="mb-2 text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {t('upgrade.intro')}
            </p>
            <div className="mb-2.5 text-xs font-semibold" style={{ color: 'var(--ink)' }}>
              {t(`move.${UPGRADE_MOVES[mIdx].id}.prompt`)}
            </div>
            <div className="space-y-2">
              {(['a', 'b'] as const).map((opt) => {
                const isStronger = opt === UPGRADE_MOVES[mIdx].stronger;
                const isSel = opt === pickedMove;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={Boolean(pickedMove)}
                    onClick={() => setPickedMove(opt)}
                    className={`block w-full rounded-xl border p-3 text-left text-xs leading-relaxed ${
                      pickedMove ? '' : 'cursor-pointer hover:opacity-85'
                    }`}
                    style={{
                      borderColor: pickedMove
                        ? isStronger
                          ? '#16a34a'
                          : isSel
                            ? '#dc2626'
                            : 'var(--border)'
                        : 'var(--border)',
                      backgroundColor: pickedMove
                        ? isStronger
                          ? 'rgba(22,163,74,0.1)'
                          : 'var(--surface-subtle)'
                        : 'var(--surface-subtle)',
                      color: 'var(--ink)',
                    }}
                  >
                    <span className="mr-1.5 font-bold uppercase">{opt}.</span>
                    {t(`move.${UPGRADE_MOVES[mIdx].id}.${opt}`)}
                  </button>
                );
              })}
            </div>

            {pickedMove && (
              <div
                className="mt-3 rounded-xl border p-3 text-xs"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
              >
                <div className="font-semibold" style={{ color: pickedMove === UPGRADE_MOVES[mIdx].stronger ? '#15803d' : '#b45309' }}>
                  {pickedMove === UPGRADE_MOVES[mIdx].stronger ? t('verdict.right') : t('verdict.other')}
                </div>
                <p className="mt-1" style={{ color: 'var(--ink-secondary)' }}>
                  <strong style={{ color: 'var(--ink)' }}>{t(`move.${UPGRADE_MOVES[mIdx].id}.explain.lead`)}</strong>{' '}
                  {t(`move.${UPGRADE_MOVES[mIdx].id}.explain`, { lead: '' }).trim()}
                </p>
                <div className="mt-2.5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setPickedMove(null);
                      if (mIdx < UPGRADE_MOVES.length - 1) setMIdx((i) => i + 1);
                      else setPart('done');
                    }}
                    className="cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    {mIdx < UPGRADE_MOVES.length - 1 ? t('btn.nextMove') : t('btn.finish')}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {part === 'done' && (
          <div
            className="rounded-xl border p-4 text-center text-xs"
            style={{ borderColor: 'rgba(22,163,74,0.35)', backgroundColor: 'rgba(22,163,74,0.08)' }}
          >
            <Check className="mx-auto mb-1.5 h-5 w-5 text-emerald-600" />
            <p className="font-medium" style={{ color: 'var(--ink)' }}>
              {t('summary', { rule: t('summary.rule') })}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-3 cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {t('btn.restart')}
            </button>
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};
