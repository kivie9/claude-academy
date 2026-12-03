import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Captions,
  CheckCircle2,
  Circle,
  ExternalLink,
  FileQuestion,
  Video,
} from 'lucide-react';
import { fetchCourse } from '../lib/data';
import { usePageMeta } from '../lib/usePageMeta';
import {
  getAllLessonStates,
  getCourseProgressCounts,
  subscribeStore,
  toggleLessonCompleted,
} from '../lib/storage';
import type { CourseFull, LessonUserState } from '../types/academy';

export const CoursePage: React.FC = () => {
  const { courseId = '' } = useParams();
  const [course, setCourse] = useState<CourseFull | null>(null);
  const [error, setError] = useState('');
  const [allStates, setAllStates] = useState<Record<string, LessonUserState>>(getAllLessonStates);

  useEffect(() => {
    setCourse(null);
    setError('');
    fetchCourse(courseId)
      .then((c) => {
        setCourse(c);
      })
      .catch((err) => setError(err.message));
  }, [courseId]);


  usePageMeta(
    course ? course.titleVi || course.title : null,
    course ? course.taglineVi || course.tagline : null
  );

  useEffect(() => {
    return subscribeStore(() => {
      setAllStates(getAllLessonStates());
    });
  }, []);

  if (error) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-12">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm" style={{ color: 'var(--accent)' }}>
          <ArrowLeft className="h-4 w-4" /> Quay lại danh sách khóa học
        </Link>
        <div
          className="mt-4 rounded-xl border p-6 text-sm"
          style={{ borderColor: 'var(--callout-border)', backgroundColor: 'var(--callout-bg)' }}
        >
          {error}
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="h-40 animate-pulse rounded-xl" style={{ backgroundColor: 'var(--bg-subtle)' }} />
        <div className="mt-6 h-80 animate-pulse rounded-xl" style={{ backgroundColor: 'var(--bg-subtle)' }} />
      </div>
    );
  }

  const { completedCount, translatedLessonsCount } = getCourseProgressCounts(course.id, allStates);
  const currentTitleVi = course.titleVi;
  const effectiveTranslatedCount = Math.max(
    translatedLessonsCount,
    course.preTranslatedLessons || 0
  );

  // Find first uncompleted lesson for "Continue / Start"
  let nextLessonSlug = course.firstLessonSlug;
  let nextLessonLabel = 'Bắt đầu học từ Bài 1.1';
  outer: for (const sec of course.sections) {
    for (const les of sec.lessons) {
      const st = allStates[`${course.id}/${les.slug}`];
      if (!st?.completed) {
        nextLessonSlug = les.slug;
        if (completedCount > 0) {
          nextLessonLabel = `Tiếp tục học: ${sec.index}.${les.index} ${les.titleVi || les.title}`;
        }
        break outer;
      }
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
        <Link to="/" className="no-underline hover:underline" style={{ color: 'var(--ink-secondary)' }}>
          29 Khóa học
        </Link>
        <span>/</span>
        <span className="font-mono-tabular">{course.code}</span>
        <span>·</span>
        <span>{course.category}</span>
      </nav>

      {/* Course Header */}
      <header className="mt-4 border-b pb-7" style={{ borderColor: 'var(--border)' }}>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="font-mono-tabular rounded border px-2 py-0.5 text-xs font-medium"
            style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-subtle)' }}
          >
            Khóa {course.code}
          </span>
          {course.isNewOnAcademy && (
            <span
              className="rounded px-2 py-0.5 text-xs font-medium"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              Mới trên Claude Academy
            </span>
          )}
          {course.pathTitle && (
            <span
              className="rounded border px-2 py-0.5 text-xs"
              style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
            >
              Lộ trình: {course.pathTitle}
            </span>
          )}
        </div>

        <h1 className="font-serif-editorial mt-3 text-3xl font-medium sm:text-4xl">
          {course.title}
        </h1>

        {currentTitleVi && currentTitleVi !== course.title && (
          <p className="mt-1.5 text-base font-medium" style={{ color: 'var(--accent)' }}>
            {currentTitleVi}
          </p>
        )}

        {(course.taglineVi || course.tagline) && (
          <p className="mt-3 max-w-3xl text-[15.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {course.taglineVi || course.tagline}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {nextLessonSlug && (
            <Link
              to={`/course/${course.id}/${nextLessonSlug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white no-underline transition-colors"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <span>{nextLessonLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          <a
            href={course.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-4 py-2 text-sm no-underline transition-colors"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-secondary)',
            }}
          >
            <span>Mở trang gốc</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <div
            className="ml-auto flex items-center gap-4 text-xs font-mono-tabular"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <span>
              Hoàn thành: <strong>{completedCount}/{course.totalLessons}</strong>
            </span>
            <span>
              Đã dịch VI: <strong>{effectiveTranslatedCount}/{course.totalLessons}</strong>
            </span>
          </div>
        </div>
      </header>

      {/* Course Overview Blocks */}
      {(course.about.length > 0 ||
        course.learningObjectives.length > 0 ||
        course.prerequisites.length > 0) && (
        <section className="grid gap-5 py-7 md:grid-cols-2">
          {course.about.length > 0 && (
            <div className="card-elevated p-5 sm:p-6 space-y-2.5">
              <h2 className="font-serif-editorial text-xl font-medium" style={{ color: 'var(--ink)' }}>
                Giới thiệu khóa học (About)
              </h2>
              {(course.aboutVi.length ? course.aboutVi : course.about).map((p, idx) => (
                <p key={idx} className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {p}
                </p>
              ))}
            </div>
          )}

          {(course.learningObjectives.length > 0 || course.prerequisites.length > 0) && (
            <div className="card-elevated p-5 sm:p-6 space-y-5">
              {course.learningObjectives.length > 0 && (
                <div>
                  <h2 className="font-serif-editorial text-xl font-medium" style={{ color: 'var(--ink)' }}>
                    Mục tiêu học tập
                  </h2>
                  <ul className="mt-2 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {(course.learningObjectivesVi.length
                      ? course.learningObjectivesVi
                      : course.learningObjectives
                    ).map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {course.prerequisites.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                    Yêu cầu kiến thức (Prerequisites)
                  </h3>
                  <ul className="mt-1.5 space-y-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {(course.prerequisitesVi.length
                      ? course.prerequisitesVi
                      : course.prerequisites
                    ).map((pre, idx) => (
                      <li key={idx}>• {pre}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Curriculum Sections */}
      <section className="pt-7">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif-editorial text-2xl font-medium">
            Đề cương chi tiết ({course.totalSections} chương · {course.totalLessons} bài)
          </h2>
          <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Bấm vào ô tròn để đánh dấu hoàn thành nhanh
          </span>
        </div>

        <div className="mt-5 space-y-5">
          {course.sections.map((sec) => (
            <div
              key={sec.index}
              className="card-elevated overflow-hidden"
            >
              <div
                className="border-b px-5 py-3.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif-editorial text-lg font-medium">
                    Chương {sec.index}: {sec.titleVi || sec.title}
                    {sec.titleVi && sec.titleVi !== sec.title && (
                      <span className="ml-2 text-xs font-normal" style={{ color: 'var(--ink-muted)' }}>
                        ({sec.title.replace(/&amp;/g, '&')})
                      </span>
                    )}
                  </h3>
                  <span
                    className="font-mono-tabular shrink-0 text-xs"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {sec.lessonCount} bài
                  </span>
                </div>
                {(sec.summaryVi || sec.summary) && (
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {sec.summaryVi || sec.summary}
                  </p>
                )}
              </div>

              <ul className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {sec.lessons.map((les) => {
                  const st = allStates[`${course.id}/${les.slug}`] || {};
                  const done = Boolean(st.completed);
                  const translatableBlocks = les.blocks.filter(
                    (b) =>
                      (b.type === 'prose' || b.type === 'heading') &&
                      !/^!\[[^\]]*\]\([^\)]+\)$/.test(b.en.trim())
                  );
                  const translatableCount = translatableBlocks.length;
                  const viCount = translatableBlocks.filter((b) => (b.vi || '').trim().length > 0).length;
                  const titleVi = les.titleVi;

                  return (
                    <li
                      key={les.slug}
                      className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <button
                        type="button"
                        onClick={() => toggleLessonCompleted(course.id, les.slug)}
                        aria-label={`Đánh dấu bài ${les.title} ${done ? 'chưa xong' : 'đã xong'}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md"
                      >
                        {done ? (
                          <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--success)' }} />
                        ) : (
                          <Circle className="h-5 w-5" style={{ color: 'var(--border-strong)' }} />
                        )}
                      </button>

                      <Link
                        to={`/course/${course.id}/${les.slug}`}
                        className="flex min-w-0 flex-1 items-center justify-between gap-4 no-underline"
                        style={{ color: 'var(--ink)' }}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span
                              className="font-mono-tabular text-xs"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {sec.index}.{les.index}
                            </span>
                            <span
                              className={`text-[15px] font-medium ${done ? 'line-through opacity-70' : ''}`}
                            >
                              {titleVi || les.title}
                            </span>
                            {titleVi && titleVi !== les.title && (
                              <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                                · {les.title}
                              </span>
                            )}
                          </div>
                        </div>

                        <div
                          className="flex shrink-0 items-center gap-2.5 text-xs"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          {viCount > 0 && translatableCount > 0 && (
                            <span
                              className="font-mono-tabular rounded px-1.5 py-0.5 text-[11px]"
                              style={{
                                backgroundColor: 'var(--success-soft)',
                                color: 'var(--success)',
                              }}
                            >
                              VI {viCount}/{translatableCount}
                            </span>
                          )}
                          {les.academyUpdates.length > 0 && (
                            <span
                              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px]"
                              style={{
                                backgroundColor: 'var(--callout-bg)',
                                color: 'var(--callout-ink)',
                              }}
                              title="Bài học có cảnh báo cập nhật SDK/Model mới"
                            >
                              <AlertTriangle className="h-3 w-3" />
                              <span className="hidden sm:inline">SDK mới</span>
                            </span>
                          )}
                          {(les.youtubeId || les.videoLabels.length > 0) && (
                            <Video className="h-3.5 w-3.5" aria-label="Có video" />
                          )}
                          {les.transcript.length > 0 && (
                            <Captions className="h-3.5 w-3.5" aria-label="Có phụ đề" />
                          )}
                          {les.isQuiz && (
                            <FileQuestion className="h-3.5 w-3.5" aria-label="Quiz" />
                          )}
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
