import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Plus, RotateCcw, Sparkles } from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

/* ==========================================================================
   1. MarkovPhoneSim ("Send a Text")
   ========================================================================== */

const PHONE_NEXT_MAP: Record<string, string[]> = {
  think: ['we', 'the', 'that'],
  we: ['should', 'need', 'can'],
  the: ['build', 'team', 'logs'],
  that: ['sounds', 'makes', 'might'],
  should: ['probably', 'check', 'wait'],
  need: ['to', 'more', 'some'],
  can: ['ship', 'check', 'test'],
  build: ['is', 'right', 'before'],
  team: ['and', 'first', 'today'],
  logs: ['and', 'first', 'now'],
  sounds: ['good', 'like', 'right'],
  makes: ['sense', 'it', 'total'],
  might: ['work', 'help', 'be'],
  probably: ['ship', 'wait', 'check'],
  check: ['with', 'the', 'again'],
  wait: ['until', 'for', 'a'],
  to: ['check', 'test', 'fix'],
  more: ['time', 'logs', 'testing'],
  some: ['help', 'logs', 'tests'],
  ship: ['it', 'today', 'now'],
  test: ['it', 'first', 'again'],
  with: ['the', 'everyone', 'ops'],
  good: ['to', 'for', 'now'],
  it: ['today', 'soon', 'first'],
};

export const MarkovPhoneSim: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('MarkovPhoneSim', readingMode);
  const [words, setWords] = useState<string[]>(['i', 'think']);

  const lastWord = words[words.length - 1];
  const suggestions = PHONE_NEXT_MAP[lastWord] || ['and', 'check', 'soon'];
  const maxed = words.length >= 14;

  const handleReset = () => setWords(['i', 'think']);

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={handleReset}
      resetLabel={t('startOver')}
    >
      <div
        className="mx-auto max-w-md rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        {/* Chat bubbles */}
        <div
          className="rounded-xl border p-3.5 space-y-3"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
        >
          <div className="flex justify-start">
            <div
              className="max-w-[85%] rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs sm:text-[13px]"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink)' }}
            >
              {t('incoming')}
            </div>
          </div>

          <div className="flex justify-end">
            <div
              className="max-w-[88%] rounded-2xl rounded-br-sm px-3.5 py-2 text-xs sm:text-[13px] font-medium text-white"
              style={{ backgroundColor: '#2563eb' }}
            >
              <span>{words.join(' ')} </span>
              <span className="inline-block w-0.5 h-3.5 align-middle bg-white/85 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Suggestion chips */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {!maxed ? (
            suggestions.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWords((prev) => [...prev, w])}
                className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors hover:opacity-85"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface-subtle)',
                  color: 'var(--ink)',
                }}
              >
                {w}
              </button>
            ))
          ) : (
            <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              {t('maxReached')}
            </span>
          )}
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   2. MarkovTrainMatrix ("Training" Your Model)
   ========================================================================== */

const TRAIN_MESSAGES: string[] = [
  'i think we should probably ship it',
  'i think that sounds good',
  'i think we should probably wait',
  'we should check with the team',
  'that sounds good to me',
];

