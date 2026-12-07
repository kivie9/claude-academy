import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, ExternalLink, FileQuestion } from 'lucide-react';
import { DEFAULT_STATS, ROUTES } from '../../constants/academy';
import { shortCertLabel, shortRoleLabel } from '../../lib/tracks';
import type { CourseFull, QuizAttemptState } from '../../types/academy';
import type { NextLessonTarget } from './types';

interface CourseHeaderProps {
  course: CourseFull;
  totalCatalogCourses?: number;
  thumbUrl: string | null;
  nextLesson: NextLessonTarget;
  finalQuizTarget: string | null;
  finalQuizAttempt?: QuizAttemptState;
  completedCount: number;
  effectiveTranslatedCount: number;
}

export const CourseHeader: React.FC<CourseHeaderProps> = React.memo(
  ({
    course,
    totalCatalogCourses,
    thumbUrl,
    nextLesson,
    finalQuizTarget,
    finalQuizAttempt,
    completedCount,
    effectiveTranslatedCount,
  }) => {
    const currentTitleVi = course.titleVi;
    const completedPct =
      course.totalLessons > 0 ? Math.round((completedCount / course.totalLessons) * 100) : 0;

    return (
      <>
        <nav className="flex items-center gap-1.5 text-xs min-w-0" style={{ color: 'var(--ink-muted)' }}>
          <Link
            to={ROUTES.HOME}
            className="shrink-0 no-underline hover:underline"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {totalCatalogCourses || DEFAULT_STATS.TOTAL_COURSES} Khóa học
          </Link>
          <span className="shrink-0">/</span>
          <span className="font-mono-tabular shrink-0">{course.code}</span>
          <span className="shrink-0">·</span>
          <span className="truncate">{course.category}</span>
        </nav>

        <header className="mt-3.5 pb-5">
          <div className={thumbUrl ? 'sm:flex sm:items-start sm:justify-between sm:gap-6 lg:gap-8' : ''}>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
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

              <div className="mt-2.5 flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h1 className="font-serif-editorial text-2xl font-medium leading-tight sm:text-3xl lg:text-4xl">
                    {course.title}
                  </h1>
                  {currentTitleVi && currentTitleVi !== course.title && (
                    <p className="mt-1 text-sm sm:text-base font-medium" style={{ color: 'var(--accent)' }}>
                      {currentTitleVi}
                    </p>
                  )}
                </div>

                {thumbUrl && (
                  <div
                    className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border p-1 sm:hidden"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface-tint)',
                    }}
                  >
                    <img
                      src={thumbUrl}
                      alt={course.title}
                      className="block h-full w-full rounded-lg object-contain"
                    />
                  </div>
                )}
              </div>

              {(course.taglineVi || course.tagline) && (
                <p
                  className="mt-2 max-w-3xl text-sm sm:text-[15px] leading-relaxed line-clamp-3 sm:line-clamp-none"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {course.taglineVi || course.tagline}
                </p>
              )}

              {((course.certifications && course.certifications.length > 0) ||
                (course.roles && course.roles.length > 0)) && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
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
            </div>

            {thumbUrl && (
              <div
                className="hidden sm:block sm:w-[150px] lg:w-[190px] shrink-0 overflow-hidden rounded-2xl border p-2.5"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-tint)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <img
                  src={thumbUrl}
                  alt={course.title}
                  className="block h-auto w-full rounded-xl object-contain"
                />
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            {nextLesson.slug && (
              <Link
                to={`${ROUTES.lessonPath(course.id, nextLesson.slug)}${nextLesson.resume ? '?resume=1' : ''}`}
                className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white no-underline transition-colors"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <span className="truncate">{nextLesson.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            )}

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {finalQuizTarget && (
                <Link
                  to={finalQuizTarget}
                  className="inline-flex flex-1 sm:flex-none min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium no-underline transition-colors"
                  style={{
                    borderColor: finalQuizAttempt?.passed ? 'var(--success)' : 'var(--accent)',
                    backgroundColor: finalQuizAttempt?.passed
                      ? 'var(--success-soft)'
                      : 'var(--accent-soft)',
                    color: finalQuizAttempt?.passed ? 'var(--success)' : 'var(--accent)',
                  }}
                >
                  <FileQuestion className="h-4 w-4 shrink-0" />
                  <span>Ôn tập Quiz</span>
                  {finalQuizAttempt ? (
                    <span className="font-mono-tabular text-xs font-semibold">
                      · {finalQuizAttempt.bestPct}%{finalQuizAttempt.passed ? ' Đạt' : ''}
                    </span>
                  ) : course.courseQuiz ? (
                    <span className="font-mono-tabular text-xs">
                      ({course.courseQuiz.questions.length})
                    </span>
                  ) : null}
                </Link>
              )}
              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 sm:flex-none min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm no-underline transition-colors"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <span>Mở trang gốc</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>

          <div
            className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono-tabular"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <div className="flex items-center gap-2">
              <div
                className="h-1.5 w-28 sm:w-36 overflow-hidden rounded-full"
                style={{ backgroundColor: 'var(--bg-subtle)' }}
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${completedPct}%`,
                    backgroundColor: completedPct === 100 ? 'var(--success)' : 'var(--accent)',
                  }}
                />
              </div>
              <span>
                Hoàn thành: <strong>{completedCount}/{course.totalLessons}</strong>
              </span>
            </div>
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
        </header>
      </>
    );
  }
);
