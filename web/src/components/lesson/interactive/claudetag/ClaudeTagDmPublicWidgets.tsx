import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Check,
  FileSpreadsheet,
  FileText,
  Globe,
  Lock,
  Plus,
  RotateCcw,
  ShieldAlert,
  X,
} from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';
import {
  AvatarCircle,
  ClaudeAvatar,
  CopyMessageButton,
  MentionPill,
  renderRichTokens,
  SlackWindowChrome,
} from './ClaudeTagShared';

/* ─────────────────────────────────────────────────────────────────────────── *
 * 1. TagDmUseCases (Lesson 2)
 * ─────────────────────────────────────────────────────────────────────────── */

export const TagDmUseCases: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagDmUseCases', readingMode);

  const cases = [
    { id: 'case1', hasNote: false },
    { id: 'case2', hasNote: false },
    { id: 'case3', hasNote: true },
  ];

  return (
    <WidgetFrame kicker={t('kicker')} lang={lang} onToggleLang={toggleLang}>
      <div
        role="group"
        aria-label={t('groupAria')}
        className="grid gap-4 md:grid-cols-3"
      >
        {cases.map((c) => (
          <div
            key={c.id}
            className="flex flex-col justify-between gap-3 rounded-2xl border p-4"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
          >
            <div className="space-y-2.5">
              <h3 className="m-0 text-sm font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                {t(`${c.id}.title`)}
              </h3>
              <ul
                className="m-0 list-disc space-y-1 pl-4 text-xs leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <li>{t(`${c.id}.step1`)}</li>
                <li>{t(`${c.id}.step2`)}</li>
                <li>{t(`${c.id}.step3`)}</li>
              </ul>
            </div>

            <div className="space-y-2">
              <div
                className="rounded-xl border p-3 text-xs leading-relaxed"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-tint)',
                  color: 'var(--ink)',
                }}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <MentionPill />
                  <CopyMessageButton
                    text={`@Claude ${t(`${c.id}.prompt`)}`}
                    copyLabel={t('copyBtn')}
                    copiedLabel={t('copiedBtn')}
                  />
                </div>
                <p className="m-0">{t(`${c.id}.prompt`)}</p>
              </div>
              {c.hasNote && (
                <p className="m-0 text-[11px] italic" style={{ color: 'var(--ink-muted)' }}>
                  {t('case3.note')}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 2. TagMessageBuilder (Brief / Fetch / Job)
 * ─────────────────────────────────────────────────────────────────────────── */

const InlineSelect: React.FC<{
  ariaLabel: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (v: string) => void;
}> = ({ ariaLabel, value, options, onChange }) => (
  <select
    aria-label={ariaLabel}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="mx-0.5 inline-block max-w-full cursor-pointer rounded border-b-2 px-1.5 py-0.5 text-[13px] font-medium outline-none transition-colors"
    style={{
      borderColor: 'var(--accent)',
      backgroundColor: 'var(--accent-soft)',
      color: 'var(--ink)',
    }}
  >
    {options.map((opt) => (
      <option key={opt.value} value={opt.value}>
        {opt.label}
      </option>
    ))}
  </select>
);

const InlineInput: React.FC<{
  ariaLabel: string;
  value: string;
  placeholder: string;
  onChange: (v: string) => void;
}> = ({ ariaLabel, value, placeholder, onChange }) => (
  <input
    type="text"
    aria-label={ariaLabel}
    value={value}
    placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)}
    className="mx-0.5 inline-block w-40 max-w-full rounded border-b-2 px-1.5 py-0.5 text-[13px] font-medium outline-none"
    style={{
      borderColor: 'var(--accent)',
      backgroundColor: 'var(--surface)',
      color: 'var(--ink)',
    }}
  />
);

const BRIEF_INC_KEYS = ['watch', 'todos', 'decisions', 'drafts', 'next', 'skip', 'quiet'] as const;

const BriefBuilderBody: React.FC<{
  t: (k: string, vars?: Record<string, string | number>) => string;
}> = ({ t }) => {
  const [days, setDays] = useState('weekday');
  const [time, setTime] = useState('8am');
  const [tone, setTone] = useState('plain');
  const [shape, setShape] = useState('summary');
  const [order, setOrder] = useState('urgency');
  const [detail, setDetail] = useState('link');
  const [mark, setMark] = useState('none');
  const [included, setIncluded] = useState<string[]>([
    'watch',
    'todos',
    'decisions',
    'drafts',
    'quiet',
  ]);
  const [watchVal, setWatchVal] = useState('');
  const [skipVal, setSkipVal] = useState('');

  const toggleInc = (k: string) => {
    setIncluded((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));
  };

  const buildPlainText = () => {
    const head = t('brief.head', {
      claude: '@Claude',
      days: t(`brief.day.${days}`),
      time: t(`brief.time.${time}`),
      tone: t(`brief.tone.${tone}`),
    });
    const lines = included.map((k) => {
      if (k === 'watch') {
        return `- ${t('brief.inc.watch.text', {
          channels: watchVal.trim() || t('brief.inc.watch.fallback'),
        })}`;
      }
      if (k === 'skip') {
        return `- ${t('brief.inc.skip.text', {
          channels: skipVal.trim() || t('brief.inc.skip.fallback'),
        })}`;
      }
      return `- ${t(`brief.inc.${k}.text`)}`;
    });
    const fmt = t('brief.format', {
      shape: t(`brief.shape.${shape}`),
      order: t(`brief.order.${order}`),
      detail: t(`brief.detail.${detail}`),
      mark: t(`brief.mark.${mark}`),
    });
    return [head, ...lines, fmt].join('\n');
  };

  const missingKeys = BRIEF_INC_KEYS.filter((k) => !included.includes(k));

  return (
    <div
      className="space-y-3 rounded-2xl border p-4 sm:p-5"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface)',
        color: 'var(--ink)',
      }}
    >
      <div
        className="space-y-2.5 rounded-xl border p-3.5 text-[13.5px] leading-relaxed"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
      >
        <div>
          {renderRichTokens(t('brief.head'), {
            claude: <MentionPill />,
            days: (
              <InlineSelect
                ariaLabel={t('brief.field.days')}
                value={days}
                onChange={setDays}
                options={['weekday', 'day', 'monday', 'monThu'].map((v) => ({
                  value: v,
                  label: t(`brief.day.${v}`),
                }))}
              />
            ),
            time: (
              <InlineSelect
                ariaLabel={t('brief.field.time')}
                value={time}
                onChange={setTime}
                options={['7am', '730am', '8am', '830am', '9am'].map((v) => ({
                  value: v,
                  label: t(`brief.time.${v}`),
                }))}
              />
            ),
            tone: (
              <InlineSelect
                ariaLabel={t('brief.field.tone')}
                value={tone}
                onChange={setTone}
                options={['plain', 'casual', 'formal'].map((v) => ({
                  value: v,
                  label: t(`brief.tone.${v}`),
                }))}
              />
            ),
          })}
        </div>

        <ul className="m-0 list-disc space-y-1.5 pl-5">
          {included.map((k) => (
            <li key={k} className="group">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex-1">
                  {k === 'watch'
                    ? renderRichTokens(t('brief.inc.watch.text'), {
                        channels: (
                          <InlineInput
                            ariaLabel={t('brief.inc.watch.short')}
                            value={watchVal}
                            placeholder={t('brief.inc.watch.placeholder')}
                            onChange={setWatchVal}
                          />
                        ),
                      })
                    : k === 'skip'
                      ? renderRichTokens(t('brief.inc.skip.text'), {
                          channels: (
                            <InlineInput
                              ariaLabel={t('brief.inc.skip.short')}
                              value={skipVal}
                              placeholder={t('brief.inc.skip.placeholder')}
                              onChange={setSkipVal}
                            />
                          ),
                        })
                      : t(`brief.inc.${k}.text`)}
                </span>
                {included.length > 1 && (
                  <button
                    type="button"
                    onClick={() => toggleInc(k)}
                    aria-label={t('brief.removeAria', { item: t(`brief.inc.${k}.short`) })}
                    className="cursor-pointer rounded p-0.5 opacity-60 transition-opacity hover:opacity-100"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div>
          {renderRichTokens(t('brief.format'), {
            shape: (
              <InlineSelect
                ariaLabel={t('brief.field.shape')}
                value={shape}
                onChange={setShape}
                options={['summary', 'bullets', 'paragraph'].map((v) => ({
                  value: v,
                  label: t(`brief.shape.${v}`),
                }))}
              />
            ),
            order: (
              <InlineSelect
                ariaLabel={t('brief.field.order')}
                value={order}
                onChange={setOrder}
                options={['urgency', 'channel', 'person'].map((v) => ({
                  value: v,
                  label: t(`brief.order.${v}`),
                }))}
              />
            ),
            detail: (
              <InlineSelect
                ariaLabel={t('brief.field.detail')}
                value={detail}
                onChange={setDetail}
                options={['link', 'thread', 'inline'].map((v) => ({
                  value: v,
                  label: t(`brief.detail.${v}`),
                }))}
              />
            ),
            mark: (
              <InlineSelect
                ariaLabel={t('brief.field.mark')}
                value={mark}
                onChange={setMark}
                options={['none', 'words', 'emoji'].map((v) => ({
                  value: v,
                  label: t(`brief.mark.${v}`),
                }))}
              />
            ),
          })}
        </div>
      </div>

      {missingKeys.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span style={{ color: 'var(--ink-muted)' }}>{t('brief.add')}</span>
          {missingKeys.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => toggleInc(k)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors hover:opacity-85"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-subtle)',
                color: 'var(--ink-secondary)',
              }}
            >
              <Plus className="h-3 w-3" />
              <span>{t(`brief.inc.${k}.short`)}</span>
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
          {t('brief.hint')}
        </span>
        <CopyMessageButton
          text={buildPlainText()}
          copyLabel={t('brief.copyButton')}
          copiedLabel={t('brief.copied')}
          variant="accent"
        />
      </div>
    </div>
  );
};

const FETCH_PULLS: Record<string, string[]> = {
  crm: ['open', 'recent'],
  tickets: ['open', 'old'],
  warehouse: ['metric', 'row'],
  tracker: ['open', 'changed'],
  docs: ['facts'],
};

const FetchBuilderBody: React.FC<{
  t: (k: string, vars?: Record<string, string | number>) => string;
}> = ({ t }) => {
  const [tool, setTool] = useState('crm');
  const [pull, setPull] = useState('open');
  const [targetVal, setTargetVal] = useState('');

  const handleToolChange = (nextTool: string) => {
    setTool(nextTool);
    setPull(FETCH_PULLS[nextTool][0]);
  };

  const pullKey = `fetch.pull.${tool}.${pull}`;
  const labelText = t(`${pullKey}.label`);
  const valueText = targetVal.trim() || t(`${pullKey}.fallback`);
  const whatPlain = t(`${pullKey}.text`, { label: labelText, value: valueText });
  const fullPlain = t('fetch.sentence', {
    claude: '@Claude',
    tool: t(`fetch.tool.${tool}`),
    what: whatPlain,
  });

  return (
    <div
      className="space-y-3 rounded-2xl border p-4 sm:p-5"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface)',
        color: 'var(--ink)',
      }}
    >
      <div
        className="rounded-xl border p-3.5 text-[13.5px] leading-relaxed"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
      >
        {renderRichTokens(t('fetch.sentence'), {
          claude: <MentionPill />,
          tool: (
            <InlineSelect
              ariaLabel={t('fetch.field.tool')}
              value={tool}
              onChange={handleToolChange}
              options={Object.keys(FETCH_PULLS).map((k) => ({
                value: k,
                label: t(`fetch.tool.${k}`),
              }))}
            />
          ),
          what: renderRichTokens(t(`${pullKey}.text`), {
            label: (
              <InlineSelect
                ariaLabel={t('fetch.field.pull')}
                value={pull}
                onChange={setPull}
                options={FETCH_PULLS[tool].map((p) => ({
                  value: p,
                  label: t(`fetch.pull.${tool}.${p}.label`),
                }))}
              />
            ),
            value: (
              <InlineInput
                ariaLabel={t('fetch.field.for')}
                value={targetVal}
                placeholder={t(`${pullKey}.placeholder`)}
                onChange={setTargetVal}
              />
            ),
          }),
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
          {t('fetch.hint')}
        </span>
        <CopyMessageButton
          text={fullPlain}
          copyLabel={t('fetch.copyButton')}
          copiedLabel={t('fetch.copied')}
          variant="accent"
        />
      </div>
    </div>
  );
};

const JobBuilderBody: React.FC<{
  t: (k: string, vars?: Record<string, string | number>) => string;
}> = ({ t }) => {
  const [kind, setKind] = useState('intake');
  const [owner, setOwner] = useState('rota');
  const [unsure, setUnsure] = useState('ask');
  const [whoVal, setWhoVal] = useState('@Priya');

  const fullPlain = t('job.message', {
    claude: '@Claude',
    job: t(`job.kind.${kind}.label`),
    each: t(`job.kind.${kind}.each`),
    owner: t(`job.owner.${owner}`),
    record: t(`job.kind.${kind}.record`),
    unsure: t(`job.unsure.${unsure}`),
    who: whoVal.trim() || '@Priya',
  });

  return (
    <div
      className="space-y-3 rounded-2xl border p-4 sm:p-5"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface)',
        color: 'var(--ink)',
      }}
    >
      <div
        className="rounded-xl border p-3.5 text-[13.5px] leading-relaxed"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
      >
        {renderRichTokens(t('job.message'), {
          claude: <MentionPill />,
          job: (
            <InlineSelect
              ariaLabel={t('job.field.job')}
              value={kind}
              onChange={setKind}
              options={['intake', 'monitor', 'review', 'coord'].map((k) => ({
                value: k,
                label: t(`job.kind.${k}.label`),
              }))}
            />
          ),
          each: t(`job.kind.${kind}.each`),
          owner: (
            <InlineSelect
              ariaLabel={t('job.field.owner')}
              value={owner}
              onChange={setOwner}
              options={['rota', 'lead', 'rules'].map((k) => ({
                value: k,
                label: t(`job.owner.${k}`),
              }))}
            />
          ),
          record: t(`job.kind.${kind}.record`),
          unsure: (
            <InlineSelect
              ariaLabel={t('job.field.unsure')}
              value={unsure}
              onChange={setUnsure}
              options={['ask', 'tag'].map((k) => ({
                value: k,
                label: t(`job.unsure.${k}`),
              }))}
            />
          ),
          who: (
            <InlineInput
              ariaLabel={t('job.field.who')}
              value={whoVal}
              placeholder="@Priya"
              onChange={setWhoVal}
            />
          ),
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
          {t('job.hint')}
        </span>
        <CopyMessageButton
          text={fullPlain}
          copyLabel={t('job.copyButton')}
          copiedLabel={t('job.copied')}
          variant="accent"
        />
      </div>
    </div>
  );
};

export const TagMessageBuilderBrief: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagMessageBuilder', readingMode);
  return (
    <WidgetFrame kicker={t('kicker.brief')} lang={lang} onToggleLang={toggleLang}>
      <BriefBuilderBody t={t} />
    </WidgetFrame>
  );
};

export const TagMessageBuilderFetch: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagMessageBuilder', readingMode);
  return (
    <WidgetFrame kicker={t('kicker.fetch')} lang={lang} onToggleLang={toggleLang}>
      <FetchBuilderBody t={t} />
    </WidgetFrame>
  );
};

export const TagMessageBuilderJob: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagMessageBuilder', readingMode);
  return (
    <WidgetFrame kicker={t('kicker.job')} lang={lang} onToggleLang={toggleLang}>
      <JobBuilderBody t={t} />
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 3. TagChannelAtWork (Lesson 3)
 * ─────────────────────────────────────────────────────────────────────────── */

type TeamId = 'sales' | 'marketing' | 'finance';

interface TeamSpec {
  id: TeamId;
  channel: string;
  members: string[];
  who1: { name: string; letter: string };
  who2: { name: string; letter: string };
  who3?: { name: string; letter: string };
  bars: Array<{ labelKey: string; pct: number }>;
}

const TEAM_SPECS: Record<TeamId, TeamSpec> = {
  sales: {
    id: 'sales',
    channel: '#acme-renewal',
    members: ['A', 'P', 'T'],
    who1: { name: 'Alex', letter: 'A' },
    who2: { name: 'Priya', letter: 'P' },
    who3: { name: 'Tomás', letter: 'T' },
    bars: [
      { labelKey: 'sales.chart.label1', pct: 44 },
      { labelKey: 'sales.chart.label2', pct: 78 },
      { labelKey: 'sales.chart.label3', pct: 65 },
    ],
  },
  marketing: {
    id: 'marketing',
    channel: '#fall-campaign',
    members: ['P', 'S', 'M'],
    who1: { name: 'Priya', letter: 'P' },
    who2: { name: 'Sam', letter: 'S' },
    who3: { name: 'Maya', letter: 'M' },
    bars: [
      { labelKey: 'marketing.chart.label1', pct: 38 },
      { labelKey: 'marketing.chart.label2', pct: 86 },
      { labelKey: 'marketing.chart.label3', pct: 54 },
    ],
  },
  finance: {
    id: 'finance',
    channel: '#finance',
    members: ['M', 'J'],
    who1: { name: 'Marcus', letter: 'M' },
    who2: { name: 'Jordan', letter: 'J' },
    bars: [
      { labelKey: 'finance.chart.jul', pct: 68 },
      { labelKey: 'finance.chart.aug', pct: 88 },
    ],
  },
};

export const TagChannelAtWork: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagChannelAtWork', readingMode);
  const [team, setTeam] = useState<TeamId>('sales');
  const [step, setStep] = useState(5);
  const timerRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timerRef.current) window.clearTimeout(id);
    timerRef.current = [];
  }, []);

  const replay = useCallback(() => {
    clearTimers();
    setStep(1);
    const delays = [900, 1800, 2700, 3600];
    timerRef.current = delays.map((ms, idx) =>
      window.setTimeout(() => setStep(idx + 2), ms)
    );
  }, [clearTimers]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const selectTeam = (id: TeamId) => {
    clearTimers();
    setTeam(id);
    setStep(5);
  };

  const spec = TEAM_SPECS[team];
  const ended = step >= 5;

  const renderLinkCap = (phraseKey: string, restKey: string, href: string) => (
    <>
      <span className="font-semibold" style={{ color: 'var(--accent)' }}>
        {t(phraseKey)}
      </span>
      {renderRichTokens(t(restKey), {
        link: (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-current/40 underline-offset-2"
            style={{ color: 'var(--accent)' }}
          >
            {t(`${restKey}.link`)}
          </a>
        ),
      })}
    </>
  );

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={replay}
      resetLabel={t('stage.replay')}
    >
      <div className="space-y-3">
        {/* Team switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={t('pickTeam')}>
            {(['sales', 'marketing', 'finance'] as TeamId[]).map((id) => {
              const active = team === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectTeam(id)}
                  className="cursor-pointer rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {t(`${id}.tab`)}
                </button>
              );
            })}
          </div>
          <p className="m-0 text-xs" style={{ color: 'var(--ink-muted)' }}>
            {t(`${team}.lead`)}
          </p>
        </div>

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
              channel={spec.channel}
              note={t(`${team}.note`)}
              members={spec.members}
              rightSlot={
                !ended ? (
                  <button
                    type="button"
                    onClick={() => {
                      clearTimers();
                      setStep(5);
                    }}
                    className="cursor-pointer rounded border px-2 py-0.5 text-[11px] font-medium"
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
                    className="inline-flex cursor-pointer items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{t('stage.replay')}</span>
                  </button>
                )
              }
            />

            <div className="space-y-3 p-4 text-[13px] leading-relaxed">
              {/* Context messages */}
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <AvatarCircle letter={spec.who1.letter} />
                  <p className="m-0">
                    <span className="mr-2 font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                      {spec.who1.name}
                    </span>
                    {t(`${team}.context.msg1`)}
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <AvatarCircle letter={spec.who2.letter} />
                  <p className="m-0">
                    <span className="mr-2 font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                      {spec.who2.name}
                    </span>
                    {t(`${team}.context.msg2`)}
                  </p>
                </div>
              </div>

              {/* Ask */}
              {step >= 2 && (
                <div
                  className="rounded-xl border px-3 py-2.5"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface-tint)' }}
                >
                  <div className="flex items-start gap-2">
                    <AvatarCircle letter={(spec.who3 || spec.who1).letter} tone="you" />
                    <p className="m-0">
                      <span className="mr-2 font-semibold">{(spec.who3 || spec.who1).name}</span>
                      {renderRichTokens(t(`${team}.ask.text`), { tag: <MentionPill /> })}
                    </p>
                  </div>
                </div>
              )}

              {/* Plan + Post */}
              {step >= 3 && (
                <div
                  className="ml-2.5 space-y-2.5 border-l-2 pl-4"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="flex items-start gap-2">
                    <ClaudeAvatar />
                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold">
                        Claude <span className="font-normal text-[11px]" style={{ color: 'var(--ink-muted)' }}>· {t('onIt')}</span>
                      </div>
                      <ul className="m-0 list-none space-y-1 p-0 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                        <li>✓ {t(`${team}.plan.step1`)}</li>
                        <li>
                          ✓ {t(`${team}.plan.step2`)}{' '}
                          {team !== 'finance' ? (
                            <span
                              className="ml-1 rounded px-1.5 py-0.5 text-[10px] font-medium"
                              style={{ backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
                            >
                              {t(`${team}.plan.chip2`)}
                            </span>
                          ) : (
                            <span
                              className="ml-1 rounded px-1.5 py-0.5 text-[10px] font-medium"
                              style={{ backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
                            >
                              {t('finance.plan.chip1')}
                            </span>
                          )}
                        </li>
                        {team !== 'finance' && (
                          <>
                            <li>
                              ✓ {t(`${team}.plan.step3`)}{' '}
                              <span
                                className="ml-1 rounded px-1.5 py-0.5 text-[10px] font-medium"
                                style={{ backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
                              >
                                {t(`${team}.plan.chip3`)}
                              </span>
                            </li>
                            <li>✓ {t(`${team}.plan.step4`)}</li>
                          </>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Output */}
                  <div className="flex items-start gap-2">
                    <ClaudeAvatar />
                    <div className="min-w-0 flex-1 space-y-2">
                      <p className="m-0">{t(`${team}.post.text`)}</p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <div
                          className="flex items-start gap-2 rounded-lg border p-2"
                          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                        >
                          <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                              {t(`${team}.post.out1.title`)}
                            </div>
                            <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                              {t(`${team}.post.out1.meta`)}
                            </div>
                          </div>
                        </div>

                        {team === 'sales' && (
                          <div
                            className="flex items-start gap-2 rounded-lg border p-2"
                            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                          >
                            <BarChart3 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                                {t('sales.post.out2.title')}
                              </div>
                              <div className="mt-1 space-y-1">
                                {spec.bars.map((b) => (
                                  <div key={b.labelKey} className="flex items-center gap-1.5 text-[10px]">
                                    <span className="w-10 truncate" style={{ color: 'var(--ink-muted)' }}>
                                      {t(b.labelKey)}
                                    </span>
                                    <div className="h-1.5 flex-1 rounded-full bg-black/10 dark:bg-white/10">
                                      <div
                                        className="h-1.5 rounded-full"
                                        style={{ width: `${b.pct}%`, backgroundColor: 'var(--accent)' }}
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Steer 1 */}
              {step >= 4 && (
                <div
                  className="ml-2.5 space-y-2 border-l-2 pl-4"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="flex items-start gap-2">
                    <AvatarCircle letter={spec.who1.letter} tone="purple" />
                    <p className="m-0">
                      <span className="mr-2 font-semibold">{spec.who1.name}</span>
                      {t(`${team}.steer1.text`)}
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <ClaudeAvatar />
                    <p className="m-0">
                      <span className="mr-2 font-semibold">Claude</span>
                      {t(`${team}.steer1.reply`)}
                    </p>
                  </div>
                </div>
              )}

              {/* Steer 2 */}
              {step >= 5 && (
                <div className="space-y-2 pt-1">
                  {team === 'marketing' && (
                    <div className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      <span className="h-px flex-1" style={{ backgroundColor: 'var(--border)' }} />
                      <span>{t('marketing.steer2.divider')}</span>
                      <span className="h-px flex-1" style={{ backgroundColor: 'var(--border)' }} />
                    </div>
                  )}
                  <div
                    className="ml-2.5 space-y-2 border-l-2 pl-4"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    <div className="flex items-start gap-2">
                      <AvatarCircle letter={(spec.who3 || spec.who1).letter} tone="emerald" />
                      <p className="m-0">
                        {renderRichTokens(t(`${team}.steer2.text`), { tag: <MentionPill /> })}
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <ClaudeAvatar />
                      <div className="space-y-1.5">
                        <p className="m-0">
                          <span className="mr-2 font-semibold">Claude</span>
                          {t(`${team}.steer2.reply`)}
                        </p>
                        {team === 'marketing' && (
                          <div
                            className="inline-flex items-center gap-1.5 rounded border px-2 py-1 text-xs"
                            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
                          >
                            <FileSpreadsheet className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                            <span>{t('marketing.steer2.out1.meta')}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right annotations */}
          <div
            className="flex flex-col gap-3 rounded-2xl border p-4 text-xs leading-relaxed md:border-0 md:bg-transparent md:p-1"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            <div>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                1.{' '}
              </span>
              {t(`${team}.context.caption`)}
            </div>
            {step >= 2 && (
              <div>
                <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                  2.{' '}
                </span>
                {t(`${team}.ask.caption`)}
              </div>
            )}
            {step >= 3 && (
              <>
                <div>
                  <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                    3.{' '}
                  </span>
                  {t(`${team}.plan.caption`)}
                </div>
                <div>
                  <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                    4.{' '}
                  </span>
                  {team === 'marketing'
                    ? renderLinkCap(
                        'marketing.post.capPhrase',
                        'marketing.post.capRest',
                        'https://claude.com/docs/claude-tag/concepts/how-it-works#what-claude-posts-back'
                      )
                    : t(`${team}.post.caption`)}
                </div>
              </>
            )}
            {step >= 4 && (
              <div>
                <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                  5.{' '}
                </span>
                {t(`${team}.steer1.caption`)}
              </div>
            )}
            {step >= 5 && (
              <div>
                <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                  6.{' '}
                </span>
                {team === 'sales'
                  ? renderLinkCap(
                      'sales.steer2.capPhrase',
                      'sales.steer2.capRest',
                      'https://claude.com/docs/claude-tag/users/memory'
                    )
                  : team === 'finance'
                    ? renderLinkCap(
                        'finance.steer2.capPhrase',
                        'finance.steer2.capRest',
                        'https://claude.com/docs/claude-tag/users/proactivity'
                      )
                    : t('marketing.steer2.caption')}
              </div>
            )}
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 4. TagYourConnectors (Lesson 3)
 * ─────────────────────────────────────────────────────────────────────────── */

export const TagYourConnectors: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TagYourConnectors', readingMode);
  const [choice, setChoice] = useState<'allow' | 'review' | 'deny'>('allow');

  return (
    <WidgetFrame
      kicker={t('kicker')}
      lang={lang}
      onToggleLang={toggleLang}
      onReset={() => setChoice('allow')}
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
            members={[t('avatar.priya'), t('avatar.marcus'), t('avatar.lydia')]}
          />

          <div className="space-y-3 p-4 text-[13px] leading-relaxed">
            {/* Priya ask */}
            <div className="flex items-start gap-2.5">
              <AvatarCircle letter={t('avatar.priya')} tone="you" />
              <div className="min-w-0 flex-1">
                <p className="m-0">
                  <span className="mr-2 font-semibold">{t('name.priya')}</span>
                  <MentionPill /> {t('msg.ask')}
                </p>
                <span
                  className="mt-1.5 inline-flex h-5 items-center gap-1 rounded-full border px-2 text-[11px]"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  👀 1
                </span>
              </div>
            </div>

            {/* Thread */}
            <div
              className="ml-2.5 space-y-3 border-l-2 pl-4"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              {/* Private permission card */}
              <div
                className="rounded-xl border p-3.5 space-y-2.5"
                style={{
                  borderColor: 'var(--accent)',
                  backgroundColor: 'var(--surface-tint)',
                }}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 font-semibold" style={{ color: 'var(--accent)' }}>
                    <Lock className="h-3 w-3" />
                    <span>{t('onlyVisible')}</span>
                  </span>
                  <span className="font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
                    {t('mention')}
                  </span>
                </div>

                <p className="m-0 font-medium">
                  {renderRichTokens(t('msg.may'), {
                    request: <strong>{t('msg.may.request')}</strong>,
                  })}
                </p>

                <ul
                  className="m-0 list-disc space-y-1 pl-4 text-xs"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <li>{t('bullet1')}</li>
                  <li>{t('bullet2')}</li>
                  <li>{t('bullet3')}</li>
                </ul>

                <div className="flex flex-wrap gap-2 pt-1">
                  {(
                    [
                      { id: 'allow', label: t('allow') },
                      { id: 'review', label: t('allowReview') },
                      { id: 'deny', label: t('dontAllow') },
                    ] as const
                  ).map((btn) => {
                    const active = choice === btn.id;
                    return (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => setChoice(btn.id)}
                        className="cursor-pointer rounded-lg border px-3 py-1 text-xs font-semibold transition-colors"
                        style={{
                          borderColor: active ? 'var(--accent)' : 'var(--border)',
                          backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                          color: active ? '#ffffff' : 'var(--ink)',
                        }}
                      >
                        {btn.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {choice === 'deny' ? (
                <div
                  className="flex items-start gap-2 rounded-lg border px-3 py-2 text-xs"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                  <span>{t('msg.denied')}</span>
                </div>
              ) : (
                <>
                  {/* Public banner */}
                  <div
                    className="flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>
                      {renderRichTokens(t('everyoneLine'), {
                        lead: <strong style={{ color: 'var(--ink)' }}>{t('everyoneLine.lead')}</strong>,
                      })}
                    </span>
                  </div>

                  {choice === 'review' && (
                    <div
                      className="flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs"
                      style={{
                        borderColor: 'var(--callout-border)',
                        backgroundColor: 'var(--callout-bg)',
                        color: 'var(--callout-ink)',
                      }}
                    >
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      <span>{t('msg.reviewNote')}</span>
                    </div>
                  )}

                  {/* Result */}
                  <div className="flex items-start gap-2">
                    <ClaudeAvatar />
                    <p className="m-0">
                      <span className="mr-2 font-semibold">{t('name.claude')}</span>
                      {renderRichTokens(t('msg.result'), {
                        event: <strong>{t('msg.result.event')}</strong>,
                      })}
                    </p>
                  </div>
                </>
              )}
            </div>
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
          <div>
            <span className="font-semibold" style={{ color: 'var(--accent)' }}>
              1.{' '}
            </span>
            {t('caption.ask')}
          </div>
          <div>
            <span className="font-semibold" style={{ color: 'var(--accent)' }}>
              2.{' '}
            </span>
            {t('caption.only')}
          </div>
          {choice !== 'deny' && (
            <>
              <div>
                <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                  3.{' '}
                </span>
                {t('caption.everyone')}
              </div>
              <div>
                <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                  4.{' '}
                </span>
                {t('caption.result')}
              </div>
            </>
          )}
        </div>
      </div>
    </WidgetFrame>
  );
};
