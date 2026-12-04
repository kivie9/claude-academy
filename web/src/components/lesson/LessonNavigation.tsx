import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import type { FlatLessonRef } from '../../types/academy';

interface LessonNavigationProps {
  courseId: string;
  prevRef: FlatLessonRef | null;
  nextRef: FlatLessonRef | null;
  preferVi: boolean;
  completed: boolean;
  onCompleteAndNext: () => void;
}

export const LessonNavigation: React.FC<LessonNavigationProps> = React.memo(
  ({ courseId, prevRef, nextRef, preferVi, completed, onCompleteAndNext }) => {
    return (
      <nav
        aria-label="Điều hướng bài học"
        className="mt-12 grid gap-4 border-t pt-8 sm:grid-cols-2"
        style={{ borderColor: 'var(--border)' }}
      >
        {prevRef ? (
          <Link
            to={ROUTES.lessonPath(courseId, prevRef.lesson.slug)}
            className="card-interactive flex items-center gap-3.5 p-4 sm:p-5 no-underline"
            style={{ color: 'var(--ink)' }}
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
            >
              <ArrowLeft className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                Bài trước
              </div>
              <div className="truncate text-sm font-semibold mt-0.5">
                {preferVi && prevRef.lesson.titleVi ? prevRef.lesson.titleVi : prevRef.lesson.title}
              </div>
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextRef && (
          <button
            type="button"
            onClick={onCompleteAndNext}
            className="card-interactive flex items-center justify-between gap-3.5 p-4 sm:p-5 text-left"
            style={{ color: 'var(--ink)' }}
          >
            <div className="min-w-0">
              <div
                className="text-xs font-semibold"
                style={{ color: completed ? 'var(--ink-muted)' : 'var(--accent)' }}
              >
                {completed ? 'Bài tiếp theo' : 'Hoàn thành & Sang bài tiếp'}
              </div>
              <div className="truncate text-sm font-semibold mt-0.5">
                {preferVi && nextRef.lesson.titleVi ? nextRef.lesson.titleVi : nextRef.lesson.title}
              </div>
            </div>
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: completed ? 'var(--bg-subtle)' : 'var(--accent-soft)',
                color: completed ? 'var(--ink-secondary)' : 'var(--accent)',
              }}
            >
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        )}
      </nav>
    );
  }
);
