import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  FileQuestion,
  X,
} from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import type { CourseFull, LessonData, LessonUserState } from '../../types/academy';

interface LessonHeaderProps {
  course: CourseFull;
  lesson: LessonData;
  lessonState: LessonUserState;
  preferVi: boolean;
  estimatedTime: { en: string; vi: string } | null;
  resumeBannerPct: number | null;
  onToggleReview: () => void;
  onToggleCompleted: () => void;
  onJumpToResume: () => void;
  onDismissResume: () => void;
}

export const LessonHeader: React.FC<LessonHeaderProps> = React.memo(
  ({
    course,
    lesson,
    lessonState,
    preferVi,
    estimatedTime,
    resumeBannerPct,
    onToggleReview,
    onToggleCompleted,
    onJumpToResume,
    onDismissResume,
  }) => {
    return (
      <>
        <header className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-1.5 text-xs"
              style={{ color: 'var(--ink-muted)' }}
            >
              <Link
                to={ROUTES.coursePath(course.id)}
                className="font-medium no-underline hover:underline"
                style={{ color: 'var(--ink-secondary)' }}
              >
                ← {preferVi && course.titleVi ? course.titleVi : course.title}
              </Link>
              <span>/</span>
              <span>
                Chương {lesson.sectionIndex} ·{' '}
                {preferVi && lesson.sectionTitleVi ? lesson.sectionTitleVi : lesson.sectionTitle}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleReview}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  borderColor: lessonState.needsReview
                    ? 'var(--callout-border)'
                    : 'var(--border-strong)',
                  backgroundColor: lessonState.needsReview ? 'var(--callout-bg)' : 'var(--surface)',
                  color: lessonState.needsReview ? 'var(--callout-ink)' : 'var(--ink-secondary)',
                }}
              >
                <Bookmark
                  className="h-3.5 w-3.5"
                  fill={lessonState.needsReview ? 'currentColor' : 'none'}
                />
                <span>{lessonState.needsReview ? 'Cần ôn lại' : 'Ôn lại'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleCompleted}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  borderColor: lessonState.completed ? 'var(--success)' : 'var(--border-strong)',
                  backgroundColor: lessonState.completed ? 'var(--success-soft)' : 'var(--surface)',
                  color: lessonState.completed ? 'var(--success)' : 'var(--ink)',
                }}
              >
                {lessonState.completed ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Đã hoàn thành</span>
                  </>
                ) : (
                  <>
                    <Circle className="h-3.5 w-3.5" />
                    <span>Đánh dấu hoàn thành</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <h1
            className="font-serif-editorial mt-4 text-3xl font-medium leading-[1.18] tracking-tight sm:text-[2.3rem]"
            style={{ color: 'var(--ink)' }}
          >
            {preferVi && lesson.titleVi ? lesson.titleVi : lesson.title}
          </h1>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span className="font-mono-tabular">
                Bài {lesson.sectionIndex}.{lesson.index}
              </span>
            </span>

            {estimatedTime && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
              >
                <Clock className="h-3.5 w-3.5" />
                <span>{preferVi ? estimatedTime.vi : estimatedTime.en}</span>
              </span>
            )}

            {lesson.quiz && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <FileQuestion className="h-3.5 w-3.5" />
                <span className="font-mono-tabular">
                  Quiz · {lesson.quiz.questions.length} câu · Đạt từ {lesson.quiz.passingPercentage}%
                </span>
              </span>
            )}

            {preferVi && lesson.titleVi && lesson.titleVi !== lesson.title ? (
              <span className="text-xs font-medium px-1" style={{ color: 'var(--ink-muted)' }}>
                EN: {lesson.title}
              </span>
            ) : (
              lesson.titleVi &&
              lesson.titleVi !== lesson.title && (
                <span className="text-xs font-medium px-1" style={{ color: 'var(--accent)' }}>
                  {lesson.titleVi}
                </span>
              )
            )}

            {lesson.url && (
              <a
                href={lesson.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs no-underline hover:underline px-1"
                style={{ color: 'var(--ink-muted)' }}
              >
                <span>Mở bài gốc</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </header>

        {resumeBannerPct !== null && (
          <div
            className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-xs"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface-tint)',
            }}
          >
            <span style={{ color: 'var(--ink-secondary)' }}>
              Lần trước bạn đã đọc đến <strong>{resumeBannerPct}%</strong> bài này.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onJumpToResume}
                className="rounded-md px-2.5 py-1 font-semibold text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Nhảy tới đoạn đang đọc
              </button>
              <button
                type="button"
                onClick={onDismissResume}
                aria-label="Đóng gợi ý"
                className="p-1"
                style={{ color: 'var(--ink-muted)' }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </>
    );
  }
);
