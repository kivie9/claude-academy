import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, Circle, Clock } from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import { useAllLessonStates } from '../../hooks/useStudyStore';
import { deriveLessonStatus, lessonStorageKey } from '../../lib/storage';
import type { CourseFull, FlatLessonRef } from '../../types/academy';

interface LessonSidebarProps {
  course: CourseFull;
  flatLessons: FlatLessonRef[];
  currentLessonSlug: string;
  preferVi: boolean;
}

export const LessonSidebar: React.FC<LessonSidebarProps> = React.memo(
  ({ course, flatLessons, currentLessonSlug, preferVi }) => {
    const allStates = useAllLessonStates();
    const completedInCourse = useMemo(() => {
      let count = 0;
      for (const ref of flatLessons) {
        if (allStates[lessonStorageKey(course.id, ref.lesson.slug)]?.completed) {
          count++;
        }
      }
      return count;
    }, [course.id, flatLessons, allStates]);

    const progressPct = Math.round((completedInCourse / Math.max(flatLessons.length, 1)) * 100);

    return (
      <div className="flex h-full flex-col">
        <div className="border-b px-4 py-3.5" style={{ borderColor: 'var(--border)' }}>
          <Link
            to={ROUTES.coursePath(course.id)}
            className="text-xs font-medium no-underline hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            ← Tổng quan khóa {course.code}
          </Link>
          <div
            className="font-serif-editorial mt-1 text-base font-medium leading-snug"
            style={{ color: 'var(--ink)' }}
          >
            {preferVi && course.titleVi ? course.titleVi : course.title}
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <div
              className="h-1.5 flex-1 overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--bg-subtle)' }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: 'var(--success)',
                }}
              />
            </div>
            <span className="font-mono-tabular text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              {completedInCourse}/{flatLessons.length}
            </span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-3.5" aria-label="Mục lục bài học">
          {course.sections.map((sec, idx) => (
            <div
              key={sec.index}
              className={idx > 0 ? 'pt-3.5 border-t' : ''}
              style={idx > 0 ? { borderColor: 'var(--border)' } : undefined}
            >
              <div
                className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--ink-muted)' }}
              >
                {sec.index}. {preferVi && sec.titleVi ? sec.titleVi : sec.title}
              </div>
              <ul className="space-y-0.5">
                {sec.lessons.map((l) => {
                  const active = l.slug === currentLessonSlug;
                  const st = allStates[lessonStorageKey(course.id, l.slug)];
                  const status = deriveLessonStatus(st);
                  const done = status === 'completed';
                  const inProgress = status === 'in_progress';
                  const needsReview = Boolean(st?.needsReview);
                  const displayTitle = preferVi ? l.titleVi || l.title : l.title;
                  return (
                    <li key={l.slug}>
                      <Link
                        to={ROUTES.lessonPath(course.id, l.slug)}
                        className="relative flex items-start gap-2 rounded-lg px-2.5 py-2 text-[13px] leading-snug no-underline transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--surface)' : 'transparent',
                          color: active ? 'var(--ink)' : 'var(--ink-secondary)',
                          fontWeight: active ? 600 : 400,
                          boxShadow: active ? 'var(--shadow-card)' : 'none',
                        }}
                      >
                        {active && (
                          <span
                            className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r"
                            style={{ backgroundColor: 'var(--accent)' }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="mt-0.5 shrink-0">
                          {done ? (
                            <CheckCircle2
                              className="h-3.5 w-3.5"
                              style={{ color: 'var(--success)' }}
                            />
                          ) : inProgress ? (
                            <Clock
                              className="h-3.5 w-3.5"
                              style={{ color: 'var(--accent)' }}
                            />
                          ) : (
                            <Circle className="h-3.5 w-3.5 opacity-45" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="font-mono-tabular mr-1 opacity-65">
                            {sec.index}.{l.index}
                          </span>
                          {displayTitle}
                        </span>
                        {(l.quiz || l.isQuiz) && (
                          <span
                            className="mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-mono-tabular font-semibold"
                            style={{
                              backgroundColor: st?.quizResult?.passed
                                ? 'var(--success-soft)'
                                : 'var(--accent-soft)',
                              color: st?.quizResult?.passed ? 'var(--success)' : 'var(--accent)',
                            }}
                          >
                            {st?.quizResult?.passed ? `${st.quizResult.bestPct}%` : 'Quiz'}
                          </span>
                        )}
                        {needsReview && (
                          <Bookmark
                            className="mt-0.5 h-3 w-3 shrink-0"
                            style={{ color: 'var(--callout-border)' }}
                            fill="currentColor"
                            aria-label="Cần ôn lại"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    );
  }
);
