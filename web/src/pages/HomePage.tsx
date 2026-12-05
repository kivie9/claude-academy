import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Bookmark,
  Captions,
  CheckCircle2,
  ChevronDown,
  Compass,
  Filter,
  Flame,
  Pin,
  Search,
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
import {
  resolvePinnedTrack,
  shortCategoryLabel,
  shortCertLabel,
  shortRoleLabel,
} from '../lib/tracks';

type SourceScope = 'all' | 'public' | 'partner' | 'new';

export const HomePage: React.FC = () => {
  const { catalog, error } = useCatalog();
  const allStates = useAllLessonStates();
  const prefs = useStudyPreferences();
  const dailyLogs = useDailyLogs();

  const [searchParams, setSearchParams] = useSearchParams();
  const urlSource = searchParams.get('source');
  const sourceScope: SourceScope =
    urlSource === 'public' || urlSource === 'partner' || urlSource === 'new' ? urlSource : 'all';

  const [selectedCategory, setSelectedCategory] = useState<string>(FILTER_ALL);
  const [trackFilter, setTrackFilter] = useState<string>(FILTER_ALL);
  const [progressFilter, setProgressFilter] = useState<'all' | 'active' | 'review' | 'done'>('all');
  const [queryText, setQueryText] = useState('');
  const [expandedCourses, setExpandedCourses] = useState<Set<string>>(() => new Set());

  const toggleCourseChapters = (courseId: string) => {
    setExpandedCourses((prev) => {
      const next = new Set(prev);
      if (next.has(courseId)) next.delete(courseId);
      else next.add(courseId);
      return next;
    });
  };

  usePageMeta(null);

  const progressMap = useMemo(() => buildCourseProgressMap(allStates), [allStates]);
  const streakStats = useMemo(() => computeStudyStreak(dailyLogs), [dailyLogs]);

  const pinnedTrack = useMemo(
    () => resolvePinnedTrack(catalog, prefs.activeRoadmapId, progressMap),
    [catalog, prefs.activeRoadmapId, progressMap]
  );

  const sourceCounts = useMemo(() => {
    if (!catalog) return { total: 0, publicCount: 0, partnerCount: 0, newCount: 0 };
    let publicCount = 0;
    let partnerCount = 0;
    let newCount = 0;
    for (const c of catalog.courses) {
      if (c.isPartner) partnerCount++;
      else publicCount++;
      if (c.isNewOnAcademy) newCount++;
    }
    return { total: catalog.courses.length, publicCount, partnerCount, newCount };
  }, [catalog]);

  const scopedCourses = useMemo(() => {
    if (!catalog) return [];
    return catalog.courses.filter((c) => {
      if (sourceScope === 'public' && c.isPartner) return false;
      if (sourceScope === 'partner' && !c.isPartner) return false;
      if (sourceScope === 'new' && !c.isNewOnAcademy) return false;
      return true;
    });
  }, [catalog, sourceScope]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of scopedCourses) {
      counts.set(c.category, (counts.get(c.category) || 0) + 1);
    }
    return Array.from(counts.entries());
  }, [scopedCourses]);

  const filteredCourses = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return scopedCourses.filter((c) => {
      if (selectedCategory !== FILTER_ALL && c.category !== selectedCategory) return false;

      if (trackFilter !== FILTER_ALL) {
        if (trackFilter.startsWith('cert:')) {
          const cid = trackFilter.slice(5);
          if (!(c.certifications || []).includes(cid)) return false;
        } else if (trackFilter.startsWith('role:')) {
          const rid = trackFilter.slice(5);
          if (!(c.roles || []).includes(rid)) return false;
        }
      }

      if (q) {
        const hay = `${c.code} ${c.title} ${c.titleVi} ${c.tagline} ${c.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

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
      if (progressFilter === 'review' && reviewCount === 0) return false;
      if (progressFilter === 'done' && completedCount < c.totalLessons) return false;
      return true;
    });
  }, [scopedCourses, selectedCategory, trackFilter, queryText, progressFilter, progressMap]);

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

  const handleScopeChange = (nextScope: SourceScope) => {
    if (nextScope === 'all') {
      searchParams.delete('source');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ source: nextScope }, { replace: true });
    }
    setSelectedCategory(FILTER_ALL);
  };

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

  const certs = catalog.certifications || [];
  const roles = catalog.roles || [];

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6 sm:py-10">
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
              Hợp nhất {sourceCounts.publicCount} khóa song ngữ VI từ Claude Academy và{' '}
              {sourceCounts.partnerCount} khóa Chứng chỉ & Vai trò từ Partner Academy:{' '}
              {catalog.totalLessons} bài giảng, {catalog.totalTranscripts} transcript video và{' '}
              {catalog.totalUpdates} cập nhật SDK/Model mới.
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

          <div className="flex flex-wrap items-center gap-4">
            {streakStats.currentStreak > 0 && (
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
                <span>Streak {streakStats.currentStreak} ngày</span>
              </Link>
            )}
            <Link
              to={ROUTES.CERTIFICATIONS}
              className="inline-flex items-center gap-1.5 text-sm font-medium no-underline hover:underline"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <Award className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <span>{certs.length} Chứng chỉ & Badge</span>
            </Link>
            <Link
              to={ROUTES.ROADMAPS}
              className="inline-flex items-center gap-1.5 text-sm font-medium no-underline hover:underline"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <Compass className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <span>{roles.length} Vai trò & {catalog.roadmaps.length} Lộ trình</span>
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

      {/* Tier 1: Source Scope + Quick Filters */}
      <section className="py-5 space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex w-full sm:w-auto sm:flex-wrap overflow-x-auto sm:overflow-visible no-scrollbar rounded-lg border p-1 gap-1 self-start"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
            role="tablist"
            aria-label="Nguồn khóa học"
          >
            {(
              [
                { id: 'all', short: `Tất cả (${sourceCounts.total})` },
                {
                  id: 'public',
                  short: 'Claude Academy',
                  extra: ` · Song ngữ VI (${sourceCounts.publicCount})`,
                  mobileCount: ` (${sourceCounts.publicCount})`,
                },
                {
                  id: 'partner',
                  short: 'Partner',
                  extra: ` Academy · Chứng chỉ (${sourceCounts.partnerCount})`,
                  mobileCount: ` (${sourceCounts.partnerCount})`,
                },
                {
                  id: 'new',
                  short: 'Mới',
                  extra: ` trên Academy (${sourceCounts.newCount})`,
                  mobileCount: ` (${sourceCounts.newCount})`,
                },
              ] as { id: SourceScope; short: string; extra?: string; mobileCount?: string }[]
            ).map((tab) => {
              const active = sourceScope === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleScopeChange(tab.id)}
                  className="shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--surface)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                    boxShadow: active ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                  }}
                >
                  {tab.short}
                  {tab.extra && (
                    <>
                      <span className="hidden sm:inline">{tab.extra}</span>
                      <span className="sm:hidden">{tab.mobileCount}</span>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center text-xs">
            <div className="relative w-full sm:w-auto">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                style={{ color: 'var(--ink-muted)' }}
              />
              <input
                type="text"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Lọc nhanh tên / mã khóa..."
                aria-label="Lọc nhanh khóa học"
                className="min-h-[36px] sm:min-h-[34px] w-full sm:w-52 rounded-md border pl-8 pr-2.5 py-1 text-xs outline-none"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              />
            </div>

            <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
              <select
                aria-label="Lọc theo Chứng chỉ hoặc Vai trò"
                value={trackFilter}
                onChange={(e) => setTrackFilter(e.target.value)}
                className="min-h-[36px] sm:min-h-[34px] w-full min-w-0 sm:w-auto sm:max-w-[210px] rounded-md border px-2.5 py-1 text-xs font-medium outline-none"
                style={{
                  borderColor: trackFilter !== FILTER_ALL ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <option value={FILTER_ALL}>Tất cả Chứng chỉ & Vai trò</option>
                <optgroup label="Chứng chỉ & Huy hiệu">
                  {certs.map((c) => (
                    <option key={c.id} value={`cert:${c.id}`}>
                      {shortCertLabel(c.id)} ({c.courseCount})
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Vai trò (Roles)">
                  {roles.map((r) => (
                    <option key={r.id} value={`role:${r.id}`}>
                      Role: {shortRoleLabel(r.id)} ({r.courseCount})
                    </option>
                  ))}
                </optgroup>
              </select>

              <select
                aria-label="Lọc theo tiến độ học"
                value={progressFilter}
                onChange={(e) =>
                  setProgressFilter(e.target.value as 'all' | 'active' | 'review' | 'done')
                }
                className="min-h-[36px] sm:min-h-[34px] w-full min-w-0 sm:w-auto rounded-md border px-2.5 py-1 text-xs font-medium outline-none"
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
          </div>
        </div>

        {/* Tier 2: Contextual Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          <span className="inline-flex shrink-0 items-center gap-1 mr-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
            <Filter className="h-3.5 w-3.5" />
            Nhóm:
          </span>
          <button
            type="button"
            onClick={() => setSelectedCategory(FILTER_ALL)}
            className="shrink-0 whitespace-nowrap min-h-[32px] rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
            style={{
              borderColor: selectedCategory === FILTER_ALL ? 'var(--accent)' : 'var(--border)',
              backgroundColor:
                selectedCategory === FILTER_ALL ? 'var(--accent-soft)' : 'var(--surface)',
              color: selectedCategory === FILTER_ALL ? 'var(--accent)' : 'var(--ink-secondary)',
            }}
          >
            Tất cả ({scopedCourses.length})
          </button>
          {categories.map(([cat, count]) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="shrink-0 whitespace-nowrap min-h-[32px] rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {shortCategoryLabel(cat)} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {filteredCourses.length === 0 ? (
        <div
          className="rounded-xl border p-12 text-center text-sm space-y-3"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface)',
            color: 'var(--ink-secondary)',
          }}
        >
          <p>Không có khóa học nào khớp bộ lọc hiện tại.</p>
          <button
            type="button"
            onClick={() => {
              handleScopeChange('all');
              setTrackFilter(FILTER_ALL);
              setProgressFilter('all');
              setQueryText('');
            }}
            className="rounded-md border px-3 py-1.5 text-xs font-medium"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg)',
              color: 'var(--ink)',
            }}
          >
            Đặt lại bộ lọc
          </button>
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
            const courseCerts = course.certifications || [];
            const isExpanded = expandedCourses.has(course.id);

            return (
              <div
                key={course.id}
                onMouseEnter={() => prefetchCourse(course.id)}
                className="card-interactive flex flex-col justify-between p-4 sm:p-5"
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
                        {shortCategoryLabel(course.category)}
                      </span>
                    </div>

                    {course.isNewOnAcademy ? (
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
                  </Link>

                  {courseCerts.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {courseCerts.slice(0, 2).map((cid) => (
                        <Link
                          key={cid}
                          to={ROUTES.certificationPath(cid)}
                          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10.5px] font-medium no-underline hover:underline"
                          style={{
                            backgroundColor: 'var(--surface-tint)',
                            border: '1px solid var(--border)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          <Award className="h-2.5 w-2.5 shrink-0" style={{ color: 'var(--accent)' }} />
                          <span>{shortCertLabel(cid)}</span>
                        </Link>
                      ))}
                      {courseCerts.length > 2 && (
                        <span className="text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
                          +{courseCerts.length - 2}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3.5 border-t" style={{ borderColor: 'var(--border)' }}>
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 text-xs"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleCourseChapters(course.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 -ml-1.5 font-mono-tabular transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
                      style={{ color: isExpanded ? 'var(--accent)' : 'var(--ink-secondary)' }}
                      title="Bấm để xem danh sách các chương"
                    >
                      <span>
                        {course.totalSections} chương · {course.totalLessons} bài
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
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

                  {isExpanded && course.sectionTitles && course.sectionTitles.length > 0 && (
                    <div
                      className="mt-3 rounded-lg border p-2.5 space-y-1.5 text-xs"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                    >
                      <ul className="space-y-1 max-h-48 overflow-y-auto pr-1">
                        {course.sectionTitles.map((sec) => (
                          <li key={sec.index} className="flex items-baseline justify-between gap-2">
                            <span className="truncate" style={{ color: 'var(--ink)' }}>
                              <span className="font-mono-tabular mr-1" style={{ color: 'var(--ink-muted)' }}>
                                {sec.index}.
                              </span>
                              {sec.titleVi || sec.title}
                            </span>
                            <span className="font-mono-tabular shrink-0 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                              {sec.lessonCount}b
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-1.5 border-t flex justify-end" style={{ borderColor: 'var(--border)' }}>
                        <Link
                          to={ROUTES.coursePath(course.id)}
                          className="inline-flex items-center gap-1 text-[11.5px] font-semibold no-underline hover:underline"
                          style={{ color: 'var(--accent)' }}
                        >
                          <span>Mở chi tiết khóa học</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  )}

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
                      {effectiveTranslatedCount > 0
                        ? ` · ${effectiveTranslatedCount} VI`
                        : course.isPartner
                          ? ' · EN'
                          : ''}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
