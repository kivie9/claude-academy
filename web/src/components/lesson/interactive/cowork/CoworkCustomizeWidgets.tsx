import React, { useEffect, useState } from 'react';
import {
  Check,
  FileCode2,
  Folder,
  Globe,
  Pause,
  Play,
  Puzzle,
  Sparkles,
} from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

/* 1. BetterResultsFourWays */
const BLOCK_KEYS = ['global', 'projects', 'skills', 'plugins'] as const;

export const BetterResultsFourWays: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('BetterResultsFourWays', readingMode);
  const [selected, setSelected] = useState<(typeof BLOCK_KEYS)[number]>('global');

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <p className="mb-3 text-xs" style={{ color: 'var(--ink-secondary)' }}>
        {t('intro')}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {BLOCK_KEYS.map((k) => {
          const active = selected === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setSelected(k)}
              className="flex cursor-pointer flex-col rounded-xl border p-4 text-left transition-all"
              style={{
                borderColor: active ? 'var(--accent)' : 'var(--border)',
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
              }}
            >
              <span
                className="text-[10.5px] font-semibold uppercase tracking-wider"
                style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}
              >
                {t(`block.${k}.chip`)}
              </span>
              <h4 className="mt-1 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                {t(`block.${k}.name`)}
              </h4>
              <div className="mt-2.5 text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {t('learnsLabel')}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {t(`block.${k}.learns`)}
              </p>
              <div className="mt-2.5 text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {t('unlocksLabel')}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--ink)' }}>
                {t(`block.${k}.unlocks`)}
              </p>
            </button>
          );
        })}
      </div>
    </WidgetFrame>
  );
};

/* 2. ContextGlobalInstructions */
const ROLES = ['pm', 'sales', 'ops'] as const;

export const ContextGlobalInstructions: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('ContextGlobalInstructions', readingMode);
  const [role, setRole] = useState<(typeof ROLES)[number]>('pm');

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label={t('rolesAria')}>
          {ROLES.map((r) => {
            const active = role === r;
            return (
              <button
                key={r}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRole(r)}
                className="cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {t(`role.${r}.tab`)}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
          <div
            className="rounded-xl border p-3.5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
          >
            <div className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
              {t('panelTitle')}
            </div>
            <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              {t('panelDesc', {
                guidelines: t('panelDesc.guidelines'),
                learnMore: t('panelDesc.learnMore'),
              })}
            </p>
            <div
              className="mt-2.5 rounded-lg border p-3 text-xs leading-relaxed"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              {t(`role.${role}.text`)}
            </div>
          </div>

          <div
            className="rounded-xl border p-3.5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              {t('getsYou')}
            </div>
            <ul className="mt-2.5 space-y-2 text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{t(`role.${role}.b${n}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 3. ContextProjectSetups */
const PROJECT_TABS = ['account', 'recurring', 'launch'] as const;

export const ContextProjectSetups: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('ContextProjectSetups', readingMode);
  const [tab, setTab] = useState<(typeof PROJECT_TABS)[number]>('account');

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label={t('tabsAria')}>
          {PROJECT_TABS.map((k) => {
            const active = tab === k;
            return (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(k)}
                className="cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {t(`tab.${k}.label`)}
              </button>
            );
          })}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}>
            <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              {t('card.instructions')}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink)' }}>
              {t(`tab.${tab}.instructions`)}
            </p>
          </div>

          <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}>
            <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              {t('card.scheduled')}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink)' }}>
              {t(`tab.${tab}.scheduled`)}
            </p>
          </div>

          <div className="rounded-xl border p-3.5 sm:col-span-2" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}>
            <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              {t('card.context')}
            </div>
            <div className="mt-2 grid gap-2 text-xs sm:grid-cols-3">
              <div>
                <div className="font-semibold" style={{ color: 'var(--ink)' }}>{t('onYourComputer')}</div>
                <div className="mt-0.5 font-mono text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                  {t(`tab.${tab}.files`)}
                </div>
              </div>
              <div>
                <div className="font-semibold" style={{ color: 'var(--ink)' }}>{t('memory')}</div>
                <div className="mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                  {t(`tab.${tab}.memory`)}
                </div>
              </div>
              <div>
                <div className="font-semibold" style={{ color: 'var(--ink)' }}>{t('links')}</div>
                <div className="mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                  {t(`tab.${tab}.links`)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 4. SkillsFolderExplorer */
const SKILL_EXAMPLES = [
  {
    id: 'mr',
    items: ['mr-skill', 'mr-md', 'mr-tpl'],
  },
  {
    id: 'br',
    items: ['br-skill', 'br-md', 'br-ref'],
  },
  {
    id: 'da',
    items: ['da-skill', 'da-md', 'da-scr'],
  },
] as const;

