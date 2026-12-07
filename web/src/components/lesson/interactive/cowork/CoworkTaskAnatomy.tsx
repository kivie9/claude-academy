import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  FileText,
  Folder,
  GitFork,
  ListChecks,
  Mail,
  MessageSquare,
  Mic,
  Plus,
  HardDrive,
} from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

type TraitId = 'folder' | 'connectors' | 'multistep' | 'deliverable';
const TRAITS: TraitId[] = ['folder', 'connectors', 'multistep', 'deliverable'];

export const CoworkTaskAnatomy: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('CoworkTaskAnatomy', readingMode);
  const [active, setActive] = useState<TraitId>('folder');
  const [visited, setVisited] = useState<Set<TraitId>>(() => new Set(['folder']));

  const handleSelect = (id: TraitId) => {
    setActive(id);
    setVisited((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const handleReset = () => {
    setActive('folder');
    setVisited(new Set(['folder']));
  };

  const renderPromptWithTokens = () => {
    const raw = t('prompt');
    const parts = raw.split(/(\{folder\}|\{connectors\}|\{multistep\}|\{deliverable\})/g);
    return parts.map((part, i) => {
      const m = part.match(/^\{(folder|connectors|multistep|deliverable)\}$/);
      if (!m) return <React.Fragment key={i}>{part}</React.Fragment>;
      const id = m[1] as TraitId;
      const isActive = active === id;
      const isVisited = visited.has(id);

      return (
        <button
          key={id}
          type="button"
          onClick={() => handleSelect(id)}
          aria-pressed={isActive}
          className={`inline cursor-pointer rounded px-0.5 text-left font-[inherit] transition-colors ${
            isActive
              ? 'border-b-2 border-sky-500 bg-sky-500/15 font-medium'
              : isVisited
                ? 'border-b border-emerald-600/60 hover:bg-sky-500/10'
                : 'border-b border-dashed border-neutral-400 hover:border-solid hover:bg-sky-500/10'
          }`}
          style={{ color: 'var(--ink)' }}
        >
          {t(`prompt.${id}`)}
        </button>
      );
    });
  };

  const renderDetailIcon = (id: TraitId) => {
    const cls = 'h-5 w-5 text-sky-600 dark:text-sky-400';
    if (id === 'folder') return <Folder className={cls} />;
    if (id === 'connectors') return <GitFork className={cls} />;
    if (id === 'multistep') return <ListChecks className={cls} />;
    return <FileText className={cls} />;
  };

  const renderAttachment = (id: TraitId) => {
    if (id === 'folder') {
      return (
        <div
          className="mt-3 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-subtle)',
            color: 'var(--ink)',
          }}
        >
          <Folder className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
          <span>{t('chip.folder')}</span>
        </div>
      );
    }

    if (id === 'connectors') {
      const chips = [
        { key: 'chip.gmail', icon: <Mail className="h-3 w-3 text-sky-600 dark:text-sky-400" /> },
        {
          key: 'chip.slack',
          icon: <MessageSquare className="h-3 w-3 text-sky-600 dark:text-sky-400" />,
        },
        {
          key: 'chip.drive',
          icon: <HardDrive className="h-3 w-3 text-sky-600 dark:text-sky-400" />,
        },
      ];
      return (
        <div className="mt-3 flex flex-wrap gap-2">
          {chips.map((c) => (
            <span
              key={c.key}
              className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-subtle)',
                color: 'var(--ink)',
              }}
            >
              {c.icon}
              <span>{t(c.key)}</span>
            </span>
          ))}
        </div>
      );
    }

    if (id === 'multistep') {
      const todos = [
        { k: 'todo.1', done: true },
        { k: 'todo.2', done: true },
        { k: 'todo.3', done: true },
        { k: 'todo.4', done: false },
      ];
      return (
        <div
          className="mt-3 flex w-full max-w-xs flex-col gap-1.5 rounded-xl border px-3 py-2.5"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-subtle)',
          }}
        >
          {todos.map((item) => (
            <div
              key={item.k}
              className="flex items-center gap-2 text-xs"
              style={{ color: item.done ? 'var(--ink)' : 'var(--ink-muted)' }}
            >
              <span
                className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                  item.done
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-neutral-400/60 bg-transparent'
                }`}
              >
                {item.done && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
              </span>
              <span>{t(item.k)}</span>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div
        className="mt-3 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface-subtle)',
          color: 'var(--ink)',
        }}
      >
        <FileText className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
        <span className="font-mono">pricing-summary.docx</span>
      </div>
    );
  };

  const allVisited = visited.size === TRAITS.length;

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang} onReset={handleReset}>
      {/* Mock Cowork Composer Card */}
      <div
        className="rounded-2xl border p-4 shadow-sm sm:p-5"
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--surface)',
        }}
      >
        <p className="text-[14.5px] leading-7" style={{ color: 'var(--ink)' }}>
          {renderPromptWithTokens()}
        </p>

        <div
          className="mt-4 flex items-center justify-between pt-2 text-xs"
          style={{ color: 'var(--ink-muted)' }}
          aria-hidden="true"
        >
          <div className="flex items-center gap-3">
            <Plus className="h-4 w-4" />
            <span className="inline-flex items-center gap-1 font-medium">
              <span>{t('composer.ask')}</span>
              <ChevronDown className="h-3 w-3" />
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 font-medium">
              <span>Sonnet</span>
              <ChevronDown className="h-3 w-3" />
            </span>
            <Mic className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>

      {/* Progress Row */}
      <div className="mt-3.5 flex flex-wrap items-center gap-3 px-0.5">
        <span className="text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
          {allVisited
            ? t('helper.all')
            : t('helper.progress', { count: visited.size, total: TRAITS.length })}
        </span>
        <div
          className="flex items-center gap-1.5"
          role="progressbar"
          aria-label={t('progress.aria')}
          aria-valuenow={visited.size}
          aria-valuemin={0}
          aria-valuemax={TRAITS.length}
        >
          {TRAITS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              title={t(`note.${id}.label`)}
              className={`h-1.5 w-5 cursor-pointer rounded-full transition-colors ${
                visited.has(id) ? 'bg-emerald-600' : 'bg-neutral-300 dark:bg-neutral-700'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Active Trait Detail Card */}
      <div
        className="mt-3 flex items-start gap-4 rounded-2xl border p-4 sm:p-5"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
        }}
      >
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
          style={{
            borderColor: 'rgba(14, 165, 233, 0.25)',
            backgroundColor: 'rgba(14, 165, 233, 0.08)',
          }}
        >
          {renderDetailIcon(active)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-sky-600 dark:text-sky-400">
            {t(`note.${active}.label`)}
          </div>
          <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
            {t(`note.${active}.text`)}
          </p>
          {renderAttachment(active)}
        </div>
      </div>

      {/* Hint / Closing */}
      <p className="mt-2.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
        {allVisited ? (
          <span style={{ color: 'var(--ink-secondary)' }}>
            <strong style={{ color: 'var(--ink)' }}>{t('closing.lead')}</strong>
            {t('closing', { lead: '' })}
          </span>
        ) : (
          t('hint')
        )}
      </p>
    </WidgetFrame>
  );
};
