import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  BarChart3,
  Brain,
  Check,
  Copy,
  FileText,
  ListChecks,
  MessageSquare,
  Plug,
  RotateCcw,
  Search,
  Users,
} from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';
import { renderRichTokens } from './ClaudeTagShared';

const LINK_STEER = 'https://claude.com/docs/claude-tag/concepts/how-it-works#reply-in-the-thread-to-steer';
const LINK_SESSIONS = 'https://claude.com/docs/claude-tag/concepts/agent-identity#channel-sessions';

const CAPABILITY_DOCS = {
  reads: 'https://claude.com/docs/claude-tag/users/getting-started#which-messages-claude-reads',
  files: 'https://claude.com/docs/claude-tag/users/troubleshooting#claude-says-it-has-no-internet-access-or-cant-open-a-link',
  channels: 'https://claude.com/docs/claude-tag/users/getting-started#what-claude-can-see',
  web: 'https://claude.com/docs/claude-tag/concepts/agent-identity#web-search-vs-network-requests',
  charts: 'https://claude.com/docs/claude-tag/concepts/how-it-works#what-claude-posts-back',
};

const ClaudeSparkBadge: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d="M12 2L14.2 8.8L20.5 5.5L15.8 11L22 12L15.8 13L20.5 18.5L14.2 15.2L12 22L9.8 15.2L3.5 18.5L8.2 13L2 12L8.2 11L3.5 5.5L9.8 8.8L12 2Z"
      fill="#D97757"
    />
  </svg>
);

