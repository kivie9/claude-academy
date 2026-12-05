import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Bookmark,
  Briefcase,
  Captions,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  FileQuestion,
  Video,
} from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import { PageSkeleton } from '../components/PageSkeleton';
import { DEFAULT_STATS, ROUTES } from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { useCourse } from '../hooks/useCourse';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAllLessonStates } from '../hooks/useStudyStore';
import { decodeHtmlAmp, isTranslatableBlock } from '../lib/markdown';
import { shortCertLabel, shortRoleLabel } from '../lib/tracks';
import {
  deriveLessonStatus,
  getCourseProgressCounts,
  lessonStorageKey,
  toggleLessonCompleted,
  toggleLessonNeedsReview,
} from '../lib/storage';

export const CoursePage: React.FC = () => {
  const { courseId = '' } = useParams();
  const { catalog } = useCatalog();
  const { course, error, loading } = useCourse(courseId);
  const allStates = useAllLessonStates();

  usePageMeta(
    course ? course.titleVi || course.title : null,
    course ? course.taglineVi || course.tagline : null
  );

  const progress = useMemo(() => {
    if (!course) return { completedCount: 0, translatedLessonsCount: 0, notesCount: 0 };
    return getCourseProgressCounts(course.id, allStates);
  }, [course, allStates]);

  const nextLesson = useMemo(() => {
    if (!course) return { slug: '', label: 'Bắt đầu học từ Bài 1.1', resume: false };
    let latestInProgress: { slug: string; label: string; visitedAt: string } | null = null;
    for (const sec of course.sections) {
      for (const les of sec.lessons) {
        const st = allStates[lessonStorageKey(course.id, les.slug)];
        if (deriveLessonStatus(st) === 'in_progress') {
          const visitedAt = st?.lastVisitedAt || st?.updatedAt || '';
          if (!latestInProgress || visitedAt > latestInProgress.visitedAt) {
            latestInProgress = {
              slug: les.slug,
              label: `Đọc tiếp: ${sec.index}.${les.index} ${les.titleVi || les.title}`,
              visitedAt,
            };
          }
        }
      }
    }
    if (latestInProgress) {
      return { slug: latestInProgress.slug, label: latestInProgress.label, resume: true };
    }
    for (const sec of course.sections) {
      for (const les of sec.lessons) {
        const st = allStates[lessonStorageKey(course.id, les.slug)];
        if (!st?.completed) {
          return {
            slug: les.slug,
            label:
              progress.completedCount > 0
                ? `Tiếp tục học: ${sec.index}.${les.index} ${les.titleVi || les.title}`
                : 'Bắt đầu học từ Bài 1.1',
            resume: false,
          };
        }
      }
    }
    return { slug: course.firstLessonSlug, label: 'Bắt đầu học từ Bài 1.1', resume: false };
  }, [course, allStates, progress.completedCount]);

  const lessonTranslationStats = useMemo(() => {
    const map = new Map<string, { translatableCount: number; viCount: number }>();
    if (!course) return map;
    for (const sec of course.sections) {
      for (const les of sec.lessons) {
        const translatableBlocks = les.blocks.filter(isTranslatableBlock);
        const viCount = translatableBlocks.filter((b) => (b.vi || '').trim().length > 0).length;
        map.set(les.slug, { translatableCount: translatableBlocks.length, viCount });
      }
    }
    return map;
  }, [course]);

  if (error) {
    return (
      <ErrorBanner
        message={error}
        backTo={ROUTES.HOME}
        backLabel="Quay lại danh sách khóa học"
      />
    );
  }

  if (loading && !course) {
    return <PageSkeleton />;
  }

  if (!course) {
    return (
      <ErrorBanner
        message="Không tìm thấy dữ liệu khóa học."
        backTo={ROUTES.HOME}
        backLabel="Quay lại danh sách khóa học"
      />
    );
  }

  const currentTitleVi = course.titleVi;
  const effectiveTranslatedCount = Math.max(
    progress.translatedLessonsCount,
    course.preTranslatedLessons || 0
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
        <Link
          to={ROUTES.HOME}
          className="no-underline hover:underline"
          style={{ color: 'var(--ink-secondary)' }}
        >
          {catalog?.totalCourses || DEFAULT_STATS.TOTAL_COURSES} Khóa học
        </Link>
        <span>/</span>
        <span className="font-mono-tabular">{course.code}</span>
        <span>·</span>
        <span>{course.category}</span>
      </nav>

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
          {course.isPartner && (
            <span
              className="rounded border px-2 py-0.5 text-xs font-medium"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--ink-secondary)',
              }}
            >
              Partner Academy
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
          <p
            className="mt-3 max-w-3xl text-[15.5px] leading-relaxed"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {course.taglineVi || course.tagline}
          </p>
        )}

        {((course.certifications && course.certifications.length > 0) ||
          (course.roles && course.roles.length > 0)) && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            {(course.certifications || []).map((cid) => (
              <Link
                key={cid}
                to={ROUTES.certificationPath(cid)}
                className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-medium no-underline hover:underline"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                <Award className="h-3.5 w-3.5" />
                <span>Chứng chỉ: {shortCertLabel(cid)}</span>
              </Link>
            ))}
            {(course.roles || []).map((rid) => (
              <Link
                key={rid}
                to={ROUTES.rolePath(rid)}
                className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-medium no-underline hover:underline"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Briefcase className="h-3.5 w-3.5" />
                <span>Vai trò: {shortRoleLabel(rid)}</span>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {nextLesson.slug && (
              <Link
                to={`${ROUTES.lessonPath(course.id, nextLesson.slug)}${nextLesson.resume ? '?resume=1' : ''}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white no-underline transition-colors"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <span>{nextLesson.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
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
          </div>

          <div
            className="sm:ml-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono-tabular"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <span>
              Hoàn thành: <strong>{progress.completedCount}/{course.totalLessons}</strong>
            </span>
            <span>
              {effectiveTranslatedCount > 0 ? (
                <>
                  Đã dịch VI: <strong>{effectiveTranslatedCount}/{course.totalLessons}</strong>
                </>
              ) : (
                <>
                  Ngôn ngữ: <strong>Bản gốc EN</strong>
                </>
              )}
            </span>
          </div>
        </div>
      </header>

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
                <p
                  key={idx}
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {p}
                </p>
              ))}
            </div>
          )}

          {(course.learningObjectives.length > 0 || course.prerequisites.length > 0) && (
            <div className="card-elevated p-5 sm:p-6 space-y-5">
              {course.learningObjectives.length > 0 && (
                <div>
                  <h2
                    className="font-serif-editorial text-xl font-medium"
                    style={{ color: 'var(--ink)' }}
                  >
                    Mục tiêu học tập
                  </h2>
                  <ul className="mt-2 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {(course.learningObjectivesVi.length
                      ? course.learningObjectivesVi
                      : course.learningObjectives
                    ).map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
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

      <section className="pt-7">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-serif-editorial text-2xl font-medium">
            Đề cương chi tiết ({course.totalSections} chương · {course.totalLessons} bài)
          </h2>
          <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Bấm vào ô tròn để đánh dấu hoàn thành nhanh
          </span>
        </div>

        <div className="mt-5 space-y-5">
          {course.sections.map((sec) => {
            const doneInSection = sec.lessons.reduce(
              (acc, les) =>
                deriveLessonStatus(allStates[lessonStorageKey(course.id, les.slug)]) === 'completed'
                  ? acc + 1
                  : acc,
              0
            );

            return (
              <div key={sec.index} className="card-elevated overflow-hidden">
                <div
                  className="border-b px-3.5 py-3 sm:px-5 sm:py-3.5"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif-editorial text-[17px] sm:text-lg font-medium leading-snug">
                      Chương {sec.index}: {sec.titleVi || sec.title}
                      {sec.titleVi && sec.titleVi !== sec.title && (
                        <span
                          className="block mt-0.5 sm:inline sm:mt-0 sm:ml-2 text-xs font-normal"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          ({decodeHtmlAmp(sec.title)})
                        </span>
                      )}
                    </h3>
                    <span
                      className="font-mono-tabular shrink-0 pt-0.5 text-xs"
                      style={{ color: doneInSection > 0 ? 'var(--accent)' : 'var(--ink-muted)' }}
                    >
                      {doneInSection > 0 ? `${doneInSection}/${sec.lessonCount}` : sec.lessonCount} bài
                    </span>
                  </div>
                  {(sec.summaryVi || sec.summary) && (
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {sec.summaryVi || sec.summary}
                    </p>
                  )}
                </div>

                <ul className="divide-y" style={{ borderColor: 'var(--border)' }}>
                  {sec.lessons.map((les) => {
                    const st = allStates[lessonStorageKey(course.id, les.slug)];
                    const status = deriveLessonStatus(st);
                    const done = status === 'completed';
                    const inProgress = status === 'in_progress';
                    const needsReview = Boolean(st?.needsReview);
                    const scrollPct = st?.scrollPercent || 0;
                    const trStat = lessonTranslationStats.get(les.slug);
                    const translatableCount = trStat?.translatableCount ?? 0;
                    const viCount = trStat?.viCount ?? 0;
                    const titleVi = les.titleVi;
                    const hasVideo = Boolean(les.youtubeId || les.videoLabels.length > 0);
                    const hasTranscript = les.transcript.length > 0;
                    const hasUpdates = les.academyUpdates.length > 0;
                    const hasMeta =
                      (inProgress && scrollPct > 0) ||
                      (viCount > 0 && translatableCount > 0) ||
                      hasUpdates ||
                      hasVideo ||
                      hasTranscript ||
                      les.isQuiz;

                    return (
                      <li
                        key={les.slug}
                        className="flex items-start sm:items-center gap-2 sm:gap-3 px-3 py-3 sm:px-5 sm:py-3.5 transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <button
                          type="button"
                          onClick={() => toggleLessonCompleted(course.id, les.slug)}
                          aria-label={`Đánh dấu bài ${les.title} ${done ? 'chưa xong' : 'đã xong'}`}
                          className="mt-0.5 sm:mt-0 flex h-8 w-8 shrink-0 items-center justify-center rounded-md"
                        >
                          {done ? (
                            <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--success)' }} />
                          ) : inProgress ? (
                            <Clock className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                          ) : (
                            <Circle className="h-5 w-5" style={{ color: 'var(--border-strong)' }} />
                          )}
                        </button>

                        <Link
                          to={`${ROUTES.lessonPath(course.id, les.slug)}${inProgress ? '?resume=1' : ''}`}
                          className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 no-underline"
                          style={{ color: 'var(--ink)' }}
                        >
                          <div className="min-w-0 flex-1">
                            <div
                              className={`text-[14.5px] sm:text-[15px] font-medium leading-snug ${
                                done ? 'opacity-65' : ''
                              }`}
                            >
                              <span
                                className="font-mono-tabular mr-1.5 text-xs font-normal"
                                style={{ color: 'var(--ink-muted)' }}
                              >
                                {sec.index}.{les.index}
                              </span>
                              <span>{titleVi || les.title}</span>
                            </div>
                            {titleVi && titleVi !== les.title && (
                              <div
                                className="mt-0.5 text-xs leading-snug line-clamp-1 sm:line-clamp-none"
                                style={{ color: 'var(--ink-muted)' }}
                              >
                                {les.title}
                              </div>
                            )}
                          </div>

                          {hasMeta && (
                            <div
                              className="flex flex-wrap items-center gap-1.5 sm:shrink-0 sm:justify-end sm:gap-2 text-[11px]"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {inProgress && scrollPct > 0 && (
                                <span
                                  className="font-mono-tabular rounded px-1.5 py-0.5 font-medium"
                                  style={{
                                    backgroundColor: 'var(--accent-soft)',
                                    color: 'var(--accent)',
                                  }}
                                >
                                  {scrollPct}%
                                </span>
                              )}
                              {viCount > 0 && translatableCount > 0 && (
                                <span
                                  className="font-mono-tabular rounded px-1.5 py-0.5"
                                  style={{
                                    backgroundColor: 'var(--success-soft)',
                                    color: 'var(--success)',
                                  }}
                                >
                                  VI {viCount}/{translatableCount}
                                </span>
                              )}
                              {hasUpdates && (
                                <span
                                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5"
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
                              {hasVideo && (
                                <Video className="h-3.5 w-3.5" aria-label="Có video" />
                              )}
                              {hasTranscript && (
                                <Captions className="h-3.5 w-3.5" aria-label="Có phụ đề" />
                              )}
                              {les.isQuiz && (
                                <FileQuestion className="h-3.5 w-3.5" aria-label="Quiz" />
                              )}
                            </div>
                          )}
                        </Link>

                        <button
                          type="button"
                          onClick={() => toggleLessonNeedsReview(course.id, les.slug)}
                          aria-label={needsReview ? 'Bỏ đánh dấu cần ôn lại' : 'Đánh dấu cần ôn lại'}
                          title={needsReview ? 'Đang đánh dấu cần ôn lại' : 'Đánh dấu cần ôn lại'}
                          className="mt-0.5 sm:mt-0 flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors"
                          style={{
                            color: needsReview ? 'var(--callout-border)' : 'var(--ink-muted)',
                            backgroundColor: needsReview ? 'var(--callout-bg)' : 'transparent',
                          }}
                        >
                          <Bookmark className="h-4 w-4" fill={needsReview ? 'currentColor' : 'none'} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
