import React, { useEffect, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, CheckCircle2, Compass, ExternalLink, Pin } from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import { PageSkeleton } from '../components/PageSkeleton';
import { ROUTES } from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAllLessonStates, useStudyPreferences } from '../hooks/useStudyStore';
import { prefetchCourse } from '../lib/data';
import { buildCourseProgressMap, setActiveRoadmap } from '../lib/storage';
import { shortCertLabel, shortRoleLabel } from '../lib/tracks';
import type { CourseSummary } from '../types/academy';

type RoadmapTab = 'roles' | 'topics';

export const RoadmapsPage: React.FC = () => {
  const { catalog, error } = useCatalog();
  const allStates = useAllLessonStates();
  const prefs = useStudyPreferences();
  const [searchParams, setSearchParams] = useSearchParams();
  const { hash } = useLocation();

  const activeTab: RoadmapTab = searchParams.get('tab') === 'topics' ? 'topics' : 'roles';

  usePageMeta(
    'Lộ trình theo Vai trò & Chủ đề',
    'Chọn lộ trình học theo 5 Vai trò chuẩn Anthropic Partner (Associate, Developer, Architect, FDE, Sales) hoặc 5 nhánh chủ đề từ cơ bản đến nâng cao.'
  );

  useEffect(() => {
    if (!hash || !catalog) return;
    const id = hash.replace(/^#/, '');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [hash, catalog, activeTab]);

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
          Thay vì học dàn trải {catalog.totalCourses} khóa, chọn đúng lộ trình theo <strong>Vai trò công việc</strong> hoặc theo <strong>Nhánh chuyên môn</strong>, ghim làm lộ trình chính để hệ thống tự gợi ý bước học tiếp theo.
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
        <div className="mt-8 space-y-8">
          {roles.map((role) => {
            const courses = role.courses
              .map((ref) => courseById.get(ref.courseId))
              .filter((c): c is CourseSummary => Boolean(c));

            const totalLessons = courses.reduce((s, c) => s + c.totalLessons, 0);
            const doneLessons = courses.reduce(
              (s, c) => s + (progressMap.get(c.id)?.completedCount ?? 0),
              0
            );
            const pct = totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;
            const pinKey = `role:${role.id}`;
            const isPinned = prefs.activeRoadmapId === pinKey;

            return (
              <section
                key={role.id}
                id={role.id}
                data-section-anchor
                className="rounded-xl border p-6 transition-colors"
                style={{
                  borderColor: isPinned ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-serif-editorial text-2xl font-medium">{role.title}</h2>
                      <a
                        href={role.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs no-underline hover:underline"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        <span>Trang gốc</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    {role.descriptionVi && (
                      <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {role.descriptionVi}
                      </p>
                    )}

                    {role.targetCertifications.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
                        <span style={{ color: 'var(--ink-muted)' }}>Chứng chỉ mục tiêu:</span>
                        {role.targetCertifications.map((certId) => (
                          <Link
                            key={certId}
                            to={`${ROUTES.CERTIFICATIONS}#${certId}`}
                            className="inline-flex items-center gap-1 rounded border px-2 py-0.5 font-medium no-underline hover:underline"
                            style={{
                              borderColor: 'var(--border)',
                              backgroundColor: 'var(--accent-soft)',
                              color: 'var(--accent)',
                            }}
                          >
                            <Award className="h-3 w-3" />
                            <span>{shortCertLabel(certId)}</span>
                          </Link>
                        ))}
                      </div>
                    )}

                    <div className="mt-3 flex items-center gap-3 max-w-sm">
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
                      <span className="font-mono-tabular text-xs" style={{ color: 'var(--ink-muted)' }}>
                        {doneLessons}/{totalLessons} bài ({pct}%)
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveRoadmap(isPinned ? null : pinKey)}
                    className="inline-flex min-h-[36px] shrink-0 self-start items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
                    style={{
                      borderColor: isPinned ? 'var(--accent)' : 'var(--border-strong)',
                      backgroundColor: isPinned ? 'var(--accent-soft)' : 'var(--bg)',
                      color: isPinned ? 'var(--accent)' : 'var(--ink)',
                    }}
                  >
                    <Pin className="h-3.5 w-3.5" />
                    <span>{isPinned ? 'Đang ghim' : 'Ghim vai trò này'}</span>
                  </button>
                </div>

                <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                  {courses.map((c, idx) => {
                    const completedCount = progressMap.get(c.id)?.completedCount ?? 0;
                    const done = completedCount >= c.totalLessons && c.totalLessons > 0;
                    return (
                      <li key={c.id}>
                        <Link
                          to={ROUTES.coursePath(c.id)}
                          onMouseEnter={() => prefetchCourse(c.id)}
                          className="group flex items-center justify-between gap-3 rounded-lg border p-4 no-underline transition-colors"
                          style={{
                            borderColor: done ? 'var(--success)' : 'var(--border)',
                            backgroundColor: 'var(--bg)',
                            color: 'var(--ink)',
                          }}
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span
                                className="font-mono-tabular font-semibold"
                                style={{ color: 'var(--accent)' }}
                              >
                                Bước {idx + 1}
                              </span>
                              <span style={{ color: 'var(--ink-muted)' }}>· Khóa {c.code}</span>
                              <span
                                className="rounded px-1.5 py-0.5 text-[10px] font-medium"
                                style={{
                                  backgroundColor: c.isPartner ? 'var(--bg-subtle)' : 'var(--success-soft)',
                                  color: c.isPartner ? 'var(--ink-secondary)' : 'var(--success)',
                                }}
                              >
                                {c.isPartner ? 'Partner · EN' : 'Public · VI'}
                              </span>
                            </div>
                            <div className="mt-1 font-medium text-[15px] group-hover:underline">
                              {c.titleVi || c.title}
                            </div>
                            <div
                              className="mt-0.5 text-xs font-mono-tabular"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {completedCount}/{c.totalLessons} bài hoàn thành
                            </div>
                          </div>
                          {done ? (
                            <CheckCircle2
                              className="h-5 w-5 shrink-0"
                              style={{ color: 'var(--success)' }}
                            />
                          ) : (
                            <ArrowRight
                              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                              style={{ color: 'var(--ink-muted)' }}
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })}

          {roleGuides.length > 0 && (
            <section className="pt-2">
              <h2 className="font-serif-editorial text-xl font-medium">
                Hướng dẫn theo Vai trò Chuyên biệt (Role Guides)
              </h2>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                Gợi ý điểm khởi đầu nếu công việc của bạn thuộc các nhóm tư vấn, chuyển đổi hoặc pre-sales.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {roleGuides.map((g) => (
                  <div
                    key={g.id}
                    className="rounded-xl border p-4 flex flex-col justify-between gap-3"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-medium text-[15px]">{g.title}</h3>
                        <a
                          href={g.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs no-underline hover:underline"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          <span>Gốc</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {g.descriptionVi}
                      </p>
                    </div>
                    <div>
                      <a
                        href={`#${g.recommendedRole}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold no-underline hover:underline"
                        style={{ color: 'var(--accent)' }}
                      >
                        <span>Bắt đầu từ lộ trình {shortRoleLabel(g.recommendedRole)}</span>
                        <ArrowRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {catalog.roadmaps.map((rm) => {
            const courses = rm.courseCodes
              .map((code) => courseByCode.get(code))
              .filter((c): c is CourseSummary => Boolean(c));

            const rmTotalLessons = courses.reduce((s, c) => s + c.totalLessons, 0);
            const rmDoneLessons = courses.reduce(
              (s, c) => s + (progressMap.get(c.id)?.completedCount ?? 0),
              0
            );
            const rmPct = rmTotalLessons > 0 ? Math.round((rmDoneLessons / rmTotalLessons) * 100) : 0;
            const isPinned = prefs.activeRoadmapId === rm.id;

            return (
              <section
                key={rm.id}
                className="rounded-xl border p-6 transition-colors"
                style={{
                  borderColor: isPinned ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <h2 className="font-serif-editorial text-2xl font-medium">{rm.title}</h2>
                    <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                      {rm.subtitle}
                    </p>
                    <div className="mt-3 flex items-center gap-3 max-w-sm">
                      <div
                        className="h-1.5 flex-1 overflow-hidden rounded-full"
                        style={{ backgroundColor: 'var(--bg-subtle)' }}
                      >
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${rmPct}%`,
                            backgroundColor: rmPct === 100 ? 'var(--success)' : 'var(--accent)',
                          }}
                        />
                      </div>
                      <span className="font-mono-tabular text-xs" style={{ color: 'var(--ink-muted)' }}>
                        {rmDoneLessons}/{rmTotalLessons} bài ({rmPct}%)
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveRoadmap(isPinned ? null : rm.id)}
                    className="inline-flex min-h-[36px] shrink-0 self-start items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
                    style={{
                      borderColor: isPinned ? 'var(--accent)' : 'var(--border-strong)',
                      backgroundColor: isPinned ? 'var(--accent-soft)' : 'var(--bg)',
                      color: isPinned ? 'var(--accent)' : 'var(--ink)',
                    }}
                  >
                    <Pin className="h-3.5 w-3.5" />
                    <span>{isPinned ? 'Đang ghim' : 'Ghim lộ trình này'}</span>
                  </button>
                </div>

                <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                  {courses.map((c, idx) => {
                    const completedCount = progressMap.get(c.id)?.completedCount ?? 0;
                    const done = completedCount >= c.totalLessons && c.totalLessons > 0;
                    return (
                      <li key={c.id}>
                        <Link
                          to={ROUTES.coursePath(c.id)}
                          onMouseEnter={() => prefetchCourse(c.id)}
                          className="group flex items-center justify-between gap-3 rounded-lg border p-4 no-underline transition-colors"
                          style={{
                            borderColor: done ? 'var(--success)' : 'var(--border)',
                            backgroundColor: 'var(--bg)',
                            color: 'var(--ink)',
                          }}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-xs">
                              <span
                                className="font-mono-tabular font-semibold"
                                style={{ color: 'var(--accent)' }}
                              >
                                Bước {idx + 1}
                              </span>
                              <span style={{ color: 'var(--ink-muted)' }}>· Khóa {c.code}</span>
                              {c.isNewOnAcademy && (
                                <span
                                  className="rounded px-1.5 py-0.5 text-[10px] font-semibold"
                                  style={{
                                    backgroundColor: 'var(--accent-soft)',
                                    color: 'var(--accent)',
                                  }}
                                >
                                  MỚI
                                </span>
                              )}
                            </div>
                            <div className="mt-1 font-medium text-[15px] group-hover:underline">
                              {c.title}
                            </div>
                            <div
                              className="mt-0.5 text-xs font-mono-tabular"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {completedCount}/{c.totalLessons} bài hoàn thành
                            </div>
                          </div>
                          {done ? (
                            <CheckCircle2
                              className="h-5 w-5 shrink-0"
                              style={{ color: 'var(--success)' }}
                            />
                          ) : (
                            <ArrowRight
                              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                              style={{ color: 'var(--ink-muted)' }}
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