function renderWithLink(text: string, linkLabel: string, href: string): React.ReactNode {
  const parts = text.split('{link}');
  if (parts.length === 1) return text;
  return (
    <>
      {parts[0]}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-current/40 underline-offset-2 transition-opacity hover:opacity-80"
        style={{ color: 'var(--accent)' }}
      >
        {linkLabel}
      </a>
      {parts[1]}
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── *
 * 1. TagWhatChanges
 * ─────────────────────────────────────────────────────────────────────────── */

const MiniThreadBar: React.FC<{ who: 'claude' | 'Y' | 'D' | 'S'; w: string }> = ({ who, w }) => {
  const avatarBg =
    who === 'Y'
      ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
      : who === 'D'
        ? { backgroundColor: 'rgba(139, 92, 246, 0.14)', color: '#7c3aed' }
        : { backgroundColor: 'rgba(22, 163, 74, 0.14)', color: '#15803d' };

  return (
    <div className="flex items-center gap-1.5">
      {who === 'claude' ? (
        <span
          className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <ClaudeSparkBadge size={10} />
        </span>
      ) : (
        <span
          className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold leading-none"
          style={avatarBg}
        >
          {who}
        </span>
      )}
      <span
        className="block h-1.5 rounded"
        style={{
          width: w,
          backgroundColor: who === 'claude' ? 'var(--accent-soft)' : 'var(--border-strong)',
          border: who === 'claude' ? '1px solid var(--accent)' : undefined,
        }}
      />
    </div>
  );
};

export const TagWhatChanges: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagWhatChanges', readingMode);

  const swimY = { you: 10, claude: 34, teammate: 58 };

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="divide-y rounded-2xl border px-5 py-2 sm:px-6"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
        }}
      >
        {/* Row 1: Specialist from prior context */}
        <section
          aria-labelledby="twc-specialist"
          className="flex flex-col gap-4 py-5 sm:flex-row sm:items-start sm:gap-8"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="min-w-0 flex-1 space-y-2">
            <h3
              id="twc-specialist"
              className="m-0 text-base font-normal leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                {t('row.specialist.title')}
              </span>{' '}
              {t('row.specialist.lead')}
            </h3>
            <ul
              className="m-0 list-disc space-y-1.5 pl-4 text-sm leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <li>{t('row.specialist.point1')}</li>
              <li>{t('row.specialist.point2')}</li>
            </ul>
          </div>

          <div className="flex w-full shrink-0 flex-col items-start gap-2.5 sm:mt-1 sm:w-56 sm:items-center">
            <ul
              aria-hidden="true"
              className="m-0 flex list-none flex-row flex-wrap gap-1.5 p-0 sm:flex-col sm:items-start"
            >
              {[
                { key: 'chip.threads', icon: <MessageSquare className="h-3 w-3" /> },
                { key: 'chip.decisions', icon: <ListChecks className="h-3 w-3" /> },
                { key: 'chip.files', icon: <FileText className="h-3 w-3" /> },
                { key: 'chip.tools', icon: <Plug className="h-3 w-3" /> },
              ].map((c) => (
                <li
                  key={c.key}
                  className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {c.icon}
                  <span>{t(c.key)}</span>
                </li>
              ))}
            </ul>
            <ArrowDown className="h-3.5 w-3.5" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
            <div
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-lg border shadow-xs"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            >
              <ClaudeSparkBadge size={16} />
            </div>
            <p
              className="m-0 max-w-[13rem] text-left text-xs leading-snug sm:text-center"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('row.specialist.caption')}
            </p>
          </div>
        </section>

        {/* Row 2: Multiplayer */}
        <section
          aria-labelledby="twc-multiplayer"
          className="flex flex-col gap-4 py-5 sm:flex-row sm:items-start sm:gap-8"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="min-w-0 flex-1 space-y-2">
            <h3
              id="twc-multiplayer"
              className="m-0 text-base font-normal leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                {t('row.multiplayer.title')}
              </span>{' '}
              {t('row.multiplayer.lead')}
            </h3>
            <ul
              className="m-0 list-disc space-y-1.5 pl-4 text-sm leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <li>
                {renderWithLink(
                  t('row.multiplayer.point1'),
                  t('row.multiplayer.point1.link'),
                  LINK_STEER
                )}
              </li>
              <li>{t('row.multiplayer.point2')}</li>
            </ul>
          </div>

          <div className="flex w-full shrink-0 flex-col items-start gap-2 sm:mt-1 sm:w-56 sm:items-center">
            <div aria-hidden="true" className="flex w-full max-w-[14rem] flex-col items-center gap-1">
              <div className="flex w-full items-end justify-between px-1">
                <MiniThreadBar who="Y" w="32px" />
                <MiniThreadBar who="D" w="20px" />
                <MiniThreadBar who="S" w="26px" />
              </div>
              <svg
                viewBox="0 0 224 18"
                className="block h-[18px] w-full"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.1}
                strokeLinecap="round"
                style={{ color: 'var(--ink-muted)' }}
              >
                <path d="M28 1 C28 10 112 8 112 17" />
                <path d="M112 1 L112 17" />
                <path d="M196 1 C196 10 112 8 112 17" />
              </svg>
              <div className="relative w-full pb-2">
                <div
                  className="absolute inset-x-3 bottom-0 top-3 rounded-lg border opacity-60"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                />
                <div
                  className="absolute inset-x-1.5 bottom-1 top-1.5 rounded-lg border opacity-85"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                />
                <div
                  className="relative flex w-full flex-col gap-1.5 rounded-lg border px-2.5 py-2"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                >
                  <MiniThreadBar who="claude" w="78%" />
                  <div
                    className="ml-3 flex flex-col gap-1.5 border-l-2 pl-2"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    <MiniThreadBar who="D" w="40%" />
                    <MiniThreadBar who="claude" w="64%" />
                    <MiniThreadBar who="S" w="30%" />
                    <MiniThreadBar who="claude" w="70%" />
                  </div>
                </div>
              </div>
            </div>
            <p
              className="m-0 max-w-[13rem] text-left text-xs leading-snug sm:text-center"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('row.multiplayer.caption')}
            </p>
          </div>
        </section>

        {/* Row 3: Keeps working when offline */}
        <section
          aria-labelledby="twc-unattended"
          className="flex flex-col gap-4 py-5 sm:flex-row sm:items-start sm:gap-8"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="min-w-0 flex-1 space-y-2">
            <h3
              id="twc-unattended"
              className="m-0 text-base font-normal leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                {t('row.unattended.title')}
              </span>{' '}
              {t('row.unattended.lead')}
            </h3>
            <ul
              className="m-0 list-disc space-y-1.5 pl-4 text-sm leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <li>
                {renderWithLink(
                  t('row.unattended.point1'),
                  t('row.unattended.point1.link'),
                  LINK_SESSIONS
                )}
              </li>
              <li>{t('row.unattended.point2')}</li>
            </ul>
          </div>

          <div className="flex w-full shrink-0 flex-col items-start gap-2 sm:mt-1 sm:w-56 sm:items-center">
            <div aria-hidden="true" className="flex w-full max-w-[15rem] flex-col gap-1 py-0.5 sm:max-w-none">
              <div className="flex w-full items-stretch gap-1.5">
                <div
                  className="flex w-12 shrink-0 flex-col text-[10px] leading-4"
                  style={{ height: 70, color: 'var(--ink-muted)' }}
                >
                  <span style={{ marginTop: swimY.you - 8 }}>{t('keeps.you')}</span>
                  <span style={{ marginTop: swimY.claude - swimY.you - 16 }}>{t('keeps.claude')}</span>
                  <span style={{ marginTop: swimY.teammate - swimY.claude - 16 }}>
                    {t('keeps.teammate')}
                  </span>
                </div>
                <div className="relative min-w-0 flex-1" style={{ height: 70 }}>
                  <svg
                    viewBox="0 0 180 70"
                    preserveAspectRatio="none"
                    className="absolute inset-0 block h-full w-full"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d={`M14 ${swimY.you} H36 C46 ${swimY.you} 46 ${swimY.claude} 56 ${swimY.claude} H150 C160 ${swimY.claude} 160 ${swimY.you} 170 ${swimY.you} H178`}
                      stroke="var(--accent)"
                      strokeWidth="2.5"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d={`M98 ${swimY.claude} C106 ${swimY.claude} 106 ${swimY.teammate} 114 ${swimY.teammate} H124 C132 ${swimY.teammate} 132 ${swimY.claude} 140 ${swimY.claude}`}
                      stroke="#7c3aed"
                      strokeWidth="2"
                      vectorEffect="non-scaling-stroke"
                    />
                    <line
                      x1="62"
                      x2="160"
                      y1={swimY.you}
                      y2={swimY.you}
                      stroke="var(--border-strong)"
                      strokeWidth="1.2"
                      strokeDasharray="2 4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <circle
                      cx="98"
                      cy={swimY.claude}
                      r="2.6"
                      fill="var(--surface)"
                      stroke="#7c3aed"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                    <circle cx="170" cy={swimY.you} r="2.6" fill="var(--accent)" />
                  </svg>
                  <span
                    className="absolute left-0 inline-flex h-4 -translate-y-1/2 items-center rounded px-1 text-[9.5px] font-medium leading-none"
                    style={{
                      top: swimY.you,
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    {t('keeps.task')}
                  </span>
                  <span
                    className="absolute h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px]"
                    style={{
                      left: '31%',
                      top: swimY.you,
                      borderColor: 'var(--ink-muted)',
                      backgroundColor: 'var(--surface)',
                    }}
                  />
                  <span
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded px-1 text-[10px] leading-3"
                    style={{
                      left: '58%',
                      top: swimY.you,
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {t('keeps.away')}
                  </span>
                </div>
              </div>
              <div
                className="relative ml-13 h-3.5 text-[10px] leading-3"
                style={{ color: 'var(--ink-muted)' }}
              >
                <span className="absolute left-0 whitespace-nowrap">{t('keeps.signoff')}</span>
                <span
                  className="absolute -translate-x-1/2 whitespace-nowrap"
                  style={{ left: '59%' }}
                >
                  {t('keeps.asks')}
                </span>
                <span className="absolute right-0 whitespace-nowrap">{t('keeps.back')}</span>
              </div>
            </div>
            <p
              className="m-0 max-w-[13rem] text-left text-xs leading-snug sm:text-center"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('row.unattended.caption')}
            </p>
          </div>
        </section>
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 2. TagMessageAnatomy
 * ─────────────────────────────────────────────────────────────────────────── */

const MSG_TIMING_MS = {
  context: 0,
  you: 1200,
  eyes: 2600,
  reply: 3800,
  plan: 4500,
  tick1: 5100,
  tick2: 5700,
  tick3: 6300,
  result: 7200,
  followUp: 8800,
  ack: 9400,
};

const MSG_STEPS = [
  MSG_TIMING_MS.you,
  MSG_TIMING_MS.eyes,
  MSG_TIMING_MS.reply,
  MSG_TIMING_MS.plan,
  MSG_TIMING_MS.tick1,
  MSG_TIMING_MS.tick2,
  MSG_TIMING_MS.tick3,
  MSG_TIMING_MS.result,
  MSG_TIMING_MS.followUp,
  MSG_TIMING_MS.ack,
];

const LeaderAnnotation: React.FC<{
  visible: boolean;
  children: React.ReactNode;
}> = ({ visible, children }) => {
  if (!visible) return null;
  return (
    <div className="relative flex items-start gap-2 pt-1 tag-msg-rise">
      <svg
        aria-hidden="true"
        viewBox="0 0 36 18"
        width={36}
        height={18}
        className="mt-0.5 hidden shrink-0 md:block"
        fill="none"
        style={{ color: 'var(--accent)' }}
      >
        <path
          d="M32 9 C 24 5.5 14 9 6 9"
          stroke="currentColor"
          strokeWidth={1.2}
          strokeDasharray="2 2.5"
        />
        <path d="M0 9 L6 6 L6 12 Z" fill="currentColor" />
      </svg>
      <p
        className="m-0 text-xs leading-relaxed md:text-[13px]"
        style={{ color: 'var(--ink-secondary)' }}
      >
        {children}
      </p>
    </div>
  );
};

const CopyMessageButton: React.FC<{
  text: string;
  copyLabel: string;
  copiedLabel: string;
}> = ({ text, copyLabel, copiedLabel }) => {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] leading-4 transition-colors hover:opacity-85"
      style={{
        backgroundColor: copied ? 'var(--success-soft)' : 'var(--surface-subtle)',
        color: copied ? 'var(--success)' : 'var(--ink-muted)',
      }}
    >
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      <span>{copied ? copiedLabel : copyLabel}</span>
    </button>
  );
};

export const TagMessageAnatomy: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagMessageAnatomy', readingMode);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [clock, setClock] = useState<number>(prefersReducedMotion ? Infinity : 0);
  const [runId, setRunId] = useState<number>(0);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const startPlayback = useCallback(() => {
    clearTimers();
    if (prefersReducedMotion) {
      setClock(Infinity);
      return;
    }
    setClock(0);
    timersRef.current = MSG_STEPS.map((ms, idx) =>
      window.setTimeout(() => {
        setClock(idx === MSG_STEPS.length - 1 ? Infinity : ms);
      }, ms)
    );
  }, [clearTimers, prefersReducedMotion]);

  const replay = useCallback(() => {
    setRunId((n) => n + 1);
    startPlayback();
  }, [startPlayback]);

  const showAll = useCallback(() => {
    clearTimers();
    setClock(Infinity);
  }, [clearTimers]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setClock(Infinity);
      return;
    }
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!started && entries.some((e) => e.isIntersecting)) {
          started = true;
          observer.disconnect();
          startPlayback();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, [clearTimers, prefersReducedMotion, startPlayback]);

  const ended = clock === Infinity;
  const showYou = clock >= MSG_TIMING_MS.you;
  const showEyes = clock >= MSG_TIMING_MS.eyes;
  const showReply = clock >= MSG_TIMING_MS.reply;
  const showPlan = clock >= MSG_TIMING_MS.plan;
  const showResult = clock >= MSG_TIMING_MS.result;
  const showFollowUp = clock >= MSG_TIMING_MS.followUp;
  const showAck = clock >= MSG_TIMING_MS.ack;

  const todoStates: Array<'todo' | 'doing' | 'done'> = useMemo(() => {
    return [
      clock >= MSG_TIMING_MS.tick1 ? 'done' : showPlan ? 'doing' : 'todo',
      clock >= MSG_TIMING_MS.tick2 ? 'done' : clock >= MSG_TIMING_MS.tick1 ? 'doing' : 'todo',
      clock >= MSG_TIMING_MS.tick3 ? 'done' : clock >= MSG_TIMING_MS.tick2 ? 'doing' : 'todo',
      showResult ? 'done' : clock >= MSG_TIMING_MS.tick3 ? 'doing' : 'todo',
    ];
  }, [clock, showPlan, showResult]);

  const todosTime = showResult ? '10:21' : clock >= MSG_TIMING_MS.tick2 ? '10:17' : '10:14';
  const youCopyText = t('you.text', { tag: '@Claude' });

  const renderTaggedYou = () => {
    const parts = t('you.text').split('{tag}');
    return (
      <>
        {parts[0]}
        <span
          className="rounded px-1 py-px font-semibold"
          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
        >
          @Claude
        </span>
        {parts[1]}
      </>
    );
  };

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={replay}
      resetLabel={t('stage.replay')}
    >
      <style>{`
        @keyframes tagMsgRise {
          0% { opacity: 0; transform: translateY(6px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes tagMsgPop {
          0% { opacity: 0; transform: scale(0.7); }
          70% { opacity: 1; transform: scale(1.06); }
          100% { opacity: 1; transform: scale(1); }
        }
        .tag-msg-rise { animation: tagMsgRise 320ms ease-out both; }
        .tag-msg-pop { animation: tagMsgPop 360ms cubic-bezier(.2,.9,.3,1.25) both; }
        @media (prefers-reduced-motion: reduce) {
          .tag-msg-rise, .tag-msg-pop { animation: none !important; }
        }
      `}</style>

      <div ref={containerRef} key={runId} className="space-y-2">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_225px]">
          {/* Left: Slack channel window */}
          <div
            className="overflow-hidden rounded-2xl border shadow-xs"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
          >
            {/* Window Chrome */}
            <div
              className="flex items-center justify-between gap-3 border-b px-4 py-2.5"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </span>
                <span
                  className="truncate text-xs font-semibold font-mono-tabular"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  #launch-readiness
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="hidden -space-x-1 sm:flex" aria-hidden="true">
                  {['D', 'S', 'P'].map((letter) => (
                    <span
                      key={letter}
                      className="flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-semibold"
                      style={{
                        borderColor: 'var(--surface)',
                        backgroundColor: 'var(--surface)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {letter}
                    </span>
                  ))}
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full border"
                    style={{ borderColor: 'var(--surface)', backgroundColor: 'var(--surface)' }}
                  >
                    <ClaudeSparkBadge size={11} />
                  </span>
                </div>

                {!ended ? (
                  <button
                    type="button"
                    onClick={showAll}
                    className="cursor-pointer rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors hover:opacity-85"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {t('stage.showAll')}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={replay}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors hover:opacity-85"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{t('stage.replay')}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Channel Feed */}
            <div className="space-y-3 p-4 text-[13px] leading-relaxed">
              {/* Beat 1: Dana & Sam */}
              <div className="space-y-2 tag-msg-rise">
                <div className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    D
                  </span>
                  <p className="m-0 min-w-0" style={{ color: 'var(--ink)' }}>
                    <span className="mr-2 font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                      Dana
                    </span>
                    {t('msg.dana')}
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    S
                  </span>
                  <p className="m-0 min-w-0" style={{ color: 'var(--ink)' }}>
                    <span className="mr-2 font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                      Sam
                    </span>
                    {t('msg.sam')}
                  </p>
                </div>
              </div>

              {/* Beat 2 & 3: You tagging Claude + 👀 reaction */}
              {showYou && (
                <div
                  className="rounded-xl border px-3 py-2.5 shadow-2xs tag-msg-rise"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--surface-tint)',
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: 'var(--ink)' }}
                    >
                      Y
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                          {t('stage.you')}
                        </span>
                        <CopyMessageButton
                          text={youCopyText}
                          copyLabel={t('stage.copy')}
                          copiedLabel={t('stage.copied')}
                        />
                      </div>
                      <p className="m-0 mt-0.5" style={{ color: 'var(--ink)' }}>
                        {renderTaggedYou()}
                      </p>
                      {showEyes && (
                        <span
                          role="img"
                          aria-label={t('stage.eyesAria')}
                          className="mt-1.5 inline-flex h-5 items-center gap-1 rounded-full border px-2 text-[11px] font-medium tag-msg-pop"
                          style={{
                            borderColor: 'var(--border)',
                            backgroundColor: 'var(--surface)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          <span aria-hidden="true">👀</span>
                          <span className="font-mono-tabular">1</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Thread under You's message */}
              {showReply && (
                <div
                  className="ml-2.5 space-y-3 border-l-2 pl-4 tag-msg-rise"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  {/* Beat 4 & 5: Claude header + live Todo list */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                        style={{
                          borderColor: 'var(--border)',
                          backgroundColor: 'var(--surface-subtle)',
                        }}
                      >
                        <ClaudeSparkBadge size={12} />
                      </span>
                      <span className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                        Claude
                      </span>
                    </div>

                    {showPlan && (
                      <div className="space-y-1 pl-7 tag-msg-rise">
                        {(['plan.1', 'plan.2', 'plan.3', 'plan.4'] as const).map((k, idx) => {
                          const st = todoStates[idx];
                          const glyph = st === 'done' ? '✓' : st === 'doing' ? '✱' : '○';
                          return (
                            <div
                              key={k}
                              className="flex items-start gap-1.5 text-[12.5px] leading-5"
                              style={{
                                color:
                                  st === 'done'
                                    ? 'var(--ink-secondary)'
                                    : st === 'doing'
                                      ? 'var(--ink)'
                                      : 'var(--ink-muted)',
                              }}
                            >
                              <span
                                aria-hidden="true"
                                className="inline-block w-3.5 shrink-0 text-center"
                                style={{
                                  color: st === 'done' ? 'var(--success)' : undefined,
                                }}
                              >
                                {glyph}
                              </span>
                              <span>{t(k)}</span>
                            </div>
                          );
                        })}
                        <p
                          className="m-0 pt-0.5 text-[11px] italic"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          {t('todosAsOf', { time: todosTime })}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Beat 6: Result + 2 attachment cards */}
                  {showResult && (
                    <div className="space-y-2 tag-msg-rise">
                      <div className="flex items-start gap-2">
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                          style={{
                            borderColor: 'var(--border)',
                            backgroundColor: 'var(--surface-subtle)',
                          }}
                        >
                          <ClaudeSparkBadge size={12} />
                        </span>
                        <p className="m-0 min-w-0" style={{ color: 'var(--ink)' }}>
                          <span className="mr-2 font-semibold">Claude</span>
                          {t('msg.result')}
                        </p>
                      </div>

                      <div className="grid gap-1.5 pl-7">
                        {[
                          {
                            icon: <FileText className="h-3.5 w-3.5" />,
                            title: t('output.plan.title'),
                            meta: t('output.plan.meta'),
                          },
                          {
                            icon: <ListChecks className="h-3.5 w-3.5" />,
                            title: t('output.tickets.title'),
                            meta: t('output.tickets.meta'),
                          },
                        ].map((card) => (
                          <div
                            key={card.title}
                            className="flex items-start gap-2 rounded-lg border px-2.5 py-2"
                            style={{
                              borderColor: 'var(--border)',
                              backgroundColor: 'var(--surface-subtle)',
                            }}
                          >
                            <span
                              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border"
                              style={{
                                borderColor: 'var(--border)',
                                backgroundColor: 'var(--surface)',
                                color: 'var(--ink-secondary)',
                              }}
                            >
                              {card.icon}
                            </span>
                            <div className="min-w-0">
                              <div
                                className="text-xs font-semibold underline decoration-current/30 underline-offset-2"
                                style={{ color: 'var(--accent)' }}
                              >
                                {card.title}
                              </div>
                              <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                                {card.meta}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Beat 7: Follow-up reply without re-tagging */}
                  {showFollowUp && (
                    <div
                      className="rounded-xl border px-3 py-2 tag-msg-rise"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--surface-tint)',
                      }}
                    >
                      <div className="flex items-start gap-2">
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                          style={{ backgroundColor: 'var(--ink)' }}
                        >
                          Y
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                              {t('stage.you')}
                            </span>
                            <CopyMessageButton
                              text={t('you.followUp')}
                              copyLabel={t('stage.copy')}
                              copiedLabel={t('stage.copied')}
                            />
                          </div>
                          <p className="m-0 mt-0.5" style={{ color: 'var(--ink)' }}>
                            {t('you.followUp')}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Beat 8: Claude acknowledges */}
                  {showAck && (
                    <div className="flex items-start gap-2 tag-msg-rise">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                        style={{
                          borderColor: 'var(--border)',
                          backgroundColor: 'var(--surface-subtle)',
                        }}
                      >
                        <ClaudeSparkBadge size={12} />
                      </span>
                      <p className="m-0 min-w-0" style={{ color: 'var(--ink)' }}>
                        <span className="mr-2 font-semibold">Claude</span>
                        {t('msg.ack')}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Step-by-step leader annotations */}
          <div className="flex flex-col gap-3 rounded-2xl border p-4 md:border-0 md:bg-transparent md:p-1"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface-subtle)',
            }}
          >
            <LeaderAnnotation visible={true}>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                1.{' '}
              </span>
              {t('caption.context')}
            </LeaderAnnotation>

            <LeaderAnnotation visible={showYou}>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                2.{' '}
              </span>
              {t('caption.you')}
            </LeaderAnnotation>

            <LeaderAnnotation visible={showEyes}>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                3.{' '}
              </span>
              {t('caption.eyes')}
            </LeaderAnnotation>

            <LeaderAnnotation visible={showReply}>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                4.{' '}
              </span>
              {t('caption.reply')}
            </LeaderAnnotation>

            <LeaderAnnotation visible={showPlan}>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                5.{' '}
              </span>
              {t('caption.plan')}
            </LeaderAnnotation>

            <LeaderAnnotation visible={showResult}>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                6.{' '}
              </span>
              {t('caption.result')}
            </LeaderAnnotation>

            <LeaderAnnotation visible={showFollowUp}>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                7.{' '}
              </span>
              {renderWithLink(
                t('caption.followUp'),
                t('caption.followUp.link'),
                LINK_STEER
              )}
            </LeaderAnnotation>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 3. TagCapabilityList
 * ─────────────────────────────────────────────────────────────────────────── */

export const TagCapabilityList: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagCapabilityList', readingMode);

  const groups = [
    {
      id: 'reads',
      icon: <MessageSquare className="h-3.5 w-3.5" />,
      rows: [
        { k: 'reads1', href: CAPABILITY_DOCS.reads },
        { k: 'reads2', href: CAPABILITY_DOCS.files },
      ],
    },
    {
      id: 'finds',
      icon: <Search className="h-3.5 w-3.5" />,
      rows: [
        { k: 'finds1', href: CAPABILITY_DOCS.channels },
        { k: 'finds2', href: CAPABILITY_DOCS.web },
      ],
    },
    {
      id: 'makes',
      icon: <BarChart3 className="h-3.5 w-3.5" />,
      rows: [{ k: 'makes1', href: CAPABILITY_DOCS.charts }],
    },
  ];

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="space-y-5 rounded-2xl border p-5 sm:p-6"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
        }}
      >
        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`tcl-${g.id}`} className="space-y-2">
            <h3
              id={`tcl-${g.id}`}
              className="m-0 flex items-center gap-2.5 text-base font-semibold leading-6"
              style={{ color: 'var(--ink)' }}
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                {g.icon}
              </span>
              <span>{t(`group.${g.id}.title`)}</span>
            </h3>

            <ul
              className="m-0 list-disc space-y-2 pl-[46px] text-sm leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {g.rows.map((r) => (
                <li key={r.k}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline decoration-current/35 underline-offset-2 transition-opacity hover:opacity-80"
                    style={{ color: 'var(--ink)' }}
                  >
                    {t(`row.${r.k}.label`)}
                  </a>
                  <span style={{ color: 'var(--ink)' }}>:</span> {t(`row.${r.k}.body`)}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 4. TagCapabilityListChannel (Lesson 3)
 * ─────────────────────────────────────────────────────────────────────────── */

const CHANNEL_DOCS = {
  responds: 'https://claude.com/docs/claude-tag/users/when-claude-responds',
  connections: 'https://claude.com/docs/claude-tag/concepts/glossary#connection',
  memory: 'https://claude.com/docs/claude-tag/users/memory',
};

export const TagCapabilityListChannel: React.FC<{ readingMode: ReadingMode }> = ({
  readingMode,
}) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagCapabilityListChannel', readingMode);

  const sections: Array<{
    id: 'collaboration' | 'tools' | 'memory';
    icon: React.ReactNode;
    items: Array<{ linkHref?: string }>;
  }> = [
    {
      id: 'collaboration',
      icon: <Users className="h-3.5 w-3.5" />,
      items: [{}, {}, { linkHref: CHANNEL_DOCS.responds }],
    },
    {
      id: 'tools',
      icon: <Plug className="h-3.5 w-3.5" />,
      items: [{ linkHref: CHANNEL_DOCS.connections }, {}],
    },
    {
      id: 'memory',
      icon: <Brain className="h-3.5 w-3.5" />,
      items: [{}, { linkHref: CHANNEL_DOCS.memory }],
    },
  ];

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        className="space-y-5 rounded-2xl border p-5 sm:p-6"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
        }}
      >
        {sections.map((sec) => (
          <section key={sec.id} aria-labelledby={`tcc-${sec.id}`} className="space-y-2">
            <h3
              id={`tcc-${sec.id}`}
              className="m-0 flex items-center gap-2.5 text-base leading-6"
              style={{ color: 'var(--ink)' }}
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                {sec.icon}
              </span>
              <span>
                <span className="font-semibold">
                  {t(`channel.section.${sec.id}.head.title`)}
                </span>{' '}
                <span style={{ color: 'var(--ink-secondary)' }}>
                  {t(`channel.section.${sec.id}.head.sub`)}
                </span>
              </span>
            </h3>

            <ul
              className="m-0 list-disc space-y-2 pl-[46px] text-sm leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {sec.items.map((item, idx) => {
                const n = idx + 1;
                const claimKey = `channel.section.${sec.id}.item${n}.claim`;
                const bodyKey = `channel.section.${sec.id}.item${n}.body`;
                return (
                  <li key={n}>
                    <span style={{ color: 'var(--ink)' }}>
                      {renderRichTokens(t(claimKey), {
                        bold: <strong className="font-semibold">{t(`${claimKey}.bold`)}</strong>,
                      })}
                    </span>{' '}
                    {item.linkHref
                      ? renderRichTokens(t(bodyKey), {
                          link: (
                            <a
                              href={item.linkHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline decoration-current/35 underline-offset-2 transition-opacity hover:opacity-80"
                              style={{ color: 'var(--accent)' }}
                            >
                              {t(`${bodyKey}.link`)}
                            </a>
                          ),
                        })
                      : t(bodyKey)}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </WidgetFrame>
  );
};
