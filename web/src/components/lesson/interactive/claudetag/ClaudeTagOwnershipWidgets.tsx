import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  Plug,
  Settings,
} from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { InteractiveBadgePill, useWidgetCopy, WidgetFrame } from '../widgetShared';
import {
  AvatarCircle,
  ClaudeAvatar,
  CopyMessageButton,
  MentionPill,
  renderRichTokens,
  SlackWindowChrome,
} from './ClaudeTagShared';

/* ─────────────────────────────────────────────────────────────────────────── *
 * 1. TagBriefDiagnose (Lesson 9)
 * ─────────────────────────────────────────────────────────────────────────── */

type BriefCaseId = 'vendors' | 'update' | 'renewals';
type BriefPartId = 'goal' | 'inputs' | 'check' | 'back';

const BRIEF_CASES: Array<{ id: BriefCaseId; answer: BriefPartId }> = [
  { id: 'vendors', answer: 'goal' },
  { id: 'update', answer: 'inputs' },
  { id: 'renewals', answer: 'check' },
];

const BRIEF_PARTS: BriefPartId[] = ['goal', 'inputs', 'check', 'back'];

export const TagBriefDiagnose: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagBriefDiagnose', readingMode);
  const [caseIdx, setCaseIdx] = useState(0);
  const [picked, setPicked] = useState<BriefPartId | null>(null);
  const [firstTryScore, setFirstTryScore] = useState<Partial<Record<BriefCaseId, boolean>>>({});

  const cur = BRIEF_CASES[caseIdx];
  const isRight = picked === cur.answer;

  const choose = (part: BriefPartId) => {
    setPicked(part);
    if (firstTryScore[cur.id] === undefined) {
      setFirstTryScore((prev) => ({ ...prev, [cur.id]: part === cur.answer }));
    }
  };

  const reset = () => {
    setCaseIdx(0);
    setPicked(null);
    setFirstTryScore({});
  };

  const correctCount = Object.values(firstTryScore).filter(Boolean).length;
  const allFinished = caseIdx === BRIEF_CASES.length - 1 && isRight;

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang} onReset={reset}>
      <div
        className="space-y-4 rounded-2xl border p-5 sm:p-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="m-0 text-base font-semibold">{t('title')}</h3>
            <p className="m-0 mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {t('lead')}
            </p>
          </div>
          <span className="text-xs font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
            {t('caseCount', { current: caseIdx + 1, total: BRIEF_CASES.length })}
          </span>
        </div>

        {/* Request + Claude Reply */}
        <div
          className="space-y-3 rounded-xl border p-4 text-[13px] leading-relaxed"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
        >
          <div className="flex items-start gap-2">
            <AvatarCircle letter={t('avatar.you')} tone="you" />
            <p className="m-0">
              <MentionPill /> {t(`case.${cur.id}.request`)}
            </p>
          </div>

          <div className="ml-2.5 space-y-2 border-l-2 pl-4" style={{ borderColor: 'var(--border-strong)' }}>
            <div className="flex items-start gap-2">
              <ClaudeAvatar />
              <div className="space-y-1.5">
                <p className="m-0">
                  <span className="mr-1.5 font-semibold">{t('name.claude')}</span>
                  {t(`case.${cur.id}.reply`)}
                </p>
                <div
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                >
                  <FileText className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span className="font-medium">{t(`case.${cur.id}.file`)}</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="flex items-start gap-2 rounded-lg border px-3 py-2 text-xs"
            style={{
              borderColor: 'var(--callout-border)',
              backgroundColor: 'var(--callout-bg)',
              color: 'var(--callout-ink)',
            }}
          >
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <div>
              <strong>{t('fellShort')}: </strong>
              {t(`case.${cur.id}.symptom`)}
            </div>
          </div>
        </div>

        {/* 4 parts */}
        <div className="space-y-2">
          <div className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            {t('missingLabel')}
          </div>
          <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label={t('caseAria', { n: caseIdx + 1 })}>
            {BRIEF_PARTS.map((p) => {
              const active = picked === p;
              const ok = p === cur.answer;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => choose(p)}
                  className="cursor-pointer rounded-xl border p-3 text-left text-xs font-semibold transition-colors"
                  style={{
                    borderColor: active
                      ? ok
                        ? 'var(--success)'
                        : 'rgba(220, 38, 38, 0.45)'
                      : 'var(--border)',
                    backgroundColor: active
                      ? ok
                        ? 'var(--success-soft)'
                        : 'rgba(220, 38, 38, 0.06)'
                      : 'var(--surface)',
                    color: 'var(--ink)',
                  }}
                >
                  {t(`part.${p}`)}
                </button>
              );
            })}
          </div>
        </div>

        {picked && !isRight && (
          <div
            className="rounded-xl border p-3 text-xs"
            style={{
              borderColor: 'rgba(220, 38, 38, 0.35)',
              backgroundColor: 'rgba(220, 38, 38, 0.06)',
              color: 'var(--ink-secondary)',
            }}
          >
            <strong>{t('wrong')} </strong>
            {t('wrongLine', { part: t(`part.${picked}`) })}
          </div>
        )}

        {isRight && (
          <div
            className="space-y-2 rounded-xl border p-4 text-xs"
            style={{
              borderColor: 'var(--tip-border)',
              backgroundColor: 'var(--tip-bg)',
              color: 'var(--tip-ink)',
            }}
          >
            <div className="font-semibold">
              {t('right')} {t(`case.${cur.id}.why`)}
            </div>
            <div
              className="rounded-lg border p-2.5"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                {t('fixLabel')}:{' '}
              </span>
              “{t(`case.${cur.id}.fix`)}”
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              {allFinished ? (
                <span className="font-semibold">
                  {correctCount === 3
                    ? t('firstTry.all')
                    : t('firstTry.some', { count: correctCount })}
                </span>
              ) : (
                <span />
              )}

              {caseIdx < BRIEF_CASES.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setCaseIdx((i) => i + 1);
                    setPicked(null);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <span>{t('nextCase')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 2. TagRedirectRunning (Lesson 9)
 * ─────────────────────────────────────────────────────────────────────────── */

type RedirectChoice = 'thread' | 'edit' | 'top';

export const TagRedirectRunning: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagRedirectRunning', readingMode);
  const [choice, setChoice] = useState<RedirectChoice | null>(null);

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={() => setChoice(null)}
    >
      <div className="space-y-4">
        <p className="m-0 text-xs" style={{ color: 'var(--ink-secondary)' }}>
          {t('task')}
        </p>

        <div
          className="overflow-hidden rounded-2xl border"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
        >
          <SlackWindowChrome channel={t('channel')} members={['Y']} />

          <div className="space-y-3 p-4 text-[13px] leading-relaxed">
            <div className="flex items-start gap-2">
              <AvatarCircle letter={t('avatar.you')} tone="you" />
              <p className="m-0">
                <span className="mr-1.5 font-semibold">{t('name.you')}</span>
                <MentionPill /> {choice === 'edit' ? t('requestEdited') : t('request')}
                {choice === 'edit' && (
                  <span className="ml-1.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {t('edited')}
                  </span>
                )}
              </p>
            </div>

            <div className="ml-2.5 space-y-2 border-l-2 pl-4 text-xs" style={{ borderColor: 'var(--border-strong)' }}>
              <div className="flex items-center gap-1.5 font-semibold text-[13px]">
                <ClaudeAvatar />
                <span>{t('name.claude')}</span>
              </div>
              <div className="space-y-1 pl-7" style={{ color: 'var(--ink-secondary)' }}>
                <div>✓ {t('check.pulled')}</div>
                <div>✓ {t('check.summarized')}</div>
                <div>{choice === 'thread' ? `✓ ${t('check.adding')}` : `✱ ${t('check.adding')}`}</div>
                <div>{choice === 'thread' ? `✓ ${t('check.doc')}` : `○ ${t('check.thread')}`}</div>
              </div>

              {choice === 'thread' && (
                <>
                  <div className="flex items-start gap-2 pt-1 text-[13px]">
                    <AvatarCircle letter={t('avatar.you')} tone="you" />
                    <p className="m-0">
                      <span className="mr-1.5 font-semibold">{t('name.you')}</span>
                      {t('threadReply')}
                    </p>
                  </div>
                  <div className="flex items-start gap-2 text-[13px]">
                    <ClaudeAvatar />
                    <div className="space-y-1.5">
                      <p className="m-0">
                        <span className="mr-1.5 font-semibold">{t('name.claude')}</span>
                        {t('threadDone')}
                      </p>
                      <div
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)', color: 'var(--accent)' }}
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>{t('docTitle')}</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {choice === 'top' && (
              <div className="space-y-2 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
                <div className="flex items-start gap-2">
                  <AvatarCircle letter={t('avatar.you')} tone="you" />
                  <p className="m-0">
                    <span className="mr-1.5 font-semibold">{t('name.you')}</span>
                    <MentionPill /> {t('topMsg')}
                  </p>
                </div>
                <div className="ml-2.5 border-l-2 pl-4 text-xs" style={{ borderColor: 'var(--border-strong)' }}>
                  <ClaudeAvatar />{' '}
                  <span className="font-semibold">{t('name.claude')}</span> {t('topReply')}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3 place options */}
        <div className="grid gap-2.5 sm:grid-cols-3" role="group" aria-label={t('placesAria')}>
          {(['thread', 'edit', 'top'] as RedirectChoice[]).map((id) => {
            const active = choice === id;
            const ok = id === 'thread';
            return (
              <button
                key={id}
                type="button"
                onClick={() => setChoice(id)}
                className="cursor-pointer rounded-xl border p-3 text-left text-xs transition-colors"
                style={{
                  borderColor: active
                    ? ok
                      ? 'var(--success)'
                      : 'rgba(220, 38, 38, 0.45)'
                    : 'var(--border)',
                  backgroundColor: active
                    ? ok
                      ? 'var(--success-soft)'
                      : 'rgba(220, 38, 38, 0.06)'
                    : 'var(--surface)',
                }}
              >
                <div className="font-semibold text-[13px]">{t(`place.${id}.label`)}</div>
                <div className="mt-1" style={{ color: 'var(--ink-muted)' }}>
                  {t(`place.${id}.hint`)}
                </div>
              </button>
            );
          })}
        </div>

        {choice && (
          <div
            className="rounded-xl border p-3.5 text-xs leading-relaxed"
            style={{
              borderColor: choice === 'thread' ? 'var(--tip-border)' : 'var(--border)',
              backgroundColor: choice === 'thread' ? 'var(--tip-bg)' : 'var(--surface-subtle)',
              color: choice === 'thread' ? 'var(--tip-ink)' : 'var(--ink-secondary)',
            }}
          >
            <strong>{choice === 'thread' ? t('verdictYes') : t('verdictNo')} </strong>
            {t(`verdict.${choice}`)}
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 3. TagConfigurePage (Lesson 10)
 * ─────────────────────────────────────────────────────────────────────────── */

type ConfigTab = 'general' | 'tools' | 'routines';
type ConfigTip = 'page' | 'respond' | 'instructions' | 'connections' | 'domains' | 'routines';

export const TagConfigurePage: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagConfigurePage', readingMode);
  const [tab, setTab] = useState<ConfigTab>('general');
  const [tip, setTip] = useState<ConfigTip>('page');

  const selectTab = (next: ConfigTab) => {
    setTab(next);
    if (next === 'general') setTip('respond');
    else if (next === 'tools') setTip('connections');
    else setTip('routines');
  };

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_250px]">
        <div
          className="overflow-hidden rounded-2xl border"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
        >
          <div
            className="border-b px-5 py-3.5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
          >
            <div className="flex items-center justify-between gap-2 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              <button
                type="button"
                onClick={() => setTip('page')}
                className="inline-flex cursor-pointer items-center gap-1 font-semibold hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                <Settings className="h-3 w-3" />
                <span>{t('crumb.configure')}</span>
              </button>
              <span>{t('hint')}</span>
            </div>
            <h3 className="m-0 mt-1 text-base font-semibold">
              {t('title', { channel: '#support-oncall' })}
            </h3>
            <p className="m-0 mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {t('intro')}
            </p>

            {/* Tabs */}
            <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label={t('tablistAria')}>
              {(
                [
                  { id: 'general', label: t('tab.general') },
                  { id: 'tools', label: t('tab.tools') },
                  { id: 'routines', label: t('tab.routines') },
                ] as const
              ).map((tb) => {
                const active = tab === tb.id;
                return (
                  <button
                    key={tb.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectTab(tb.id)}
                    className="cursor-pointer rounded-lg border px-3 py-1 text-xs font-semibold transition-colors"
                    style={{
                      borderColor: active ? 'var(--accent)' : 'var(--border)',
                      backgroundColor: active ? 'var(--surface)' : 'transparent',
                      color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                    }}
                  >
                    {tb.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 text-xs space-y-4">
            {tab === 'general' && (
              <>
                <div
                  onClick={() => setTip('respond')}
                  className="cursor-pointer rounded-xl border p-3.5 transition-colors"
                  style={{
                    borderColor: tip === 'respond' ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: tip === 'respond' ? 'var(--surface-tint)' : 'var(--surface)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{t('respond.title')}</span>
                    <span
                      aria-label={t('respond.on.aria')}
                      className="inline-flex h-5 w-9 items-center justify-end rounded-full p-0.5"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      <span className="h-4 w-4 rounded-full bg-white" />
                    </span>
                  </div>
                  <p className="m-0 mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {t('respond.desc')}
                  </p>
                </div>

                <div
                  onClick={() => setTip('instructions')}
                  className="cursor-pointer space-y-2 rounded-xl border p-3.5 transition-colors"
                  style={{
                    borderColor: tip === 'instructions' ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: tip === 'instructions' ? 'var(--surface-tint)' : 'var(--surface)',
                  }}
                >
                  <div className="text-sm font-semibold">{t('instructions.title')}</div>
                  <div
                    className="rounded-lg border p-2.5 font-mono-tabular text-[12px] leading-relaxed"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                  >
                    {t('instructions.example')}
                  </div>
                  <p className="m-0" style={{ color: 'var(--ink-muted)' }}>
                    {t('instructions.foot')}
                  </p>
                </div>
              </>
            )}

            {tab === 'tools' && (
              <>
                <div
                  onClick={() => setTip('connections')}
                  className="cursor-pointer space-y-2 rounded-xl border p-3.5 transition-colors"
                  style={{
                    borderColor: tip === 'connections' ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: tip === 'connections' ? 'var(--surface-tint)' : 'var(--surface)',
                  }}
                >
                  <div className="flex items-center gap-1.5 text-sm font-semibold">
                    <Plug className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    <span>{t('connections.title')}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['PagerDuty', 'Jira', 'Datadog', 'Notion'].map((conn) => (
                      <span
                        key={conn}
                        className="rounded-md border px-2.5 py-1 text-xs font-medium"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                      >
                        {conn}
                      </span>
                    ))}
                  </div>
                  <p className="m-0" style={{ color: 'var(--ink-muted)' }}>
                    {t('connections.foot')}
                  </p>
                </div>

                <div
                  onClick={() => setTip('domains')}
                  className="cursor-pointer space-y-2 rounded-xl border p-3.5 transition-colors"
                  style={{
                    borderColor: tip === 'domains' ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: tip === 'domains' ? 'var(--surface-tint)' : 'var(--surface)',
                  }}
                >
                  <div className="flex items-center gap-1.5 text-sm font-semibold">
                    <Globe className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    <span>{t('domains.title')}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['status.vendor.com', 'docs.internal.org'].map((dom) => (
                      <span
                        key={dom}
                        className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-mono-tabular"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                      >
                        <span>{dom}</span>
                        <span className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                          ({t('domains.inherited')})
                        </span>
                      </span>
                    ))}
                  </div>
                  <p className="m-0" style={{ color: 'var(--ink-muted)' }}>
                    {t('domains.foot')}
                  </p>
                </div>
              </>
            )}

            {tab === 'routines' && (
              <div
                onClick={() => setTip('routines')}
                className="cursor-pointer space-y-3 rounded-xl border p-3.5 transition-colors"
                style={{
                  borderColor: tip === 'routines' ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: tip === 'routines' ? 'var(--surface-tint)' : 'var(--surface)',
                }}
              >
                <div className="flex items-center gap-1.5 text-sm font-semibold">
                  <Clock className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span>{t('routines.title')}</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}>
                        <th className="py-1.5 pr-3">{t('routines.colName')}</th>
                        <th className="py-1.5 pr-3">{t('routines.colSchedule')}</th>
                        <th className="py-1.5 pr-3">{t('routines.colStatus')}</th>
                        <th className="py-1.5">{t('routines.colLast')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b" style={{ borderColor: 'var(--border)' }}>
                        <td className="py-2 pr-3 font-medium">{t('routine.digest.name')}</td>
                        <td className="py-2 pr-3">{t('routine.digest.schedule')}</td>
                        <td className="py-2 pr-3">
                          <InteractiveBadgePill tone="success">{t('status.active')}</InteractiveBadgePill>
                        </td>
                        <td className="py-2 font-mono-tabular">{t('routine.digest.last')}</td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-3 font-medium">{t('routine.sweep.name')}</td>
                        <td className="py-2 pr-3">{t('routine.sweep.schedule')}</td>
                        <td className="py-2 pr-3">
                          <InteractiveBadgePill tone="neutral">{t('status.paused')}</InteractiveBadgePill>
                        </td>
                        <td className="py-2 font-mono-tabular">{t('routine.sweep.last')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="m-0" style={{ color: 'var(--ink-muted)' }}>
                  {renderRichTokens(t('routines.foot'), {
                    command: <code className="font-mono-tabular">/claude</code>,
                  })}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right tip card */}
        <div
          className="flex flex-col justify-between rounded-2xl border p-4 text-xs leading-relaxed"
          style={{
            borderColor: 'var(--accent)',
            backgroundColor: 'var(--surface-tint)',
            color: 'var(--ink)',
          }}
        >
          <div className="space-y-2">
            <div className="font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              {t(`tipLabel.${tip}`)}
            </div>
            <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>
              {t(`tip.${tip}`)}
            </p>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 4. TagOwnershipFleet & TagOwnershipSpan (Lesson 10)
 * ─────────────────────────────────────────────────────────────────────────── */

export const TagOwnershipFleet: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagOwnershipFigures', readingMode);

  return (
    <WidgetFrame kicker={t('kicker.fleet')} lang={lang} onToggleLang={toggleLang}>
      <div
        role="img"
        aria-label={t('fleet.figureAria')}
        className="space-y-4 rounded-2xl border p-5 sm:p-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
      >
        <div className="grid gap-3 md:grid-cols-3">
          {(['inst1', 'inst2', 'inst3'] as const).map((k) => (
            <div
              key={k}
              className="rounded-xl border p-3.5 text-xs leading-relaxed"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="font-mono-tabular font-semibold" style={{ color: 'var(--accent)' }}>
                  {t(`fleet.${k}.channel`)}
                </span>
                <ClaudeAvatar />
              </div>
              <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>
                {t(`fleet.${k}.ask`)}
              </p>
            </div>
          ))}
        </div>
        <p className="m-0 text-center text-xs" style={{ color: 'var(--ink-muted)' }}>
          {t('fleet.foot')}
        </p>
      </div>
    </WidgetFrame>
  );
};

export const TagOwnershipSpan: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagOwnershipFigures', readingMode);

  const rows: Array<{ id: 'minutes' | 'hours' | 'days' | 'weeks'; barPct: number }> = [
    { id: 'minutes', barPct: 22 },
    { id: 'hours', barPct: 45 },
    { id: 'days', barPct: 70 },
    { id: 'weeks', barPct: 100 },
  ];

  return (
    <WidgetFrame kicker={t('kicker.span')} lang={lang} onToggleLang={toggleLang}>
      <div
        role="img"
        aria-label={t('span.figureAria')}
        className="space-y-3 rounded-2xl border p-5 sm:p-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
      >
        <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
          {rows.map((r) => (
            <div key={r.id} className="grid grid-cols-1 gap-2 py-3 first:pt-0 sm:grid-cols-[110px_minmax(0,1fr)_90px] sm:items-center">
              <span className="text-sm font-semibold" style={{ color: r.id === 'weeks' ? 'var(--accent)' : 'var(--ink)' }}>
                {t(`span.row.${r.id}.span`)}
              </span>
              <div className="space-y-1.5">
                <p className="m-0 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                  {t(`span.row.${r.id}.runs`)}
                </p>
                <div className="h-1.5 w-full rounded-full bg-black/5 dark:bg-white/10">
                  <div
                    className="h-1.5 rounded-full"
                    style={{
                      width: `${r.barPct}%`,
                      backgroundColor: r.id === 'weeks' ? 'var(--accent)' : 'var(--border-strong)',
                    }}
                  />
                </div>
              </div>
              <span className="text-xs font-medium sm:text-right" style={{ color: 'var(--ink-muted)' }}>
                {t(`span.row.${r.id}.where`)}
              </span>
            </div>
          ))}
        </div>
        <p
          className="m-0 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)', color: 'var(--ink-secondary)' }}
        >
          {t('span.foot')}
        </p>
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 5. TagHabitChecklist (Lesson 11)
 * ─────────────────────────────────────────────────────────────────────────── */

const HABIT_GROUPS = [
  { id: '1', items: [{ n: 1, lesson: 1 }, { n: 2, lesson: 3 }, { n: 3, lesson: 5 }] },
  { id: '2', items: [{ n: 4, lesson: 6 }, { n: 5, lesson: 6 }, { n: 6, lesson: 7 }] },
  { id: '3', items: [{ n: 7, lesson: 8 }, { n: 8, lesson: 9 }, { n: 9, lesson: 10 }] },
];

export const TagHabitChecklist: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagHabitChecklist', readingMode);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === 9;
  const noItems = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => answers[n] === false);

  const buildMessage = () => {
    const lead = `@Claude ${t('lead', { link: t('lead.link') })}`;
    const bullets = noItems.map((n) => `- ${t(`habit.${n}.clause`)}`);
    return [lead, ...bullets, t('close')].join('\n');
  };

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={() => setAnswers({})}
      resetLabel={t('startOver')}
    >
      <div
        className="space-y-5 rounded-2xl border p-5 sm:p-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="m-0 text-base font-semibold">{t('title')}</h3>
            <p className="m-0 mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {t('intro')}
            </p>
          </div>
          <InteractiveBadgePill tone={allAnswered ? 'success' : 'neutral'}>
            {t('answeredCount', { answered: answeredCount, total: 9 })}
          </InteractiveBadgePill>
        </div>

        <div className="space-y-5">
          {HABIT_GROUPS.map((grp) => (
            <section key={grp.id} className="space-y-2.5">
              <h4
                className="m-0 text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--accent)' }}
              >
                {t(`group.${grp.id}.label`)}
              </h4>
              <div className="space-y-2">
                {grp.items.map(({ n, lesson }) => {
                  const val = answers[n];
                  return (
                    <div
                      key={n}
                      className="rounded-xl border p-3.5 text-xs"
                      style={{
                        borderColor: val === false ? 'var(--callout-border)' : 'var(--border)',
                        backgroundColor: val === false ? 'var(--callout-bg)' : 'var(--surface-subtle)',
                      }}
                    >
                      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
                        <p className="m-0 text-[13px] leading-relaxed" style={{ color: 'var(--ink)' }}>
                          <span className="mr-1.5 font-mono-tabular font-semibold" style={{ color: 'var(--ink-muted)' }}>
                            {n}.
                          </span>
                          {t(`habit.${n}.question`)}{' '}
                          <span style={{ color: 'var(--ink-muted)' }}>
                            {t('lessonRef', { n: lesson })}
                          </span>
                        </p>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [n]: true }))}
                            className="cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold"
                            style={{
                              borderColor: val === true ? 'var(--success)' : 'var(--border)',
                              backgroundColor: val === true ? 'var(--success-soft)' : 'var(--surface)',
                              color: val === true ? 'var(--success)' : 'var(--ink-secondary)',
                            }}
                          >
                            {t('yes')}
                          </button>
                          <button
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [n]: false }))}
                            className="cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold"
                            style={{
                              borderColor: val === false ? 'var(--accent)' : 'var(--border)',
                              backgroundColor: val === false ? 'var(--accent-soft)' : 'var(--surface)',
                              color: val === false ? 'var(--accent)' : 'var(--ink-secondary)',
                            }}
                          >
                            {t('no')}
                          </button>
                        </div>
                      </div>
                      {val === false && (
                        <p className="m-0 mt-2 border-t pt-2 leading-relaxed" style={{ borderColor: 'var(--border)', color: 'var(--callout-ink)' }}>
                          <strong>{t('tryLabel')} </strong>
                          {t(`habit.${n}.try`)}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {allAnswered && (
          <div className="space-y-2.5 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-2 text-sm font-semibold">
              <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--success)' }} />
              <span>{t('postHeading')}</span>
            </div>

            {noItems.length === 0 ? (
              <p
                className="m-0 rounded-xl border p-3.5 text-xs"
                style={{ borderColor: 'var(--tip-border)', backgroundColor: 'var(--tip-bg)', color: 'var(--tip-ink)' }}
              >
                {t('allYes')}
              </p>
            ) : (
              <div
                className="space-y-2.5 rounded-xl border p-4 text-xs leading-relaxed"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface-tint)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span style={{ color: 'var(--ink-muted)' }}>{t('inChannel')}</span>
                  <CopyMessageButton
                    text={buildMessage()}
                    copyLabel={t('copy')}
                    copiedLabel={t('copied')}
                    variant="accent"
                  />
                </div>
                <p className="m-0">
                  <MentionPill />{' '}
                  {renderRichTokens(t('lead'), {
                    link: <strong style={{ color: 'var(--accent)' }}>{t('lead.link')}</strong>,
                  })}
                </p>
                <ul className="m-0 list-disc space-y-1 pl-4">
                  {noItems.map((n) => (
                    <li key={n}>{t(`habit.${n}.clause`)}</li>
                  ))}
                </ul>
                <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>
                  {t('close')}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};
