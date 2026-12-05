import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Captions,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  FileQuestion,
  Video,
} from 'lucide-react';
import { ROUTES } from '../constants/academy';
import { fetchCourse } from '../lib/data';
import {
  deriveLessonStatus,
  lessonStorageKey,
  toggleLessonCompleted,
} from '../lib/storage';
import type {
  CourseFull,
  CourseProgressCounts,
  CourseSummary,
  LessonUserState,
} from '../types/academy';

interface TrackCourseListProps {
  courses: CourseSummary[];
  progressMap: Map<string, CourseProgressCounts>;
  allStates: Record<string, LessonUserState>;
}

export const TrackCourseList: React.FC<TrackCourseListProps> = ({
  courses,
  progressMap,
  allStates,
}) => {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => {
    const firstActive = courses.find(
      (c) => (progressMap.get(c.id)?.completedCount ?? 0) < c.totalLessons
    );
    const initial = firstActive?.id || courses[0]?.id;
    return initial ? new Set([initial]) : new Set();
  });

  const [loadedCourses, setLoadedCourses] = useState<Record<string, CourseFull>>({});
  const [loadingIds, setLoadingIds] = useState<Record<string, boolean>>({});

  const ensureLoaded = useCallback(
    (courseId: string) => {
      if (loadedCourses[courseId] || loadingIds[courseId]) return;
      setLoadingIds((prev) => ({ ...prev, [courseId]: true }));
      fetchCourse(courseId)
        .then((full) => {
          setLoadedCourses((prev) => ({ ...prev, [courseId]: full }));
        })
        .catch(() => {
          // ignore fetch error; sectionTitles still display
        })
        .finally(() => {
          setLoadingIds((prev) => ({ ...prev, [courseId]: false }));
        });
    },
    [loadedCourses, loadingIds]
  );

  useEffect(() => {
    for (const id of expandedIds) {
      ensureLoaded(id);
    }
  }, [expandedIds, ensureLoaded]);

  const toggleCourse = (courseId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(courseId)) next.delete(courseId);
      else next.add(courseId);
      return next;
    });
  };

  const allExpanded = courses.length > 0 && courses.every((c) => expandedIds.has(c.id));
  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(courses.map((c) => c.id)));
    }
  };

  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="font-serif-editorial text-2xl font-medium">
          Danh sách khóa học & chương chi tiết ({courses.length} khóa)
        </h2>
        {courses.length > 1 && (
          <button
            type="button"
            onClick={toggleAll}
            className="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-secondary)',
            }}
          >
            {allExpanded ? 'Thu gọn tất cả' : 'Mở tất cả chương'}
          </button>
        )}
      </div>

      <div className="space-y-4">
        {courses.map((c, idx) => {
          const isOpen = expandedIds.has(c.id);
          const completedCount = progressMap.get(c.id)?.completedCount ?? 0;
          const done = completedCount >= c.totalLessons && c.totalLessons > 0;
          const full = loadedCourses[c.id];
          const isLoading = Boolean(loadingIds[c.id]);

          return (
            <div
              key={c.id}
              className="overflow-hidden rounded-xl border transition-colors"
              style={{
                borderColor: done ? 'var(--success)' : isOpen ? 'var(--border-strong)' : 'var(--border)',
                backgroundColor: 'var(--surface)',
              }}
            >
              {/* Course Header Bar */}
              <div className="flex flex-col gap-3 p-3.5 sm:p-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => toggleCourse(c.id)}
                  aria-expanded={isOpen}
                  className="flex min-w-0 flex-1 items-start gap-3 text-left"
                >
                  <ChevronDown
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    style={{ color: 'var(--accent)' }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className="font-mono-tabular font-semibold"
                        style={{ color: 'var(--accent)' }}
                      >
                        Bước {idx + 1}
                      </span>
                      <span style={{ color: 'var(--ink-muted)' }}>· Khóa {c.code}</span>
                      <span
                        className="rounded px-1.5 py-0.5 text-[10px] font-medium"
                        style={{
                          backgroundColor: c.isPartner ? 'var(--bg-subtle)' : 'var(--success-soft)',
                          color: c.isPartner ? 'var(--ink-secondary)' : 'var(--success)',
                        }}
                      >
                        {c.isPartner ? 'Partner · EN' : 'Public · VI'}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial mt-1 text-lg font-medium leading-snug">
                      {c.titleVi || c.title}
                    </h3>
                    {(c.taglineVi || c.tagline) && (
                      <p
                        className="mt-0.5 line-clamp-1 text-xs"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {c.taglineVi || c.tagline}
                      </p>
                    )}
                  </div>
                </button>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 border-t pt-2.5 sm:border-t-0 sm:pt-0" style={{ borderColor: 'var(--border)' }}>
                  <div className="text-left sm:text-right text-xs font-mono-tabular">
                    <div style={{ color: 'var(--ink-secondary)' }}>
                      {c.totalSections} chương · {c.totalLessons} bài
                    </div>
                    <div style={{ color: done ? 'var(--success)' : 'var(--ink-muted)' }}>
                      {completedCount}/{c.totalLessons} xong
                    </div>
                  </div>
                  <Link
                    to={ROUTES.coursePath(c.id)}
                    className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium no-underline transition-colors hover:opacity-85"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--ink)',
                    }}
                  >
                    <span>Mở khóa</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              {/* Expanded Chapters & Lessons */}
              {isOpen && (
                <div
                  className="border-t px-2.5 py-3 sm:px-4 sm:py-4 space-y-3"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                >
                  {full ? (
                    full.sections.map((sec) => (
                      <div
                        key={sec.index}
                        className="overflow-hidden rounded-lg border"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                      >
                        <div
                          className="flex items-center justify-between gap-2 border-b px-3 py-2 sm:px-4 sm:py-2.5 text-xs"
                          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
                        >
                          <span className="font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                            Chương {sec.index}: {sec.titleVi || sec.title}
                          </span>
                          <span className="font-mono-tabular shrink-0" style={{ color: 'var(--ink-muted)' }}>
                            {sec.lessonCount} bài
                          </span>
                        </div>
                        <ul className="divide-y" style={{ borderColor: 'var(--border)' }}>
                          {sec.lessons.map((les) => {
                            const st = allStates[lessonStorageKey(c.id, les.slug)];
                            const status = deriveLessonStatus(st);
                            const lesDone = status === 'completed';
                            const lesInProg = status === 'in_progress';
                            return (
                              <li
                                key={les.slug}
                                className="flex items-start sm:items-center gap-2 sm:gap-2.5 px-2.5 py-2.5 sm:px-4 text-sm hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                                style={{ borderColor: 'var(--border)' }}
                              >
                                <button
                                  type="button"
                                  onClick={() => toggleLessonCompleted(c.id, les.slug)}
                                  aria-label={`Đánh dấu bài ${les.title} ${lesDone ? 'chưa xong' : 'đã xong'}`}
                                  className="mt-0.5 sm:mt-0 flex h-7 w-7 shrink-0 items-center justify-center rounded"
                                >
                                  {lesDone ? (
                                    <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--success)' }} />
                                  ) : lesInProg ? (
                                    <Clock className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                                  ) : (
                                    <Circle className="h-4 w-4" style={{ color: 'var(--border-strong)' }} />
                                  )}
                                </button>
                                <Link
                                  to={ROUTES.lessonPath(c.id, les.slug)}
                                  className="flex min-w-0 flex-1 items-center justify-between gap-3 no-underline"
                                  style={{ color: 'var(--ink)' }}
                                >
                                  <span
                                    className={`line-clamp-2 text-[13.5px] leading-snug ${
                                      lesDone ? 'opacity-65' : 'font-medium'
                                    }`}
                                  >
                                    <span className="font-mono-tabular mr-1.5 text-xs font-normal" style={{ color: 'var(--ink-muted)' }}>
                                      {sec.index}.{les.index}
                                    </span>
                                    {les.titleVi || les.title}
                                  </span>
                                  <span className="flex shrink-0 items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
                                    {(les.youtubeId || les.videoLabels.length > 0) && (
                                      <Video className="h-3.5 w-3.5" aria-label="Video" />
                                    )}
                                    {les.transcript.length > 0 && (
                                      <Captions className="h-3.5 w-3.5" aria-label="Phụ đề" />
                                    )}
                                    {les.isQuiz && (
                                      <FileQuestion className="h-3.5 w-3.5" aria-label="Quiz" />
                                    )}
                                  </span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))
                  ) : (
                    <div className="space-y-2">
                      {(c.sectionTitles || []).map((sec) => (
                        <div
                          key={sec.index}
                          className="flex items-center justify-between rounded-lg border px-4 py-2.5 text-xs"
                          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                        >
                          <span className="font-medium" style={{ color: 'var(--ink)' }}>
                            Chương {sec.index}: {sec.titleVi || sec.title}
                          </span>
                          <span className="font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
                            {sec.lessonCount} bài
                          </span>
                        </div>
                      ))}
                      {isLoading && (
                        <div className="text-xs italic px-1" style={{ color: 'var(--ink-muted)' }}>
                          Đang tải danh sách bài học...
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
