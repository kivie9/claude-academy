import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Play, RotateCcw } from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

/* ==========================================================================
   1. ContextMemoryTest (Lesson 04-02)
   ========================================================================== */

const MEMORY_WORDS_EN = [
  'lantern',
  'compass',
  'velvet',
  'harbor',
  'kettle',
  'glacier',
  'saddle',
  'meadow',
  'pebble',
  'ticket',
  'bridge',
  'candle',
  'mirror',
  'rocket',
  'anchor',
];

const MEMORY_WORDS_VI = [
  'đèn lồng',
  'la bàn',
  'nhung',
  'bến cảng',
  'ấm nước',
  'sông băng',
  'yên ngựa',
  'đồng cỏ',
  'viên sỏi',
  'vé tàu',
  'cây cầu',
  'ngọn nến',
  'tấm gương',
  'tên lửa',
  'mỏ neo',
];

const DISTRACTOR_WORDS_EN = ['blanket', 'pencil', 'orchard', 'whistle', 'tunnel', 'copper'];
const DISTRACTOR_WORDS_VI = ['chăn ấm', 'bút chì', 'vườn cây', 'tiếng còi', 'đường hầm', 'đồng đỏ'];

export const ContextMemoryTest: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('ContextMemoryTest', readingMode);
  const [phase, setPhase] = useState<'idle' | 'showing' | 'recall' | 'result'>('idle');
  const [wordIdx, setWordIdx] = useState(0);
  const [pickedIndices, setPickedIndices] = useState<Set<number>>(() => new Set());

  const words = lang === 'vi' ? MEMORY_WORDS_VI : MEMORY_WORDS_EN;
  const distractors = lang === 'vi' ? DISTRACTOR_WORDS_VI : DISTRACTOR_WORDS_EN;

  const gridItems = React.useMemo(() => {
    const combined = [
      ...words.map((w, i) => ({ label: w, origIdx: i })),
      ...distractors.map((w, i) => ({ label: w, origIdx: 100 + i })),
    ];
    // Deterministic shuffle so positions don't give away order
    return combined.sort((a, b) => {
      const ha = (a.origIdx * 37 + 13) % 29;
      const hb = (b.origIdx * 37 + 13) % 29;
      return ha - hb;
    });
  }, [words, distractors]);

  useEffect(() => {
    if (phase !== 'showing') return;
    if (wordIdx >= words.length) {
      setPhase('recall');
      return;
    }
    const timer = window.setTimeout(() => {
      setWordIdx((i) => i + 1);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [phase, wordIdx, words.length]);

  const handleReset = () => {
    setPhase('idle');
    setWordIdx(0);
    setPickedIndices(new Set());
  };

  const togglePick = (origIdx: number) => {
    setPickedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(origIdx)) next.delete(origIdx);
      else next.add(origIdx);
      return next;
    });
  };

  const countZone = (start: number, end: number) => {
    let hits = 0;
    for (let i = start; i < end; i++) {
      if (pickedIndices.has(i)) hits++;
    }
    return hits;
  };

  const primacy = countZone(0, 5);
  const middle = countZone(5, 10);
  const recency = countZone(10, 15);

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={handleReset}
    >
      <div
        className="rounded-2xl border p-5 sm:p-6 text-center space-y-4"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <h3
          className="font-serif-editorial text-lg font-medium"
          style={{ color: 'var(--ink)' }}
        >
          {t('title')}
        </h3>

        {phase === 'idle' && (
          <div className="space-y-4 py-2">
            <p className="mx-auto max-w-md text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t('intro')}
            </p>
            <button
              type="button"
              onClick={() => {
                setWordIdx(0);
                setPickedIndices(new Set());
                setPhase('showing');
              }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Play className="h-3.5 w-3.5" />
              <span>{t('showWords')}</span>
            </button>
          </div>
        )}

        {phase === 'showing' && (
          <div className="space-y-4 py-4">
            <div className="font-mono-tabular text-xs" style={{ color: 'var(--ink-muted)' }}>
              {wordIdx + 1} / {words.length}
            </div>
            <div
              className="mx-auto flex h-24 max-w-xs items-center justify-center rounded-2xl border font-serif-editorial text-2xl sm:text-3xl font-medium"
              style={{
                borderColor: 'var(--accent)',
                backgroundColor: 'var(--surface-tint)',
                color: 'var(--ink)',
              }}
            >
              {words[wordIdx]}
            </div>
            <button
              type="button"
              onClick={() => setPhase('recall')}
              className="text-xs underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('skipToRecall')}
            </button>
          </div>
        )}

        {phase === 'recall' && (
          <div className="space-y-4 text-left">
            <p className="text-center text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {t('recallPrompt')}
            </p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-7">
              {gridItems.map((item) => {
                const picked = pickedIndices.has(item.origIdx);
                return (
                  <button
                    key={item.origIdx}
                    type="button"
                    onClick={() => togglePick(item.origIdx)}
                    className="rounded-lg border px-2 py-2 text-xs font-medium transition-colors"
                    style={{
                      borderColor: picked ? 'var(--accent)' : 'var(--border)',
                      backgroundColor: picked ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                      color: picked ? 'var(--accent)' : 'var(--ink)',
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setPhase('result')}
                className="rounded-lg px-5 py-2 text-xs font-semibold text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                {t('checkResults')}
              </button>
            </div>
          </div>
        )}

        {phase === 'result' && (
          <div className="space-y-4 text-left">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: t('zone.primacy'), count: primacy, color: '#3b82f6' },
                { label: t('zone.middle'), count: middle, color: '#d97757' },
                { label: t('zone.recency'), count: recency, color: '#16a34a' },
              ].map((z) => (
                <div
                  key={z.label}
                  className="rounded-xl border p-3.5 text-center"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                >
                  <div className="text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                    {z.label}
                  </div>
                  <div className="mt-1 font-mono-tabular text-xl font-semibold" style={{ color: z.color }}>
                    {z.count} / 5
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t('resultNote')}
            </p>
            <div className="flex justify-center">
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
                <span>{t('tryAgain')}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   2. SerialPositionCurve (Lesson 04-02)
   ========================================================================== */

export const SerialPositionCurve: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('SerialPositionCurve', readingMode);

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <svg viewBox="0 0 420 200" className="w-full h-auto">
          {/* Middle danger band */}
          <rect
            x="145"
            y="24"
            width="130"
            height="136"
            rx="8"
            fill="rgba(217, 119, 87, 0.1)"
          />
          {/* Axes */}
          <line x1="48" y1="24" x2="48" y2="160" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="48" y1="160" x2="395" y2="160" stroke="var(--border-strong)" strokeWidth="1.5" />

          {/* U-shaped curve */}
          <path
            d="M 65 42 C 110 46, 138 132, 210 134 C 282 132, 310 54, 378 36"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Endpoint dots */}
          <circle cx="65" cy="42" r="4.5" fill="#3b82f6" />
          <circle cx="210" cy="134" r="4.5" fill="#d97757" />
          <circle cx="378" cy="36" r="4.5" fill="#16a34a" />

          {/* Labels */}
          <text x="72" y="34" fontSize="11" fontWeight="600" fill="#3b82f6">
            {t('primacy')}
          </text>
          <text x="210" y="118" fontSize="11" fontWeight="600" fill="#d97757" textAnchor="middle">
            {t('lostMiddle')}
          </text>
          <text x="372" y="28" fontSize="11" fontWeight="600" fill="#16a34a" textAnchor="end">
            {t('recency')}
          </text>

          <text x="220" y="182" fontSize="10.5" fill="var(--ink-muted)" textAnchor="middle">
            {t('xAxis')} →
          </text>
          <text
            x="20"
            y="95"
            fontSize="10.5"
            fill="var(--ink-muted)"
            textAnchor="middle"
            transform="rotate(-90 20 95)"
          >
            {t('yAxis')} →
          </text>
        </svg>
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   3. ContextPlacementPatterns (Lesson 04-02)
   ========================================================================== */

export const ContextPlacementPatterns: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('ContextPlacementPatterns', readingMode);

  const badStack = [
    { key: 'sys', highlight: 'none' },
    { key: 'm1', highlight: 'none' },
    { key: 'm2', highlight: 'none' },
    { key: 'dots', highlight: 'none' },
    { key: 'buried', highlight: 'danger' },
    { key: 'dots', highlight: 'none' },
    { key: 'm18', highlight: 'none' },
    { key: 'latest', highlight: 'none' },
  ];

  const goodStack = [
    { key: 'sys', highlight: 'none' },
    { key: 'upfront', highlight: 'safe' },
    { key: 'm1', highlight: 'none' },
    { key: 'm2', highlight: 'none' },
    { key: 'dots', highlight: 'none' },
    { key: 'm18', highlight: 'none' },
    { key: 'latest', highlight: 'none' },
    { key: 'repeated', highlight: 'safe' },
  ];

  const renderStack = (
    title: string,
    tone: 'danger' | 'safe',
    items: { key: string; highlight: string }[]
  ) => (
    <div
      className="rounded-2xl border p-4 space-y-2.5"
      style={{
        borderColor: tone === 'danger' ? 'rgba(220, 38, 38, 0.3)' : 'rgba(22, 163, 74, 0.3)',
        backgroundColor: 'var(--surface)',
      }}
    >
      <div
        className="text-xs font-semibold"
        style={{ color: tone === 'danger' ? '#dc2626' : '#15803d' }}
      >
        {title}
      </div>
      <div className="space-y-1.5">
        {items.map((it, idx) => {
          if (it.key === 'dots') {
            return (
              <div key={idx} className="text-center text-xs" style={{ color: 'var(--ink-muted)' }}>
                ⋮
              </div>
            );
          }
          const isDanger = it.highlight === 'danger';
          const isSafe = it.highlight === 'safe';
          return (
            <div
              key={idx}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium"
              style={{
                borderColor: isDanger
                  ? 'rgba(220, 38, 38, 0.4)'
                  : isSafe
                    ? 'rgba(22, 163, 74, 0.4)'
                    : 'var(--border)',
                backgroundColor: isDanger
                  ? 'rgba(220, 38, 38, 0.08)'
                  : isSafe
                    ? 'rgba(22, 163, 74, 0.1)'
                    : 'var(--surface-subtle)',
                color: isDanger
                  ? '#b91c1c'
                  : isSafe
                    ? '#15803d'
                    : 'var(--ink-secondary)',
              }}
            >
              {t(`stack.${it.key}`)}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div className="grid gap-4 md:grid-cols-2">
        {renderStack(t('dangerousTitle'), 'danger', badStack)}
        {renderStack(t('saferTitle'), 'safe', goodStack)}
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   4. LetterVsSpiritScenarios (Lesson 05-02)
   ========================================================================== */

type ScenarioId = 'shorter' | 'professional' | 'detail';
const SCENARIO_IDS: ScenarioId[] = ['shorter', 'professional', 'detail'];

export const LetterVsSpiritScenarios: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('LetterVsSpiritScenarios', readingMode);
  const [activeTab, setActiveTab] = useState<ScenarioId | 'summary'>('shorter');
  const [steps, setSteps] = useState<Record<ScenarioId, number>>({
    shorter: 1,
    professional: 1,
    detail: 1,
  });

  const allCompleted = SCENARIO_IDS.every((id) => steps[id] >= 5);

  const handleReset = () => {
    setActiveTab('shorter');
    setSteps({ shorter: 1, professional: 1, detail: 1 });
  };

  const currentScenario = activeTab === 'summary' ? null : activeTab;
  const currentStep = currentScenario ? steps[currentScenario] : 1;

  const advance = () => {
    if (!currentScenario) return;
    if (currentStep < 5) {
      setSteps((prev) => ({ ...prev, [currentScenario]: currentStep + 1 }));
    } else {
      const idx = SCENARIO_IDS.indexOf(currentScenario);
      if (idx < SCENARIO_IDS.length - 1) {
        setActiveTab(SCENARIO_IDS[idx + 1]);
      } else {
        setActiveTab('summary');
      }
    }
  };

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={handleReset}
    >
      <div
        className="rounded-2xl border p-4 sm:p-6 space-y-4"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div>
          <h3
            className="font-serif-editorial text-lg sm:text-xl font-medium"
            style={{ color: 'var(--ink)' }}
          >
            {t('title')}
          </h3>
          <p className="mt-1 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {t('subtitle')}
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex flex-wrap gap-1.5 border-b pb-3" style={{ borderColor: 'var(--border)' }}>
          {SCENARIO_IDS.map((id) => {
            const active = activeTab === id;
            const done = steps[id] >= 5;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {done && <Check className="h-3 w-3 text-emerald-600" />}
                <span>{t(`tab.${id}`)}</span>
              </button>
            );
          })}

          <button
            type="button"
            disabled={!allCompleted}
            onClick={() => setActiveTab('summary')}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-40"
            style={{
              borderColor: activeTab === 'summary' ? 'var(--accent)' : 'var(--border)',
              backgroundColor:
                activeTab === 'summary' ? 'var(--accent-soft)' : 'var(--surface-subtle)',
              color: activeTab === 'summary' ? 'var(--accent)' : 'var(--ink-secondary)',
            }}
          >
            {t('tab.summary')}
          </button>
        </div>

        {activeTab === 'summary' ? (
          <div className="space-y-3">
            <h4
              className="font-serif-editorial text-base sm:text-lg font-medium"
              style={{ color: 'var(--ink)' }}
            >
              {t('summary.headline')}
            </h4>
            <div className="grid gap-3 md:grid-cols-3">
              {SCENARIO_IDS.map((id) => (
                <div
                  key={id}
                  className="rounded-xl border p-3.5 text-xs space-y-1.5"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface-subtle)',
                  }}
                >
                  <div className="font-semibold" style={{ color: 'var(--ink)' }}>
                    &ldquo;{t(`tab.${id}`)}&rdquo;
                  </div>
                  <p className="leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {t(`summary.${id}`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          currentScenario && (
            <div className="space-y-4">
              {/* Step dots */}
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    disabled={n > currentStep}
                    onClick={() =>
                      setSteps((prev) => ({ ...prev, [currentScenario]: n }))
                    }
                    aria-label={`Step ${n}`}
                    className="h-2 w-5 rounded-full transition-colors disabled:opacity-40"
                    style={{
                      backgroundColor:
                        n <= currentStep ? 'var(--accent)' : 'var(--border-strong)',
                    }}
                  />
                ))}
                <span className="ml-2 font-mono-tabular text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {currentStep} / 5
                </span>
              </div>

              {/* Prompt / Step 1 */}
              <div className="text-xs sm:text-sm font-medium" style={{ color: 'var(--ink)' }}>
                {t(`${currentScenario}.intro`)}
              </div>

              {/* Artifact card (Original -> Literal -> Improved) */}
              <div
                className="rounded-xl border p-4 text-xs sm:text-[13px] leading-relaxed space-y-2"
                style={{
                  borderColor: currentStep === 4 ? 'rgba(22, 163, 74, 0.35)' : 'var(--border)',
                  backgroundColor:
                    currentStep === 4 ? 'rgba(22, 163, 74, 0.06)' : 'var(--surface-subtle)',
                  color: 'var(--ink-prose)',
                }}
              >
                <div
                  className="text-[10px] font-semibold uppercase tracking-wider"
                  style={{
                    color:
                      currentStep === 4
                        ? '#15803d'
                        : currentStep >= 2
                          ? 'var(--accent)'
                          : 'var(--ink-muted)',
                  }}
                >
                  {currentStep === 1
                    ? t('badge.original')
                    : currentStep < 4
                      ? t('badge.literal')
                      : t('badge.goalDriven')}
                </div>

                <div className="whitespace-pre-line">
                  {currentStep === 1
                    ? t(`${currentScenario}.original`)
                    : currentStep < 4
                      ? t(`${currentScenario}.literal`)
                      : t(`${currentScenario}.improved`)}
                </div>

                {currentStep >= 2 && currentStep < 4 && (
                  <div className="pt-1 text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                    {t(`${currentScenario}.literalNote`)}
                  </div>
                )}
                {currentStep >= 4 && (
                  <div className="pt-1 text-xs font-medium" style={{ color: '#15803d' }}>
                    {t(`${currentScenario}.improvedNote`)}
                  </div>
                )}
              </div>

              {/* Step 3+: Real goal */}
              {currentStep >= 3 && (
                <div
                  className="rounded-xl border px-4 py-3 text-xs leading-relaxed"
                  style={{
                    borderColor: 'var(--accent)',
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--ink)',
                  }}
                >
                  <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                    {t('realGoalLabel')}:{' '}
                  </span>
                  <span>{t(`${currentScenario}.goal`)}</span>
                </div>
              )}

              {/* Step 5: Takeaway */}
              {currentStep >= 5 && (
                <div
                  className="rounded-xl border px-4 py-3 text-xs leading-relaxed"
                  style={{
                    borderColor: 'var(--tip-border)',
                    backgroundColor: 'var(--tip-bg)',
                    color: 'var(--tip-ink)',
                  }}
                >
                  <span className="font-semibold">{t('takeawayLabel')}: </span>
                  <span>{t(`${currentScenario}.takeaway`)}</span>
                </div>
              )}

              <button
                type="button"
                onClick={advance}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <span>
                  {currentStep === 1
                    ? t('cta.literal')
                    : currentStep === 2
                      ? t('cta.goal')
                      : currentStep === 3
                        ? t('cta.improved')
                        : currentStep === 4
                          ? t('cta.takeaway')
                          : SCENARIO_IDS.indexOf(currentScenario) < SCENARIO_IDS.length - 1
                            ? t('cta.nextScenario')
                            : t('cta.summary')}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )
        )}
      </div>
    </WidgetFrame>
  );
};
