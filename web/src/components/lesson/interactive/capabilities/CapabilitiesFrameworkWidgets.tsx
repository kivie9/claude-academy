import React, { useState } from 'react';
import {
  ArrowRight,
  Cpu,
  Globe,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';
import { ClaudeSparkBadge } from '../claudetag/ClaudeTagShared';

type PropertyKey = 'inference' | 'globe' | 'chip' | 'knobs';

const PICTO_URLS: Record<PropertyKey, string> = {
  inference: 'https://academy.claude.com/assets/v1/pictoInference-erlax6xg.png',
  globe: 'https://academy.claude.com/assets/v1/pictoGlobe-m728bgxx.png',
  chip: 'https://academy.claude.com/assets/v1/pictoChip-n1862015.png',
  knobs: 'https://academy.claude.com/assets/v1/pictoKnobs-l02c6wf6.png',
};

const PropertyPictogram: React.FC<{ prop: PropertyKey; size?: number }> = ({
  prop,
  size = 28,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const Icon =
      prop === 'inference'
        ? Sparkles
        : prop === 'globe'
          ? Globe
          : prop === 'chip'
            ? Cpu
            : SlidersHorizontal;
    return <Icon className="h-5 w-5" style={{ color: 'var(--accent)' }} />;
  }

  return (
    <img
      src={PICTO_URLS[prop]}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      className="object-contain"
      style={{ width: size, height: size }}
    />
  );
};

/* ==========================================================================
   1. CapabilitiesLimitationsFramework (Lessons 01-02 & 06-02)
   ========================================================================== */

const FRAMEWORK_PROPS: PropertyKey[] = ['inference', 'globe', 'chip', 'knobs'];

export const CapabilitiesLimitationsFramework: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('CapabilitiesLimitationsFramework', readingMode);
  const [selected, setSelected] = useState<PropertyKey | null>(null);

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <h3
          className="font-serif-editorial text-lg sm:text-xl font-medium"
          style={{ color: 'var(--ink)' }}
        >
          {t('title')}
        </h3>
        <p className="mt-1 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {t('subtitle')}
        </p>

        {/* Legend bar */}
        <div className="mt-4 flex items-center gap-3">
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.12em]"
            style={{ color: '#3b82f6' }}
          >
            {t('legend.capability')}
          </span>
          <div
            className="h-2 flex-1 rounded-full"
            style={{
              background: 'linear-gradient(90deg, #3b82f6 0%, #94a3b8 48%, #d97757 100%)',
            }}
          />
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.12em]"
            style={{ color: '#d97757' }}
          >
            {t('legend.limitation')}
          </span>
        </div>

        {/* 4 Property rows */}
        <div className="mt-4 space-y-3">
          {FRAMEWORK_PROPS.map((prop) => {
            const isSelected = selected === prop;
            return (
              <button
                key={prop}
                type="button"
                onClick={() => setSelected((prev) => (prev === prop ? null : prop))}
                className="w-full rounded-xl border p-3.5 sm:p-4 text-left transition-colors"
                style={{
                  borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: isSelected ? 'var(--surface-tint)' : 'var(--surface-subtle)',
                }}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                    }}
                  >
                    <PropertyPictogram prop={prop} size={26} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <span className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                        {t(`prop.${prop}.title`)}
                      </span>
                      <span className="text-xs italic" style={{ color: 'var(--ink-secondary)' }}>
                        {t(`prop.${prop}.question`)}
                      </span>
                    </div>

                    <div
                      className="mt-2.5 h-1.5 w-full rounded-full opacity-85"
                      style={{
                        background:
                          'linear-gradient(90deg, #3b82f6 0%, #94a3b8 48%, #d97757 100%)',
                      }}
                    />

                    <div className="mt-2 grid gap-2 sm:grid-cols-2 text-xs leading-relaxed">
                      <div style={{ color: 'var(--ink-secondary)' }}>
                        <span
                          className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle"
                          style={{ backgroundColor: '#3b82f6' }}
                        />
                        {t(`prop.${prop}.left`)}
                      </div>
                      <div className="sm:text-right" style={{ color: 'var(--ink-secondary)' }}>
                        <span
                          className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle sm:hidden"
                          style={{ backgroundColor: '#d97757' }}
                        />
                        {t(`prop.${prop}.right`)}
                        <span
                          className="ml-1.5 hidden h-1.5 w-1.5 rounded-full align-middle sm:inline-block"
                          style={{ backgroundColor: '#d97757' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   2. CharacterTrainingStages (Lesson 01-03)
   ========================================================================== */

type CharacterPill = 'helpful' | 'honest' | 'harmless';
const CHARACTER_PILLS: CharacterPill[] = ['helpful', 'honest', 'harmless'];

export const CharacterTrainingStages: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('CharacterTrainingStages', readingMode);
  const [activePill, setActivePill] = useState<CharacterPill>('helpful');

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <h3
          className="font-serif-editorial text-lg sm:text-xl font-medium"
          style={{ color: 'var(--ink)' }}
        >
          {t('title')}
        </h3>
        <p className="mt-1 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {t('subtitle')}
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto_1fr] items-stretch">
          {/* Stage 1 */}
          <div
            className="flex flex-col justify-between rounded-xl border p-4"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
          >
            <div>
              <div
                className="text-[11px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {t('stage1.eyebrow')}
              </div>
              <h4 className="mt-1 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                {t('stage1.title')}
              </h4>
              <p
                className="mt-1.5 text-xs leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {t('stage1.desc')}
              </p>
            </div>

            {/* Stylized document completion preview */}
            <div
              className="mt-4 rounded-lg border p-3.5 space-y-2"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              aria-hidden="true"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
                <span>next_token()</span>
              </div>
              <div className="h-2 w-11/12 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }} />
              <div className="h-2 w-9/12 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }} />
              <div className="h-2 w-10/12 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }} />
              <div className="flex items-center gap-1.5 pt-0.5">
                <div className="h-2 w-5/12 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }} />
                <div
                  className="h-2.5 w-14 rounded-sm animate-pulse"
                  style={{ backgroundColor: 'var(--accent-soft)' }}
                />
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full border"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-subtle)',
                color: 'var(--ink-muted)',
              }}
            >
              <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
            </span>
          </div>

          {/* Stage 2 */}
          <div
            className="flex flex-col justify-between rounded-xl border p-4"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
          >
            <div>
              <div
                className="text-[11px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: 'var(--accent)' }}
              >
                {t('stage2.eyebrow')}
              </div>
              <h4 className="mt-1 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                {t('stage2.title')}
              </h4>
              <p
                className="mt-1.5 text-xs leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {t('stage2.desc')}
              </p>
            </div>

            {/* Live chat preview + 3 pills */}
            <div className="mt-4 space-y-3">
              <div
                className="rounded-lg border p-3 space-y-2.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                <div className="flex justify-end">
                  <div
                    className="max-w-[88%] rounded-xl rounded-br-sm px-3 py-2 text-xs leading-relaxed"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--ink)',
                    }}
                  >
                    {t(`pill.${activePill}.user`)}
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface-tint)',
                    }}
                  >
                    <ClaudeSparkBadge size={11} />
                  </span>
                  <div
                    className="rounded-xl rounded-tl-sm border px-3 py-2 text-xs leading-relaxed"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface-tint)',
                      color: 'var(--ink-prose)',
                    }}
                  >
                    {t(`pill.${activePill}.assistant`)}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {CHARACTER_PILLS.map((pill) => {
                  const active = activePill === pill;
                  return (
                    <button
                      key={pill}
                      type="button"
                      onClick={() => setActivePill(pill)}
                      className="rounded-full border px-3 py-1 text-xs font-semibold transition-colors"
                      style={{
                        borderColor: active ? 'var(--accent)' : 'var(--border)',
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                        color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                      }}
                    >
                      {t(`pill.${pill}.label`)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   3. PropertyCollisionArena (Lesson 06-01)
   ========================================================================== */

type CollisionPairId =
  | 'inference+globe'
  | 'inference+chip'
  | 'inference+knobs'
  | 'globe+chip'
  | 'globe+knobs'
  | 'chip+knobs';

const ALL_PAIR_IDS: CollisionPairId[] = [
  'inference+globe',
  'inference+chip',
  'inference+knobs',
  'globe+chip',
  'globe+knobs',
  'chip+knobs',
];

function getPairId(a: PropertyKey, b: PropertyKey): CollisionPairId | null {
  if (a === b) return null;
  const order: PropertyKey[] = ['inference', 'globe', 'chip', 'knobs'];
  const sorted = [a, b].sort((x, y) => order.indexOf(x) - order.indexOf(y));
  return `${sorted[0]}+${sorted[1]}` as CollisionPairId;
}

export const PropertyCollisionArena: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('PropertyCollisionArena', readingMode);
  const [selected, setSelected] = useState<PropertyKey[]>(['inference', 'globe']);
  const [explored, setExplored] = useState<Set<CollisionPairId>>(
    () => new Set(['inference+globe'])
  );
  const [dragProp, setDragProp] = useState<PropertyKey | null>(null);

  const pairId =
    selected.length === 2 ? getPairId(selected[0], selected[1]) : null;

  const activatePair = (a: PropertyKey, b: PropertyKey) => {
    const pid = getPairId(a, b);
    if (!pid) return;
    setSelected([a, b]);
    setExplored((prev) => {
      const next = new Set(prev);
      next.add(pid);
      return next;
    });
  };

  const toggleToken = (prop: PropertyKey) => {
    if (selected.includes(prop)) {
      setSelected((prev) => prev.filter((p) => p !== prop));
      return;
    }
    if (selected.length < 2) {
      const next = [...selected, prop];
      setSelected(next);
      if (next.length === 2) {
        const pid = getPairId(next[0], next[1]);
        if (pid) {
          setExplored((prev) => new Set(prev).add(pid));
        }
      }
      return;
    }
    // Replace oldest selection
    const next: PropertyKey[] = [selected[1], prop];
    setSelected(next);
    const pid = getPairId(next[0], next[1]);
    if (pid) {
      setExplored((prev) => new Set(prev).add(pid));
    }
  };

  const handleReset = () => {
    setSelected(['inference', 'globe']);
    setExplored(new Set(['inference+globe']));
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
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3
              className="font-serif-editorial text-lg sm:text-xl font-medium"
              style={{ color: 'var(--ink)' }}
            >
              {t('title')}
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {t('subtitle')}
            </p>
          </div>
          <span
            className="font-mono-tabular rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            {t('explored', { count: explored.size, total: 6 })}
          </span>
        </div>

        {/* 4 Property Tokens */}
        <p className="mt-4 text-xs" style={{ color: 'var(--ink-muted)' }}>
          {t('hint')}
        </p>

        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {FRAMEWORK_PROPS.map((prop) => {
            const isActive = selected.includes(prop);
            return (
              <button
                key={prop}
                type="button"
                draggable
                onDragStart={() => setDragProp(prop)}
                onDragEnd={() => setDragProp(null)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragProp && dragProp !== prop) {
                    activatePair(dragProp, prop);
                  }
                  setDragProp(null);
                }}
                onClick={() => toggleToken(prop)}
                className="flex flex-col items-start rounded-xl border p-3 text-left transition-colors"
                style={{
                  borderColor: isActive ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                }}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                    }}
                  >
                    <PropertyPictogram prop={prop} size={20} />
                  </span>
                  {isActive && (
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: '#ffffff',
                      }}
                    >
                      {t('selectedBadge')}
                    </span>
                  )}
                </div>
                <div className="mt-2 text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                  {t(`token.${prop}.title`)}
                </div>
                <div
                  className="mt-0.5 text-[11px] leading-snug"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {t(`token.${prop}.sub`)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Result card */}
        {pairId ? (
          <div
            className="mt-4 rounded-xl border p-4 sm:p-5"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface-tint)',
            }}
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span
                className="rounded-md border px-2 py-0.5"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                {t(`token.${pairId.split('+')[0]}.title`)}
              </span>
              <span style={{ color: 'var(--accent)' }}>+</span>
              <span
                className="rounded-md border px-2 py-0.5"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                {t(`token.${pairId.split('+')[1]}.title`)}
              </span>
            </div>

            <h4
              className="mt-3 font-serif-editorial text-lg font-medium"
              style={{ color: 'var(--ink)' }}
            >
              {t(`pair.${pairId}.title`)}
            </h4>
            <p
              className="mt-1.5 text-xs sm:text-sm leading-relaxed"
              style={{ color: 'var(--ink-prose)' }}
            >
              {t(`pair.${pairId}.desc`)}
            </p>

            <div
              className="mt-3.5 flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed"
              style={{
                borderColor: 'var(--tip-border)',
                backgroundColor: 'var(--tip-bg)',
                color: 'var(--tip-ink)',
              }}
            >
              <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <div>
                <span className="font-semibold">{t('fixLabel')} </span>
                <span>{t(`pair.${pairId}.fix`)}</span>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="mt-4 flex items-center justify-between rounded-xl border border-dashed px-4 py-4 text-xs"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-muted)' }}
          >
            <span>{t('pickTwo')}</span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 font-semibold hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              <RotateCcw className="h-3 w-3" />
              <span>{t('showExample')}</span>
            </button>
          </div>
        )}

        {/* Quick-select all 6 pairs */}
        <div className="mt-4 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
          <div
            className="mb-2 text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: 'var(--ink-muted)' }}
          >
            {t('allPairsLabel')}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ALL_PAIR_IDS.map((pid) => {
              const active = pairId === pid;
              const seen = explored.has(pid);
              const [a, b] = pid.split('+') as [PropertyKey, PropertyKey];
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => activatePair(a, b)}
                  className="rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active
                      ? 'var(--accent-soft)'
                      : seen
                        ? 'var(--surface-subtle)'
                        : 'var(--surface)',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {t(`pair.${pid}.title`)}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};