export const MarkovTrainMatrix: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('MarkovTrainMatrix', readingMode);
  const [addedCount, setAddedCount] = useState(0);

  const { rows, cols, counts } = useMemo(() => {
    const map = new Map<string, Map<string, number>>();
    const rowSet = new Set<string>();
    const colSet = new Set<string>();

    for (let i = 0; i < addedCount; i++) {
      const tokens = TRAIN_MESSAGES[i].split(' ');
      for (let j = 0; j < tokens.length - 1; j++) {
        const cur = tokens[j];
        const nxt = tokens[j + 1];
        rowSet.add(cur);
        colSet.add(nxt);
        if (!map.has(cur)) map.set(cur, new Map());
        const inner = map.get(cur)!;
        inner.set(nxt, (inner.get(nxt) || 0) + 1);
      }
    }
    return {
      rows: Array.from(rowSet),
      cols: Array.from(colSet),
      counts: map,
    };
  }, [addedCount]);

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={() => setAddedCount(0)}
    >
      <div
        className="rounded-2xl border p-4 sm:p-5 space-y-4"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <ol className="space-y-1.5 text-xs sm:text-[13px] font-mono-tabular">
          {TRAIN_MESSAGES.map((msg, idx) => {
            const added = idx < addedCount;
            const isLatest = idx === addedCount - 1;
            return (
              <li
                key={msg}
                className="flex items-center justify-between gap-2 rounded-lg border px-3 py-1.5 transition-colors"
                style={{
                  borderColor: isLatest
                    ? 'var(--accent)'
                    : added
                      ? 'var(--border-strong)'
                      : 'var(--border)',
                  backgroundColor: isLatest
                    ? 'var(--accent-soft)'
                    : added
                      ? 'var(--surface-tint)'
                      : 'var(--surface-subtle)',
                  color: added ? 'var(--ink)' : 'var(--ink-muted)',
                }}
              >
                <span>
                  {idx + 1}. &ldquo;{msg}&rdquo;
                </span>
                {added && (
                  <span
                    className="text-[10px] font-sans font-semibold uppercase tracking-wider"
                    style={{ color: isLatest ? 'var(--accent)' : 'var(--success)' }}
                  >
                    ✓
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <div className="flex flex-wrap items-center gap-2">
          {addedCount < TRAIN_MESSAGES.length && (
            <button
              type="button"
              onClick={() => setAddedCount((c) => Math.min(TRAIN_MESSAGES.length, c + 1))}
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{t('addMessage', { n: addedCount + 1 })}</span>
            </button>
          )}
          {addedCount < TRAIN_MESSAGES.length && (
            <button
              type="button"
              onClick={() => setAddedCount(TRAIN_MESSAGES.length)}
              className="rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:opacity-85"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-subtle)',
                color: 'var(--ink-secondary)',
              }}
            >
              {t('addAll')}
            </button>
          )}
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            {t('matrixTitle')}
          </h4>
          {addedCount === 0 ? (
            <p className="mt-2 text-xs italic" style={{ color: 'var(--ink-muted)' }}>
              {t('matrixEmpty')}
            </p>
          ) : (
            <div className="mt-2 overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--border)' }}>
              <table className="w-full border-collapse text-[11px] font-mono-tabular">
                <thead>
                  <tr style={{ backgroundColor: 'var(--surface-subtle)' }}>
                    <th className="border-b px-2 py-1.5 text-left" style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}>
                      {t('curNext')}
                    </th>
                    {cols.map((c) => (
                      <th key={c} className="border-b px-2 py-1.5 text-center" style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r} className="border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                      <td className="px-2 py-1.5 font-semibold" style={{ color: 'var(--ink)' }}>
                        {r}
                      </td>
                      {cols.map((c) => {
                        const val = counts.get(r)?.get(c) || 0;
                        return (
                          <td
                            key={c}
                            className="px-2 py-1.5 text-center"
                            style={{
                              color: val > 0 ? 'var(--accent)' : 'var(--ink-muted)',
                              fontWeight: val > 0 ? 700 : 400,
                              backgroundColor: val > 0 ? 'var(--accent-soft)' : 'transparent',
                            }}
                          >
                            {val > 0 ? val : '·'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   3. MarkovSamplingLab ("Do Some Sampling")
   ========================================================================== */

const SAMPLE_PROBS: Record<string, { word: string; pct: number }[]> = {
  i: [{ word: 'think', pct: 100 }],
  think: [
    { word: 'we', pct: 67 },
    { word: 'that', pct: 33 },
  ],
  we: [{ word: 'should', pct: 100 }],
  should: [
    { word: 'probably', pct: 67 },
    { word: 'check', pct: 33 },
  ],
  probably: [
    { word: 'ship', pct: 50 },
    { word: 'wait', pct: 50 },
  ],
  ship: [{ word: 'it', pct: 100 }],
  that: [{ word: 'sounds', pct: 100 }],
  sounds: [{ word: 'good', pct: 100 }],
  good: [{ word: 'to', pct: 100 }],
  to: [{ word: 'me', pct: 100 }],
  check: [{ word: 'with', pct: 100 }],
  with: [{ word: 'the', pct: 100 }],
  the: [{ word: 'team', pct: 100 }],
};

export const MarkovSamplingLab: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('MarkovSamplingLab', readingMode);
  const [tokens, setTokens] = useState<string[]>(['i']);

  const current = tokens[tokens.length - 1];
  const options = SAMPLE_PROBS[current] || [];

  const handleReset = () => setTokens(['i']);

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={handleReset}
      resetLabel={t('startOver')}
    >
      <div
        className="rounded-2xl border p-4 sm:p-5 space-y-4"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div
          className="rounded-xl border px-4 py-3 font-mono-tabular text-sm sm:text-base"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-subtle)',
            color: 'var(--ink)',
          }}
        >
          {tokens.join(' ')}{' '}
          {options.length > 0 ? (
            <span
              className="inline-block rounded px-1.5 py-0.5 text-xs font-semibold"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              _
            </span>
          ) : (
            <span className="text-xs" style={{ color: 'var(--success)' }}>
              ({t('endOfSentence')})
            </span>
          )}
        </div>

        {options.length > 0 ? (
          <div className="space-y-2">
            <div className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {t('afterWord', { word: current })}
            </div>
            <div className="space-y-2">
              {options.map((opt) => (
                <button
                  key={opt.word}
                  type="button"
                  onClick={() => setTokens((prev) => [...prev, opt.word])}
                  className="flex w-full items-center gap-3 rounded-xl border px-3.5 py-2 text-left text-xs transition-colors hover:opacity-90"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface-subtle)',
                  }}
                >
                  <span className="w-20 font-mono-tabular font-semibold" style={{ color: 'var(--ink)' }}>
                    {opt.word}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${opt.pct}%`, backgroundColor: 'var(--accent)' }}
                    />
                  </div>
                  <span className="w-10 text-right font-mono-tabular font-semibold" style={{ color: 'var(--accent)' }}>
                    {opt.pct}%
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface-subtle)',
              color: 'var(--ink)',
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t('startOver')}</span>
          </button>
        )}
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   4. MarkovScaleUp ("Scale it up")
   ========================================================================== */

interface ScaleSnapshot {
  messages: number;
  uniqueWords: number;
  contexts: number;
  transitions: number;
  maxOptions: number;
  dist: Record<string, { word: string; pct: number }[]>;
}

function computeSnapshot(messages: number): ScaleSnapshot {
  const ratio = (messages - 5) / (169 - 5);
  const lerp = (a: number, b: number) => Math.round(a + (b - a) * ratio);
  return {
    messages,
    uniqueWords: lerp(17, 530),
    contexts: lerp(13, 426),
    transitions: lerp(24, 1013),
    maxOptions: lerp(2, 88),
    dist: {
      probably:
        messages < 15
          ? [
              { word: 'ship', pct: 50 },
              { word: 'wait', pct: 50 },
            ]
          : messages < 60
            ? [
                { word: 'wait', pct: 38 },
                { word: 'ship', pct: 31 },
                { word: 'check', pct: 19 },
                { word: 'test', pct: 12 },
              ]
            : [
                { word: 'need', pct: 28 },
                { word: 'should', pct: 22 },
                { word: 'wait', pct: 18 },
                { word: 'ship', pct: 16 },
                { word: 'have', pct: 16 },
              ],
      think:
        messages < 15
          ? [
              { word: 'we', pct: 67 },
              { word: 'that', pct: 33 },
            ]
          : [
              { word: 'we', pct: 32 },
              { word: 'the', pct: 21 },
              { word: 'it', pct: 19 },
              { word: 'that', pct: 16 },
              { word: 'i', pct: 12 },
            ],
      should:
        messages < 15
          ? [
              { word: 'probably', pct: 67 },
              { word: 'check', pct: 33 },
            ]
          : [
              { word: 'probably', pct: 34 },
              { word: 'be', pct: 24 },
              { word: 'check', pct: 22 },
              { word: 'have', pct: 20 },
            ],
      a:
        messages < 25
          ? [
              { word: 'good', pct: 50 },
              { word: 'quick', pct: 50 },
            ]
          : [
              { word: 'dentist', pct: 12 },
              { word: 'recurring', pct: 12 },
              { word: 'security', pct: 11 },
              { word: 'quick', pct: 9 },
              { word: 'few', pct: 8 },
            ],
    },
  };
}

export const MarkovScaleUp: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('MarkovScaleUp', readingMode);
  const [msgCount, setMsgCount] = useState(5);
  const [focusWord, setFocusWord] = useState<'probably' | 'think' | 'should' | 'a'>('probably');

  const snap = useMemo(() => computeSnapshot(msgCount), [msgCount]);
  const dist = snap.dist[focusWord] || [];

  const stats = [
    { label: t('stat.messages'), val: snap.messages },
    { label: t('stat.uniqueWords'), val: snap.uniqueWords },
    { label: t('stat.contexts'), val: snap.contexts },
    { label: t('stat.transitions'), val: snap.transitions },
    { label: t('stat.maxOptions'), val: snap.maxOptions },
  ];

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={() => setMsgCount(5)}
    >
      <div
        className="rounded-2xl border p-4 sm:p-5 space-y-4"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        {/* Increment buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { label: '+ 1', delta: 1 },
            { label: '+ 10', delta: 10 },
            { label: '+ 50', delta: 50 },
          ].map((btn) => (
            <button
              key={btn.label}
              type="button"
              disabled={msgCount >= 169}
              onClick={() => setMsgCount((c) => Math.min(169, c + btn.delta))}
              className="rounded-lg border px-3 py-1.5 text-xs font-semibold font-mono-tabular transition-colors hover:opacity-85"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-subtle)',
                color: 'var(--ink)',
              }}
            >
              {btn.label}
            </button>
          ))}
          <button
            type="button"
            disabled={msgCount >= 169}
            onClick={() => setMsgCount(169)}
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            {t('allMessages')}
          </button>
        </div>

        {/* 5 Stat counters */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border px-3 py-2 text-center"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-subtle)',
              }}
            >
              <div className="font-mono-tabular text-base font-semibold" style={{ color: 'var(--ink)' }}>
                {s.val}
              </div>
              <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Word selector + distribution */}
        <div
          className="rounded-xl border p-3.5 space-y-2.5"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span style={{ color: 'var(--ink-secondary)' }}>{t('afterLabel')}</span>
            {(['probably', 'think', 'should', 'a'] as const).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setFocusWord(w)}
                className="rounded-md border px-2 py-0.5 font-mono-tabular font-semibold transition-colors"
                style={{
                  borderColor: focusWord === w ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: focusWord === w ? 'var(--accent-soft)' : 'var(--surface)',
                  color: focusWord === w ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                &ldquo;{w}&rdquo;
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            {dist.map((item) => (
              <div key={item.word} className="flex items-center gap-2.5 text-xs">
                <span className="w-20 font-mono-tabular" style={{ color: 'var(--ink)' }}>
                  {item.word}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${item.pct}%`, backgroundColor: 'var(--accent)' }}
                  />
                </div>
                <span className="w-9 text-right font-mono-tabular" style={{ color: 'var(--ink-secondary)' }}>
                  {item.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   5. MarkovKnobsLab ("The knobs")
   ========================================================================== */

type InstinctId = 'greedy' | 'faithful' | 'boost' | 'topp' | 'topk' | 'goblin';

const INSTINCT_IDS: InstinctId[] = ['greedy', 'faithful', 'boost', 'topp', 'topk', 'goblin'];

const BASE_CANDIDATES: { word: string; logit: number }[] = [
  { word: 'we', logit: 2.2 },
  { word: 'the', logit: 1.5 },
  { word: 'i', logit: 1.1 },
  { word: 'that', logit: 0.7 },
  { word: 'it', logit: 0.3 },
  { word: 'you', logit: -0.2 },
];

export const MarkovKnobsLab: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('MarkovKnobsLab', readingMode);
  const [instinct, setInstinct] = useState<InstinctId | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [temperature, setTemperature] = useState(1.0);
  const [trimMode, setTrimMode] = useState<'none' | 'topk' | 'topp'>('none');
  const [topK, setTopK] = useState(3);
  const [topP, setTopP] = useState(0.9);
  const [sampledWord, setSampledWord] = useState<string | null>(null);
  const [mappingOpen, setMappingOpen] = useState(false);

  const computed = useMemo(() => {
    const temp = Math.max(0.1, temperature);
    const exps = BASE_CANDIDATES.map((c) => ({
      word: c.word,
      val: Math.exp(c.logit / temp),
    }));
    const sum = exps.reduce((acc, x) => acc + x.val, 0);
    const raw = exps.map((x) => ({
      word: x.word,
      prob: x.val / sum,
      kept: true,
    }));

    if (trimMode === 'topk') {
      raw.forEach((item, i) => {
        item.kept = i < topK;
      });
    } else if (trimMode === 'topp') {
      let cum = 0;
      raw.forEach((item, i) => {
        if (i === 0 || cum < topP) {
          item.kept = true;
          cum += item.prob;
        } else {
          item.kept = false;
        }
      });
    }

    const keptSum = raw.reduce((acc, x) => acc + (x.kept ? x.prob : 0), 0) || 1;
    return raw.map((x) => ({
      ...x,
      finalProb: x.kept ? x.prob / keptSum : 0,
    }));
  }, [temperature, trimMode, topK, topP]);

  const handleGenerate = () => {
    const r = Math.random();
    let acc = 0;
    for (const item of computed) {
      if (!item.kept) continue;
      acc += item.finalProb;
      if (r <= acc) {
        setSampledWord(item.word);
        return;
      }
    }
    setSampledWord(computed[0].word);
  };

  const handleReset = () => {
    setInstinct(null);
    setRevealed(false);
    setTemperature(1.0);
    setTrimMode('none');
    setTopK(3);
    setTopP(0.9);
    setSampledWord(null);
    setMappingOpen(false);
  };

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={handleReset}
    >
      <div
        className="rounded-2xl border p-4 sm:p-5 space-y-4"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        {!revealed ? (
          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-medium" style={{ color: 'var(--ink)' }}>
              {t('pollPrompt')}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {INSTINCT_IDS.map((id) => {
                const active = instinct === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setInstinct(id)}
                    className="rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors"
                    style={{
                      borderColor: active ? 'var(--accent)' : 'var(--border)',
                      backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                      color: 'var(--ink)',
                    }}
                  >
                    {t(`instinct.${id}.label`)}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              disabled={!instinct}
              onClick={() => setRevealed(true)}
              className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition-opacity disabled:opacity-45"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {t('showKnobs')}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {/* Left: Live probabilities & Generate */}
              <div
                className="rounded-xl border p-3.5 space-y-3"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                    {t('afterThink')}
                  </span>
                  <button
                    type="button"
                    onClick={handleGenerate}
                    className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>{t('generate')}</span>
                  </button>
                </div>

                <div
                  className="rounded-lg border px-3 py-2 font-mono-tabular text-xs"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink)',
                  }}
                >
                  i think{' '}
                  <span style={{ color: 'var(--accent)', fontWeight: 700 }}>
                    {sampledWord || '___'}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {computed.map((item) => {
                    const pct = Math.round(item.finalProb * 100);
                    return (
                      <div
                        key={item.word}
                        className={`flex items-center gap-2 text-xs ${item.kept ? '' : 'opacity-35'}`}
                      >
                        <span className="w-12 font-mono-tabular" style={{ color: 'var(--ink)' }}>
                          {item.word}
                        </span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: item.kept ? 'var(--accent)' : 'var(--ink-muted)',
                            }}
                          />
                        </div>
                        <span className="w-9 text-right font-mono-tabular" style={{ color: 'var(--ink-secondary)' }}>
                          {pct}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right: Temperature & Tail trimming */}
              <div className="space-y-3">
                <div
                  className="rounded-xl border p-3.5 space-y-2"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                      Temperature
                    </span>
                    <span className="font-mono-tabular font-semibold" style={{ color: 'var(--accent)' }}>
                      {temperature.toFixed(2)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.1}
                    max={2.0}
                    step={0.05}
                    value={temperature}
                    onChange={(e) => setTemperature(Number(e.target.value))}
                    className="w-full accent-[var(--accent)]"
                  />
                  <div className="flex justify-between text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    <span>{t('focused')}</span>
                    <span>{t('random')}</span>
                  </div>
                </div>

                <div
                  className="rounded-xl border p-3.5 space-y-2.5"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                >
                  <div className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                    {t('tailTrimming')}
                  </div>
                  <div className="flex gap-1.5">
                    {(['none', 'topk', 'topp'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setTrimMode(m)}
                        className="flex-1 rounded-lg border py-1.5 text-xs font-medium transition-colors"
                        style={{
                          borderColor: trimMode === m ? 'var(--accent)' : 'var(--border)',
                          backgroundColor: trimMode === m ? 'var(--accent-soft)' : 'var(--surface)',
                          color: trimMode === m ? 'var(--accent)' : 'var(--ink-secondary)',
                        }}
                      >
                        {m === 'none' ? t('trimNone') : m === 'topk' ? 'Top-k' : 'Top-p'}
                      </button>
                    ))}
                  </div>

                  {trimMode === 'topk' && (
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                        <span>{t('topWords')}</span>
                        <span className="font-mono-tabular font-semibold">{topK}</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={6}
                        step={1}
                        value={topK}
                        onChange={(e) => setTopK(Number(e.target.value))}
                        className="w-full accent-[var(--accent)]"
                      />
                    </div>
                  )}

                  {trimMode === 'topp' && (
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                        <span>{t('probMass')}</span>
                        <span className="font-mono-tabular font-semibold">{topP.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min={0.3}
                        max={1.0}
                        step={0.05}
                        value={topP}
                        onChange={(e) => setTopP(Number(e.target.value))}
                        className="w-full accent-[var(--accent)]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {instinct && (
              <div
                className="rounded-xl border"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
              >
                <button
                  type="button"
                  onClick={() => setMappingOpen((v) => !v)}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-medium"
                  style={{ color: 'var(--ink)' }}
                >
                  <span>{t('mappingTitle')}</span>
                  {mappingOpen ? (
                    <ChevronDown className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5" />
                  )}
                </button>
                {mappingOpen && (
                  <div
                    className="border-t px-3.5 py-2.5 text-xs space-y-1"
                    style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                  >
                    <div>
                      <strong>{t('yourPick')}</strong> {t(`instinct.${instinct}.label`)}
                    </div>
                    <div style={{ color: 'var(--accent)' }}>
                      <strong>{t('mapsTo')}</strong> {t(`instinct.${instinct}.maps`)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   6. MarkovBridgeCompare ("The bridge")
   ========================================================================== */

export const MarkovBridgeCompare: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('MarkovBridgeCompare', readingMode);

  const sampleBars = [
    { word: 'we', pct: 32 },
    { word: 'the', pct: 16 },
    { word: 'i', pct: 11 },
  ];

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div className="grid gap-4 md:grid-cols-2">
        {(['markov', 'llm'] as const).map((side) => (
          <div
            key={side}
            className="rounded-2xl border p-4 sm:p-5 space-y-3"
            style={{
              borderColor: side === 'llm' ? 'var(--accent)' : 'var(--border)',
              backgroundColor: 'var(--surface)',
            }}
          >
            <div className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              {t(`${side}.title`)}
            </div>

            <div className="space-y-2.5 text-xs">
              <div
                className="rounded-lg border p-2.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
              >
                <div className="font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  1. {t('step1')}
                </div>
                <div className="mt-0.5" style={{ color: 'var(--ink)' }}>
                  {t(`${side}.step1`)}
                </div>
              </div>

              <div
                className="rounded-lg border p-2.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
              >
                <div className="font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  2. {t('step2')}
                </div>
                <div className="mt-0.5 leading-relaxed" style={{ color: 'var(--ink)' }}>
                  {t(`${side}.step2`)}
                </div>
              </div>

              <div
                className="rounded-lg border p-2.5 space-y-1.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    3. {t('step3')}
                  </span>
                  {side === 'llm' && (
                    <span
                      className="rounded px-1.5 py-0.5 text-[10px] font-semibold"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {t('sameProcess')}
                    </span>
                  )}
                </div>
                {sampleBars.map((b) => (
                  <div key={b.word} className="flex items-center gap-2 font-mono-tabular">
                    <span className="w-8" style={{ color: 'var(--ink)' }}>
                      {b.word}
                    </span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${b.pct * 2.5}%`, backgroundColor: 'var(--accent)' }}
                      />
                    </div>
                    <span style={{ color: 'var(--ink-secondary)' }}>{b.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </WidgetFrame>
  );
};
