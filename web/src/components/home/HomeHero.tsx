import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, Flame, Pin } from 'lucide-react';
import { DEFAULT_STATS, ROUTES } from '../../constants/academy';
import type { PinnedTrackSummary } from '../../lib/tracks';
import type { CatalogData, StudyPreferences } from '../../types/academy';

interface HomeHeroProps {
  catalog: CatalogData;
  publicCount: number;
  partnerCount: number;
  overallStats: { completed: number; translated: number };
  lastVisited: StudyPreferences['lastVisited'];
  currentStreak: number;
  pinnedTrack: PinnedTrackSummary | null;
}

export const HomeHero: React.FC<HomeHeroProps> = React.memo(
  ({
    catalog,
    publicCount,
    partnerCount,
    overallStats,
    lastVisited,
    currentStreak,
    pinnedTrack,
  }) => {
    const certsCount = catalog.certifications?.length || 0;
    const rolesCount = catalog.roles?.length || 0;

    return (
      <section className="border-b pb-7" style={{ borderColor: 'var(--border)' }}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p
              className="text-xs font-medium uppercase tracking-[0.12em]"
              style={{ color: 'var(--accent)' }}
            >
              Kho tự học cá nhân · Anthropic & Partner Academy
            </p>
            <h1 className="font-serif-editorial mt-2 text-3xl font-medium sm:text-4xl">
              Trọn bộ {catalog.totalCourses} khóa học AI, theo Chứng chỉ & Vai trò.
            </h1>
            <p className="mt-2.5 text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
              Hợp nhất {publicCount} khóa từ Claude Academy và {partnerCount} khóa Chứng chỉ & Vai
              trò từ Partner Academy: {catalog.totalLessons} bài giảng, {catalog.totalTranscripts}{' '}
              transcript video và {catalog.totalUpdates} cập nhật SDK/Model mới.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 shrink-0">
            <div className="card-elevated px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="text-[11px] sm:text-xs" style={{ color: 'var(--ink-muted)' }}>
                Khóa học
              </div>
              <div className="font-mono-tabular mt-0.5 text-lg sm:text-xl font-semibold">
                {catalog.totalCourses}
              </div>
            </div>
            <div className="card-elevated px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="text-[11px] sm:text-xs" style={{ color: 'var(--ink-muted)' }}>
                Đã học xong
              </div>
              <div className="font-mono-tabular mt-0.5 text-lg sm:text-xl font-semibold">
                {overallStats.completed}
                <span className="text-[11px] sm:text-xs font-normal" style={{ color: 'var(--ink-muted)' }}>
                  /{catalog.totalLessons}
                </span>
              </div>
            </div>
            <div className="card-elevated px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="text-[11px] sm:text-xs" style={{ color: 'var(--ink-muted)' }}>
                Bài đã dịch VI
              </div>
              <div className="font-mono-tabular mt-0.5 text-lg sm:text-xl font-semibold">
                {overallStats.translated}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {lastVisited ? (
            <Link
              to={ROUTES.lessonPath(lastVisited.courseId, lastVisited.lessonSlug)}
              className="group inline-flex items-center justify-between gap-4 rounded-lg border px-4 py-2.5 text-sm no-underline transition-colors"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <div className="min-w-0">
                <span className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                  Tiếp tục bài đang học:
                </span>{' '}
                <span className="font-medium">{lastVisited.courseTitle}</span>
                <span className="mx-1.5" style={{ color: 'var(--ink-muted)' }}>
                  /
                </span>
                <span style={{ color: 'var(--ink-secondary)' }}>{lastVisited.lessonTitle}</span>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                style={{ color: 'var(--accent)' }}
              />
            </Link>
          ) : (
            <Link
              to={ROUTES.coursePath(DEFAULT_STATS.QUICK_START_COURSE_ID)}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white no-underline transition-colors"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <span>Bắt đầu nhanh với Claude Code 101</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}

          <div className="flex flex-wrap items-center gap-4">
            {currentStreak > 0 && (
              <Link
                to={ROUTES.DASHBOARD}
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold no-underline"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--accent)',
                }}
              >
                <Flame className="h-3.5 w-3.5" />
                <span>Streak {currentStreak} ngày</span>
              </Link>
            )}
            <Link
              to={ROUTES.CERTIFICATIONS}
              className="inline-flex items-center gap-1.5 text-sm font-medium no-underline hover:underline"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <Award className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <span>{certsCount} Chứng chỉ & Badge</span>
            </Link>
            <Link
              to={ROUTES.ROADMAPS}
              className="inline-flex items-center gap-1.5 text-sm font-medium no-underline hover:underline"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <Compass className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <span>
                {rolesCount} Vai trò & {catalog.roadmaps.length} Lộ trình
              </span>
            </Link>
          </div>
        </div>

        {pinnedTrack && (
          <div
            className="mt-4 flex flex-col gap-2.5 rounded-xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
          >
            <div className="flex items-center gap-2.5 min-w-0 text-xs">
              <Pin className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
              <Link
                to={pinnedTrack.routeTo}
                className="font-semibold truncate no-underline hover:underline"
                style={{ color: 'var(--ink)' }}
              >
                {pinnedTrack.title}
              </Link>
              <span className="font-mono-tabular shrink-0" style={{ color: 'var(--ink-muted)' }}>
                {pinnedTrack.doneLessons}/{pinnedTrack.totalLessons} bài
              </span>
            </div>
            {pinnedTrack.nextCourse && (
              <Link
                to={ROUTES.coursePath(pinnedTrack.nextCourse.id)}
                className="inline-flex items-center gap-1 text-xs font-semibold no-underline hover:underline shrink-0"
                style={{ color: 'var(--accent)' }}
              >
                <span>
                  Bước tiếp theo: {pinnedTrack.nextCourse.titleVi || pinnedTrack.nextCourse.title}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        )}
      </section>
    );
  }
);
