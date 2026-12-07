import React, { useCallback, useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import widgetCopyEn from '../../../data/interactive/widgetCopyEn.json';
import widgetCopyVi from '../../../data/interactive/widgetCopyVi.json';
import type { ReadingMode } from '../../../types/academy';

type CopyDict = Record<string, string>;
const EN_MAP = widgetCopyEn as Record<string, CopyDict>;
const VI_MAP = widgetCopyVi as Record<string, CopyDict>;

export type WidgetLang = 'vi' | 'en';

export function useWidgetCopy(widgetId: string, readingMode: ReadingMode) {
  const defaultLang: WidgetLang = readingMode === 'en' ? 'en' : 'vi';
  const [lang, setLang] = useState<WidgetLang>(defaultLang);

  useEffect(() => {
    if (readingMode === 'en') setLang('en');
    else if (readingMode === 'vi' || readingMode === 'peek') setLang('vi');
  }, [readingMode]);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>): string => {
      const viDict = VI_MAP[widgetId] || {};
      const enDict = EN_MAP[widgetId] || {};
      let str = lang === 'vi' ? viDict[key] || enDict[key] || key : enDict[key] || viDict[key] || key;
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          str = str.replaceAll(`{${k}}`, String(v));
        }
      }
      return str;
    },
    [widgetId, lang]
  );

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
  }, []);

  return { lang, setLang, toggleLang, t };
}

interface WidgetFrameProps {
  kicker?: string;
  lang: WidgetLang;
  onToggleLang: () => void;
  onReset?: () => void;
  resetLabel?: string;
  children: React.ReactNode;
}

export const WidgetFrame: React.FC<WidgetFrameProps> = ({
  kicker,
  lang,
  onToggleLang,
  onReset,
  resetLabel,
  children,
}) => {
  return (
    <div className="my-6 not-prose">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        {kicker ? (
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.12em]"
            style={{ color: 'var(--ink-muted)' }}
          >
            {kicker}
          </p>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-1.5">
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors hover:opacity-85"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              <RotateCcw className="h-3 w-3" />
              <span>{resetLabel || (lang === 'vi' ? 'Làm lại' : 'Reset')}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleLang}
            title={lang === 'vi' ? 'Switch widget to English' : 'Chuyển widget sang Tiếng Việt'}
            className="inline-flex cursor-pointer items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold tracking-wide transition-colors hover:opacity-85"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-secondary)',
            }}
          >
            {lang === 'vi' ? 'VI · EN' : 'EN · VI'}
          </button>
        </div>
      </div>
      {children}
    </div>
  );
};

interface BoundaryProps {
  widgetId: string;
  children: React.ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

export class InteractiveErrorBoundary extends React.Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="my-5 rounded-xl border p-4 text-xs"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface)',
            color: 'var(--ink-secondary)',
          }}
        >
          Không thể tải bài tập tương tác ({this.props.widgetId}).
        </div>
      );
    }
    return this.props.children;
  }
}

export const InteractiveBadgePill: React.FC<{
  children: React.ReactNode;
  tone?: 'neutral' | 'accent' | 'success' | 'danger';
}> = ({ children, tone = 'neutral' }) => {
  const styles: Record<string, React.CSSProperties> = {
    neutral: {
      borderColor: 'var(--border)',
      backgroundColor: 'var(--surface-subtle)',
      color: 'var(--ink-secondary)',
    },
    accent: {
      borderColor: 'var(--accent)',
      backgroundColor: 'var(--accent-soft)',
      color: 'var(--accent)',
    },
    success: {
      borderColor: 'rgba(22, 163, 74, 0.35)',
      backgroundColor: 'rgba(22, 163, 74, 0.1)',
      color: '#15803d',
    },
    danger: {
      borderColor: 'rgba(220, 38, 38, 0.35)',
      backgroundColor: 'rgba(220, 38, 38, 0.1)',
      color: '#b91c1c',
    },
  };
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium"
      style={styles[tone]}
    >
      {children}
    </span>
  );
};
