import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Languages,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { DisplayQuestion, ReviewFilter } from './types';

interface QuizResultsViewProps {
  displayQuestions: DisplayQuestion[];
  wrongQuestions: DisplayQuestion[];
  answers: Record<string, string>;
  scoreCount: number;
  totalCount: number;
  scorePct: number;
  passingPercentage: number;
  passed: boolean;
  justMarkedComplete: boolean;
  effectiveUrl?: string;
  reviewFilter: ReviewFilter;
  isBilingualAll: boolean;
  primaryLang: 'vi' | 'en';
  peekMap: Record<string, boolean>;
  fontSize: number;
  onSetReviewFilter: (filter: ReviewFilter) => void;
  onTogglePeek: (qId: string) => void;
  onReset: (nextActiveIds: string[] | null) => void;
}

export const QuizResultsView: React.FC<QuizResultsViewProps> = ({
  displayQuestions,
  wrongQuestions,
  answers,
  scoreCount,
  totalCount,
  scorePct,
  passingPercentage,
  passed,
  justMarkedComplete,
  effectiveUrl,
  reviewFilter,
  isBilingualAll,
  primaryLang,
  peekMap,
  fontSize,
  onSetReviewFilter,
  onTogglePeek,
  onReset,
}) => {
  return (
    <div className="space-y-5">
      <div className="card-elevated p-6" style={{ backgroundColor: 'var(--surface)' }}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div
              className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border font-mono-tabular"
              style={{
                borderColor: passed ? 'var(--success)' : 'var(--accent)',
                backgroundColor: passed ? 'var(--success-soft)' : 'var(--accent-soft)',
                color: passed ? 'var(--success)' : 'var(--accent)',
              }}
            >
              <span className="text-2xl font-bold leading-none">{scorePct}%</span>
              <span className="mt-1 text-[11px] font-semibold">
                {scoreCount}/{totalCount}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                {passed ? (
                  <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--success)' }} />
                ) : (
                  <AlertCircle className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                )}
                <h2
                  className="font-serif-editorial text-2xl font-medium"
                  style={{ color: 'var(--ink)' }}
                >
                  {passed ? 'Đạt yêu cầu!' : 'Chưa đạt — Hãy ôn lại thêm'}
                </h2>
              </div>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                Bạn trả lời đúng <strong>{scoreCount}/{totalCount}</strong> câu ({scorePct}%). Ngưỡng đạt của bài này là{' '}
                <strong>{passingPercentage}%</strong>.
              </p>
              {justMarkedComplete && (
                <p className="mt-1.5 text-xs font-medium" style={{ color: 'var(--success)' }}>
                  ✓ Bài quiz này đã được tự động đánh dấu hoàn thành.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {wrongQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => onReset(wrongQuestions.map((q) => q.id))}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Ôn lại các câu sai ({wrongQuestions.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onReset(null)}
              className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Làm lại toàn bộ</span>
            </button>

            {effectiveUrl && (
              <a
                href={effectiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-xs font-semibold no-underline transition-colors"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-tint)',
                  color: 'var(--accent)',
                }}
              >
                <span>Mở bài thi gốc trên Claude Academy</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-serif-editorial text-xl font-medium" style={{ color: 'var(--ink)' }}>
          Chi tiết đáp án & Giải thích
        </h3>
        <div
          className="inline-flex rounded-lg border p-0.5"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
        >
          <button
            type="button"
            onClick={() => onSetReviewFilter('all')}
            className="rounded-md px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: reviewFilter === 'all' ? 'var(--surface)' : 'transparent',
              color: reviewFilter === 'all' ? 'var(--ink)' : 'var(--ink-secondary)',
            }}
          >
            Tất cả ({totalCount})
          </button>
          <button
            type="button"
            onClick={() => onSetReviewFilter('wrong')}
            className="rounded-md px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: reviewFilter === 'wrong' ? 'var(--surface)' : 'transparent',
              color: reviewFilter === 'wrong' ? 'var(--ink)' : 'var(--ink-secondary)',
            }}
          >
            Câu sai ({wrongQuestions.length})
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {(reviewFilter === 'wrong' ? wrongQuestions : displayQuestions).map((q, idx) => {
          const userOptId = answers[q.id];
          const isCorrect = userOptId === q.correctOptionId;
          const isPeeking = Boolean(peekMap[q.id]);

          return (
            <div
              key={q.id}
              className="card-elevated p-5 space-y-3"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: isCorrect ? 'var(--border)' : 'var(--accent)',
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span
                    className="font-mono-tabular rounded px-2 py-0.5"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
                  >
                    Câu {idx + 1}
                  </span>
                  {isCorrect ? (
                    <span
                      className="inline-flex items-center gap-1 rounded px-2 py-0.5"
                      style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Chính xác
                    </span>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1 rounded px-2 py-0.5"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      {userOptId ? 'Chưa đúng' : 'Chưa trả lời'}
                    </span>
                  )}
                </div>

                {!isBilingualAll && (
                  <button
                    type="button"
                    onClick={() => onTogglePeek(q.id)}
                    className="inline-flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: isPeeking ? 'var(--accent-soft)' : 'var(--surface-tint)',
                      color: isPeeking ? 'var(--accent)' : 'var(--ink-secondary)',
                    }}
                  >
                    <Languages className="h-3 w-3" />
                    <span>{primaryLang === 'vi' ? 'Gốc EN' : 'Dịch VI'}</span>
                  </button>
                )}
              </div>

              <div style={{ fontSize }}>
                {isBilingualAll || isPeeking ? (
                  <div className="space-y-1">
                    <p className="font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                      {primaryLang === 'en' ? q.text : q.textVi}
                    </p>
                    <p className="text-sm leading-snug" style={{ color: 'var(--ink-muted)' }}>
                      {primaryLang === 'en' ? q.textVi : q.text}
                    </p>
                  </div>
                ) : (
                  <p className="font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                    {primaryLang === 'en' ? q.text : q.textVi}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                {q.displayOptions.map((opt, oIdx) => {
                  const letter = String.fromCharCode(65 + oIdx);
                  const isRightOpt = opt.id === q.correctOptionId;
                  const isUserChoice = opt.id === userOptId;
                  let borderColor = 'var(--border)';
                  let bgColor = 'var(--surface-tint)';
                  if (isRightOpt) {
                    borderColor = 'var(--success)';
                    bgColor = 'var(--success-soft)';
                  } else if (isUserChoice && !isRightOpt) {
                    borderColor = 'var(--accent)';
                    bgColor = 'var(--accent-soft)';
                  }
                  return (
                    <div
                      key={opt.id}
                      className="flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm"
                      style={{ borderColor, backgroundColor: bgColor }}
                    >
                      <span className="font-mono-tabular mt-0.5 text-xs font-bold">{letter}.</span>
                      <div className="min-w-0 flex-1">
                        <div>{primaryLang === 'en' ? opt.text : opt.textVi}</div>
                        {(isBilingualAll || isPeeking) && (
                          <div className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                            {primaryLang === 'en' ? opt.textVi : opt.text}
                          </div>
                        )}
                      </div>
                      {isRightOpt && (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: 'var(--success)' }}
                        />
                      )}
                      {isUserChoice && !isRightOpt && (
                        <XCircle
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent)' }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <div
                className="rounded-xl border px-4 py-3 text-sm leading-relaxed"
                style={{
                  borderColor: 'var(--tip-border)',
                  backgroundColor: 'var(--tip-bg)',
                  color: 'var(--tip-ink)',
                }}
              >
                <div className="text-xs font-semibold uppercase tracking-wider mb-1">
                  Giải thích
                </div>
                <p>{primaryLang === 'en' ? q.explanationEn : q.explanationVi}</p>
                {(isBilingualAll || isPeeking) && (
                  <p className="mt-1.5 text-xs opacity-85">
                    {primaryLang === 'en' ? q.explanationVi : q.explanationEn}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
