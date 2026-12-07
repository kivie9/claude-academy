import React, { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CourseCard } from '../components/CourseCard';
import { ErrorBanner } from '../components/ErrorBanner';
import { HomeFilterBar, type ProgressFilter } from '../components/home/HomeFilterBar';
import { HomeHero } from '../components/home/HomeHero';
import { HomeJourneyView } from '../components/home/HomeJourneyView';
import { FILTER_ALL, HOME_SKELETON_COUNT } from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  useAllLessonStates,
  useDailyLogs,
  useStudyPreferences,
} from '../hooks/useStudyStore';
import { buildJourneySections, type SourceScope } from '../lib/courseSections';
import { buildCourseProgressMap, computeStudyStreak } from '../lib/storage';
import { resolvePinnedTrack } from '../lib/tracks';
import type { CourseSummary } from '../types/academy';

export const HomePage: React.FC = () => {
  const { catalog, error } = useCatalog();
  const allStates = useAllLessonStates();
  const prefs = useStudyPreferences();
  const dailyLogs = useDailyLogs();

  const [searchParams, setSearchParams] = useSearchParams();
  const urlSource = searchParams.get('source');
  const sourceScope: SourceScope =
    urlSource === 'public' || urlSource === 'partner' || urlSource === 'new' ? urlSource : 'all';

  const urlQuery = searchParams.get('q') || '';
  const [selectedCategory, setSelectedCategory] = useState<string>(FILTER_ALL);
  const [trackFilter, setTrackFilter] = useState<string>(FILTER_ALL);
  const [progressFilter, setProgressFilter] = useState<ProgressFilter>('all');
  const [queryText, setQueryText] = useState(urlQuery);
  const deferredQuery = useDeferredValue(queryText);
  const [viewMode, setViewMode] = useState<'journey' | 'grid'>('journey');
  const [expandedCourses, setExpandedCourses] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    setQueryText(urlQuery);
  }, [urlQuery]);

  const toggleCourseChapters = useCallback((courseId: string) => {
    setExpandedCourses((prev) => {
      const next = new Set(prev);
      if (next.has(courseId)) next.delete(courseId);
      else next.add(courseId);
      return next;
    });
  }, []);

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
    const q = deferredQuery.trim().toLowerCase();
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
        const hay = `${c.code} ${c.title} ${c.titleVi} ${c.tagline} ${c.category} ${(c.cheatSheetHighlights || []).join(' ')} ${(c.cheatSheetTerms || []).join(' ')}`.toLowerCase();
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
  }, [scopedCourses, selectedCategory, trackFilter, deferredQuery, progressFilter, progressMap]);

  const hasActiveFilters =
    Boolean(queryText.trim()) ||
    selectedCategory !== FILTER_ALL ||
    trackFilter !== FILTER_ALL ||
    progressFilter !== 'all';

  const isJourneyMode = viewMode === 'journey' && !hasActiveFilters;

  const journeySections = useMemo(
    () => (catalog ? buildJourneySections(catalog, sourceScope) : []),
    [catalog, sourceScope]
  );

  const courseById = useMemo(
    () => new Map<string, CourseSummary>((catalog?.courses || []).map((c) => [c.id, c])),
    [catalog]
  );

  const overallStats = useMemo(() => {
    let completed = 0;
    let localTranslated = 0;
    for (const entry of progressMap.values()) {
      completed += entry.completedCount;
      localTranslated += entry.translatedLessonsCount;
    }
    const translated = Math.max(localTranslated, catalog?.totalPreTranslatedLessons || 0);
    return { completed, translated };
  }, [progressMap, catalog?.totalPreTranslatedLessons]);

  const handleScopeChange = useCallback(
    (nextScope: SourceScope) => {
      if (nextScope === 'all') {
        searchParams.delete('source');
        setSearchParams(searchParams, { replace: true });
      } else {
        setSearchParams({ source: nextScope }, { replace: true });
      }
      setSelectedCategory(FILTER_ALL);
    },
    [searchParams, setSearchParams]
  );

  const resetAllFilters = useCallback(() => {
    handleScopeChange('all');
    setTrackFilter(FILTER_ALL);
    setProgressFilter('all');
    setQueryText('');
    if (searchParams.has('q')) {
      searchParams.delete('q');
      setSearchParams(searchParams, { replace: true });
    }
  }, [handleScopeChange, searchParams, setSearchParams]);

  const switchToJourneyMode = useCallback(() => {
    setViewMode('journey');
    setSelectedCategory(FILTER_ALL);
    setTrackFilter(FILTER_ALL);
    setProgressFilter('all');
    setQueryText('');
  }, []);

  const switchToGridMode = useCallback(() => {
    setViewMode('grid');
  }, []);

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
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
      <HomeHero
        catalog={catalog}
        publicCount={sourceCounts.publicCount}
        partnerCount={sourceCounts.partnerCount}
        overallStats={overallStats}
        lastVisited={prefs.lastVisited}
        currentStreak={streakStats.currentStreak}
        pinnedTrack={pinnedTrack}
      />

      <HomeFilterBar
        sourceScope={sourceScope}
        sourceCounts={sourceCounts}
        isJourneyMode={isJourneyMode}
        queryText={queryText}
        trackFilter={trackFilter}
        progressFilter={progressFilter}
        selectedCategory={selectedCategory}
        certs={catalog.certifications || []}
        roles={catalog.roles || []}
        journeySections={journeySections}
        categories={categories}
        scopedCoursesCount={scopedCourses.length}
        filteredCoursesCount={filteredCourses.length}
        hasActiveFilters={hasActiveFilters}
        onScopeChange={handleScopeChange}
        onSwitchToJourneyMode={switchToJourneyMode}
        onSwitchToGridMode={switchToGridMode}
        onQueryChange={setQueryText}
        onTrackFilterChange={setTrackFilter}
        onProgressFilterChange={setProgressFilter}
        onCategoryChange={setSelectedCategory}
        onResetAllFilters={resetAllFilters}
      />

      {isJourneyMode ? (
        <HomeJourneyView
          journeySections={journeySections}
          certs={catalog.certifications || []}
          courseById={courseById}
          progressMap={progressMap}
          expandedCourses={expandedCourses}
          partnerCount={sourceCounts.partnerCount}
          onToggleChapters={toggleCourseChapters}
          onScopeChange={handleScopeChange}
        />
      ) : filteredCourses.length === 0 ? (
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
            onClick={resetAllFilters}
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
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              counts={progressMap.get(course.id)}
              isExpanded={expandedCourses.has(course.id)}
              onToggleChapters={toggleCourseChapters}
              variant="compact"
            />
          ))}
        </div>
      )}
    </div>
  );
};
