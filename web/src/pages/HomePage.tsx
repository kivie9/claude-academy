import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Captions,
  CheckCircle2,
  Compass,
  Filter,
  Flame,
  Pin,
} from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import {
  DEFAULT_STATS,
  FILTER_ALL,
  HOME_SKELETON_COUNT,
  ROUTES,
} from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  useAllLessonStates,
  useDailyLogs,
  useStudyPreferences,
} from '../hooks/useStudyStore';
import { prefetchCourse } from '../lib/data';
import { buildCourseProgressMap, computeStudyStreak } from '../lib/storage';
import type { CourseSummary } from '../types/academy';

export const HomePage: React.FC = () => {
  const { catalog, error } = useCatalog();
  const allStates = useAllLessonStates();
  const prefs = useStudyPreferences();
  const dailyLogs = useDailyLogs();

  const [selectedCategory, setSelectedCategory] = useState<string>(FILTER_ALL);
  const [sourceFilter, setSourceFilter] = useState<'all' | 'new'>('all');
  const [progressFilter, setProgressFilter] = useState<'all' | 'active' | 'review' | 'done'>('all');

  usePageMeta(null);

  const progressMap = useMemo(() => buildCourseProgressMap(allStates), [allStates]);
  const streakStats = useMemo(() => computeStudyStreak(dailyLogs), [dailyLogs]);

  const pinnedRoadmap = useMemo(() => {
    if (!catalog || !prefs.activeRoadmapId) return null;
    const rm = catalog.roadmaps.find((r) => r.id === prefs.activeRoadmapId);
    if (!rm) return null;
    const byCode = new Map<string, CourseSummary>(catalog.courses.map((c) => [c.code, c]));
    const courses = rm.courseCodes
      .map((code) => byCode.get(code))
      .filter((c): c is CourseSummary => Boolean(c));
    const totalLessons = courses.reduce((s, c) => s + c.totalLessons, 0);
    const doneLessons = courses.reduce(
      (s, c) => s + (progressMap.get(c.id)?.completedCount ?? 0),
      0
    );
    const nextCourse = courses.find(
      (c) => (progressMap.get(c.id)?.completedCount ?? 0) < c.totalLessons
    );
    return { rm, totalLessons, doneLessons, nextCourse };
  }, [catalog, prefs.activeRoadmapId, progressMap]);

  const categories = useMemo(() => {
    if (!catalog) return [];
    const counts = new Map<string, number>();
    for (const c of catalog.courses) {
      counts.set(c.category, (counts.get(c.category) || 0) + 1);
    }
    return Array.from(counts.entries());
  }, [catalog]);

  const newCoursesCount = useMemo(() => {
    if (!catalog) return 0;
    return catalog.courses.filter((c) => c.isNewOnAcademy).length;
  }, [catalog]);

  const filteredCourses = useMemo(() => {
    if (!catalog) return [];
    return catalog.courses.filter((c) => {
      if (selectedCategory !== FILTER_ALL && c.category !== selectedCategory) return false;
      if (sourceFilter === 'new' && !c.isNewOnAcademy) return false;
      const entry = progressMap.get(c.id);
      const completedCount = entry?.completedCount ?? 0;
      const inProgressCount = entry?.inProgressCount ?? 0;
      const reviewCount = entry?.reviewCount ?? 0;
      if (
        progressFilter === 'active' &&
        (completedCount >= c.totalLessons || (completedCount === 0 && inProgressCount === 0))
      ) {
        return false;
      }
      if (progressFilter === 'review' && reviewCount === 0) {
        return false;
      }
      if (progressFilter === 'done' && completedCount < c.totalLessons) {
        return false;
      }
      return true;
    });
  }, [catalog, selectedCategory, sourceFilter, progressFilter, progressMap]);

  const overallStats = useMemo(() => {
    const values = Object.values(allStates);
    const completed = values.filter((s) => s.completed).length;
    const localTranslated = values.filter(
      (s) =>
        (s.blocksVi && Object.values(s.blocksVi).some((v) => v.trim())) ||
        (s.transcriptVi && Object.values(s.transcriptVi).some((v) => v.trim()))
    ).length;
    const translated = Math.max(localTranslated, catalog?.totalPreTranslatedLessons || 0);
    return { completed, translated };
  }, [allStates, catalog]);

  if (error) {
    return <ErrorBanner message={`Lỗi tải dữ liệu khóa học: ${error}`} />;
  }

  if (!catalog) {
    return (
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-6">
        <div
          className="h-28 animate-pulse rounded-xl"
          style={{ backgroundColor: 'var(--bg-subtle)' }}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: HOME_SKELETON_COUNT }).map((_, i) => (
            <div
              key={i}
              className="h-48 animate-pulse rounded-xl"
              style={{ backgroundColor: 'var(--bg-subtle)' }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6 sm:py-10">
      <section className="border-b pb-7" style={{ borderColor: 'var(--border)' }}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p
              className="text-xs font-medium uppercase tracking-[0.12em]"
              style={{ color: 'var(--accent)' }}
            >
              Kho tự học cá nhân · Anthropic & Claude Academy
            </p>
            <h1 className="font-serif-editorial mt-2 text-3xl font-medium sm:text-4xl">
              Trọn bộ {catalog.totalCourses} khóa học AI, đọc song ngữ Anh – Việt.
            </h1>
            <p className="mt-2.5 text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
              Hợp nhất đầy đủ nội dung từ Skilljar và Claude Academy mới: {catalog.totalLessons} bài
              giảng chi tiết,
              {` ${catalog.totalTranscripts} `}bài có phụ đề/lời giảng video, và
              {` ${catalog.totalUpdates} `}cảnh báo cập nhật SDK/Model mới nhất.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
            <div className="card-elevated px-4 py-3">
              <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Khóa học
              </div>
              <div className="font-mono-tabular mt-0.5 text-xl font-semibold">
                {catalog.totalCourses}
              </div>
            </div>
            <div className="card-elevated px-4 py-3">
              <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Đã học xong
              </div>
              <div className="font-mono-tabular mt-0.5 text-xl font-semibold">
                {overallStats.completed}
                <span className="text-xs font-normal" style={{ color: 'var(--ink-muted)' }}>
                  /{catalog.totalLessons}
                </span>
              </div>
            </div>
            <div className="card-elevated px-4 py-3">
              <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Bài đã dịch VI
              </div>
              <div className="font-mono-tabular mt-0.5 text-xl font-semibold">
                {overallStats.translated}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {prefs.lastVisited ? (
            <Link
              to={ROUTES.lessonPath(prefs.lastVisited.courseId, prefs.lastVisited.lessonSlug)}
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
                <span className="font-medium">{prefs.lastVisited.courseTitle}</span>
                <span className="mx-1.5" style={{ color: 'var(--ink-muted)' }}>
                  /
                </span>
                <span style={{ color: 'var(--ink-secondary)' }}>
                  {prefs.lastVisited.lessonTitle}
                </span>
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

          <div className="flex flex-wrap items-center gap-3">
            {streakStats.currentStreak > 0 && (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold no-underline"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--accent)',
                }}
              >
                <Flame className="h-3.5 w-3.5" />
                <span>Streak {streakStats.currentStreak} ngày</span>
              </Link>
            )}
            <Link
              to={ROUTES.ROADMAPS}
              className="inline-flex items-center gap-1.5 text-sm font-medium no-underline hover:underline"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <Compass className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <span>
                Xem gợi ý {catalog.roadmaps.length} lộ trình học
              </span>
            </Link>
          </div>
        </div>

        {pinnedRoadmap && (
          <div
            className="mt-4 flex flex-col gap-2.5 rounded-xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
          >
            <div className="flex items-center gap-2.5 min-w-0 text-xs">
              <Pin className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
              <span className="font-semibold truncate">{pinnedRoadmap.rm.title}</span>
              <span className="font-mono-tabular shrink-0" style={{ color: 'var(--ink-muted)' }}>
                {pinnedRoadmap.doneLessons}/{pinnedRoadmap.totalLessons} bài
              </span>
            </div>
            {pinnedRoadmap.nextCourse && (
              <Link
                to={ROUTES.coursePath(pinnedRoadmap.nextCourse.id)}
                className="inline-flex items-center gap-1 text-xs font-semibold no-underline hover:underline shrink-0"
                style={{ color: 'var(--accent)' }}
              >
                <span>Bước tiếp theo: {pinnedRoadmap.nextCourse.titleVi || pinnedRoadmap.nextCourse.title}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        )}
      </section>

      <section className="py-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory(FILTER_ALL)}
            className="min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
            style={{
              borderColor: selectedCategory === FILTER_ALL ? 'var(--accent)' : 'var(--border)',
              backgroundColor:
                selectedCategory === FILTER_ALL ? 'var(--accent-soft)' : 'var(--surface)',
              color: selectedCategory === FILTER_ALL ? 'var(--accent)' : 'var(--ink-secondary)',
            }}
          >
            Tất cả ({catalog.courses.length})
          </button>
          {categories.map(([cat, count]) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1" style={{ color: 'var(--ink-muted)' }}>
            <Filter className="h-3.5 w-3.5" />
            Lọc nhanh:
          </span>
          <button
            type="button"
            onClick={() => setSourceFilter((s) => (s === 'all' ? 'new' : 'all'))}
            className="min-h-[34px] rounded-md border px-2.5 py-1 font-medium transition-colors"
            style={{
              borderColor: sourceFilter === 'new' ? 'var(--accent)' : 'var(--border)',
              backgroundColor: sourceFilter === 'new' ? 'var(--accent-soft)' : 'var(--surface)',
              color: sourceFilter === 'new' ? 'var(--accent)' : 'var(--ink-secondary)',
            }}
          >
            {newCoursesCount} Khóa mới trên Academy
          </button>
          <select
            aria-label="Lọc theo tiến độ học"
            value={progressFilter}
            onChange={(e) =>
              setProgressFilter(e.target.value as 'all' | 'active' | 'review' | 'done')
            }
            className="min-h-[34px] rounded-md border px-2.5 py-1 text-xs font-medium outline-none"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-secondary)',
            }}
          >
            <option value="all">Mọi trạng thái học</option>
            <option value="active">Đang học dở</option>
            <option value="review">Có bài cần ôn lại</option>
            <option value="done">Đã hoàn thành</option>
          </select>
        </div>
      </section>

      {filteredCourses.length === 0 ? (
        <div
          className="rounded-xl border p-12 text-center text-sm"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface)',
            color: 'var(--ink-secondary)',
          }}
        >
          Không có khóa học nào khớp bộ lọc hiện tại.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => {
            const counts = progressMap.get(course.id);
            const completedCount = counts?.completedCount ?? 0;
            const reviewCount = counts?.reviewCount ?? 0;
            const translatedLessonsCount = counts?.translatedLessonsCount ?? 0;
            const pct =
              course.totalLessons > 0
                ? Math.round((completedCount / course.totalLessons) * 100)
                : 0;
            const customTitleVi = course.titleVi;
            const effectiveTranslatedCount = Math.max(
              translatedLessonsCount,
              course.preTranslatedLessons || 0
            );
            const summary =
              course.taglineVi || course.aboutVi?.[0] || course.tagline || course.about[0] || '';

            return (
              <Link
                key={course.id}
                to={ROUTES.coursePath(course.id)}
                onMouseEnter={() => prefetchCourse(course.id)}
                className="card-interactive group flex flex-col justify-between p-5 no-underline"
                style={{ color: 'var(--ink)' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="font-mono-tabular rounded px-1.5 py-0.5 text-xs font-medium"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--ink)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        {course.code}
                      </span>
                      <span
                        className="truncate text-xs font-medium"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {course.category}
                      </span>
                    </div>

                    {course.isNewOnAcademy && (
                      <span
                        className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                        }}
                      >
                        Mới
                      </span>
                    )}
                  </div>

                  <h2 className="font-serif-editorial mt-3 text-xl font-medium leading-snug group-hover:underline decoration-1 underline-offset-4">
                    {customTitleVi || course.title}
                  </h2>
                  {customTitleVi && customTitleVi !== course.title && (
                    <p className="mt-0.5 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      {course.title}
                    </p>
                  )}

                  {summary && (
                    <p
                      className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {summary}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-3.5 border-t" style={{ borderColor: 'var(--border)' }}>
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 text-xs"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <span className="font-mono-tabular">
                      {course.totalSections} chương · {course.totalLessons} bài
                    </span>
                    <div className="flex items-center gap-2.5">
                      {course.totalTranscripts > 0 && (
                        <span
                          className="inline-flex items-center gap-1"
                          title={`${course.totalTranscripts} bài có transcript video`}
                        >
                          <Captions className="h-3.5 w-3.5" strokeWidth={1.6} />
                          <span className="font-mono-tabular">{course.totalTranscripts}</span>
                        </span>
                      )}
                      {course.totalUpdates > 0 && (
                        <span
                          className="inline-flex items-center gap-1"
                          style={{ color: 'var(--callout-border)' }}
                          title={`${course.totalUpdates} ghi chú cập nhật SDK/Model mới`}
                        >
                          <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.6} />
                          <span className="font-mono-tabular">{course.totalUpdates}</span>
                        </span>
                      )}
                      {reviewCount > 0 && (
                        <span
                          className="inline-flex items-center gap-0.5"
                          style={{ color: 'var(--callout-border)' }}
                          title={`${reviewCount} bài đánh dấu cần ôn lại`}
                        >
                          <Bookmark className="h-3.5 w-3.5" strokeWidth={1.7} />
                          <span className="font-mono-tabular">{reviewCount}</span>
                        </span>
                      )}
                      {pct === 100 && (
                        <CheckCircle2
                          className="h-4 w-4"
                          style={{ color: 'var(--success)' }}
                          aria-label="Đã hoàn thành khóa học"
                        />
                      )}
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center gap-2">
                    <div
                      className="h-1.5 flex-1 overflow-hidden rounded-full"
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
                    <span
                      className="font-mono-tabular text-[11px]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {completedCount}/{course.totalLessons}
                      {effectiveTranslatedCount > 0 ? ` · ${effectiveTranslatedCount} VI` : ''}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