export const SkillsFolderExplorer: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('SkillsFolderExplorer', readingMode);
  const [skillIdx, setSkillIdx] = useState(0);
  const [selectedItem, setSelectedItem] = useState<string>('mr-md');

  const currentSkill = SKILL_EXAMPLES[skillIdx];

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <p className="mb-3 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {t('intro', { lead: t('intro.lead') })}
        </p>

        <div className="mb-3 flex flex-wrap gap-2">
          {SKILL_EXAMPLES.map((s, i) => {
            const rootKey = s.items[0];
            const active = skillIdx === i;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSkillIdx(i);
                  setSelectedItem(s.items[1]);
                }}
                className="cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs font-medium"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  color: active ? 'var(--accent)' : 'var(--ink)',
                }}
              >
                {t(`section.${rootKey}.label`)}
              </button>
            );
          })}
        </div>

        <div className="grid gap-3 md:grid-cols-[1fr_1.3fr]">
          <div
            className="space-y-1 rounded-xl border p-3"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
          >
            {currentSkill.items.map((itemKey, idx) => {
              const active = selectedItem === itemKey;
              const isRoot = idx === 0;
              return (
                <button
                  key={itemKey}
                  type="button"
                  onClick={() => setSelectedItem(itemKey)}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left font-mono text-xs transition-colors"
                  style={{
                    paddingLeft: isRoot ? '10px' : '24px',
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--ink)',
                  }}
                >
                  {isRoot || t(`section.${itemKey}.label`).endsWith('/') ? (
                    <Folder className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <FileCode2 className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{t(`section.${itemKey}.label`)}</span>
                </button>
              );
            })}
          </div>

          <div
            className="rounded-xl border p-4"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              {t('useLabel')}
            </div>
            <div className="mt-1 font-mono text-xs font-semibold" style={{ color: 'var(--ink)' }}>
              {t(`section.${selectedItem}.label`)}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t(`section.${selectedItem}.what`)}
            </p>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 5. PluginShapesExplorer */
const PLUGIN_KEYS = ['legal', 'exp'] as const;
const PLUGIN_PARTS = ['meta', 'toggle', 'desc', 'skills', 'connectors'] as const;

export const PluginShapesExplorer: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('PluginShapesExplorer', readingMode);
  const [plugin, setPlugin] = useState<(typeof PLUGIN_KEYS)[number]>('legal');
  const [part, setPart] = useState<(typeof PLUGIN_PARTS)[number]>('skills');

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="mb-3 flex flex-wrap gap-2">
          {PLUGIN_KEYS.map((k) => {
            const active = plugin === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setPlugin(k)}
                className="cursor-pointer rounded-xl border px-3 py-1.5 text-left text-xs transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  color: active ? 'var(--accent)' : 'var(--ink)',
                }}
              >
                <div className="font-semibold">{t(`plugin.${k}.tabLabel`)}</div>
                <div className="text-[10.5px] opacity-75">{t(`plugin.${k}.tabShape`)}</div>
              </button>
            );
          })}
        </div>

        <p className="mb-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
          {t('hint')}
        </p>

        <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
          <div
            className="space-y-2.5 rounded-xl border p-3.5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setPart('meta')}
                className="flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold"
                style={{
                  borderColor: part === 'meta' ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: part === 'meta' ? 'var(--accent-soft)' : 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <Puzzle className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span>{t(`plugin.${plugin}.name`)} · v1.2</span>
              </button>

              <button
                type="button"
                onClick={() => setPart('toggle')}
                className="cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold"
                style={{
                  borderColor: part === 'toggle' ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: part === 'toggle' ? 'var(--accent-soft)' : 'var(--surface)',
                  color: '#16a34a',
                }}
              >
                Enabled
              </button>
            </div>

            <button
              type="button"
              onClick={() => setPart('desc')}
              className="block w-full cursor-pointer rounded-lg border p-2.5 text-left text-xs leading-relaxed"
              style={{
                borderColor: part === 'desc' ? 'var(--accent)' : 'var(--border)',
                backgroundColor: part === 'desc' ? 'var(--accent-soft)' : 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              {t(`plugin.${plugin}.desc`)}
            </button>

            <button
              type="button"
              onClick={() => setPart('skills')}
              className="block w-full cursor-pointer rounded-lg border p-2.5 text-left text-xs"
              style={{
                borderColor: part === 'skills' ? 'var(--accent)' : 'var(--border)',
                backgroundColor: part === 'skills' ? 'var(--accent-soft)' : 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <div className="font-semibold">{t('part.skills')}</div>
              <div className="mt-1 font-mono text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                {plugin === 'legal' ? '/nda-review · /contract-summary' : '/weekly-exec-report'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPart('connectors')}
              className="block w-full cursor-pointer rounded-lg border p-2.5 text-left text-xs"
              style={{
                borderColor: part === 'connectors' ? 'var(--accent)' : 'var(--border)',
                backgroundColor: part === 'connectors' ? 'var(--accent-soft)' : 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <div className="font-semibold">{t('part.connectors')}</div>
              <div className="mt-1 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                Google Drive · Slack · CRM
              </div>
            </button>
          </div>

          <div
            className="rounded-xl border p-4"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t(`part.${part}`)}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink)' }}>
              {t(`explain.${part}`)}
            </p>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 6. ChromeDashboardHandoff */
export const ChromeDashboardHandoff: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('ChromeDashboardHandoff', readingMode);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % 3), 2200);
    return () => window.clearInterval(id);
  }, [playing]);

  return (
    <WidgetFrame lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
            {t('promptLabel')}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
            >
              {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{playing ? t('btn.pause') : t('btn.play')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep((s) => (s + 1) % 3);
              }}
              className="cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
            >
              {t('btn.next')}
            </button>
          </div>
        </div>

        <p
          className="mb-4 rounded-xl border p-3 text-xs leading-relaxed"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
        >
          “{t('prompt')}”
        </p>

        <div className="grid gap-3 sm:grid-cols-3">
          {[1, 2, 3].map((n, i) => {
            const active = step === i;
            return (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep(i);
                }}
                className="cursor-pointer rounded-xl border p-3 text-left text-xs transition-all"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  color: 'var(--ink)',
                }}
              >
                <div className="mb-1 flex items-center gap-1.5 font-semibold">
                  <Globe className="h-3.5 w-3.5" style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }} />
                  <span>{n < 3 ? t('tab.dashboard') : t('tab.claude')}</span>
                </div>
                <p style={{ color: 'var(--ink-secondary)' }}>{t(`step.${n}`)}</p>
              </button>
            );
          })}
        </div>
      </div>
    </WidgetFrame>
  );
};
