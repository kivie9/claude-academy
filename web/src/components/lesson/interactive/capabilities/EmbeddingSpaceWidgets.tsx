import React, { useMemo, useRef, useState } from 'react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

type SourceKey = 'dino' | 'coaster' | 'encyc';

const DEFAULT_COORDS: Record<SourceKey, { x: number; y: number; emoji: string }> = {
  dino: { x: 0.88, y: 0.1, emoji: '🦕' },
  coaster: { x: 0.5, y: 0.9, emoji: '🎢' },
  encyc: { x: 0.55, y: 0.45, emoji: '📚' },
};

/* ==========================================================================
   1. EmbeddingEncoding2D ("Encoding")
   ========================================================================== */

export const EmbeddingEncoding2D: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('EmbeddingEncoding2D', readingMode);
  const [selectedSource, setSelectedSource] = useState<SourceKey>('dino');
  const [placed, setPlaced] = useState<Partial<Record<SourceKey, { x: number; y: number }>>>({});

  const handleGridClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(0.98, Math.max(0.02, (e.clientX - rect.left) / rect.width));
    const y = Math.min(0.98, Math.max(0.02, 1 - (e.clientY - rect.top) / rect.height));
    setPlaced((prev) => ({
      ...prev,
      [selectedSource]: { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) },
    }));
  };

  const handleReset = () => {
    setPlaced({});
    setSelectedSource('dino');
  };

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={handleReset}
    >
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="grid gap-5 md:grid-cols-[1fr_240px] items-start">
          {/* 2D Grid */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              <span>↑ {t('axisY')}</span>
              <span>{t('very')}</span>
            </div>
            <div
              role="button"
              tabIndex={0}
              onClick={handleGridClick}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setPlaced((prev) => ({
                    ...prev,
                    [selectedSource]: DEFAULT_COORDS[selectedSource],
                  }));
                }
              }}
              aria-label={t('gridAria')}
              className="relative aspect-square max-h-[290px] w-full cursor-crosshair overflow-hidden rounded-xl border"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface-subtle)',
                backgroundImage:
                  'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
                backgroundSize: '25% 25%',
              }}
            >
              {Object.keys(placed).length === 0 && (
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {t('clickToPlace')}
                </div>
              )}
              {(Object.keys(placed) as SourceKey[]).map((key) => {
                const pos = placed[key];
                if (!pos) return null;
                return (
                  <div
                    key={key}
                    className="pointer-events-none absolute -translate-x-1/2 translate-y-1/2 flex items-center gap-1 rounded-full border px-2 py-0.5 text-sm shadow-sm"
                    style={{
                      left: `${pos.x * 100}%`,
                      bottom: `${pos.y * 100}%`,
                      borderColor: key === selectedSource ? 'var(--accent)' : 'var(--border-strong)',
                      backgroundColor: 'var(--surface)',
                    }}
                  >
                    <span>{DEFAULT_COORDS[key].emoji}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              <span>{t('notAtAll')}</span>
              <span>{t('axisX')} →</span>
            </div>
          </div>

          {/* Sources list */}
          <div className="space-y-2.5">
            <div
              className="text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('sourcesLabel')}
            </div>
            {(['dino', 'coaster', 'encyc'] as SourceKey[]).map((key) => {
              const active = selectedSource === key;
              const pos = placed[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedSource(key)}
                  className="flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  }}
                >
                  <span className="text-lg leading-none">{DEFAULT_COORDS[key].emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold" style={{ color: 'var(--ink)' }}>
                      {t(`source.${key}`)}
                    </div>
                    <div className="mt-0.5 font-mono-tabular text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {pos
                        ? `(${Math.round(pos.x * 100)}%, ${Math.round(pos.y * 100)}%)`
                        : t('clickToSelect')}
                    </div>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() =>
                setPlaced({
                  dino: { x: DEFAULT_COORDS.dino.x, y: DEFAULT_COORDS.dino.y },
                  coaster: { x: DEFAULT_COORDS.coaster.x, y: DEFAULT_COORDS.coaster.y },
                  encyc: { x: DEFAULT_COORDS.encyc.x, y: DEFAULT_COORDS.encyc.y },
                })
              }
              className="w-full rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:opacity-85"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-tint)',
                color: 'var(--accent)',
              }}
            >
              {t('autoPlace')}
            </button>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   2. EmbeddingRetrieval2D ("Retrieval")
   ========================================================================== */

export const EmbeddingRetrieval2D: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('EmbeddingRetrieval2D', readingMode);
  const [k, setK] = useState(2);
  const [queryPos, setQueryPos] = useState<{ x: number; y: number }>({ x: 0.72, y: 0.78 });

  const ranked = useMemo(() => {
    const keys: SourceKey[] = ['dino', 'coaster', 'encyc'];
    return keys
      .map((key) => {
        const pt = DEFAULT_COORDS[key];
        const dist = Math.hypot(pt.x - queryPos.x, pt.y - queryPos.y);
        return { key, ...pt, dist };
      })
      .sort((a, b) => a.dist - b.dist);
  }, [queryPos]);

  const handleGridClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(0.96, Math.max(0.04, (e.clientX - rect.left) / rect.width));
    const y = Math.min(0.96, Math.max(0.04, 1 - (e.clientY - rect.top) / rect.height));
    setQueryPos({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
  };

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5 space-y-4"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-3 text-xs font-medium" style={{ color: 'var(--ink)' }}>
            <span>{t('kLabel')}</span>
            <input
              type="range"
              min={1}
              max={3}
              step={1}
              value={k}
              onChange={(e) => setK(Number(e.target.value))}
              className="accent-[var(--accent)]"
            />
            <span
              className="font-mono-tabular rounded-md border px-2 py-0.5 font-semibold"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            >
              k = {k}
            </span>
          </label>
          <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            {t('clickGraph')}
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-[1fr_240px] items-start">
          <div
            onClick={handleGridClick}
            className="relative aspect-square max-h-[280px] w-full cursor-crosshair overflow-hidden rounded-xl border"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface-subtle)',
              backgroundImage:
                'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
              backgroundSize: '25% 25%',
            }}
          >
            <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
              {ranked.map((item, idx) => {
                const isRetrieved = idx < k;
                return (
                  <line
                    key={item.key}
                    x1={queryPos.x * 100}
                    y1={(1 - queryPos.y) * 100}
                    x2={item.x * 100}
                    y2={(1 - item.y) * 100}
                    stroke={isRetrieved ? '#3b82f6' : 'var(--border-strong)'}
                    strokeWidth={isRetrieved ? 1.4 : 0.9}
                    strokeDasharray={isRetrieved ? undefined : '2.5 2.5'}
                  />
                );
              })}
            </svg>

            {ranked.map((item, idx) => {
              const isRetrieved = idx < k;
              return (
                <div
                  key={item.key}
                  className="pointer-events-none absolute -translate-x-1/2 translate-y-1/2 rounded-full border px-1.5 py-0.5 text-sm shadow-sm transition-all"
                  style={{
                    left: `${item.x * 100}%`,
                    bottom: `${item.y * 100}%`,
                    borderColor: isRetrieved ? '#3b82f6' : 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    opacity: isRetrieved ? 1 : 0.55,
                  }}
                >
                  {item.emoji}
                </div>
              );
            })}

            <div
              className="pointer-events-none absolute -translate-x-1/2 translate-y-1/2 rounded-full border-2 px-1.5 py-0.5 text-sm shadow"
              style={{
                left: `${queryPos.x * 100}%`,
                bottom: `${queryPos.y * 100}%`,
                borderColor: 'var(--accent)',
                backgroundColor: 'var(--surface)',
              }}
            >
              ❓
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div
              className="rounded-xl border p-3"
              style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }}
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                {t('questionLabel')}
              </div>
              <div className="mt-1 font-medium" style={{ color: 'var(--ink)' }}>
                ❓ {t('questionText')}
              </div>
            </div>

            <div
              className="text-[11px] font-semibold uppercase tracking-wider pt-1"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('nearestLabel', { k })}
            </div>
            {ranked.map((item, idx) => {
              const isRetrieved = idx < k;
              return (
                <div
                  key={item.key}
                  className="flex items-center justify-between rounded-xl border px-3 py-2"
                  style={{
                    borderColor: isRetrieved ? '#3b82f6' : 'var(--border)',
                    backgroundColor: isRetrieved ? 'rgba(59, 130, 246, 0.08)' : 'var(--surface-subtle)',
                    opacity: isRetrieved ? 1 : 0.6,
                  }}
                >
                  <span className="font-medium" style={{ color: 'var(--ink)' }}>
                    {item.emoji} {t(`sourceShort.${item.key}`)}
                  </span>
                  <span className="font-mono-tabular text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                    d={item.dist.toFixed(2)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   3. EmbeddingSpace3D ("More Dimensions")
   ========================================================================== */

const POINTS_3D = [
  { key: 'dino', emoji: '🦕', x: 0.88, y: 0.12, z: 0.88 },
  { key: 'coaster', emoji: '🎢', x: 0.5, y: 0.9, z: 0.05 },
  { key: 'encyc', emoji: '📚', x: 0.55, y: 0.45, z: 0.5 },
] as const;

export const EmbeddingSpace3D: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('EmbeddingSpace3D', readingMode);
  const [yawDeg, setYawDeg] = useState(35);
  const dragStartRef = useRef<{ x: number; yaw: number } | null>(null);

  const project = (x: number, y: number, z: number) => {
    const rad = (yawDeg * Math.PI) / 180;
    const pitch = 0.42;
    const cx = x - 0.5;
    const cy = y - 0.5;
    const cz = z - 0.5;
    const rx = cx * Math.cos(rad) - cy * Math.sin(rad);
    const ry = cx * Math.sin(rad) + cy * Math.cos(rad);
    const sx = 150 + rx * 145;
    const sy = 135 - cz * 115 + ry * Math.sin(pitch) * 110;
    return { sx, sy };
  };

  const corners = [
    [0, 0, 0],
    [1, 0, 0],
    [1, 1, 0],
    [0, 1, 0],
  ].map(([x, y, z]) => project(x, y, z));

  const xEnd = project(1.12, 0, 0);
  const yEnd = project(0, 1.12, 0);
  const zEnd = project(0, 0, 1.12);
  const origin = project(0, 0, 0);

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5 space-y-3"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span style={{ color: 'var(--ink-secondary)' }}>{t('dragHint')}</span>
          <label className="flex items-center gap-2">
            <span style={{ color: 'var(--ink-muted)' }}>{t('rotate')}</span>
            <input
              type="range"
              min={-180}
              max={180}
              value={yawDeg}
              onChange={(e) => setYawDeg(Number(e.target.value))}
              className="w-28 accent-[var(--accent)]"
            />
          </label>
        </div>

        <svg
          viewBox="0 0 300 230"
          className="h-60 w-full cursor-grab select-none rounded-xl border active:cursor-grabbing"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-subtle)',
          }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            dragStartRef.current = { x: e.clientX, yaw: yawDeg };
          }}
          onPointerMove={(e) => {
            if (!dragStartRef.current) return;
            const dx = e.clientX - dragStartRef.current.x;
            setYawDeg(dragStartRef.current.yaw + dx * 0.6);
          }}
          onPointerUp={() => {
            dragStartRef.current = null;
          }}
        >
          {/* Floor square */}
          <polygon
            points={corners.map((c) => `${c.sx},${c.sy}`).join(' ')}
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          {/* Axes */}
          <line x1={origin.sx} y1={origin.sy} x2={xEnd.sx} y2={xEnd.sy} stroke="var(--ink-muted)" strokeWidth="1.2" />
          <line x1={origin.sx} y1={origin.sy} x2={yEnd.sx} y2={yEnd.sy} stroke="var(--ink-muted)" strokeWidth="1.2" />
          <line x1={origin.sx} y1={origin.sy} x2={zEnd.sx} y2={zEnd.sy} stroke="var(--accent)" strokeWidth="1.5" />

          <text x={xEnd.sx} y={xEnd.sy + 10} fontSize="9" fill="var(--ink-secondary)" textAnchor="middle">
            {t('axisDino')}
          </text>
          <text x={yEnd.sx} y={yEnd.sy + 10} fontSize="9" fill="var(--ink-secondary)" textAnchor="middle">
            {t('axisCoaster')}
          </text>
          <text x={zEnd.sx} y={zEnd.sy - 6} fontSize="9" fill="var(--accent)" fontWeight="600" textAnchor="middle">
            {t('axisBio')}
          </text>

          {/* Points + drop lines */}
          {POINTS_3D.map((pt) => {
            const p3 = project(pt.x, pt.y, pt.z);
            const floor = project(pt.x, pt.y, 0);
            return (
              <g key={pt.key}>
                <line
                  x1={floor.sx}
                  y1={floor.sy}
                  x2={p3.sx}
                  y2={p3.sy}
                  stroke="var(--accent)"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <circle cx={floor.sx} cy={floor.sy} r="2" fill="var(--ink-muted)" />
                <text x={p3.sx} y={p3.sy + 5} fontSize="15" textAnchor="middle">
                  {pt.emoji}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="flex flex-wrap gap-2 text-[11px] font-mono-tabular" style={{ color: 'var(--ink-secondary)' }}>
          {POINTS_3D.map((pt) => (
            <span
              key={pt.key}
              className="rounded-md border px-2 py-1"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
            >
              {pt.emoji} ({pt.x.toFixed(2)}, {pt.y.toFixed(2)}, {pt.z.toFixed(2)})
            </span>
          ))}
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   4. EmbeddingTextVectors ("Text as Coordinates")
   ========================================================================== */

export const EmbeddingTextVectors: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('EmbeddingTextVectors', readingMode);

  const examples = [
    {
      text: t('ex1.text'),
      vec: '[0.23, -0.87, 0.41, ...]',
    },
    {
      text: t('ex2.text'),
      vec: '[0.71, 0.09, -0.33, ...]',
    },
  ];

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div className="space-y-3">
        {examples.map((ex, i) => (
          <div
            key={i}
            className="grid gap-3 rounded-2xl border p-4 sm:grid-cols-[1fr_auto_1fr] items-center"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <div
              className="rounded-xl border p-3 text-xs"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {t('textLabel')}
              </div>
              <div className="mt-1 font-medium leading-relaxed" style={{ color: 'var(--ink)' }}>
                &ldquo;{ex.text}&rdquo;
              </div>
            </div>

            <div className="text-center font-mono-tabular text-sm font-bold" style={{ color: 'var(--accent)' }}>
              →
            </div>

            <div
              className="rounded-xl border p-3 text-xs"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  {t('embeddingLabel')}
                </span>
                <span
                  className="rounded px-1.5 py-0.5 text-[10px] font-mono-tabular font-semibold"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  {t('dimsBadge')}
                </span>
              </div>
              <div className="mt-1 font-mono-tabular text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                {ex.vec}
              </div>
            </div>
          </div>
        ))}
      </div>
    </WidgetFrame>
  );
};

/* ==========================================================================
   5. EmbeddingCosineSim ("Similarity")
   ========================================================================== */

type SimId = 'question' | 'dino' | 'coaster' | 'encyc';

const SIM_VECTORS: Record<SimId, { emoji: string; preview: string; vec: number[] }> = {
  question: {
    emoji: '❓',
    preview: '0.42  0.81 -0.12  0.33  0.67 -0.05  0.28 ...  0.59',
    vec: [0.42, 0.81, -0.12, 0.33, 0.67, -0.05, 0.28, 0.59],
  },
  dino: {
    emoji: '🦕',
    preview: '0.85  0.11  0.63 -0.22  0.14  0.71 -0.08 ...  0.33',
    vec: [0.85, 0.11, 0.63, -0.22, 0.14, 0.71, -0.08, 0.33],
  },
  coaster: {
    emoji: '🎢',
    preview: '0.39  0.84 -0.15  0.41  0.72  0.04  0.31 ...  0.62',
    vec: [0.39, 0.84, -0.15, 0.41, 0.72, 0.04, 0.31, 0.62],
  },
  encyc: {
    emoji: '📚',
    preview: '0.52  0.44  0.31  0.18  0.40  0.35  0.22 ...  0.41',
    vec: [0.52, 0.44, 0.31, 0.18, 0.4, 0.35, 0.22, 0.41],
  },
};

function cosineSim(a: number[], b: number[]): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

export const EmbeddingCosineSim: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('EmbeddingCosineSim', readingMode);
  const [sourceA, setSourceA] = useState<SimId>('question');
  const [sourceB, setSourceB] = useState<SimId>('dino');

  const score = useMemo(
    () => cosineSim(SIM_VECTORS[sourceA].vec, SIM_VECTORS[sourceB].vec),
    [sourceA, sourceB]
  );

  const renderPicker = (label: string, val: SimId, onChange: (v: SimId) => void) => (
    <div
      className="rounded-xl border p-3.5 space-y-2.5"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
          {label}
        </span>
        <div className="flex gap-1">
          {(['question', 'dino', 'coaster', 'encyc'] as SimId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className="rounded-lg border px-2 py-1 text-sm transition-colors"
              style={{
                borderColor: val === id ? 'var(--accent)' : 'var(--border)',
                backgroundColor: val === id ? 'var(--accent-soft)' : 'var(--surface)',
              }}
            >
              {SIM_VECTORS[id].emoji}
            </button>
          ))}
        </div>
      </div>
      <div className="text-xs font-medium" style={{ color: 'var(--ink)' }}>
        {SIM_VECTORS[val].emoji} {t(`item.${val}`)}
      </div>
      <div
        className="rounded-lg border px-2.5 py-1.5 font-mono-tabular text-[11px] overflow-x-auto whitespace-nowrap"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink-muted)',
        }}
      >
        {SIM_VECTORS[val].preview}
      </div>
    </div>
  );

  const gaugePct = Math.max(0, Math.min(100, ((score + 1) / 2) * 100));

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5 space-y-4"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="grid gap-3 md:grid-cols-2">
          {renderPicker(t('sourceA'), sourceA, setSourceA)}
          {renderPicker(t('sourceB'), sourceB, setSourceB)}
        </div>

        <div
          className="rounded-xl border p-4 text-center space-y-2.5"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
        >
          <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            {t('cosineLabel')}
          </div>
          <div className="font-mono-tabular text-2xl font-semibold" style={{ color: 'var(--accent)' }}>
            {score.toFixed(4)}
          </div>
          <div className="mx-auto max-w-sm space-y-1">
            <div className="relative h-2 w-full rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
              <div
                className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
                style={{ left: `${gaugePct}%`, backgroundColor: 'var(--accent)' }}
              />
            </div>
            <div className="flex justify-between text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              <span>-1 {t('opposite')}</span>
              <span>0 {t('unrelated')}</span>
              <span>1 {t('identical')}</span>
            </div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};
