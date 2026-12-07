import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Brain,
  Globe,
  Lock,
  MessageCircle,
  RotateCcw,
  Trash2,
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
 * 1. TagWhatClaudeCanUse (Lesson 6)
 * ─────────────────────────────────────────────────────────────────────────── */

export const TagWhatClaudeCanUse: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagWhatClaudeCanUse', readingMode);

  const places: Array<{
    id: 'dm' | 'private' | 'public';
    icon: React.ReactNode;
    accent?: boolean;
  }> = [
    { id: 'dm', icon: <MessageCircle className="h-4 w-4" /> },
    { id: 'private', icon: <Lock className="h-4 w-4" /> },
    { id: 'public', icon: <Globe className="h-4 w-4" />, accent: true },
  ];

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        role="img"
        aria-label={t('alt')}
        className="space-y-4 rounded-2xl border p-5 sm:p-6"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
        }}
      >
        <div className="grid gap-3 md:grid-cols-3">
          {places.map((p) => (
            <div
              key={p.id}
              className="flex flex-col justify-between gap-3 rounded-xl border p-4"
              style={{
                borderColor: p.accent ? 'var(--accent)' : 'var(--border)',
                backgroundColor: p.accent ? 'var(--surface-tint)' : 'var(--surface-subtle)',
              }}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                    <span style={{ color: p.accent ? 'var(--accent)' : 'var(--ink-secondary)' }}>
                      {p.icon}
                    </span>
                    <span>{t(`place.${p.id}`)}</span>
                  </span>
                  <span
                    className="rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {t('memoryPill')}
                  </span>
                </div>
                <p className="m-0 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {t(`caption.${p.id}`)}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                {p.id === 'dm' && <span>—</span>}
                {p.id === 'private' && (
                  <>
                    <ArrowDown className="h-3 w-3 rotate-180" style={{ color: 'var(--ink-muted)' }} />
                    <span>{t('availableIn')}</span>
                  </>
                )}
                {p.id === 'public' && (
                  <>
                    <ArrowDown className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                    <span style={{ color: 'var(--accent)' }}>{t('savesTo')}</span>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Workspace notes bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--accent-soft)',
            color: 'var(--ink)',
          }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Brain className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <span>{t('workspaceMemory')}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
            <span>{t('place.public')} ⇄ {t('workspaceMemory')} → {t('place.private')}</span>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 2. TagMemoryInAction (Lesson 6)
 * ─────────────────────────────────────────────────────────────────────────── */

export const TagMemoryInAction: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagMemoryInAction', readingMode);
  const [step, setStep] = useState(4);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  const replay = useCallback(() => {
    clearTimers();
    setStep(1);
    timersRef.current = [900, 1900, 2900].map((ms, idx) =>
      window.setTimeout(() => setStep(idx + 2), ms)
    );
  }, [clearTimers]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const ended = step >= 4;

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={replay}
      resetLabel={t('stage.replay')}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
        <div
          className="overflow-hidden rounded-2xl border"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface)',
            color: 'var(--ink)',
          }}
        >
          <SlackWindowChrome
            channel={t('channel')}
            note={t('note')}
            members={[t('avatar.sam'), t('avatar.priya'), t('avatar.dana')]}
            rightSlot={
              !ended ? (
                <button
                  type="button"
                  onClick={() => {
                    clearTimers();
                    setStep(4);
                  }}
                  className="cursor-pointer rounded border px-2 py-0.5 text-[11px] font-medium"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                >
                  {t('stage.showAll')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={replay}
                  className="inline-flex cursor-pointer items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{t('stage.replay')}</span>
                </button>
              )
            }
          />

          <div className="space-y-3 p-4 text-[13px] leading-relaxed">
            {/* Thread 1 */}
            <div className="flex items-start gap-2">
              <AvatarCircle letter={t('avatar.sam')} />
              <p className="m-0">
                <span className="mr-2 font-semibold">{t('name.sam')}</span>
                <MentionPill /> {t('msg.ask')}
              </p>
            </div>

            <div
              className="ml-2.5 space-y-2.5 border-l-2 pl-4"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <div className="flex items-start gap-2">
                <ClaudeAvatar />
                <p className="m-0">
                  <span className="mr-2 font-semibold">{t('name.claude')}</span>
                  {t('msg.first')}
                </p>
              </div>

              {step >= 2 && (
                <>
                  <div className="flex items-start gap-2">
                    <AvatarCircle letter={t('avatar.priya')} tone="purple" />
                    <p className="m-0">
                      <span className="mr-2 font-semibold">{t('name.priya')}</span>
                      {t('msg.correct')}
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <ClaudeAvatar />
                    <p className="m-0">
                      <span className="mr-2 font-semibold">{t('name.claude')}</span>
                      {t('msg.corrected')}
                    </p>
                  </div>
                </>
              )}

              {step >= 3 && (
                <>
                  <div className="flex items-start gap-2">
                    <AvatarCircle letter={t('avatar.priya')} tone="purple" />
                    <p className="m-0">
                      <span className="mr-2 font-semibold">{t('name.priya')}</span>
                      <MentionPill /> {t('msg.remember')}
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <ClaudeAvatar />
                    <div className="space-y-2">
                      <p className="m-0">
                        <span className="mr-2 font-semibold">{t('name.claude')}</span>
                        {t('msg.saved')}
                      </p>
                      <div
                        className="rounded-lg border p-2.5 text-xs"
                        style={{
                          borderColor: 'var(--accent)',
                          backgroundColor: 'var(--surface-tint)',
                        }}
                      >
                        <div className="font-semibold" style={{ color: 'var(--accent)' }}>
                          {t('memoryTitle', { channel: t('channel') })}
                        </div>
                        <div className="mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                          {t('memoryEntry')}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {step >= 4 && (
              <>
                <div className="flex items-center gap-2 pt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  <span className="h-px flex-1" style={{ backgroundColor: 'var(--border)' }} />
                  <span>{t('divider', { channel: t('channel') })}</span>
                  <span className="h-px flex-1" style={{ backgroundColor: 'var(--border)' }} />
                </div>

                <div className="flex items-start gap-2">
                  <AvatarCircle letter={t('avatar.dana')} tone="emerald" />
                  <p className="m-0">
                    <span className="mr-2 font-semibold">{t('name.dana')}</span>
                    <MentionPill /> {t('msg.ask2')}
                  </p>
                </div>

                <div
                  className="ml-2.5 space-y-1.5 border-l-2 pl-4"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="flex items-start gap-2">
                    <ClaudeAvatar />
                    <div>
                      <p className="m-0">
                        <span className="mr-2 font-semibold">{t('name.claude')}</span>
                        {t('msg.reuse', { channel: t('channel') })}
                      </p>
                      <p className="m-0 mt-1 text-xs font-mono-tabular" style={{ color: 'var(--ink-secondary)' }}>
                        {t('msg.regions')}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div
          className="flex flex-col gap-3 rounded-2xl border p-4 text-xs leading-relaxed md:border-0 md:bg-transparent md:p-1"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          {step >= 2 && (
            <div>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                1.{' '}
              </span>
              {t('caption.corrected')}
            </div>
          )}
          {step >= 3 && (
            <div>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                2.{' '}
              </span>
              {t('caption.card')}
            </div>
          )}
          {step >= 4 && (
            <div>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                3.{' '}
              </span>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                {t('caption.reuse.phrase')}
              </span>
              {t('caption.reuse.rest')}
            </div>
          )}
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 3. TagTellClaude (Lesson 6)
 * ─────────────────────────────────────────────────────────────────────────── */

type RuleId = 'short' | 'five' | 'legal' | 'thanks';
const RULE_IDS: RuleId[] = ['short', 'five', 'legal', 'thanks'];

export const TagTellClaude: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagTellClaude', readingMode);
  const [selectedRules, setSelectedRules] = useState<RuleId[]>([]);
  const [memories, setMemories] = useState<Array<'five' | 'legal' | 'thanks'>>([]);
  const [showTomorrow, setShowTomorrow] = useState(false);
  const [promoted, setPromoted] = useState(false);

  const pickRule = (id: RuleId) => {
    if (!selectedRules.includes(id)) {
      setSelectedRules((prev) => [...prev, id]);
    }
    if (id !== 'short' && !memories.includes(id)) {
      setMemories((prev) => [...prev, id]);
    }
  };

  const forgetMemory = (id: 'five' | 'legal' | 'thanks') => {
    setMemories((prev) => prev.filter((m) => m !== id));
    if (id === 'five' && !promoted) {
      // keep behavior clean
    }
  };

  const reset = () => {
    setSelectedRules([]);
    setMemories([]);
    setShowTomorrow(false);
    setPromoted(false);
  };

  const lastPicked = selectedRules[selectedRules.length - 1];
  const hasFive = memories.includes('five') || promoted;
  const hasLegal = memories.includes('legal');
  const hasThanks = memories.includes('thanks');

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang} onReset={reset}>
      <div className="space-y-4">
        <p className="m-0 text-xs" style={{ color: 'var(--ink-muted)' }}>
          {t('task')}
        </p>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_270px]">
          {/* Left: Slack mock */}
          <div
            className="overflow-hidden rounded-2xl border"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
          >
            <SlackWindowChrome channel={t('channel')} members={['M', 'D', 'Y']} />

            <div className="space-y-3 p-4 text-[13px] leading-relaxed">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {t('day.today')} · {t('time.today.ask')}
              </div>

              <div className="flex items-start gap-2">
                <AvatarCircle letter={t('avatar.marcus')} />
                <p className="m-0">
                  <span className="mr-2 font-semibold">{t('name.marcus')}</span>
                  <MentionPill /> {t('msg.marcus')}
                </p>
              </div>

              {/* Long initial reply */}
              <div
                className="ml-2.5 space-y-2 border-l-2 pl-4"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <div className="flex items-start gap-2">
                  <ClaudeAvatar />
                  <div className="space-y-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    <div className="font-semibold text-[13px]" style={{ color: 'var(--ink)' }}>
                      {t('name.claude')} <span className="text-[11px] font-normal" style={{ color: 'var(--ink-muted)' }}>{t('time.today.reply')}</span>
                    </div>
                    <p className="m-0">{t('today.lead')}</p>
                    <p className="m-0">
                      {renderRichTokens(t('today.account'), {
                        lead: <strong style={{ color: 'var(--ink)' }}>{t('today.account.lead')}</strong>,
                      })}
                    </p>
                    <p className="m-0">
                      {renderRichTokens(t('today.people'), {
                        lead: <strong style={{ color: 'var(--ink)' }}>{t('today.people.lead')}</strong>,
                      })}
                    </p>
                    <p className="m-0">
                      {renderRichTokens(t('today.usage'), {
                        lead: <strong style={{ color: 'var(--ink)' }}>{t('today.usage.lead')}</strong>,
                      })}
                    </p>
                    <p className="m-0">
                      {renderRichTokens(t('today.history'), {
                        lead: <strong style={{ color: 'var(--ink)' }}>{t('today.history.lead')}</strong>,
                      })}
                    </p>
                    <p className="m-0 italic" style={{ color: 'var(--ink-muted)' }}>
                      {t('today.more')}
                    </p>
                  </div>
                </div>

                {/* User's latest feedback */}
                {lastPicked && (
                  <>
                    <div className="flex items-start gap-2 pt-1">
                      <AvatarCircle letter={t('avatar.you')} tone="you" />
                      <p className="m-0">
                        <span className="mr-2 font-semibold">{t('name.you')}</span>
                        <MentionPill /> {t(`rule.${lastPicked}.say`)}
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <ClaudeAvatar />
                      <div className="space-y-1.5 text-xs">
                        <p className="m-0" style={{ color: 'var(--ink)' }}>
                          <span className="mr-2 font-semibold">{t('name.claude')}</span>
                          {t(`rule.${lastPicked}.ack`)}
                        </p>
                        {lastPicked === 'five' && (
                          <div
                            className="rounded-lg border p-2.5 space-y-1"
                            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
                          >
                            <div className="font-semibold">{t('redone.five.lead')}</div>
                            <div>
                              •{' '}
                              {renderRichTokens(t('redone.five.blocker'), {
                                lead: <strong>{t('redone.five.blocker.lead')}</strong>,
                              })}
                            </div>
                            <div>• {t('redone.five.account')}</div>
                            <div>• {t('redone.five.usage')}</div>
                            <div>• {t('redone.five.term')}</div>
                          </div>
                        )}
                        {lastPicked === 'short' && (
                          <div
                            className="rounded-lg border p-2.5 space-y-1"
                            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
                          >
                            <div>{t('redone.short.lead')}</div>
                            <div>{t('redone.short.people')}</div>
                            <div>{t('redone.short.usage')}</div>
                            <div>{t('redone.short.ask')}</div>
                            <div>
                              {renderRichTokens(t('redone.short.open'), {
                                lead: <strong>{t('redone.short.open.lead')}</strong>,
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Action picker */}
              <div className="space-y-2 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
                <div className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  {selectedRules.length > 0 ? t('another') : t('pick')}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {RULE_IDS.map((id) => {
                    const picked = selectedRules.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => pickRule(id)}
                        className="cursor-pointer rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors"
                        style={{
                          borderColor: picked ? 'var(--accent)' : 'var(--border)',
                          backgroundColor: picked ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                          color: 'var(--ink)',
                        }}
                      >
                        “{t(`rule.${id}.say`)}”
                      </button>
                    );
                  })}
                </div>

                {selectedRules.length > 0 && !showTomorrow && (
                  <button
                    type="button"
                    onClick={() => setShowTomorrow(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <span>{t('next')}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Tomorrow simulation */}
              {showTomorrow && (
                <div className="space-y-3 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
                  <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                    {t('day.tomorrow')} · {t('time.tomorrow.ask')}
                  </div>

                  <div className="flex items-start gap-2">
                    <AvatarCircle letter={t('avatar.dana')} tone="emerald" />
                    <p className="m-0">
                      <span className="mr-2 font-semibold">{t('name.dana')}</span>
                      <MentionPill /> {t('msg.dana')}
                    </p>
                  </div>

                  <div
                    className="ml-2.5 space-y-2 border-l-2 pl-4 text-xs"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}
                  >
                    <div className="flex items-start gap-2">
                      <ClaudeAvatar />
                      <div className="space-y-1">
                        {hasFive ? (
                          <>
                            <p className="m-0 font-semibold" style={{ color: 'var(--ink)' }}>
                              {t('tomorrow.five.lead')}
                            </p>
                            <div>
                              •{' '}
                              {renderRichTokens(t('tomorrow.five.blocker'), {
                                lead: <strong style={{ color: 'var(--ink)' }}>{t('tomorrow.five.blocker.lead')}</strong>,
                              })}
                            </div>
                            {hasLegal && <div>• {t('tomorrow.five.legal')}</div>}
                            <div>• {t('tomorrow.five.account')}</div>
                            <div>• {t('tomorrow.five.usage')}</div>
                            <div>• {t('tomorrow.five.signoff')}</div>
                          </>
                        ) : (
                          <>
                            <p className="m-0" style={{ color: 'var(--ink)' }}>{t('tomorrow.lead')}</p>
                            {hasLegal && <p className="m-0 font-medium" style={{ color: 'var(--accent)' }}>{t('tomorrow.legal')}</p>}
                            <p className="m-0">
                              {renderRichTokens(t('tomorrow.account'), {
                                lead: <strong style={{ color: 'var(--ink)' }}>{t('tomorrow.account.lead')}</strong>,
                              })}
                            </p>
                            <p className="m-0">
                              {renderRichTokens(t('tomorrow.people'), {
                                lead: <strong style={{ color: 'var(--ink)' }}>{t('tomorrow.people.lead')}</strong>,
                              })}
                            </p>
                            <p className="m-0">
                              {renderRichTokens(t('tomorrow.usage'), {
                                lead: <strong style={{ color: 'var(--ink)' }}>{t('tomorrow.usage.lead')}</strong>,
                              })}
                            </p>
                            <p className="m-0 italic" style={{ color: 'var(--ink-muted)' }}>{t('tomorrow.more')}</p>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Dana says thanks */}
                    <div className="flex items-start gap-2 pt-1">
                      <AvatarCircle letter={t('avatar.dana')} tone="emerald" />
                      <p className="m-0" style={{ color: 'var(--ink)' }}>
                        <span className="mr-2 font-semibold">{t('name.dana')}</span>
                        {t('msg.thanks')}
                      </p>
                    </div>

                    {hasThanks ? (
                      <p className="m-0 italic" style={{ color: 'var(--ink-muted)' }}>
                        {t('quietNote')}
                      </p>
                    ) : (
                      <div className="flex items-start gap-2">
                        <ClaudeAvatar />
                        <p className="m-0" style={{ color: 'var(--ink)' }}>
                          <span className="mr-2 font-semibold">{t('name.claude')}</span>
                          {t('msg.welcome')}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Effects summary */}
                  <div className="space-y-1 rounded-xl border p-3 text-xs" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}>
                    {selectedRules.map((r) => (
                      <div key={r}>• {t(`rule.${r}.effect`)}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Channel notes & Channel instructions */}
          <div className="space-y-3">
            <div
              className="space-y-2.5 rounded-2xl border p-4"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                {t('memoryTitle')}
              </div>
              {memories.length === 0 ? (
                <p className="m-0 text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                  {t('memoryEmpty')}
                </p>
              ) : (
                <ul className="m-0 list-none space-y-1.5 p-0 text-xs">
                  {memories.map((m) => (
                    <li
                      key={m}
                      className="flex items-start justify-between gap-2 rounded-lg border p-2"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                    >
                      <span>{t(`rule.${m}.memory`)}</span>
                      <button
                        type="button"
                        onClick={() => forgetMemory(m)}
                        aria-label={t('forgetAria', { memory: t(`rule.${m}.memory`) })}
                        className="cursor-pointer rounded p-0.5 opacity-70 hover:opacity-100"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <p className="m-0 text-[11px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {t('memoryHint')}
              </p>

              {memories.includes('five') && !promoted && (
                <div
                  className="space-y-2 rounded-xl border p-2.5 text-xs"
                  style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--surface-tint)' }}
                >
                  <p className="m-0">{t('promoteAsk')}</p>
                  <button
                    type="button"
                    onClick={() => setPromoted(true)}
                    className="w-full cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    {t('promoteBtn')}
                  </button>
                </div>
              )}
            </div>

            {promoted && (
              <div
                className="space-y-2 rounded-2xl border p-4 text-xs"
                style={{
                  borderColor: 'var(--tip-border)',
                  backgroundColor: 'var(--tip-bg)',
                  color: 'var(--tip-ink)',
                }}
              >
                <div className="font-semibold uppercase tracking-wider">{t('instructionsTitle')}</div>
                <p className="m-0 font-medium">{t('promotedRule')}</p>
                <p className="m-0 opacity-85">{t('promoted')}</p>
              </div>
            )}
          </div>
        </div>

        <p className="m-0 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {t('close')}
        </p>
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 4. TagTwoChannels (Lesson 7)
 * ─────────────────────────────────────────────────────────────────────────── */

export const TagTwoChannels: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagTwoChannels', readingMode);

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div className="space-y-3">
        <div
          className="flex items-start gap-2 rounded-xl border px-4 py-3 text-sm"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--surface-tint)',
            color: 'var(--ink)',
          }}
        >
          <AvatarCircle letter={t('avatar.you')} tone="you" />
          <p className="m-0">
            <span className="mr-2 font-semibold">{t('name.you')}</span>
            <MentionPill /> {t('question')}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Focused channel */}
          <div
            className="flex flex-col justify-between gap-3 rounded-2xl border p-4"
            style={{
              borderColor: 'var(--tip-border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold font-mono-tabular" style={{ color: 'var(--ink)' }}>
                  {t('channel1.name')}
                </span>
                <InteractiveBadgePill tone="success">{t('channel1.connected')}</InteractiveBadgePill>
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {t('worksFrom')}
              </div>
              <ul className="m-0 list-disc space-y-1 pl-4 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                <li>{t('channel1.source1')}</li>
                <li>{t('channel1.source2')}</li>
                <li>{t('channel1.source3')}</li>
                <li>{t('channel1.source4')}</li>
              </ul>
            </div>

            <div
              className="flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
            >
              <ClaudeAvatar />
              <p className="m-0">
                <span className="mr-1.5 font-semibold">{t('name.claude')}</span>
                {t('channel1.reply')}
              </p>
            </div>
          </div>

          {/* General channel */}
          <div
            className="flex flex-col justify-between gap-3 rounded-2xl border p-4"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold font-mono-tabular" style={{ color: 'var(--ink)' }}>
                  {t('channel2.name')}
                </span>
                <InteractiveBadgePill tone="neutral">{t('channel2.disconnected')}</InteractiveBadgePill>
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {t('worksFrom')}
              </div>
              <ul className="m-0 list-disc space-y-1 pl-4 text-xs" style={{ color: 'var(--ink-muted)' }}>
                <li>{t('channel2.source1')}</li>
                <li>{t('channel2.source2')}</li>
              </ul>
            </div>

            <div
              className="flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            >
              <ClaudeAvatar />
              <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>
                <span className="mr-1.5 font-semibold" style={{ color: 'var(--ink)' }}>{t('name.claude')}</span>
                {renderRichTokens(t('channel2.reply'), {
                  channel: <strong className="font-mono-tabular">{t('channel1.name')}</strong>,
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 5. TagTuneJob (Lesson 7)
 * ─────────────────────────────────────────────────────────────────────────── */

type TuneIssueId = 'quiet' | 'noise' | 'how';

interface TuneIssueSpec {
  id: TuneIssueId;
  postWho: string;
  postLetter: string;
  options: Array<{ key: string; correct: boolean }>;
}

const TUNE_ISSUES: TuneIssueSpec[] = [
  {
    id: 'quiet',
    postWho: 'Maya',
    postLetter: 'M',
    options: [
      { key: 'tag', correct: false },
      { key: 'tell', correct: true },
      { key: 'toggle', correct: false },
    ],
  },
  {
    id: 'noise',
    postWho: 'Sam',
    postLetter: 'S',
    options: [
      { key: 'off', correct: false },
      { key: 'tell', correct: true },
      { key: 'move', correct: false },
    ],
  },
  {
    id: 'how',
    postWho: 'Luis',
    postLetter: 'L',
    options: [
      { key: 'self', correct: false },
      { key: 'priya', correct: false },
      { key: 'tell', correct: true },
    ],
  },
];

export const TagTuneJob: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagTuneJob', readingMode);
  const [idx, setIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [solved, setSolved] = useState<TuneIssueId[]>([]);
  const [showMorning, setShowMorning] = useState(false);

  const issue = TUNE_ISSUES[idx];
  const isSolved = solved.includes(issue.id);

  const pickOpt = (optKey: string, correct: boolean) => {
    setSelectedOpt(optKey);
    if (correct && !solved.includes(issue.id)) {
      setSolved((prev) => [...prev, issue.id]);
    }
  };

  const composedJob =
    solved.length === 0
      ? ''
      : `${t('jobIntro', { mention: '@Claude' })} ${solved.map((id) => t(`issue.${id}.line`)).join('; ')}.`;

  const reset = () => {
    setIdx(0);
    setSelectedOpt(null);
    setSolved([]);
    setShowMorning(false);
  };

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang} onReset={reset}>
      <div
        className="space-y-4 rounded-2xl border p-5 sm:p-6"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
        }}
      >
        <div>
          <h3 className="m-0 text-base font-semibold">{t('title')}</h3>
          <p className="m-0 mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {renderRichTokens(t('setup'), {
              channel: <strong className="font-mono-tabular">{t('channel')}</strong>,
            })}{' '}
            {t('ask')}
          </p>
        </div>

        {/* Composed job box */}
        <div
          className="rounded-xl border p-3.5 text-xs leading-relaxed"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
        >
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              {t('msgLabel')}
            </span>
            {composedJob && (
              <CopyMessageButton
                text={composedJob}
                copyLabel={t('copyBtn')}
                copiedLabel={t('copiedBtn')}
              />
            )}
          </div>
          {composedJob ? (
            <p className="m-0 text-[13px]">{composedJob}</p>
          ) : (
            <p className="m-0 italic" style={{ color: 'var(--ink-muted)' }}>
              {t('msgEmpty')}
            </p>
          )}
        </div>

        {!showMorning ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <InteractiveBadgePill tone="accent">
                {t('issueMark', { n: idx + 1 })}
              </InteractiveBadgePill>
              <span className="font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
                {t('progress.count', { current: idx + 1, total: TUNE_ISSUES.length })}
              </span>
            </div>

            {/* Simulated message */}
            <div
              className="space-y-2 rounded-xl border p-3.5 text-[13px]"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            >
              <div className="flex items-start gap-2">
                <AvatarCircle letter={t(`post.${issue.id}.letter`)} />
                <p className="m-0">
                  <span className="mr-2 font-semibold">{t(`post.${issue.id}.who`)}</span>
                  {t(`post.${issue.id}.text`)}
                </p>
              </div>
              <div className="ml-2.5 border-l-2 pl-4 text-xs" style={{ borderColor: 'var(--border-strong)' }}>
                {issue.id === 'quiet' ? (
                  <span className="italic" style={{ color: 'var(--ink-muted)' }}>
                    {t('reply.none')}
                  </span>
                ) : (
                  <div className="flex items-start gap-2">
                    <ClaudeAvatar />
                    <p className="m-0">
                      <span className="mr-1.5 font-semibold">{t('name.claude')}</span>
                      {t(`post.${issue.id}.before`)}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <p className="m-0 text-sm font-semibold">{t(`issue.${issue.id}.title`)}</p>

            <div className="space-y-2">
              {issue.options.map((opt) => {
                const picked = selectedOpt === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => pickOpt(opt.key, opt.correct)}
                    className="w-full cursor-pointer rounded-xl border p-3 text-left text-xs transition-colors"
                    style={{
                      borderColor: picked
                        ? opt.correct
                          ? 'var(--success)'
                          : 'rgba(220, 38, 38, 0.45)'
                        : 'var(--border)',
                      backgroundColor: picked
                        ? opt.correct
                          ? 'var(--success-soft)'
                          : 'rgba(220, 38, 38, 0.06)'
                        : 'var(--surface)',
                    }}
                  >
                    <div className="font-medium text-[13px]">{t(`issue.${issue.id}.opt.${opt.key}.label`)}</div>
                    {picked && (
                      <div className="mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                        <strong>{opt.correct ? t('opt.yes') : t('opt.no')}</strong>{' '}
                        {t(`issue.${issue.id}.opt.${opt.key}.why`)}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {isSolved && (
              <div className="flex justify-end">
                {idx < TUNE_ISSUES.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIdx((i) => i + 1);
                      setSelectedOpt(null);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <span>{t('next')}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowMorning(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <span>{t('seeMorning')}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--success)' }}>
              {t('morning.label')}
            </div>

            <div className="space-y-3 rounded-xl border p-4 text-[13px]" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}>
              <div>
                <div className="flex items-start gap-2">
                  <AvatarCircle letter={t('post.quiet.letter')} />
                  <p className="m-0">
                    <span className="mr-2 font-semibold">{t('post.quiet.who')}</span>
                    {t('post.quiet.text')}
                  </p>
                </div>
                <div className="ml-2.5 mt-1.5 border-l-2 pl-4 text-xs" style={{ borderColor: 'var(--border-strong)' }}>
                  <ClaudeAvatar />{' '}
                  {renderRichTokens(t('post.quiet.after'), {
                    link: <span className="underline" style={{ color: 'var(--accent)' }}>{t('post.quiet.after.link')}</span>,
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-start gap-2">
                  <AvatarCircle letter={t('post.noise.letter')} />
                  <p className="m-0">
                    <span className="mr-2 font-semibold">{t('post.noise.who')}</span>
                    {t('post.noise.text')}
                  </p>
                </div>
                <div className="ml-2.5 mt-1 text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                  {t('reply.fixedNone')}
                </div>
              </div>

              <div>
                <div className="flex items-start gap-2">
                  <AvatarCircle letter={t('post.how.letter')} />
                  <p className="m-0">
                    <span className="mr-2 font-semibold">{t('post.how.who')}</span>
                    {t('post.how.text')}
                  </p>
                </div>
                <div className="ml-2.5 mt-1.5 border-l-2 pl-4 text-xs" style={{ borderColor: 'var(--border-strong)' }}>
                  {renderRichTokens(t('post.how.after'), {
                    link: <span className="underline" style={{ color: 'var(--accent)' }}>INC-412</span>,
                  })}
                </div>
              </div>
            </div>

            <p className="m-0 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t('close')}
            </p>
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 6. TagRoutineParts (Lesson 8)
 * ─────────────────────────────────────────────────────────────────────────── */

type RoutinePartId = 'when' | 'where' | 'decide' | 'post' | 'quiet';

const ROUTINE_PARTS: Array<{ id: RoutinePartId; included: boolean }> = [
  { id: 'when', included: true },
  { id: 'where', included: true },
  { id: 'decide', included: false },
  { id: 'post', included: true },
  { id: 'quiet', included: false },
];

const ADJUST_OPTIONS = [
  { id: 'second', correct: false },
  { id: 'thread', correct: true },
  { id: 'source', correct: false },
  { id: 'off', correct: false },
] as const;

export const TagRoutineParts: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagRoutineParts', readingMode);
  const [answers, setAnswers] = useState<Partial<Record<RoutinePartId, boolean>>>({});
  const [checked, setChecked] = useState(false);
  const [adjustPick, setAdjustPick] = useState<string | null>(null);

  const allAnswered = ROUTINE_PARTS.every((p) => typeof answers[p.id] === 'boolean');
  const score = ROUTINE_PARTS.filter((p) => answers[p.id] === p.included).length;

  const reset = () => {
    setAnswers({});
    setChecked(false);
    setAdjustPick(null);
  };

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang} onReset={reset}>
      <div className="space-y-5">
        {/* Part 1 */}
        <div
          className="space-y-4 rounded-2xl border p-5 sm:p-6"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
        >
          <div>
            <h3 className="m-0 text-base font-semibold">{t('h1')}</h3>
            <p className="m-0 mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t('lead1')}
            </p>
          </div>

          <div
            className="rounded-xl border p-3.5 text-[13px] leading-relaxed"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
          >
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold">
              <AvatarCircle letter={t('name.sam.letter')} />
              <span>{t('name.sam')}</span>
            </div>
            {!checked ? (
              <p className="m-0">
                <MentionPill /> {t('msg.base')}
              </p>
            ) : (
              <p className="m-0">
                <MentionPill />{' '}
                {renderRichTokens(t('msg.checked'), {
                  when: <span className="underline decoration-2" style={{ textDecorationColor: 'var(--accent)' }}>{t('msg.checked.when')}</span>,
                  where: <span className="underline decoration-2" style={{ textDecorationColor: '#2563eb' }}>{t('msg.checked.where')}</span>,
                  post: <span className="underline decoration-2" style={{ textDecorationColor: '#16a34a' }}>{t('msg.checked.post')}</span>,
                  decide: <span className="underline decoration-dashed decoration-2 font-medium" style={{ textDecorationColor: '#d97706' }}>{t('msg.checked.decide')}</span>,
                  links: <span className="underline decoration-2" style={{ textDecorationColor: '#16a34a' }}>{t('msg.checked.links')}</span>,
                  quiet: <span className="underline decoration-dashed decoration-2 font-medium" style={{ textDecorationColor: '#7c3aed' }}>{t('msg.checked.quiet')}</span>,
                })}
              </p>
            )}
          </div>

          <div className="space-y-2">
            {ROUTINE_PARTS.map((part) => {
              const userVal = answers[part.id];
              return (
                <div
                  key={part.id}
                  className="rounded-xl border p-3 text-xs"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[13px]">{t(`part.${part.id}.label`)}</span>
                    <div className="flex items-center gap-1.5">
                      {[
                        { val: true, label: t('toggle.included') },
                        { val: false, label: t('toggle.notIncluded') },
                      ].map((btn) => {
                        const active = userVal === btn.val;
                        return (
                          <button
                            key={String(btn.val)}
                            type="button"
                            disabled={checked}
                            onClick={() => setAnswers((prev) => ({ ...prev, [part.id]: btn.val }))}
                            className="cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold disabled:cursor-default"
                            style={{
                              borderColor: active ? 'var(--accent)' : 'var(--border)',
                              backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                              color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                            }}
                          >
                            {btn.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {checked && (
                    <div className="mt-2 space-y-1 border-t pt-2" style={{ borderColor: 'var(--border)' }}>
                      <div className="font-semibold" style={{ color: userVal === part.included ? 'var(--success)' : 'var(--accent)' }}>
                        {part.included ? t('answer.included') : t('answer.notIncluded')}
                      </div>
                      <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>
                        {t(`part.${part.id}.note`)}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!checked ? (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={() => setChecked(true)}
              className="cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold text-white disabled:opacity-40"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {t('check')}
            </button>
          ) : (
            <div className="space-y-3">
              <p className="m-0 text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                {score === 5 ? t('result.all') : t('result.some', { score })}
              </p>
              <p className="m-0 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                {t('result.look')}
              </p>

              {/* Sample first post */}
              <div className="rounded-xl border p-3.5 text-xs space-y-1.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}>
                <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  <span className="font-mono-tabular font-semibold">{t('post.channel')}</span>
                  <span>{t('post.time')}</span>
                </div>
                <div className="font-semibold">{t('post.intro')}</div>
                <div>
                  •{' '}
                  {renderRichTokens(t('post.ticket1'), {
                    id: <span className="font-mono-tabular">SUP-104</span>,
                    meta: t('post.ticket1.meta'),
                    owner: <strong>{t('post.ticket1.owner')}</strong>,
                    note: <span style={{ color: 'var(--ink-muted)' }}>{t('post.ticket1.note')}</span>,
                  })}
                </div>
                <div>
                  •{' '}
                  {renderRichTokens(t('post.ticket2'), {
                    id: <span className="font-mono-tabular">SUP-098</span>,
                    meta: t('post.ticket2.meta'),
                    owner: <strong>{t('post.ticket2.owner')}</strong>,
                  })}
                </div>
                <div>
                  •{' '}
                  {renderRichTokens(t('post.ticket3'), {
                    id: <span className="font-mono-tabular">SUP-101</span>,
                    meta: t('post.ticket3.meta'),
                    owner: <strong>{t('post.ticket3.owner')}</strong>,
                    note: <span style={{ color: 'var(--ink-muted)' }}>{t('post.ticket3.note')}</span>,
                  })}
                </div>
                <div className="pt-1 italic" style={{ color: 'var(--ink-muted)' }}>
                  {t('post.foot')}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Part 2 */}
        <div
          className="space-y-3 rounded-2xl border p-5 sm:p-6"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
        >
          <div>
            <h3 className="m-0 text-base font-semibold">{t('h2')}</h3>
            <p className="m-0 mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t('lead2')}
            </p>
          </div>

          <div className="space-y-2">
            {ADJUST_OPTIONS.map((opt) => {
              const picked = adjustPick === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAdjustPick(opt.id)}
                  className="w-full cursor-pointer rounded-xl border p-3 text-left text-xs transition-colors"
                  style={{
                    borderColor: picked
                      ? opt.correct
                        ? 'var(--success)'
                        : 'rgba(220, 38, 38, 0.45)'
                      : 'var(--border)',
                    backgroundColor: picked
                      ? opt.correct
                        ? 'var(--success-soft)'
                        : 'rgba(220, 38, 38, 0.06)'
                      : 'var(--surface)',
                  }}
                >
                  <div className="font-medium text-[13px]">{t(`adjust.${opt.id}.label`)}</div>
                  {picked && (
                    <div className="mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                      <strong>{opt.correct ? t('opt.yes') : t('opt.no')}</strong>{' '}
                      {t(`adjust.${opt.id}.why`)}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {adjustPick === 'thread' && (
            <div className="ml-2.5 space-y-2 border-l-2 pl-4 text-xs" style={{ borderColor: 'var(--border-strong)' }}>
              <div className="flex items-start gap-2">
                <AvatarCircle letter={t('name.you.letter')} tone="you" />
                <p className="m-0">
                  <span className="mr-1.5 font-semibold">{t('name.you')}</span>
                  {renderRichTokens(t('thread.request'), { mention: <MentionPill /> })}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <ClaudeAvatar />
                <p className="m-0">
                  <span className="mr-1.5 font-semibold">{t('name.claude')}</span>
                  {t('thread.reply')}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </WidgetFrame>
  );
};
