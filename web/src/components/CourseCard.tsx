import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown, ScrollText } from 'lucide-react';
import { ROUTES } from '../constants/academy';
import { getCourseVisualMeta } from '../lib/courseSections';
import { prefetchCourse } from '../lib/data';
import type { CourseProgressCounts, CourseSummary } from '../types/academy';
import { CourseIcon } from './course-card/CourseIcon';

interface CourseCardProps {
  course: CourseSummary;
  counts?: CourseProgressCounts;
  isExpanded: boolean;
  onToggleChapters: (courseId: string) => void;
  variant?: 'featured' | 'compact';
}

export const CourseCard: React.FC<CourseCardProps> = React.memo(
  ({ course, counts, isExpanded, onToggleChapters, variant = 'compact' }) => {
    const completedCount = counts?.completedCount ?? 0;
    const pct =
      course.totalLessons > 0 ? Math.round((completedCount / course.totalLessons) * 100) : 0;
    const displayTitle = course.titleVi || course.title;
    const { tone, icon } = getCourseVisualMeta(course);
    const toneBg = `var(--tone-${tone}-bg)`;
    const toneIcon = `var(--tone-${tone}-icon)`;

    const chaptersToggleBtn = (showVideoHours: boolean) => (
      <button
        type="button"
        onClick={() => onToggleChapters(course.id)}
        aria-expanded={isExpanded}
        className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 -ml-1.5 font-mono-tabular transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
        style={{ color: isExpanded ? 'var(--accent)' : 'var(--ink-muted)' }}
        title="Bấm để xem danh sách các chương"
      >
        <span>
          {course.totalSections} chương · {course.totalLessons} bài
          {showVideoHours && course.stats?.video_hours ? ` · ${course.stats.video_hours}h` : ''}
        </span>
        <ChevronDown
          className={`h-3 w-3 transition-transform duration-150 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>
    );

    const cheatSheetLink =
      (course.cheatSheetCount || 0) > 0 ? (
        <Link
          to={ROUTES.courseCheatSheetPath(course.id)}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center justify-center rounded p-1 no-underline transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
          style={{ color: 'var(--ink-muted)' }}
          title={`Xem Cheat Sheet (${course.cheatSheetCount} từ khóa)`}
          aria-label={`Cheat Sheet của ${displayTitle}`}
        >
          <ScrollText className="h-3.5 w-3.5" strokeWidth={1.6} />
        </Link>
      ) : null;

    const expandedChapters =
      isExpanded && course.sectionTitles && course.sectionTitles.length > 0 ? (
        <div
          className="mt-2.5 rounded-lg border p-2 space-y-1 text-xs"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
        >
          <ul className="space-y-1 max-h-44 overflow-y-auto pr-1">
            {course.sectionTitles.map((sec) => (
              <li key={sec.index} className="flex items-baseline justify-between gap-2">
                <span className="truncate" style={{ color: 'var(--ink)' }}>
                  <span className="font-mono-tabular mr-1" style={{ color: 'var(--ink-muted)' }}>
                    {sec.index}.
                  </span>
                  {sec.titleVi || sec.title}
                </span>
                <span
                  className="font-mono-tabular shrink-0 text-[11px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {sec.lessonCount}b
                </span>
              </li>
            ))}
          </ul>
          <div className="pt-1.5 border-t flex justify-end" style={{ borderColor: 'var(--border)' }}>
            <Link
              to={ROUTES.coursePath(course.id)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold no-underline hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              <span>Mở chi tiết khóa học</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      ) : null;

    if (variant === 'featured') {
      return (
        <div
          onMouseEnter={() => prefetchCourse(course.id)}
          className="card-interactive overflow-hidden flex flex-col justify-between"
          style={{ color: 'var(--ink)' }}
        >
          <Link
            to={ROUTES.coursePath(course.id)}
            className="group relative flex h-24 items-center justify-center no-underline"
            style={{ backgroundColor: toneBg }}
            aria-label={`Mở khóa học ${displayTitle}`}
          >
            {completedCount > 0 && (
              <div className="absolute left-2.5 top-2.5 flex items-center">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10.5px] font-mono-tabular font-medium shadow-xs"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    color: 'var(--ink)',
                  }}
                >
                  <span
                    className="h-1.5 w-8 overflow-hidden rounded-full"
                    style={{ backgroundColor: 'var(--bg-subtle)' }}
                  >
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: pct === 100 ? 'var(--success)' : 'var(--accent)',
                      }}
                    />
                  </span>
                  <span>
                    {completedCount}/{course.totalLessons}
                  </span>
                </span>
              </div>
            )}

            {(pct === 100 || course.isNewOnAcademy) && (
              <div className="absolute right-2.5 top-2.5">
                {pct === 100 ? (
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold"
                    style={{
                      backgroundColor: 'var(--success-soft)',
                      color: 'var(--success)',
                    }}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Xong</span>
                  </span>
                ) : (
                  <span
                    className="rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    Mới
                  </span>
                )}
              </div>
            )}

            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
              style={{
                backgroundColor: 'var(--tone-medallion-bg)',
                border: '1px solid var(--border)',
              }}
            >
              <CourseIcon iconKey={icon} className="h-5 w-5" color={toneIcon} />
            </div>
          </Link>

          <div className="px-3.5 py-3 flex-1 flex flex-col justify-between">
            <Link
              to={ROUTES.coursePath(course.id)}
              className="group block no-underline"
              style={{ color: 'var(--ink)' }}
            >
              <h2 className="font-serif-editorial text-[16px] sm:text-[17px] font-medium leading-snug line-clamp-2 group-hover:underline decoration-1 underline-offset-4">
                {displayTitle}
              </h2>
            </Link>

            <div>
              <div
                className="mt-2.5 flex items-center justify-between gap-2 text-xs"
                style={{ color: 'var(--ink-muted)' }}
              >
                {chaptersToggleBtn(true)}
                {cheatSheetLink}
              </div>
              {expandedChapters}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        onMouseEnter={() => prefetchCourse(course.id)}
        className="card-interactive flex flex-col justify-between p-3.5"
        style={{ color: 'var(--ink)' }}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
                style={{ backgroundColor: toneBg }}
                aria-hidden="true"
              >
                <CourseIcon iconKey={icon} className="h-3.5 w-3.5" color={toneIcon} />
              </span>
              <span
                className="font-mono-tabular rounded px-1.5 py-0.5 text-[11px] font-medium"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--ink)',
                  border: '1px solid var(--border)',
                }}
              >
                {course.code}
              </span>
            </div>

            {pct === 100 ? (
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: 'var(--success)' }}
                aria-label="Đã hoàn thành khóa học"
              />
            ) : course.isNewOnAcademy ? (
              <span
                className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                Mới
              </span>
            ) : course.isPartner ? (
              <span
                className="shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                Partner
              </span>
            ) : null}
          </div>

          <Link
            to={ROUTES.coursePath(course.id)}
            className="group block no-underline"
            style={{ color: 'var(--ink)' }}
          >
            <h2 className="font-serif-editorial mt-2 text-[15.5px] sm:text-[16px] font-medium leading-snug line-clamp-2 group-hover:underline decoration-1 underline-offset-4">
              {displayTitle}
            </h2>
          </Link>
        </div>

        <div>
          <div
            className="mt-3 flex items-center justify-between gap-2 text-[11.5px]"
            style={{ color: 'var(--ink-muted)' }}
          >
            {chaptersToggleBtn(false)}

            <div className="flex items-center gap-2">
              {cheatSheetLink}
              {completedCount > 0 && (
                <span className="font-mono-tabular text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                  {completedCount}/{course.totalLessons}
                </span>
              )}
            </div>
          </div>

          {expandedChapters}

          {completedCount > 0 && (
            <div
              className="mt-2 h-1 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--bg-subtle)' }}
            >
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${pct}%`,
                  backgroundColor: pct === 100 ? 'var(--success)' : 'var(--accent)',
                }}
              />
            </div>
          )}
        </div>
      </div>
    );
  }
);
