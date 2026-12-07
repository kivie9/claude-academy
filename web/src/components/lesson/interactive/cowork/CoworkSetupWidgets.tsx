import React, { useMemo, useState } from 'react';
import {
  Calendar,
  ChevronDown,
  ChevronRight,
  FileText,
  Folder,
  FolderOpen,
  HardDrive,
  Lock,
  Mail,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

/* 1. SetupFolderPicker */
interface FolderNode {
  id: string;
  count: number;
  depth: number;
  expanded?: boolean;
  hasChildren?: boolean;
  target?: boolean;
  sample: { name: string; folder?: boolean }[];
}

const FOLDER_TREE: FolderNode[] = [
  {
    id: 'home',
    count: 24782,
    depth: 0,
    expanded: true,
    hasChildren: true,
    sample: [{ name: 'tax-return-2024.pdf' }, { name: 'IMG_4012.HEIC' }, { name: 'Personal/mortgage/', folder: true }],
  },
  {
    id: 'desktop',
    count: 1203,
    depth: 1,
    sample: [{ name: 'meeting-notes.txt' }, { name: 'screenshot-jan-12.png' }, { name: 'random-pdf.pdf' }],
  },
  {
    id: 'downloads',
    count: 3800,
    depth: 1,
    sample: [{ name: 'installer.dmg' }, { name: 'invoice (3).pdf' }, { name: 'Screenshot 2026-…' }],
  },
  {
    id: 'documents',
    count: 8910,
    depth: 1,
    expanded: true,
    hasChildren: true,
    sample: [{ name: 'Personal/', folder: true }, { name: 'Work/', folder: true }, { name: 'Archive/old-resumes/', folder: true }],
  },
  {
    id: 'personal',
    count: 2400,
    depth: 2,
    sample: [{ name: 'mortgage/', folder: true }, { name: 'medical/', folder: true }, { name: 'family-photos/', folder: true }],
  },
  {
    id: 'work',
    count: 6400,
    depth: 2,
    expanded: true,
    hasChildren: true,
    sample: [{ name: 'Clients/', folder: true }, { name: 'Q3 Competitive Review/', folder: true }, { name: '2025 planning/', folder: true }],
  },
  {
    id: 'clients',
    count: 4100,
    depth: 3,
    hasChildren: true,
    sample: [{ name: 'Northwind/', folder: true }, { name: 'Acme/', folder: true }, { name: 'Globex/', folder: true }],
  },
  {
    id: 'q3',
    count: 12,
    depth: 3,
    target: true,
    sample: [{ name: 'analyst-call-1.pdf' }, { name: 'gartner-snapshot.pdf' }, { name: 'Q2-memo.docx' }],
  },
];

export const SetupFolderPicker: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('SetupFolderPicker', readingMode);
  const [selectedId, setSelectedId] = useState<string>('documents');
  const selected = FOLDER_TREE.find((n) => n.id === selectedId) || FOLDER_TREE[3];

  const renderFraming = () => {
    const raw = t('framing');
    const parts = raw.split('{memo}');
    if (parts.length !== 2) return raw;
    return (
      <>
        {parts[0]}
        <strong style={{ color: 'var(--ink)' }}>{t('framing.memo')}</strong>
        {parts[1]}
      </>
    );
  };

  return (
    <WidgetFrame lang={lang} onToggleLang={toggleLang} onReset={() => setSelectedId('documents')}>
      {/* Top soft-mint framing banner */}
      <div className="mb-3 rounded-xl border border-emerald-600/25 bg-emerald-500/10 px-4 py-2.5 text-sm">
        <span style={{ color: 'var(--ink)' }}>{renderFraming()}</span>
      </div>

      {/* Main Window Card */}
      <div
        className="overflow-hidden rounded-2xl border shadow-sm"
        style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-2 border-b px-4 py-2.5 text-xs font-semibold"
          style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
        >
          <Folder className="h-4 w-4 opacity-70" />
          <span>{t('dialogTitle')}</span>
        </div>

        <div className="grid md:grid-cols-[1.05fr_1fr]">
          {/* Left: Folder tree */}
          <div
            className="border-b p-4 md:border-r md:border-b-0"
            style={{ borderColor: 'var(--border)' }}
          >
            <div
              className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('yourComputer')}
            </div>

            <div className="space-y-0.5" role="tree" aria-label={t('treeLabel')}>
              {FOLDER_TREE.map((node) => {
                const isSel = selectedId === node.id;
                const displayName =
                  node.id === 'home' ? `~ (${t('tree.home')})` : t(`tree.${node.id}`);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg py-1.5 pr-2.5 text-left text-xs transition-colors ${
                      isSel
                        ? 'bg-sky-500/12 font-semibold'
                        : 'hover:bg-neutral-500/8'
                    }`}
                    style={{
                      paddingLeft: `${8 + node.depth * 16}px`,
                      color: node.target
                        ? '#15803d'
                        : isSel
                          ? 'var(--ink)'
                          : 'var(--ink-secondary)',
                    }}
                  >
                    <span className="flex min-w-0 items-center gap-1.5 truncate">
                      {node.hasChildren ? (
                        node.expanded ? (
                          <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-55" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-55" />
                        )
                      ) : (
                        <span className="w-3.5 shrink-0" />
                      )}
                      {isSel ? (
                        <FolderOpen
                          className={`h-4 w-4 shrink-0 ${
                            node.target ? 'text-emerald-600' : 'text-sky-600 dark:text-sky-400'
                          }`}
                        />
                      ) : (
                        <Folder
                          className={`h-4 w-4 shrink-0 ${
                            node.target ? 'text-emerald-600' : 'text-sky-600/80 dark:text-sky-400/80'
                          }`}
                        />
                      )}
                      <span className="truncate">{displayName}</span>
                    </span>

                    <span className="flex shrink-0 items-center gap-2">
                      <span
                        className="font-mono-tabular text-[11.5px]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {node.count.toLocaleString('en-US')}
                      </span>
                      {node.target && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          {t('targetBadge')}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Scope preview */}
          <div className="flex flex-col justify-between p-4 sm:p-5">
            <div>
              <div className="flex items-baseline gap-2">
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.1em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {t('inScope')}
                </span>
                <span className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  {t(`tree.${selected.id}`)}
                </span>
              </div>

              {/* Big metric box */}
              <div
                className="mt-3 flex items-baseline gap-2.5 rounded-xl border px-4 py-3"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-subtle)',
                }}
              >
                <span
                  className="font-mono-tabular text-2xl font-bold tracking-tight"
                  style={{ color: 'var(--ink)' }}
                >
                  {selected.count.toLocaleString('en-US')}
                </span>
                <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {t('filesCanReadWrite')}
                </span>
              </div>

              <div
                className="mt-4 text-[11px] font-semibold uppercase tracking-[0.1em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {t('sampleLabel')}
              </div>

              <ul className="mt-2 space-y-1.5">
                {selected.sample.map((s) => (
                  <li
                    key={s.name}
                    className="flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {s.folder ? (
                      <Folder className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    ) : (
                      <FileText className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    )}
                    <span>{s.name}</span>
                  </li>
                ))}
              </ul>

              {/* Verdict callout */}
              <div
                className={`mt-4 rounded-xl border-l-3 px-3.5 py-2.5 text-xs leading-relaxed ${
                  selected.target
                    ? 'border-emerald-600 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200'
                    : 'border-emerald-600/70 bg-emerald-500/10'
                }`}
                style={!selected.target ? { color: 'var(--ink)' } : undefined}
              >
                {t(`callout.${selected.id}`)}
              </div>
            </div>

            <div
              className="mt-4 border-t pt-2.5 text-[11.5px] font-medium"
              style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
            >
              {t('endstate.lead')}
            </div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 2. SetupConnectorToggles */
type ConnId = 'gmail' | 'gcal' | 'slack' | 'gdrive';
const CONNECTORS: { id: ConnId; iconBg: string; iconColor: string; icon: React.ReactNode }[] = [
  { id: 'gmail', iconBg: 'bg-red-500/12', iconColor: 'text-red-600 dark:text-red-400', icon: <Mail className="h-4 w-4" /> },
  { id: 'gcal', iconBg: 'bg-sky-500/12', iconColor: 'text-sky-600 dark:text-sky-400', icon: <Calendar className="h-4 w-4" /> },
  { id: 'slack', iconBg: 'bg-amber-500/12', iconColor: 'text-amber-600 dark:text-amber-400', icon: <MessageSquare className="h-4 w-4" /> },
  { id: 'gdrive', iconBg: 'bg-emerald-500/12', iconColor: 'text-emerald-600 dark:text-emerald-400', icon: <HardDrive className="h-4 w-4" /> },
];

export const SetupConnectorToggles: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('SetupConnectorToggles', readingMode);
  const [enabled, setEnabled] = useState<Set<ConnId>>(() => new Set());

  const toggle = (id: ConnId) => {
    setEnabled((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const sortedKey = useMemo(() => [...enabled].sort().join(','), [enabled]);
  const presetKey = sortedKey ? `preset.${sortedKey}` : 'preset.empty';
  const count = enabled.size;

  const headText =
    count === 0
      ? t('head.none')
      : count === 1
        ? t('head.one')
        : count === 4
          ? t('head.all')
          : t('head.many', { n: count });

  const reachBadge =
    count === 0 ? t('reach.none') : count <= 2 ? t('reach.focused') : t('reach.broad');

  const workedPhrases: { id: ConnId; key: string }[] = [
    { id: 'slack', key: 'workedExamplePhraseSlack' },
    { id: 'gcal', key: 'workedExamplePhraseGcal' },
    { id: 'gmail', key: 'workedExamplePhraseGmail' },
    { id: 'gdrive', key: 'workedExamplePhraseGdrive' },
  ];

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 shadow-sm sm:p-5"
        style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
      >
        <div className="mb-4">
          <div className="text-xs font-semibold text-sky-600 dark:text-sky-400">
            {t('eyebrow')}
          </div>
          <h4 className="mt-1 text-lg font-semibold tracking-tight" style={{ color: 'var(--ink)' }}>
            {t('title')}
          </h4>
          <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {t('intro')}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Left: + MENU card */}
          <div
            className="overflow-hidden rounded-xl border"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <div className="border-b px-4 py-3" style={{ borderColor: 'var(--border)' }}>
              <div
                className="text-[10.5px] font-semibold uppercase tracking-[0.1em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {t('menuLabel')}
              </div>
              <div className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                {t('panelTitle')}
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEnabled(new Set(['gmail', 'gcal', 'slack', 'gdrive']))}
                    className="cursor-pointer rounded-full border px-3 py-1 text-[11px] font-medium hover:opacity-85"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--ink)',
                    }}
                  >
                    {t('allOn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEnabled(new Set())}
                    className="cursor-pointer rounded-full border px-3 py-1 text-[11px] font-medium hover:opacity-85"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {t('allOff')}
                  </button>
                </div>
                <span className="font-mono-tabular text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {t('countOn', { n: count })}
                </span>
              </div>
            </div>

            <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {CONNECTORS.map((c) => {
                const isOn = enabled.has(c.id);
                const label = t(`connector.${c.id}.label`);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggle(c.id)}
                    aria-pressed={isOn}
                    aria-label={t('toggleAria', { label })}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-neutral-500/5"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${c.iconBg} ${c.iconColor}`}
                      >
                        {c.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                          {label}
                        </div>
                        <div className="text-[11px] leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                          {t(`connector.${c.id}.desc`)}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
                        isOn ? 'bg-sky-600' : 'bg-neutral-300 dark:bg-neutral-700'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
                          isOn ? 'left-4.5' : 'left-0.5'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Soft-mint WHAT COWORK CAN REACH panel */}
          <div className="flex flex-col justify-between rounded-xl border border-emerald-600/25 bg-emerald-500/10 p-4">
            <div>
              <div
                className="text-[10.5px] font-semibold uppercase tracking-[0.1em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {t('reachLabel')}
              </div>

              <div className="mt-1.5 flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-neutral-900 text-[11px] font-bold text-white dark:bg-neutral-100 dark:text-neutral-900">
                  {count}
                </span>
                <span className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  {headText}
                </span>
              </div>

              <p className="mt-2 text-xs italic leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {count === 0 ? t('noneNote') : t(presetKey)}
              </p>

              {/* Inner Worked Example card */}
              <div
                className="mt-3.5 rounded-xl border p-3.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.1em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {t('workedExampleLabel')}
                </div>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink)' }}>
                  <strong>{t('workedExamplePrefix')}</strong>
                  {workedPhrases.map((wp) => {
                    const isOn = enabled.has(wp.id);
                    return (
                      <span
                        key={wp.id}
                        className={
                          isOn
                            ? 'rounded bg-emerald-500/15 px-0.5 font-medium'
                            : 'line-through opacity-50'
                        }
                      >
                        {t(wp.key)}
                      </span>
                    );
                  })}
                  {t('workedExampleSuffix')}
                </p>

                <div
                  className="mt-3 border-t border-dashed pt-2.5 text-[11.5px] leading-relaxed"
                  style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                >
                  {count === 0
                    ? t('foot.none')
                    : count === 4
                      ? t('foot.all')
                      : count === 1
                        ? t('foot.some.one')
                        : t('foot.some.many', { n: count })}
                </div>
              </div>
            </div>

            <div className="mt-3.5">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider"
                style={{
                  borderColor: count > 0 ? 'rgba(22, 163, 74, 0.35)' : 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                  color: count > 0 ? '#15803d' : 'var(--ink-muted)',
                }}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    count > 0 ? 'bg-emerald-600' : 'bg-neutral-400'
                  }`}
                />
                <span>
                  {t('reachPrefix')} {reachBadge}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 3. SetupPermissionsModel */
export const SetupPermissionsModel: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('SetupPermissionsModel', readingMode);
  const [selected, setSelected] = useState<'ask' | 'act'>('ask');

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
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

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {(['ask', 'act'] as const).map((mode) => {
            const active = selected === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setSelected(mode)}
                className="cursor-pointer rounded-xl border p-4 text-left transition-all"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                    {t(`${mode}.title`)}
                  </span>
                  <ShieldCheck
                    className="h-4 w-4 shrink-0"
                    style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}
                  />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {t(`${mode}.desc`)}
                </p>
                <div
                  className="mt-3 text-[10.5px] font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {t('bestFor')}
                </div>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--ink)' }}>
                  {t(`${mode}.bestFor`)}
                </p>
              </button>
            );
          })}
        </div>

        <div
          className="mt-4 rounded-xl border p-3.5 text-xs"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
        >
          <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--ink)' }}>
            <Lock className="h-3.5 w-3.5 text-emerald-600" />
            <span>{t('bothModes')}</span>
          </div>
          <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {t('deleteGuarantee')}
          </p>
          <div className="mt-2.5 space-y-1">
            <div>
              <strong style={{ color: 'var(--ink)' }}>{t('control.mcp.term')}</strong>{' '}
              <span style={{ color: 'var(--ink-secondary)' }}>{t('control.mcp')}</span>
            </div>
            <div>
              <strong style={{ color: 'var(--ink)' }}>{t('control.web.term')}</strong>{' '}
              <span style={{ color: 'var(--ink-secondary)' }}>{t('control.web')}</span>
            </div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};
