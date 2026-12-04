import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, ExternalLink, Pin } from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import { PageSkeleton } from '../components/PageSkeleton';
import { TrackCourseList } from '../components/TrackCourseList';
import { ROUTES } from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAllLessonStates, useStudyPreferences } from '../hooks/useStudyStore';
import { buildCourseProgressMap, setActiveRoadmap } from '../lib/storage';
import { shortCertLabel } from '../lib/tracks';
import type { CourseSummary } from '../types/academy';

export const RoleDetailPage: React.FC = () => {
  const { roleId = '' } = useParams();
  const { catalog, error } = useCatalog();
  const allStates = useAllLessonStates();
  const prefs = useStudyPreferences();

  const role = useMemo(
    () => (catalog?.roles || []).find((r) => r.id === roleId) || null,
    [catalog, roleId]
  );

  usePageMeta(role ? role.title : 'Chi tiết vai trò', role ? role.descriptionVi : null);

  const progressMap = useMemo(() => buildCourseProgressMap(allStates), [allStates]);

  const courses = useMemo(() => {
    if (!catalog || !role) return [];
    const byId = new Map<string, CourseSummary>(catalog.courses.map((c) => [c.id, c]));
    return role.courses
      .map((ref) => byId.get(ref.courseId))
      .filter((c): c is CourseSummary => Boolean(c));
  }, [catalog, role]);

  if (error) {
    return (
      <ErrorBanner
        message={error}
        backTo={ROUTES.ROADMAPS}
        backLabel="Quay lại Lộ trình & Vai trò"
      />
    );
  }

  if (!catalog) {
    return <PageSkeleton />;
  }

  if (!role) {
    return (
      <ErrorBanner
        message={`Không tìm thấy vai trò "${roleId}".`}
        backTo={ROUTES.ROADMAPS}
        backLabel="Quay lại Lộ trình & Vai trò"
      />
    );
  }

  const totalLessons = courses.reduce((s, c) => s + c.totalLessons, 0);
  const doneLessons = courses.reduce(
    (s, c) => s + (progressMap.get(c.id)?.completedCount ?? 0),
    0
  );
  const doneCourses = courses.filter(
    (c) => c.totalLessons > 0 && (progressMap.get(c.id)?.completedCount ?? 0) >= c.totalLessons
  ).length;
  const pct = totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;

  const pinKey = `role:${role.id}`;
  const isPinned = prefs.activeRoadmapId === pinKey;
  const nextCourse =
    courses.find((c) => (progressMap.get(c.id)?.completedCount ?? 0) < c.totalLessons) ||
    courses[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
        <Link
          to={ROUTES.ROADMAPS}
          className="no-underline hover:underline"
          style={{ color: 'var(--ink-secondary)' }}
        >
          Lộ trình & Vai trò
        </Link>
        <span>/</span>
        <span>{role.title}</span>
      </nav>

      <header className="mt-4 border-b pb-7" style={{ borderColor: 'var(--border)' }}>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>Role Learning Path</span>
          </span>
          <span className="font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
            {courses.length} khóa · {totalLessons} bài giảng
          </span>
        </div>

        <h1 className="font-serif-editorial mt-3 text-3xl font-medium sm:text-4xl">
          {role.title}
        </h1>
        {role.descriptionVi && (
          <p className="mt-2.5 max-w-3xl text-[15.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {role.descriptionVi}
          </p>
        )}

        {role.targetCertifications.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span style={{ color: 'var(--ink-muted)' }}>Chứng chỉ mục tiêu:</span>
            {role.targetCertifications.map((certId) => (
              <Link
                key={certId}
                to={ROUTES.certificationPath(certId)}
                className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-medium no-underline hover:underline"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                <Award className="h-3.5 w-3.5" />
                <span>{shortCertLabel(certId)}</span>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center gap-3 max-w-md">
          <div
            className="h-2 flex-1 overflow-hidden rounded-full"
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
          <span className="font-mono-tabular text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
            {doneCourses}/{courses.length} khóa · {doneLessons}/{totalLessons} bài ({pct}%)
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {nextCourse && (
            <Link
              to={ROUTES.coursePath(nextCourse.id)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2 text-sm font-medium text-white no-underline transition-colors"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <span>
                {doneLessons > 0 ? `Học tiếp: ${nextCourse.titleVi || nextCourse.title}` : `Bắt đầu: ${nextCourse.titleVi || nextCourse.title}`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setActiveRoadmap(isPinned ? null : pinKey)}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium transition-colors"
            style={{
              borderColor: isPinned ? 'var(--accent)' : 'var(--border-strong)',
              backgroundColor: isPinned ? 'var(--accent-soft)' : 'var(--surface)',
              color: isPinned ? 'var(--accent)' : 'var(--ink)',
            }}
          >
            <Pin className="h-4 w-4" />
            <span>{isPinned ? 'Đang ghim vai trò' : 'Ghim vai trò này'}</span>
          </button>

          <a
            href={role.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm no-underline"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-secondary)',
            }}
          >
            <span>Trang gốc</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <TrackCourseList courses={courses} progressMap={progressMap} allStates={allStates} />
    </div>
  );
};
