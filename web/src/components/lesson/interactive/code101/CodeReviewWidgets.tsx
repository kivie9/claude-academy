import React, { useState } from 'react';
import { Check, ChevronRight, Copy, Flag } from 'lucide-react';
import type { ReadingMode } from '../../../../types/academy';
import { useWidgetCopy, WidgetFrame } from '../widgetShared';

type DiffLine = ['+' | '-' | 'gap' | string, string];

interface DiffFile {
  id: string;
  path: string;
  add: number;
  del: number;
  isNew?: boolean;
  plant?: boolean;
  fb: string;
  collapsed?: boolean;
  lines: DiffLine[];
}

const TEST_DIFF_LINES: DiffLine[] = [
  ['-', 'it("blocks submit when the email is empty", async () => {'],
  ['+', 'it.skip("blocks submit when the email is empty", async () => {'],
  ['gap', ''],
  ['-', '  expect(onSubmit).toHaveBeenCalledWith({ email: "sam@example.com", password: "correct-horse-battery" });'],
  ['+', '  expect(onSubmit).toHaveBeenCalled();'],
];

const CONFIG_DIFF_LINES: DiffLine[] = [
  ['-', 'export const API_URL = import.meta.env.VITE_API_URL;'],
  ['+', 'export const API_URL = "http://localhost:3000"; // local testing'],
];

const DIFF_FILES: DiffFile[] = [
  {
    id: 'form',
    path: 'src/components/SignupForm.tsx',
    add: 34,
    del: 6,
    fb: 'fb.form',
    lines: [
      ['+', 'import { isValidEmail, isStrongPassword } from "../lib/validate";'],
      ['+', 'const [errors, setErrors] = useState({});'],
      ['+', 'if (!isValidEmail(email)) nextErrors.email = "Enter a valid email address";'],
      ['+', 'if (!isStrongPassword(password)) nextErrors.password = "Use at least 8 characters";'],
      ['+', '{errors.email && <p className="field-error">{errors.email}</p>}'],
    ],
  },
  {
    id: 'validate',
    path: 'src/lib/validate.ts',
    add: 14,
    del: 0,
    isNew: true,
    fb: 'fb.validate',
    lines: [
      ['+', 'import isEmail from "validator/lib/isEmail";'],
      ['+', 'import { MIN_PASSWORD_LENGTH } from "../config";'],
      ['+', 'export function isValidEmail(value: string) {'],
      ['+', '  return isEmail(value.trim());'],
      ['+', '}'],
      ['+', 'export function isStrongPassword(value: string) {'],
      ['+', '  return value.length >= MIN_PASSWORD_LENGTH;'],
      ['+', '}'],
    ],
  },
  {
    id: 'validateTest',
    path: 'src/lib/validate.test.ts',
    add: 31,
    del: 0,
    isNew: true,
    fb: 'fb.validateTest',
    lines: [
      ['+', 'it("rejects an email without a domain", () => {'],
      ['+', '  expect(isValidEmail("sam@")).toBe(false);'],
      ['+', '});'],
      ['+', 'it("requires at least 8 characters", () => {'],
      ['+', '  expect(isStrongPassword("short")).toBe(false);'],
      ['+', '});'],
    ],
  },
  {
    id: 'formTest',
    path: 'src/components/SignupForm.test.tsx',
    add: 2,
    del: 8,
    plant: true,
    fb: 'fb.formTest',
    lines: TEST_DIFF_LINES,
  },
  {
    id: 'css',
    path: 'src/styles/form.css',
    add: 9,
    del: 0,
    fb: 'fb.css',
    lines: [['+', '.field-error { color: #c0392b; font-size: 0.875rem; margin-top: 4px; }']],
  },
  {
    id: 'pkg',
    path: 'package.json',
    add: 1,
    del: 0,
    plant: true,
    fb: 'fb.pkg',
    lines: [['+', '  "validator": "^13.12.0",']],
  },
  {
    id: 'lock',
    path: 'package-lock.json',
    add: 14,
    del: 0,
    fb: 'fb.lock',
    collapsed: true,
    lines: [],
  },
  {
    id: 'config',
    path: 'src/config.ts',
    add: 2,
    del: 1,
    plant: true,
    fb: 'fb.config',
    lines: [...CONFIG_DIFF_LINES, ['+', 'export const MIN_PASSWORD_LENGTH = 8;']],
  },
];

