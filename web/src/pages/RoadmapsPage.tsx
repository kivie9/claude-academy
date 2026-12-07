import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, Compass } from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import { PageSkeleton } from '../components/PageSkeleton';
import { RolesRoadmapTab } from '../components/roadmaps/RolesRoadmapTab';
import { TopicsRoadmapTab } from '../components/roadmaps/TopicsRoadmapTab';
import { ROUTES } from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAllLessonStates, useStudyPreferences } from '../hooks/useStudyStore';
import { buildCourseProgressMap } from '../lib/storage';
import type { CourseSummary } from '../types/academy';

type RoadmapTab = 'roles' | 'topics';

export const RoadmapsPage: React.FC = () => {
  const { catalog, error } = useCatalog();
  const allStates = useAllLessonStates();
  const prefs = useStudyPreferences();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab: RoadmapTab = searchParams.get('tab') === 'topics' ? 'topics' : 'roles';

  usePageMeta(
    'Lộ trình theo Vai trò & Chủ đề',
    'Chọn lộ trình học theo 5 Vai trò chuẩn Anthropic Partner (Associate, Developer, Architect, FDE, Sales) hoặc 5 nhánh chủ đề từ cơ bản đến nâng cao.'
  );

  const courseByCode = useMemo(() => {
    const map = new Map<string, CourseSummary>();
    if (catalog) {
      for (const c of catalog.courses) map.set(c.code, c);
    }
    return map;
  }, [catalog]);

  const courseById = useMemo(() => {
    const map = new Map<string, CourseSummary>();
    if (catalog) {
      for (const c of catalog.courses) map.set(c.id, c);
    }
    return map;
  }, [catalog]);

  const progressMap = useMemo(() => buildCourseProgressMap(allStates), [allStates]);

  if (error) {
    return <ErrorBanner message={`Lỗi tải lộ trình học: ${error}`} />;
  }

  if (!catalog) {
    return <PageSkeleton />;
  }

  const roles = catalog.roles || [];
  const roleGuides = catalog.roleGuides || [];

  const switchTab = (tab: RoadmapTab) => {
    setSearchParams(tab === 'roles' ? { tab: 'roles' } : { tab: 'topics' });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <p
          className="text-xs font-medium uppercase tracking-[0.12em]"
          style={{ color: 'var(--accent)' }}
        >
          Định hướng học tập · {roles.length} Vai trò & {catalog.roadmaps.length} Nhánh chuyên môn
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-medium sm:text-4xl">
          Lộ trình học theo Vai trò & Chủ đề
        </h1>
        <p className="mt-2 max-w-3xl text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
          Chọn đúng lộ trình theo <strong>Vai trò công việc</strong> để mở chi tiết từng khóa & từng chương, hoặc theo <strong>5 Nhánh chuyên môn</strong> từ cơ bản đến nâng cao.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex rounded-lg border p-1"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
            role="tablist"
            aria-label="Kiểu lộ trình học"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'roles'}
              onClick={() => switchTab('roles')}
              className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: activeTab === 'roles' ? 'var(--surface)' : 'transparent',
                color: activeTab === 'roles' ? 'var(--accent)' : 'var(--ink-secondary)',
                boxShadow: activeTab === 'roles' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
              }}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Theo Vai trò ({roles.length} Roles)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'topics'}
              onClick={() => switchTab('topics')}
              className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: activeTab === 'topics' ? 'var(--surface)' : 'transparent',
                color: activeTab === 'topics' ? 'var(--accent)' : 'var(--ink-secondary)',
                boxShadow: activeTab === 'topics' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
              }}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Theo Chủ đề ({catalog.roadmaps.length} Nhánh)</span>
            </button>
          </div>

          <Link
            to={ROUTES.CERTIFICATIONS}
            className="inline-flex items-center gap-1.5 text-xs font-semibold no-underline hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            <Award className="h-3.5 w-3.5" />
            <span>Xem 6 Chứng chỉ & Huy hiệu</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {activeTab === 'roles' ? (
        <RolesRoadmapTab
          roles={roles}
          roleGuides={roleGuides}
          courseById={courseById}
          progressMap={progressMap}
        />
      ) : (
        <TopicsRoadmapTab
          roadmaps={catalog.roadmaps}
          courseByCode={courseByCode}
          progressMap={progressMap}
          activeRoadmapId={prefs.activeRoadmapId}
        />
      )}
    </div>
  );
};
