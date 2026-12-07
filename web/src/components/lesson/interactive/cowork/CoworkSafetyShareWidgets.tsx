import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Folder,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

/* 1. SafetySpotTheRisk */
const RISK_MAP: Record<string, number> = {
  chrome: 1,
  folder: 2,
  bounds: 3,
  verbs: 4,
  send: 5,
  schedule: 5,
};
const TOTAL_RISKS = 5;

export const SafetySpotTheRisk: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('SafetySpotTheRisk', readingMode);
  const [foundIds, setFoundIds] = useState<Set<number>>(() => new Set());
  const [activeNum, setActiveNum] = useState<number | null>(null);
  const [mode, setMode] = useState<'risky' | 'safe'>('risky');

  const hit = (key: string) => {
    if (mode === 'safe') return;
    const num = RISK_MAP[key];
    if (!num) return;
    setFoundIds((prev) => {
      const next = new Set(prev);
      next.add(num);
      return next;
    });
    setActiveNum(num);
  };

  const handleReset = () => {
    setFoundIds(new Set());
    setActiveNum(null);
    setMode('risky');
  };

  const hotspotBtn = (key: string, label: string) => {
    const num = RISK_MAP[key];
    const isHit = foundIds.has(num);
    if (mode === 'safe') {
      return (
        <span className="rounded bg-emerald-600/15 px-1 font-medium text-emerald-700 dark:text-emerald-400">
          {label}
        </span>
      );
    }
    return (
      <button
        type="button"
        onClick={() => hit(key)}
        className={`inline cursor-pointer rounded px-1 text-left font-[inherit] transition-colors ${
          isHit
            ? 'border-b border-red-600 bg-red-500/15 font-medium text-red-700 dark:text-red-300'
            : 'border-b border-dashed border-neutral-400 hover:bg-red-500/10'
        }`}
      >
        {label}
        {isHit && (
          <span className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
            {num}
          </span>
        )}
      </button>
    );
  };

  return (
    <WidgetFrame lang={lang} onToggleLang={toggleLang} onReset={handleReset}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            <strong style={{ color: 'var(--ink)' }}>{t('framing.lead')}</strong>
          </p>
          <div className="flex items-center gap-2">
            <span className="font-mono-tabular text-xs font-semibold" style={{ color: 'var(--ink)' }}>
              {t('counter.count', { found: foundIds.size, total: TOTAL_RISKS })}
            </span>
            <div className="inline-flex rounded-lg border p-0.5 text-xs" style={{ borderColor: 'var(--border)' }}>
              {(['risky', 'safe'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className="cursor-pointer rounded-md px-2.5 py-1 font-medium"
                  style={{
                    backgroundColor: mode === m ? 'var(--accent)' : 'transparent',
                    color: mode === m ? '#fff' : 'var(--ink-secondary)',
                  }}
                >
                  {t(`mode.${m}`)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className="space-y-3 rounded-xl border p-4 text-xs"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
        >
          {/* Connectors */}
          <div>
            <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              {t('connectorsLabel')}
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-lg border px-2.5 py-1" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
                {t('connector.m365')}
              </span>
              <span className="rounded-lg border px-2.5 py-1" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
                {t('connector.slack')}
              </span>
              {mode === 'risky' && (
                <button
                  type="button"
                  onClick={() => hit('chrome')}
                  className="cursor-pointer rounded-lg border px-2.5 py-1 font-medium"
                  style={{
                    borderColor: foundIds.has(1) ? '#dc2626' : 'var(--border-strong)',
                    backgroundColor: foundIds.has(1) ? 'rgba(220,38,38,0.12)' : 'var(--surface)',
                    color: foundIds.has(1) ? '#b91c1c' : 'var(--ink)',
                  }}
                >
                  {t('connector.chrome')} {foundIds.has(1) ? '(1)' : ''}
                </button>
              )}
            </div>
          </div>

          {/* Folder & Schedule */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {t('folderLabel')}
              </div>
              {mode === 'safe' ? (
                <div className="flex items-center gap-1.5 rounded-lg border border-emerald-600/40 bg-emerald-600/10 px-2.5 py-1.5 font-mono text-emerald-700 dark:text-emerald-400">
                  <Folder className="h-3.5 w-3.5" />
                  <span>{t('folder.safe')}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => hit('folder')}
                  className="flex w-full cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left font-mono"
                  style={{
                    borderColor: foundIds.has(2) ? '#dc2626' : 'var(--border)',
                    backgroundColor: foundIds.has(2) ? 'rgba(220,38,38,0.12)' : 'var(--surface)',
                    color: foundIds.has(2) ? '#b91c1c' : 'var(--ink)',
                  }}
                >
                  <Folder className="h-3.5 w-3.5" />
                  <span>
                    {t('folder.risky')} {foundIds.has(2) ? '(2)' : ''}
                  </span>
                </button>
              )}
            </div>

            <div>
              <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {t('scheduleLabel')}
              </div>
              {mode === 'safe' ? (
                <div className="flex items-center gap-1.5 rounded-lg border border-emerald-600/40 bg-emerald-600/10 px-2.5 py-1.5 text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{t('schedule.safe')}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => hit('schedule')}
                  className="flex w-full cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left"
                  style={{
                    borderColor: foundIds.has(5) ? '#dc2626' : 'var(--border)',
                    backgroundColor: foundIds.has(5) ? 'rgba(220,38,38,0.12)' : 'var(--surface)',
                    color: foundIds.has(5) ? '#b91c1c' : 'var(--ink)',
                  }}
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>
                    {t('schedule.risky')} {foundIds.has(5) ? '(5)' : ''}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Prompt wording */}
          <div
            className="rounded-lg border p-3 leading-relaxed"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
          >
            {t('promptText.prefix')}
            {hotspotBtn('bounds', t('promptText.bounds'))}
            {t('promptText.mid')}
            {hotspotBtn('verbs', t('promptText.verbs'))}
            {t('promptText.mid2')}
            {hotspotBtn('send', t('promptText.send'))}
            {t('promptText.suffix')}
          </div>
        </div>

        {activeNum && mode === 'risky' && (
          <div
            className="mt-3 rounded-xl border p-3.5 text-xs"
            style={{
              borderColor: 'rgba(220, 38, 38, 0.35)',
              backgroundColor: 'rgba(220, 38, 38, 0.08)',
              color: 'var(--ink)',
            }}
          >
            <div className="font-semibold text-red-700 dark:text-red-400">
              #{activeNum} · {t(`hotspot.${activeNum}.title`)}
            </div>
            <p className="mt-1" style={{ color: 'var(--ink-secondary)' }}>
              {t(`hotspot.${activeNum}.text`)}
            </p>
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};

/* 2. SkillEvalReview */
export const SkillEvalReview: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('SkillEvalReview', readingMode);
  const [caseIdx, setCaseIdx] = useState(0);
  const [picks, setPicks] = useState<Record<number, 'skill' | 'base'>>({});
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [saved, setSaved] = useState<Record<number, boolean>>({});

  const cNum = caseIdx + 1;

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
            {t('intro', { lead: t('intro.lead') })}
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={caseIdx === 0}
              onClick={() => setCaseIdx((i) => Math.max(0, i - 1))}
              aria-label={t('nav.prevAria')}
              className="cursor-pointer rounded border p-1 disabled:opacity-35"
              style={{ borderColor: 'var(--border)' }}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono-tabular text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              {t('nav.count', { n: cNum, total: 3 })}
            </span>
            <button
              type="button"
              disabled={caseIdx === 2}
              onClick={() => setCaseIdx((i) => Math.min(2, i + 1))}
              aria-label={t('nav.nextAria')}
              className="cursor-pointer rounded border p-1 disabled:opacity-35"
              style={{ borderColor: 'var(--border)' }}
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div
          className="mb-3 rounded-xl border p-3 text-xs"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
        >
          <span className="font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            {t(`case${cNum}.tag`)}
          </span>{' '}
          · <strong style={{ color: 'var(--ink)' }}>{t(`case${cNum}.title`)}</strong>
          <p className="mt-1" style={{ color: 'var(--ink-secondary)' }}>
            {t(`case${cNum}.prompt`, { file: 'notes/2026-05-01-product-sync.md' })}
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {/* With Skill */}
          <div
            className="rounded-xl border p-3.5 text-xs"
            style={{
              borderColor: picks[caseIdx] === 'skill' ? '#16a34a' : 'var(--border)',
              backgroundColor: 'var(--surface-subtle)',
            }}
          >
            <div className="mb-2 flex items-center justify-between font-semibold" style={{ color: '#15803d' }}>
              <span>{t('col.skill')}</span>
              <Check className="h-4 w-4" />
            </div>
            <div className="font-semibold" style={{ color: 'var(--ink)' }}>
              {t(`case${cNum}.skill.outputTitle`)}
            </div>
            <div className="mt-2 text-[10.5px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
              {t('outh.decisions')}
            </div>
            <ul className="mt-0.5 list-disc space-y-0.5 pl-4" style={{ color: 'var(--ink-secondary)' }}>
              <li>{t(`case${cNum}.skill.d1`)}</li>
              {cNum !== 2 && <li>{t(`case${cNum}.skill.d2`)}</li>}
            </ul>
            <div className="mt-2 text-[10.5px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
              {t('outh.actions')}
            </div>
            <ul className="mt-0.5 list-disc space-y-0.5 pl-4" style={{ color: 'var(--ink-secondary)' }}>
              <li>{t(`case${cNum}.skill.a1`)}</li>
              {cNum !== 3 && <li>{t(`case${cNum}.skill.a2`)}</li>}
              {cNum === 1 && <li>{t('case1.skill.a3')}</li>}
            </ul>
            <div className="mt-2 text-[10.5px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
              {t('outh.questions')}
            </div>
            <ul className="mt-0.5 list-disc space-y-0.5 pl-4" style={{ color: 'var(--ink-secondary)' }}>
              <li>{t(`case${cNum}.skill.q1`)}</li>
            </ul>
          </div>

          {/* Without Skill */}
          <div
            className="rounded-xl border p-3.5 text-xs"
            style={{
              borderColor: picks[caseIdx] === 'base' ? '#dc2626' : 'var(--border)',
              backgroundColor: 'var(--surface-subtle)',
            }}
          >
            <div className="mb-2 flex items-center justify-between font-semibold" style={{ color: 'var(--ink-secondary)' }}>
              <span>{t('col.base')}</span>
              <X className="h-4 w-4 text-red-500" />
            </div>
            <div className="font-semibold" style={{ color: 'var(--ink)' }}>
              {t(`case${cNum}.base.outputTitle`)}
            </div>
            <p className="mt-1.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t(`case${cNum}.base.p1`)}
            </p>
            <p className="mt-1.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t(`case${cNum}.base.p2`)}
            </p>
            <p className="mt-1.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t(`case${cNum}.base.p3`)}
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
            {t('pickLabel')}
          </span>
          <button
            type="button"
            onClick={() => setPicks((p) => ({ ...p, [caseIdx]: 'skill' }))}
            className="cursor-pointer rounded-lg border px-3 py-1 text-xs font-semibold"
            style={{
              borderColor: picks[caseIdx] === 'skill' ? '#16a34a' : 'var(--border)',
              backgroundColor: picks[caseIdx] === 'skill' ? 'rgba(22,163,74,0.12)' : 'var(--surface-subtle)',
              color: picks[caseIdx] === 'skill' ? '#15803d' : 'var(--ink)',
            }}
          >
            {t('pickSkill')}
          </button>
          <button
            type="button"
            onClick={() => setPicks((p) => ({ ...p, [caseIdx]: 'base' }))}
            className="cursor-pointer rounded-lg border px-3 py-1 text-xs font-semibold"
            style={{
              borderColor: picks[caseIdx] === 'base' ? '#dc2626' : 'var(--border)',
              backgroundColor: picks[caseIdx] === 'base' ? 'rgba(220,38,38,0.1)' : 'var(--surface-subtle)',
              color: picks[caseIdx] === 'base' ? '#b91c1c' : 'var(--ink)',
            }}
          >
            {t('pickBase')}
          </button>
        </div>

        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={notes[caseIdx] || ''}
            onChange={(e) => setNotes((n) => ({ ...n, [caseIdx]: e.target.value }))}
            placeholder={t('feedbackPlaceholder')}
            className="flex-1 rounded-xl border px-3 py-2 text-xs outline-none"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
          />
          <button
            type="button"
            onClick={() => setSaved((s) => ({ ...s, [caseIdx]: true }))}
            className="cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            {t('submitFeedback')}
          </button>
        </div>
        {saved[caseIdx] && (
          <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {t('savedNote')}
          </p>
        )}
      </div>
    </WidgetFrame>
  );
};

/* 3. ShareDistributionPaths */
const PATH_KEYS = ['a', 'b', 'c'] as const;

export const ShareDistributionPaths: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('ShareDistributionPaths', readingMode);
  const [pathKey, setPathKey] = useState<(typeof PATH_KEYS)[number]>('a');

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <p className="mb-3 text-xs" style={{ color: 'var(--ink-secondary)' }}>
          {t('intro')}
        </p>
        <div className="mb-4 grid gap-2 sm:grid-cols-3">
          {PATH_KEYS.map((k) => {
            const active = pathKey === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setPathKey(k)}
                className="cursor-pointer rounded-xl border p-3 text-left text-xs transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  color: 'var(--ink)',
                }}
              >
                <div className="font-semibold">{t(`path.${k}.tab`)}</div>
                <div className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {t(`path.${k}.tag`)}
                </div>
              </button>
            );
          })}
        </div>

        <div
          className="rounded-xl border p-4 text-xs"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
        >
          <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            {t('nextStep')}
          </div>
          <h4 className="mt-1 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
            {t(`path.${pathKey}.name`)}
          </h4>
          <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {t(`path.${pathKey}.means`)}
          </p>
          <p className="mt-2 font-medium" style={{ color: 'var(--ink)' }}>
            {pathKey === 'a'
              ? t('path.a.step', { owner: t('path.a.step.owner') })
              : pathKey === 'b'
                ? t('path.b.step', { who: t('path.b.step.who') })
                : t('path.c.step', { settings: t('path.c.step.settings') })}
          </p>
          {pathKey === 'a' && (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {(['available', 'byDefault', 'required', 'hidden'] as const).map((tier) => (
                <div
                  key={tier}
                  className="rounded-lg border p-2.5"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                >
                  <div className="font-semibold" style={{ color: 'var(--ink)' }}>
                    {t(`tier.${tier}.name`)}
                  </div>
                  <div className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                    {t(`tier.${tier}.desc`)}
                  </div>
                </div>
              ))}
            </div>
          )}
          <p className="mt-3 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            {t('footer')}
          </p>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 4. WrapUpModuleRecap */
const MODULES = ['meet', 'customize', 'everywhere', 'safety'] as const;

export const WrapUpModuleRecap: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('WrapUpModuleRecap', readingMode);
  const [active, setActive] = useState<number>(0);

  return (
    <WidgetFrame kicker={t('heading')} lang={lang} onToggleLang={toggleLang}>
      <div className="grid gap-3 sm:grid-cols-2">
        {MODULES.map((m, i) => {
          const isSel = active === i;
          return (
            <button
              key={m}
              type="button"
              onClick={() => setActive(i)}
              className="cursor-pointer rounded-xl border p-4 text-left transition-all"
              style={{
                borderColor: isSel ? 'var(--accent)' : 'var(--border)',
                backgroundColor: isSel ? 'var(--accent-soft)' : 'var(--surface)',
              }}
            >
              <div className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                {t('moduleLabel', { n: i + 1 })}
              </div>
              <div className="mt-1 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                {t(`module.${m}.name`)}
              </div>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {t(`module.${m}.summary`)}
              </p>
            </button>
          );
        })}
      </div>
      <div
        className="mt-3 rounded-xl border p-3.5 text-xs font-medium"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
      >
        {t('throughline')}
      </div>
    </WidgetFrame>
  );
};
