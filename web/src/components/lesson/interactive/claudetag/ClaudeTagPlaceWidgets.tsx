import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Globe, Lock, MessageCircle, AlertTriangle } from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { InteractiveBadgePill, useWidgetCopy, WidgetFrame } from '../widgetShared';

/* ─────────────────────────────────────────────────────────────────────────── *
 * 1. TagWhereToAsk (Lesson 5)
 * ─────────────────────────────────────────────────────────────────────────── */

type DestId = 'dm' | 'pub' | 'priv';

export const TagWhereToAsk: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagWhereToAsk', readingMode);
  const [selected, setSelected] = useState<DestId>('pub');

  const dests: Array<{
    id: DestId;
    icon: React.ReactNode;
    recommended?: boolean;
    hasNote?: boolean;
  }> = [
    { id: 'dm', icon: <MessageCircle className="h-4 w-4" /> },
    { id: 'pub', icon: <Globe className="h-4 w-4" />, recommended: true },
    { id: 'priv', icon: <Lock className="h-4 w-4" />, hasNote: true },
  ];

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="space-y-4 rounded-2xl border p-5 sm:p-6"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
        }}
      >
        <div className="text-center">
          <span
            className="inline-block rounded-full border px-3.5 py-1 text-xs font-semibold"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface-subtle)',
              color: 'var(--ink)',
            }}
          >
            {t('start')}
          </span>
        </div>

        {/* Decision nodes */}
        <div className="grid gap-3 md:grid-cols-3">
          <div
            className="rounded-xl border p-3.5 transition-colors"
            style={{
              borderColor: 'var(--accent)',
              backgroundColor: 'var(--surface-tint)',
            }}
          >
            <div className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
              1. {t('q.q1.text')}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => setSelected('dm')}
                className="cursor-pointer rounded-md border px-2 py-0.5 font-medium"
                style={{
                  borderColor: selected === 'dm' ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: selected === 'dm' ? 'var(--accent-soft)' : 'var(--surface)',
                  color: selected === 'dm' ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {t('edge.q1Yes')}
              </button>
              <button
                type="button"
                onClick={() => setSelected('pub')}
                className="cursor-pointer rounded-md border px-2 py-0.5 font-medium"
                style={{
                  borderColor: selected !== 'dm' ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: selected !== 'dm' ? 'var(--accent-soft)' : 'var(--surface)',
                  color: selected !== 'dm' ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {t('edge.q1No')}
              </button>
            </div>
          </div>

          <div
            className="rounded-xl border p-3.5 transition-colors"
            style={{
              borderColor: selected === 'dm' ? 'var(--accent)' : 'var(--border)',
              backgroundColor: selected === 'dm' ? 'var(--surface-tint)' : 'var(--surface-subtle)',
            }}
          >
            <div className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
              2a. {t('q.q1b.text')}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => setSelected('dm')}
                className="cursor-pointer rounded-md border px-2 py-0.5 font-medium"
                style={{
                  borderColor: selected === 'dm' ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: selected === 'dm' ? 'var(--accent-soft)' : 'var(--surface)',
                  color: selected === 'dm' ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {t('edge.q1bNo')} → {t('leaf.dm.title')}
              </button>
              <button
                type="button"
                onClick={() => setSelected('priv')}
                className="cursor-pointer rounded-md border px-2 py-0.5 font-medium"
                style={{
                  borderColor: selected === 'priv' ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: selected === 'priv' ? 'var(--accent-soft)' : 'var(--surface)',
                  color: selected === 'priv' ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {t('edge.q1bYes')} → {t('leaf.priv.title')}
              </button>
            </div>
          </div>

          <div
            className="rounded-xl border p-3.5 transition-colors"
            style={{
              borderColor: selected !== 'dm' ? 'var(--accent)' : 'var(--border)',
              backgroundColor: selected !== 'dm' ? 'var(--surface-tint)' : 'var(--surface-subtle)',
            }}
          >
            <div className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
              2b. {t('q.q2.text')}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => setSelected('pub')}
                className="cursor-pointer rounded-md border px-2 py-0.5 font-medium"
                style={{
                  borderColor: selected === 'pub' ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: selected === 'pub' ? 'var(--accent-soft)' : 'var(--surface)',
                  color: selected === 'pub' ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {t('edge.q2No')} → {t('leaf.pub.title')}
              </button>
              <button
                type="button"
                onClick={() => setSelected('priv')}
                className="cursor-pointer rounded-md border px-2 py-0.5 font-medium"
                style={{
                  borderColor: selected === 'priv' ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: selected === 'priv' ? 'var(--accent-soft)' : 'var(--surface)',
                  color: selected === 'priv' ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {t('edge.q2Group')} → {t('leaf.priv.title')}
              </button>
            </div>
          </div>
        </div>

        {/* 3 destinations */}
        <div className="grid gap-3 md:grid-cols-3">
          {dests.map((d) => {
            const active = selected === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onMouseEnter={() => setSelected(d.id)}
                onClick={() => setSelected(d.id)}
                className="cursor-pointer rounded-xl border p-4 text-left transition-all"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--surface-tint)' : 'var(--surface)',
                  boxShadow: active ? '0 0 0 1px var(--accent)' : undefined,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    <span style={{ color: active ? 'var(--accent)' : 'var(--ink-secondary)' }}>
                      {d.icon}
                    </span>
                    <span>{t(`leaf.${d.id}.title`)}</span>
                  </div>
                  {d.recommended && (
                    <InteractiveBadgePill tone="accent">{t('leaf.pub.tag')}</InteractiveBadgePill>
                  )}
                </div>
                {d.hasNote && (
                  <p className="m-0 mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {t('leaf.priv.note')}
                  </p>
                )}
                <ul
                  className="m-0 mt-2.5 list-disc space-y-1 pl-4 text-xs leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <li>{t(`leaf.${d.id}.line1`)}</li>
                  <li>{t(`leaf.${d.id}.line2`)}</li>
                  <li>{t(`leaf.${d.id}.line3`)}</li>
                </ul>
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="m-0 rounded-lg border px-3.5 py-2 text-xs font-medium"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          {t(`path.${selected}.live`)}
        </p>
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 2. TagPlaceTheWork (Lesson 5)
 * ─────────────────────────────────────────────────────────────────────────── */

type PlaceId = 'dm' | 'priv' | 'sales' | 'analytics';

interface PlaceOutcome {
  verdict: 'best' | 'works' | 'wrong-audience';
  beats: string[];
}

interface PlaceCardSpec {
  id: 'renewals' | 'oneonone' | 'comp' | 'pricing';
  outcomes: Record<PlaceId, PlaceOutcome>;
}

const PLACE_CARDS: PlaceCardSpec[] = [
  {
    id: 'renewals',
    outcomes: {
      sales: { verdict: 'best', beats: ['beat1', 'beat2'] },
      analytics: { verdict: 'works', beats: ['beat1'] },
      priv: { verdict: 'wrong-audience', beats: ['beat1'] },
      dm: { verdict: 'works', beats: ['beat1'] },
    },
  },
  {
    id: 'oneonone',
    outcomes: {
      dm: { verdict: 'best', beats: ['beat1'] },
      priv: { verdict: 'wrong-audience', beats: ['beat1'] },
      sales: { verdict: 'wrong-audience', beats: ['beat1'] },
      analytics: { verdict: 'wrong-audience', beats: ['beat1'] },
    },
  },
  {
    id: 'comp',
    outcomes: {
      priv: { verdict: 'best', beats: ['beat1', 'beat2'] },
      dm: { verdict: 'works', beats: ['beat1'] },
      sales: { verdict: 'wrong-audience', beats: ['beat1'] },
      analytics: { verdict: 'wrong-audience', beats: ['beat1'] },
    },
  },
  {
    id: 'pricing',
    outcomes: {
      sales: { verdict: 'best', beats: ['beat1', 'beat2'] },
      analytics: { verdict: 'works', beats: ['beat1'] },
      priv: { verdict: 'wrong-audience', beats: ['beat1'] },
      dm: { verdict: 'works', beats: ['beat1'] },
    },
  },
];

const PLACES: PlaceId[] = ['dm', 'priv', 'sales', 'analytics'];

export const TagPlaceTheWork: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagPlaceTheWork', readingMode);
  const [cardIdx, setCardIdx] = useState(0);
  const [picks, setPicks] = useState<Partial<Record<PlaceCardSpec['id'], PlaceId>>>({});

  const card = PLACE_CARDS[cardIdx];
  const pickedPlace = picks[card.id];
  const outcome = pickedPlace ? card.outcomes[pickedPlace] : null;
  const allDone = PLACE_CARDS.every((c) => Boolean(picks[c.id]));

  const handleReset = () => {
    setCardIdx(0);
    setPicks({});
  };

  const verdictTone =
    outcome?.verdict === 'best'
      ? 'success'
      : outcome?.verdict === 'wrong-audience'
        ? 'danger'
        : 'neutral';

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={handleReset}
    >
      <div
        className="space-y-4 rounded-2xl border p-5 sm:p-6"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
        }}
      >
        {/* Card tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {PLACE_CARDS.map((c, idx) => {
              const done = Boolean(picks[c.id]);
              const active = idx === cardIdx;
              const isBest = picks[c.id] && c.outcomes[picks[c.id]!].verdict === 'best';
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCardIdx(idx)}
                  aria-label={t('cardAria', { n: idx + 1 })}
                  className="cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors"
                  style={{
                    borderColor: active
                      ? 'var(--accent)'
                      : isBest
                        ? 'var(--success)'
                        : 'var(--border)',
                    backgroundColor: active
                      ? 'var(--accent-soft)'
                      : done
                        ? 'var(--surface-subtle)'
                        : 'var(--surface)',
                    color: active
                      ? 'var(--accent)'
                      : isBest
                        ? 'var(--success)'
                        : 'var(--ink-secondary)',
                  }}
                >
                  {idx + 1}
                  {isBest ? ' ✓' : ''}
                </button>
              );
            })}
          </div>
          <span className="text-xs font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
            {t('cardCountAria', { n: cardIdx + 1, total: PLACE_CARDS.length })}
          </span>
        </div>

        {/* Request prompt */}
        <div
          className="rounded-xl border p-4 text-sm font-medium leading-relaxed"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--surface-tint)',
            color: 'var(--ink)',
          }}
        >
          “{t(`task.${card.id}.text`)}”
        </div>

        {/* Place choices */}
        <div>
          <p className="m-0 mb-2 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            {pickedPlace ? t('move') : t('hintLifted')}
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label={t('whereAria')}>
            {PLACES.map((p) => {
              const isSelected = pickedPlace === p;
              const prefix = p === 'dm' ? '' : '#';
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPicks((prev) => ({ ...prev, [card.id]: p }))}
                  aria-label={t('postAria', { place: `${prefix}${t(`place.${p}.label`)}` })}
                  className="cursor-pointer rounded-xl border p-3 text-left transition-all"
                  style={{
                    borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--surface)',
                  }}
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    {p === 'dm' ? (
                      <MessageCircle className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    ) : p === 'priv' ? (
                      <Lock className="h-3.5 w-3.5" style={{ color: 'var(--ink-muted)' }} />
                    ) : (
                      <Globe className="h-3.5 w-3.5" style={{ color: 'var(--ink-muted)' }} />
                    )}
                    <span>
                      {prefix}
                      {t(`place.${p}.label`)}
                    </span>
                  </div>
                  <div className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {t(`place.${p}.sub`)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Outcome panel */}
        {outcome && pickedPlace && (
          <div
            className="space-y-2.5 rounded-xl border p-4"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface-subtle)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <InteractiveBadgePill tone={verdictTone}>
                {outcome.verdict === 'best' ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : outcome.verdict === 'wrong-audience' ? (
                  <AlertTriangle className="h-3.5 w-3.5" />
                ) : null}
                <span>{t(`verdict.${outcome.verdict}`)}</span>
              </InteractiveBadgePill>
              <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                {t('postedIn')}: {pickedPlace === 'dm' ? t('dmName') : `#${t(`place.${pickedPlace}.label`)}`}
              </span>
            </div>

            <p className="m-0 text-sm font-medium" style={{ color: 'var(--ink)' }}>
              {t(`task.${card.id}.${pickedPlace}.line`)}
            </p>

            <div className="space-y-1 pt-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {t('next')}
              </div>
              <ul className="m-0 list-disc space-y-1 pl-4 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                {outcome.beats.map((b) => (
                  <li key={b}>{t(`task.${card.id}.${pickedPlace}.${b}`)}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <button
                type="button"
                disabled={cardIdx === 0}
                onClick={() => setCardIdx((i) => Math.max(0, i - 1))}
                className="cursor-pointer rounded-lg border px-3 py-1 text-xs font-medium disabled:opacity-40"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                {t('prevCard')}
              </button>
              {cardIdx < PLACE_CARDS.length - 1 && (
                <button
                  type="button"
                  onClick={() => setCardIdx((i) => i + 1)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <span>{t('nextCard')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {allDone && (
          <p
            className="m-0 rounded-xl border px-4 py-3 text-xs leading-relaxed"
            style={{
              borderColor: 'var(--tip-border)',
              backgroundColor: 'var(--tip-bg)',
              color: 'var(--tip-ink)',
            }}
          >
            {t('close')}
          </p>
        )}
      </div>
    </WidgetFrame>
  );
};
