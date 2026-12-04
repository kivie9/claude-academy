import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Award, ExternalLink, Pin, ShieldCheck } from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import { PageSkeleton } from '../components/PageSkeleton';
import { TrackCourseList } from '../components/TrackCourseList';
import { ROUTES } from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAllLessonStates, useStudyPreferences } from '../hooks/useStudyStore';
import { buildCourseProgressMap, setActiveRoadmap } from '../lib/storage';
import { shortRoleLabel } from '../lib/tracks';
import type { CertificationSpec, CourseSummary } from '../types/academy';

const LEVEL_META: Record<CertificationSpec['level'], { label: string; bg: string; color: string }> = {
  foundations: { label: 'Foundations', bg: 'var(--bg-subtle)', color: 'var(--ink)' },
  professional: { label: 'Professional', bg: 'var(--accent-soft)', color: 'var(--accent)' },
  badge: { label: 'Partner Badge', bg: 'var(--success-soft)', color: 'var(--success)' },
};

export const CertificationDetailPage: React.FC = () => {
  const { certId = '' } = useParams();
  const { catalog, error } = useCatalog();
  const allStates = useAllLessonStates();
  const prefs = useStudyPreferences();

  const cert = useMemo(
    () => (catalog?.certifications || []).find((c) => c.id === certId) || null,
    [catalog, certId]
  );

  usePageMeta(
    cert ? cert.title : 'Chi tiết chứng chỉ',
    cert ? cert.descriptionVi : null
  );

  const progressMap = useMemo(() => buildCourseProgressMap(allStates), [allStates]);

  const courses = useMemo(() => {
    if (!catalog || !cert) return [];
    const byId = new Map<string, CourseSummary>(catalog.courses.map((c) => [c.id, c]));
    return cert.courses
      .map((ref) => byId.get(ref.courseId))
      .filter((c): c is CourseSummary => Boolean(c));
  }, [catalog, cert]);

  if (error) {
    return (
      <ErrorBanner
        message={error}
        backTo={ROUTES.CERTIFICATIONS}
        backLabel="Quay lại danh sách chứng chỉ"
      />
    );
  }

  if (!catalog) {
    return <PageSkeleton />;
  }

  if (!cert) {
    return (
      <ErrorBanner
        message={`Không tìm thấy chứng chỉ "${certId}".`}
        backTo={ROUTES.CERTIFICATIONS}
        backLabel="Quay lại danh sách chứng chỉ"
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
  const publicCount = courses.filter((c) => !c.isPartner).length;
  const lvl = LEVEL_META[cert.level];

  const pinKey = `cert:${cert.id}`;
  const isPinned = prefs.activeRoadmapId === pinKey;

  const nextCourse =
    courses.find((c) => (progressMap.get(c.id)?.completedCount ?? 0) < c.totalLessons) ||
    courses[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
        <Link
          to={ROUTES.CERTIFICATIONS}
          className="no-underline hover:underline"
          style={{ color: 'var(--ink-secondary)' }}
        >
          Chứng chỉ & Huy hiệu
        </Link>
        <span>/</span>
        <span>{shortRoleLabel(cert.role)}</span>
      </nav>

      <header className="mt-4 border-b pb-7" style={{ borderColor: 'var(--border)' }}>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold"
            style={{ backgroundColor: lvl.bg, color: lvl.color }}
          >
            <Award className="h-3.5 w-3.5" />
            <span>{lvl.label}</span>
          </span>
          <Link
            to={ROUTES.rolePath(cert.role)}
            className="rounded border px-2 py-0.5 font-medium no-underline hover:underline"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-secondary)',
            }}
          >
            Vai trò: {shortRoleLabel(cert.role)}
          </Link>
          {publicCount === courses.length && courses.length > 0 ? (
            <span
              className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium"
              style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{publicCount}/{courses.length} khóa song ngữ VI</span>
            </span>
          ) : (
            <span
              className="rounded px-2 py-0.5 font-medium"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-muted)' }}
            >
              Partner Academy (EN)
            </span>
          )}
        </div>

        <h1 className="font-serif-editorial mt-3 text-3xl font-medium sm:text-4xl">
          {cert.title}
        </h1>
        {cert.descriptionVi && (
          <p className="mt-2.5 max-w-3xl text-[15.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {cert.descriptionVi}
          </p>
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
            <span>{isPinned ? 'Đang ghim chứng chỉ' : 'Ghim chứng chỉ này'}</span>
          </button>

          <a
            href={cert.url}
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

          {cert.examUrl && (
            <a
              href={cert.examUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium no-underline"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--accent)',
              }}
            >
              <span>Thông tin kỳ thi</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </header>

      <TrackCourseList courses={courses} progressMap={progressMap} allStates={allStates} />
    </div>
  );
};
