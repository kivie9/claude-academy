import React from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  HelpCircle,
  Languages,
  XCircle,
} from 'lucide-react';
import type { DisplayQuestion, QuizMode } from './types';

interface QuizActiveQuestionProps {
  displayQuestions: DisplayQuestion[];
  currentQ: DisplayQuestion;
  safeIdx: number;
  totalCount: number;
  answeredCount: number;
  checkedCount: number;
  mode: QuizMode;
  answers: Record<string, string>;
  checkedMap: Record<string, boolean>;
  flaggedMap: Record<string, boolean>;
  peekMap: Record<string, boolean>;
  showUnansweredConfirm: boolean;
  isBilingualAll: boolean;
  primaryLang: 'vi' | 'en';
  fontSize: number;
  onSelectIndex: (idx: number) => void;
  onSelectOption: (qId: string, optId: string) => void;
  onCheckCurrent: () => void;
  onToggleFlag: (qId: string) => void;
  onTogglePeek: (qId: string) => void;
  onRequestSubmit: () => void;
  onFinalizeSubmit: () => void;
  onCancelUnansweredConfirm: () => void;
}

export const QuizActiveQuestion: React.FC<QuizActiveQuestionProps> = ({
  displayQuestions,
  currentQ,
  safeIdx,
  totalCount,
  answeredCount,
  checkedCount,
  mode,
  answers,
  checkedMap,
  flaggedMap,
  peekMap,
  showUnansweredConfirm,
  isBilingualAll,
  primaryLang,
  fontSize,
  onSelectIndex,
  onSelectOption,
  onCheckCurrent,
  onToggleFlag,
  onTogglePeek,
  onRequestSubmit,
  onFinalizeSubmit,
  onCancelUnansweredConfirm,
}) => {
  return (
    <div className="space-y-4">
      <div
        className="card-elevated px-4 py-3 flex flex-wrap items-center justify-between gap-3"
        style={{ backgroundColor: 'var(--surface)' }}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {displayQuestions.map((q, idx) => {
            const isActive = idx === safeIdx;
            const isAnswered = Boolean(answers[q.id]);
            const isChecked = Boolean(checkedMap[q.id]);
            const isCorrect = isChecked && answers[q.id] === q.correctOptionId;
            const isWrong = isChecked && answers[q.id] !== q.correctOptionId;
            const isFlagged = Boolean(flaggedMap[q.id]);

            let bg = 'var(--bg-subtle)';
            let fg = 'var(--ink-secondary)';
            let border = 'transparent';

            if (isCorrect) {
              bg = 'var(--success-soft)';
              fg = 'var(--success)';
            } else if (isWrong) {
              bg = 'var(--accent-soft)';
              fg = 'var(--accent)';
            } else if (isAnswered) {
              bg = 'var(--surface-tint)';
              fg = 'var(--ink)';
              border = 'var(--border-strong)';
            }

            if (isActive) {
              border = 'var(--accent)';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-label={`Câu ${idx + 1}`}
                className="relative flex h-8 min-w-[32px] items-center justify-center rounded-md border px-2 text-xs font-mono-tabular font-semibold transition-colors"
                style={{ backgroundColor: bg, color: fg, borderColor: border }}
              >
                {idx + 1}
                {isFlagged && (
                  <span
                    className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full"
                    style={{ backgroundColor: 'var(--callout-border)' }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="text-xs font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
          Đã chọn {answeredCount}/{totalCount}
          {mode === 'practice' ? ` · Đã kiểm tra ${checkedCount}/${totalCount}` : ''}
        </div>
      </div>

      <div
        className="card-elevated p-5 sm:p-7 space-y-5"
        style={{ backgroundColor: 'var(--surface)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="font-mono-tabular rounded-md px-2.5 py-1 text-xs font-semibold"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink)' }}
            >
              Câu {safeIdx + 1} / {totalCount}
            </span>
            {mode === 'exam' && (
              <button
                type="button"
                onClick={() => onToggleFlag(currentQ.id)}
                className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium"
                style={{
                  borderColor: flaggedMap[currentQ.id] ? 'var(--callout-border)' : 'var(--border)',
                  backgroundColor: flaggedMap[currentQ.id] ? 'var(--callout-bg)' : 'var(--surface)',
                  color: flaggedMap[currentQ.id] ? 'var(--callout-ink)' : 'var(--ink-secondary)',
                }}
              >
                <Flag className="h-3 w-3" />
                <span>{flaggedMap[currentQ.id] ? 'Đã đánh dấu' : 'Đánh dấu xem lại'}</span>
              </button>
            )}
          </div>

          {!isBilingualAll && (
            <button
              type="button"
              onClick={() => onTogglePeek(currentQ.id)}
              className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium"
              style={{
                borderColor: peekMap[currentQ.id] ? 'var(--accent)' : 'var(--border)',
                backgroundColor: peekMap[currentQ.id] ? 'var(--accent-soft)' : 'var(--surface-tint)',
                color: peekMap[currentQ.id] ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              <Languages className="h-3.5 w-3.5" />
              <span>
                {peekMap[currentQ.id]
                  ? primaryLang === 'vi'
                    ? 'Ẩn gốc EN'
                    : 'Ẩn dịch VI'
                  : primaryLang === 'vi'
                    ? 'Xem gốc EN'
                    : 'Xem dịch VI'}
              </span>
            </button>
          )}
        </div>

        <div style={{ fontSize: Math.max(fontSize, 16) }}>
          {isBilingualAll || peekMap[currentQ.id] ? (
            <div className="space-y-2">
              <p className="font-medium leading-relaxed" style={{ color: 'var(--ink)' }}>
                {primaryLang === 'en' ? currentQ.text : currentQ.textVi}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {primaryLang === 'en' ? currentQ.textVi : currentQ.text}
              </p>
            </div>
          ) : (
            <p className="font-medium leading-relaxed" style={{ color: 'var(--ink)' }}>
              {primaryLang === 'en' ? currentQ.text : currentQ.textVi}
            </p>
          )}
        </div>

        <div className="space-y-2.5">
          {currentQ.displayOptions.map((opt, oIdx) => {
            const letter = String.fromCharCode(65 + oIdx);
            const selected = answers[currentQ.id] === opt.id;
            const isChecked = mode === 'practice' && Boolean(checkedMap[currentQ.id]);
            const isRightOpt = opt.id === currentQ.correctOptionId;

            let borderColor = selected ? 'var(--accent)' : 'var(--border)';
            let bgColor = selected ? 'var(--accent-soft)' : 'var(--surface)';
            let badgeBg = selected ? 'var(--accent)' : 'var(--bg-subtle)';
            let badgeColor = selected ? '#FFFFFF' : 'var(--ink-secondary)';

            if (isChecked) {
              if (isRightOpt) {
                borderColor = 'var(--success)';
                bgColor = 'var(--success-soft)';
                badgeBg = 'var(--success)';
                badgeColor = '#FFFFFF';
              } else if (selected && !isRightOpt) {
                borderColor = 'var(--accent)';
                bgColor = 'var(--accent-soft)';
                badgeBg = 'var(--accent)';
                badgeColor = '#FFFFFF';
              } else {
                borderColor = 'var(--border)';
                bgColor = 'var(--surface)';
                badgeBg = 'var(--bg-subtle)';
                badgeColor = 'var(--ink-muted)';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isChecked}
                onClick={() => onSelectOption(currentQ.id, opt.id)}
                className="flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors"
                style={{ borderColor, backgroundColor: bgColor }}
              >
                <span
                  className="font-mono-tabular mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold"
                  style={{ backgroundColor: badgeBg, color: badgeColor }}
                >
                  {letter}
                </span>
                <div className="min-w-0 flex-1 text-[15px] leading-snug" style={{ color: 'var(--ink)' }}>
                  <div>{primaryLang === 'en' ? opt.text : opt.textVi}</div>
                  {(isBilingualAll || peekMap[currentQ.id]) && (
                    <div className="mt-1 text-xs leading-snug" style={{ color: 'var(--ink-muted)' }}>
                      {primaryLang === 'en' ? opt.textVi : opt.text}
                    </div>
                  )}
                </div>
                {isChecked && isRightOpt && (
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: 'var(--success)' }}
                  />
                )}
                {isChecked && selected && !isRightOpt && (
                  <XCircle
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: 'var(--accent)' }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {mode === 'practice' && checkedMap[currentQ.id] && (
          <div
            className="rounded-xl border px-4 py-3.5 text-sm leading-relaxed"
            style={{
              borderColor:
                answers[currentQ.id] === currentQ.correctOptionId
                  ? 'var(--success)'
                  : 'var(--callout-border)',
              backgroundColor:
                answers[currentQ.id] === currentQ.correctOptionId
                  ? 'var(--success-soft)'
                  : 'var(--callout-bg)',
              color:
                answers[currentQ.id] === currentQ.correctOptionId
                  ? 'var(--tip-ink)'
                  : 'var(--callout-ink)',
            }}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-1">
              {answers[currentQ.id] === currentQ.correctOptionId ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Chính xác · Giải thích</span>
                </>
              ) : (
                <>
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>Chưa đúng · Giải thích</span>
                </>
              )}
            </div>
            <p>{primaryLang === 'en' ? currentQ.explanationEn : currentQ.explanationVi}</p>
            {(isBilingualAll || peekMap[currentQ.id]) && (
              <p className="mt-1.5 text-xs opacity-85">
                {primaryLang === 'en' ? currentQ.explanationVi : currentQ.explanationEn}
              </p>
            )}
          </div>
        )}

        {showUnansweredConfirm && (
          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs"
            style={{
              borderColor: 'var(--callout-border)',
              backgroundColor: 'var(--callout-bg)',
              color: 'var(--callout-ink)',
            }}
          >
            <span>
              Bạn còn <strong>{totalCount - answeredCount}</strong> câu chưa chọn đáp án. Bạn vẫn muốn nộp bài?
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onCancelUnansweredConfirm}
                className="rounded-md border px-2.5 py-1 font-medium"
                style={{ borderColor: 'var(--callout-border)' }}
              >
                Làm tiếp
              </button>
              <button
                type="button"
                onClick={onFinalizeSubmit}
                className="rounded-md px-3 py-1 font-semibold text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Xác nhận nộp bài
              </button>
            </div>
          </div>
        )}

        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
          style={{ borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => onSelectIndex(Math.max(0, safeIdx - 1))}
            className="inline-flex items-center gap-1 rounded-lg border px-3.5 py-2 text-xs font-semibold disabled:opacity-40"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Câu trước</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {mode === 'practice' && !checkedMap[currentQ.id] && (
              <button
                type="button"
                disabled={!answers[currentQ.id]}
                onClick={onCheckCurrent}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white disabled:opacity-45"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <span>Kiểm tra đáp án</span>
              </button>
            )}

            {mode === 'practice' && checkedCount === totalCount && (
              <button
                type="button"
                onClick={onFinalizeSubmit}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white"
                style={{ backgroundColor: 'var(--success)' }}
              >
                <span>Hoàn tất & Lưu kết quả</span>
              </button>
            )}

            {mode === 'exam' && (
              <button
                type="button"
                onClick={onRequestSubmit}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white"
                style={{ backgroundColor: 'var(--success)' }}
              >
                <span>Nộp bài & Chấm điểm</span>
              </button>
            )}

            {safeIdx < totalCount - 1 && (
              <button
                type="button"
                onClick={() => onSelectIndex(Math.min(totalCount - 1, safeIdx + 1))}
                className="inline-flex items-center gap-1 rounded-lg border px-3.5 py-2 text-xs font-semibold"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <span>Câu tiếp</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
