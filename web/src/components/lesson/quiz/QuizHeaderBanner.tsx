import React from 'react';
import { Award, Shuffle, Sparkles } from 'lucide-react';
import type { QuizAttemptState, QuizData } from '../../../types/academy';
import { getSourceBadge, type QuizMode } from './types';

interface QuizHeaderBannerProps {
  quiz: QuizData;
  activeIds: string[] | null;
  mode: QuizMode;
  shuffleEnabled: boolean;
  savedAttempt?: QuizAttemptState;
  onReset: (nextActiveIds: string[] | null, nextMode?: QuizMode) => void;
  onToggleShuffle: () => void;
}

export const QuizHeaderBanner: React.FC<QuizHeaderBannerProps> = React.memo(
  ({ quiz, activeIds, mode, shuffleEnabled, savedAttempt, onReset, onToggleShuffle }) => {
    return (
      <div
        className="card-elevated overflow-hidden"
        style={{ backgroundColor: 'var(--surface)' }}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <Sparkles className="h-3 w-3" />
              <span>{getSourceBadge(quiz.source)}</span>
            </span>

            {activeIds && (
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                style={{ backgroundColor: 'var(--callout-bg)', color: 'var(--callout-ink)' }}
              >
                Chế độ ôn câu sai ({activeIds.length} câu)
              </span>
            )}
          </div>

          <div
            className="flex flex-wrap items-center gap-3 text-xs font-mono-tabular"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <span>{quiz.questions.length} câu hỏi</span>
            <span>·</span>
            <span>Đạt từ {quiz.passingPercentage}%</span>
            {quiz.durationMinutes ? (
              <>
                <span>·</span>
                <span>~{quiz.durationMinutes} phút</span>
              </>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex rounded-lg border p-0.5"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
              role="group"
              aria-label="Chế độ làm bài"
            >
              <button
                type="button"
                onClick={() => onReset(activeIds, 'practice')}
                className="rounded-md px-3 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: mode === 'practice' ? 'var(--surface)' : 'transparent',
                  color: mode === 'practice' ? 'var(--ink)' : 'var(--ink-secondary)',
                  boxShadow: mode === 'practice' ? 'var(--shadow-card)' : 'none',
                }}
              >
                Ôn tập từng câu
              </button>
              <button
                type="button"
                onClick={() => onReset(activeIds, 'exam')}
                className="rounded-md px-3 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: mode === 'exam' ? 'var(--surface)' : 'transparent',
                  color: mode === 'exam' ? 'var(--ink)' : 'var(--ink-secondary)',
                  boxShadow: mode === 'exam' ? 'var(--shadow-card)' : 'none',
                }}
              >
                Thi thử cuối khóa
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleShuffle}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
              style={{
                borderColor: shuffleEnabled ? 'var(--accent)' : 'var(--border)',
                backgroundColor: shuffleEnabled ? 'var(--accent-soft)' : 'var(--surface)',
                color: shuffleEnabled ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
              title="Xáo trộn thứ tự câu hỏi và đáp án"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Xáo trộn</span>
            </button>
          </div>

          {savedAttempt && (
            <div
              className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-mono-tabular"
              style={{
                borderColor: savedAttempt.passed ? 'var(--success)' : 'var(--border)',
                backgroundColor: savedAttempt.passed ? 'var(--success-soft)' : 'var(--bg-subtle)',
                color: savedAttempt.passed ? 'var(--success)' : 'var(--ink-secondary)',
              }}
            >
              <Award className="h-3.5 w-3.5 shrink-0" />
              <span>
                Cao nhất: <strong>{savedAttempt.bestScore}/{savedAttempt.totalQuestions}</strong> ({savedAttempt.bestPct}%)
                {savedAttempt.passed ? ' · Đạt' : ''}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  }
);