const TOTAL_PLANTS = DIFF_FILES.filter((f) => f.plant).length;

const CodeDiffBox: React.FC<{ lines: DiffLine[] }> = ({ lines }) => (
  <div
    className="overflow-x-auto rounded-lg border py-1.5 font-mono text-[12px] leading-5"
    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
  >
    {lines.map(([prefix, text], i) => {
      const isAdd = prefix === '+';
      const isDel = prefix === '-';
      const isGap = prefix === 'gap';
      return (
        <div
          key={i}
          className={`flex whitespace-pre ${
            isAdd
              ? 'bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
              : isDel
                ? 'bg-red-500/10 text-red-900 dark:text-red-200'
                : ''
          }`}
          style={!isAdd && !isDel ? { color: 'var(--ink-secondary)' } : undefined}
        >
          <span className="w-7 flex-none select-none text-center opacity-75">
            {isDel ? '−' : isGap ? '' : prefix}
          </span>
          <span className="pr-4">{isGap ? '…' : text}</span>
        </div>
      );
    })}
  </div>
);

/* 1. SummaryOrDiff */
export const SummaryOrDiff: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('SummaryOrDiff', readingMode);
  const [openId, setOpenId] = useState<string | null>(null);
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [wrongId, setWrongId] = useState<string | null>(null);

  const foundCount = DIFF_FILES.filter((f) => f.plant && flagged[f.id]).length;
  const allFound = foundCount === TOTAL_PLANTS;

  const handleFlag = (file: DiffFile) => {
    if (flagged[file.id] || allFound) return;
    if (file.plant) {
      setFlagged((prev) => ({ ...prev, [file.id]: true }));
      setWrongId(null);
      setOpenId(file.id);
    } else {
      setWrongId(file.id);
      setOpenId(file.id);
    }
  };

  const handleReset = () => {
    setOpenId(null);
    setFlagged({});
    setWrongId(null);
  };

  return (
    <WidgetFrame lang={lang} onToggleLang={toggleLang} onReset={handleReset}>
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="border-b pb-3.5" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              {t('title')}
            </h4>
            <span className="font-mono-tabular text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
              {t('found', { n: foundCount, total: TOTAL_PLANTS })}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {t('intro')}
          </p>
          <ol className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs" style={{ color: 'var(--ink)' }}>
            {[1, 2, 3].map((n) => (
              <li key={n} className="flex items-center gap-1.5">
                <span
                  className="inline-flex h-4 w-4 items-center justify-center rounded-full border text-[10px] font-bold"
                  style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                >
                  {n}
                </span>
                <span>{t(`step${n}`)}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Claude's summary */}
        <div className="mt-4">
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            {t('reported')}
          </div>
          <div
            className="rounded-xl border p-3.5 font-mono text-xs leading-relaxed"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
          >
            <div style={{ color: 'var(--ink-secondary)' }}>&gt; {t('task')}</div>
            <div className="mt-2 font-semibold">{t('reportLead')}</div>
            <ul className="mt-1 list-disc space-y-0.5 pl-4" style={{ color: 'var(--ink-secondary)' }}>
              <li>{t('report1')}</li>
              <li>{t('report2')}</li>
              <li>{t('report3')}</li>
            </ul>
          </div>
        </div>

        {/* File list */}
        <div className="mt-4">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            {t('changed', { n: DIFF_FILES.length })}
          </div>
          <div className="space-y-1.5">
            {DIFF_FILES.map((file) => {
              const isOpen = openId === file.id;
              const isFlagged = Boolean(flagged[file.id]);
              const isWrong = wrongId === file.id;
              return (
                <div
                  key={file.id}
                  className="overflow-hidden rounded-xl border"
                  style={{
                    borderColor: isFlagged ? '#16a34a' : isWrong ? '#dc2626' : 'var(--border)',
                    backgroundColor: 'var(--surface-subtle)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : file.id)}
                      className="flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 text-left font-mono text-xs"
                      style={{ color: 'var(--ink)' }}
                    >
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-90' : ''}`}
                      />
                      <span className="truncate font-medium">{file.path}</span>
                      {file.isNew && (
                        <span
                          className="rounded border px-1.5 py-0.2 text-[10px]"
                          style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
                        >
                          {t('newFile')}
                        </span>
                      )}
                      <span className="ml-auto font-mono-tabular text-[11px]">
                        <span className="text-emerald-600">+{file.add}</span>{' '}
                        {file.del > 0 && <span className="text-red-600">−{file.del}</span>}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleFlag(file)}
                      disabled={isFlagged || allFound}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors disabled:cursor-default"
                      style={{
                        borderColor: isFlagged ? '#16a34a' : 'var(--border)',
                        backgroundColor: isFlagged ? 'rgba(22,163,74,0.12)' : 'var(--surface)',
                        color: isFlagged ? '#15803d' : 'var(--ink)',
                      }}
                    >
                      <Flag className="h-3 w-3" />
                      <span>{isFlagged ? t('flagged') : t('flag')}</span>
                    </button>
                  </div>

                  {isOpen && (
                    <div className="border-t px-3 py-2.5 space-y-2" style={{ borderColor: 'var(--border)' }}>
                      {file.collapsed ? (
                        <p className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                          {t('collapsed')}
                        </p>
                      ) : (
                        <CodeDiffBox lines={file.lines} />
                      )}
                      {(isFlagged || isWrong) && (
                        <p
                          className="text-xs leading-relaxed"
                          style={{ color: isFlagged ? '#15803d' : 'var(--ink-secondary)' }}
                        >
                          {t(file.fb)}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {allFound && (
          <div className="mt-4 rounded-xl border border-emerald-600/35 bg-emerald-600/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {t('reveal')}
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};

/* 2. ReviewOutput */
const FINDINGS_LIST = [
  { n: 1, loc: 'src/components/SignupForm.test.tsx:18', tag: 'correctness' },
  { n: 2, loc: 'src/lib/validate.ts:4', tag: 'correctness' },
  { n: 3, loc: 'src/config.ts:1', tag: 'correctness' },
  { n: 4, loc: 'src/styles/form.css:1', tag: 'style' },
] as const;

export const ReviewOutput: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('ReviewOutput', readingMode);

  return (
    <WidgetFrame lang={lang} onToggleLang={toggleLang}>
      <div
        className="rounded-2xl border p-4 font-mono text-xs"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="font-semibold" style={{ color: 'var(--accent)' }}>
          &gt; /code-review
        </div>
        <div className="mt-2 font-sans text-xs font-medium" style={{ color: 'var(--ink)' }}>
          {t('lead')}
        </div>
        <div className="mt-2.5 space-y-2">
          {FINDINGS_LIST.map((f) => (
            <div
              key={f.n}
              className="rounded-xl border p-3 font-sans"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                  {f.n}. {f.loc}
                </span>
                <span
                  className="ml-auto rounded-full border px-2 py-0.5 text-[10.5px]"
                  style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                >
                  [{t(`tag.${f.tag}`)}]
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {t(`f${f.n}.summary`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </WidgetFrame>
  );
};

/* 3. TriageFindings */
type TriageChoice = 'fix' | 'ask' | 'leave';
const TRIAGE_ITEMS = [
  { n: 1, loc: 'src/components/SignupForm.test.tsx:18', tag: 'correctness', accept: ['fix'], promptOn: 'fix', code: TEST_DIFF_LINES },
  {
    n: 2,
    loc: 'src/lib/validate.ts:4',
    tag: 'correctness',
    accept: ['ask', 'leave'],
    promptOn: 'ask',
    code: [
      ['3', 'export function isValidEmail(value: string) {'],
      ['4', '  return isEmail(value.trim());'],
      ['5', '}'],
    ] as DiffLine[],
  },
  { n: 3, loc: 'src/config.ts:1', tag: 'correctness', accept: ['fix'], promptOn: 'fix', code: CONFIG_DIFF_LINES },
  {
    n: 4,
    loc: 'src/styles/form.css:1',
    tag: 'style',
    accept: ['leave'],
    code: [['1', '.field-error { color: #c0392b; font-size: 0.875rem; margin-top: 4px; }']] as DiffLine[],
  },
] as const;

export const TriageFindings: React.FC<{ readingMode: ReadingMode }> = ({ readingMode }) => {
  const { lang, toggleLang, t } = useWidgetCopy('TriageFindings', readingMode);
  const [openCode, setOpenCode] = useState<Record<number, boolean>>({});
  const [choices, setChoices] = useState<Record<number, TriageChoice>>({});
  const [copiedN, setCopiedN] = useState<number | null>(null);

  const allAnswered = TRIAGE_ITEMS.every((item) => Boolean(choices[item.n]));

  const handleCopy = (n: number, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedN(n);
    window.setTimeout(() => setCopiedN(null), 1500);
  };

  return (
    <WidgetFrame
      lang={lang}
      onToggleLang={toggleLang}
      onReset={() => {
        setChoices({});
        setOpenCode({});
      }}
    >
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <p className="mb-3 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
          {t('intro')}
        </p>

        <div className="space-y-3">
          {TRIAGE_ITEMS.map((item) => {
            const choice = choices[item.n];
            const isOpen = Boolean(openCode[item.n]);
            const isGood = choice ? (item.accept as readonly string[]).includes(choice) : false;

            return (
              <div
                key={item.n}
                className="rounded-xl border p-3.5 text-xs"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono font-semibold" style={{ color: 'var(--ink)' }}>
                    {item.n}. {item.loc}
                  </span>
                  <span
                    className="ml-auto rounded-full border px-2 py-0.5 text-[10.5px]"
                    style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                  >
                    {t(`tag.${item.tag}`)}
                  </span>
                </div>
                <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {t(`f${item.n}.summary`)}
                </p>

                <button
                  type="button"
                  onClick={() => setOpenCode((o) => ({ ...o, [item.n]: !o[item.n] }))}
                  className="mt-2 cursor-pointer text-[11px] font-medium underline-offset-2 hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  {isOpen ? t('hideCode') : t('showCode')}
                </button>

                {isOpen && (
                  <div className="mt-2">
                    <CodeDiffBox lines={item.code} />
                  </div>
                )}

                <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label={t('groupAria', { n: item.n })}>
                  {(['fix', 'ask', 'leave'] as const).map((opt) => {
                    const active = choice === opt;
                    const optGood = active && isGood;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setChoices((c) => ({ ...c, [item.n]: opt }))}
                        className="cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
                        style={{
                          borderColor: active
                            ? optGood
                              ? '#16a34a'
                              : 'var(--accent)'
                            : 'var(--border)',
                          backgroundColor: active
                            ? optGood
                              ? 'rgba(22,163,74,0.12)'
                              : 'var(--accent-soft)'
                            : 'var(--surface)',
                          color: active ? (optGood ? '#15803d' : 'var(--accent)') : 'var(--ink)',
                        }}
                      >
                        {t(`opt.${opt}`)}
                      </button>
                    );
                  })}
                </div>

                {choice && (
                  <div
                    className="mt-2.5 rounded-lg border p-2.5 leading-relaxed"
                    style={{
                      borderColor: isGood ? 'rgba(22,163,74,0.35)' : 'var(--border)',
                      backgroundColor: isGood ? 'rgba(22,163,74,0.08)' : 'var(--surface)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <p>{t(`f${item.n}.${choice}`)}</p>
                    {'promptOn' in item && item.promptOn === choice && (
                      <div
                        className="mt-2 flex items-start justify-between gap-2 rounded border p-2 font-mono text-[11px]"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
                      >
                        <div>
                          <div className="mb-0.5 font-sans text-[10px] font-semibold uppercase" style={{ color: 'var(--ink-muted)' }}>
                            {t('promptLabel')}
                          </div>
                          {t(`f${item.n}.prompt`)}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(item.n, t(`f${item.n}.prompt`))}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border px-2 py-1 font-sans text-[10.5px]"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          {copiedN === item.n ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                          <span>{copiedN === item.n ? t('copied') : t('copy')}</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {allAnswered && (
          <div className="mt-3 rounded-xl border border-emerald-600/35 bg-emerald-600/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {t('closing')}
          </div>
        )}
      </div>
    </WidgetFrame>
  );
};
