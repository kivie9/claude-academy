import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export const ClaudeSparkBadge: React.FC<{ size?: number }> = ({ size = 14 }) => (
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

export const AvatarCircle: React.FC<{
  letter: string;
  tone?: 'you' | 'muted' | 'purple' | 'emerald' | 'amber';
  size?: 'sm' | 'md';
}> = ({ letter, tone = 'muted', size = 'sm' }) => {
  const dim = size === 'md' ? 'h-6 w-6 text-xs' : 'h-5 w-5 text-[11px]';
  const style: React.CSSProperties =
    tone === 'you'
      ? { backgroundColor: 'var(--ink)', color: 'var(--surface)' }
      : tone === 'purple'
        ? { backgroundColor: 'rgba(124, 58, 237, 0.14)', color: '#7c3aed' }
        : tone === 'emerald'
          ? { backgroundColor: 'rgba(22, 163, 74, 0.14)', color: '#15803d' }
          : tone === 'amber'
            ? { backgroundColor: 'rgba(217, 119, 6, 0.15)', color: '#b45309' }
            : {
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface-subtle)',
                color: 'var(--ink-secondary)',
              };

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold leading-none ${dim}`}
      style={style}
    >
      {letter}
    </span>
  );
};

export const ClaudeAvatar: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'sm' }) => {
  const dim = size === 'md' ? 'h-6 w-6' : 'h-5 w-5';
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full border ${dim}`}
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface-subtle)',
      }}
    >
      <ClaudeSparkBadge size={size === 'md' ? 14 : 11} />
    </span>
  );
};

export const CopyMessageButton: React.FC<{
  text: string;
  copyLabel: string;
  copiedLabel: string;
  variant?: 'subtle' | 'accent';
}> = ({ text, copyLabel, copiedLabel, variant = 'subtle' }) => {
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

  const style: React.CSSProperties =
    variant === 'accent'
      ? {
          backgroundColor: copied ? 'var(--success-soft)' : 'var(--accent)',
          color: copied ? 'var(--success)' : '#ffffff',
          border: copied ? '1px solid rgba(22, 163, 74, 0.35)' : '1px solid transparent',
        }
      : {
          backgroundColor: copied ? 'var(--success-soft)' : 'var(--surface-subtle)',
          color: copied ? 'var(--success)' : 'var(--ink-muted)',
          border: '1px solid var(--border)',
        };

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold leading-4 transition-opacity hover:opacity-85"
      style={style}
    >
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      <span>{copied ? copiedLabel : copyLabel}</span>
    </button>
  );
};

export const SlackWindowChrome: React.FC<{
  channel: string;
  note?: string;
  members?: string[];
  rightSlot?: React.ReactNode;
}> = ({ channel, note, members = [], rightSlot }) => (
  <div
    className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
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
        style={{ color: 'var(--ink)' }}
      >
        {channel}
      </span>
      {note && (
        <span className="hidden text-[11px] sm:inline" style={{ color: 'var(--ink-muted)' }}>
          · {note}
        </span>
      )}
    </div>

    <div className="flex items-center gap-2">
      {members.length > 0 && (
        <div className="hidden -space-x-1 sm:flex" aria-hidden="true">
          {members.map((m, idx) => (
            <span
              key={`${m}-${idx}`}
              className="flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-semibold"
              style={{
                borderColor: 'var(--surface)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              {m}
            </span>
          ))}
          <span
            className="flex h-5 w-5 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--surface)', backgroundColor: 'var(--surface)' }}
          >
            <ClaudeSparkBadge size={11} />
          </span>
        </div>
      )}
      {rightSlot}
    </div>
  </div>
);

export function renderRichTokens(
  template: string,
  tokens: Record<string, React.ReactNode>
): React.ReactNode {
  const parts = template.split(/(\{[a-zA-Z0-9_]+\})/g);
  return parts.map((part, idx) => {
    const m = part.match(/^\{([a-zA-Z0-9_]+)\}$/);
    if (!m) return <React.Fragment key={idx}>{part}</React.Fragment>;
    const val = tokens[m[1]];
    return <React.Fragment key={idx}>{val ?? part}</React.Fragment>;
  });
}

export const MentionPill: React.FC<{ name?: string }> = ({ name = 'Claude' }) => (
  <span
    className="rounded px-1 py-px font-semibold"
    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
  >
    @{name}
  </span>
);
