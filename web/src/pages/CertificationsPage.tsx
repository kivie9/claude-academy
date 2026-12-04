import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, ExternalLink, Pin, ShieldCheck } from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import { PageSkeleton } from '../components/PageSkeleton';
import { ROUTES } from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAllLessonStates, useStudyPreferences } from '../hooks/useStudyStore';
import { prefetchCourse } from '../lib/data';
import { buildCourseProgressMap, setActiveRoadmap } from '../lib/storage';
import { shortRoleLabel } from '../lib/tracks';
import type { CertificationSpec, CourseSummary } from '../types/academy';

type CertFilter = 'all' | 'claude-associate' | 'claude-developer' | 'claude-architect' | 'badge';

const LEVEL_META: Record<CertificationSpec['level'], { label: string; bg: string; color: string }> = {
  foundations: {
    label: 'Foundations',
    bg: 'var(--bg-subtle)',
    color: 'var(--ink)',
  },
  professional: {
    label: 'Professional',
    bg: 'var(--accent-soft)',
    color: 'var(--accent)',
  },
  badge: {
    label: 'Partner Badge',
    bg: 'var(--success-soft)',
    color: 'var(--success)',
  },
};

export const CertificationsPage: React.FC = () => {
  const { catalog, error } = useCatalog();
  const allStates = useAllLessonStates();
  const prefs = useStudyPreferences();
  const { hash } = useLocation();
  const [filter, setFilter] = useState<CertFilter>('all');

  usePageMeta(
    'Chứng chỉ & Huy hiệu',
    'Lộ trình ôn thi 5 Chứng chỉ chính thức (Associate, Developer, Architect) và Huy hiệu Claude Code Partner Badge từ Anthropic.'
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
  }, [hash, catalog]);

  const progressMap = useMemo(() => buildCourseProgressMap(allStates), [allStates]);

  const courseById = useMemo(() => {
    const map = new Map<string, CourseSummary>();
    if (catalog) {
      for (const c of catalog.courses) map.set(c.id, c);
    }
    return map;
  }, [catalog]);

  const filteredCerts = useMemo(() => {
    if (!catalog) return [];
    return (catalog.certifications || []).filter((cert) => {
      if (filter === 'all') return true;
      if (filter === 'badge') return cert.level === 'badge';
      return cert.role === filter && cert.level !== 'badge';
    });
  }, [catalog, filter]);

  if (error) {
    return <ErrorBanner message={`Lỗi tải danh sách chứng chỉ: ${error}`} />;
  }

  if (!catalog) {
    return <PageSkeleton />;
  }

  const certs = catalog.certifications || [];
  const filterOptions: { id: CertFilter; label: string }[] = [
    { id: 'all', label: `Tất cả (${certs.length})` },
    { id: 'claude-associate', label: 'Associate' },
    { id: 'claude-developer', label: 'Developer' },
    { id: 'claude-architect', label: 'Architect' },
    { id: 'badge', label: 'Partner Badge' },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <p
          className="text-xs font-medium uppercase tracking-[0.12em]"
          style={{ color: 'var(--accent)' }}
        >
          Chứng chỉ chính thức · Anthropic Partner Academy
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-medium sm:text-4xl">
          Lộ trình Ôn thi Chứng chỉ & Huy hiệu
        </h1>
        <p className="mt-2 max-w-3xl text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
          Hệ thống chứng chỉ được tổ chức theo 3 vai trò (<strong>Associate · Developer · Architect</strong>) và 2 cấp độ (<strong>Foundations → Professional</strong>) cùng huy hiệu <strong>Claude Code Partner Badge</strong>. Các khóa dùng chung tự động đồng bộ tiến độ giữa mọi chứng chỉ.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {filterOptions.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  className="min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <Link
            to={`${ROUTES.ROADMAPS}?tab=roles`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold no-underline hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            <span>Xem lộ trình theo Vai trò (Roles)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      <div className="mt-8 space-y-8">
        {filteredCerts.map((cert) => {
          const courses = cert.courses
            .map((ref) => courseById.get(ref.courseId))
            .filter((c): c is CourseSummary => Boolean(c));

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

          const pinKey = `cert:${cert.id}`;
          const isPinned = prefs.activeRoadmapId === pinKey;
          const lvl = LEVEL_META[cert.level];

          return (
            <section
              key={cert.id}
              id={cert.id}
              data-section-anchor
              className="rounded-xl border p-6 transition-colors"
              style={{
                borderColor: isPinned ? 'var(--accent)' : 'var(--border)',
                backgroundColor: 'var(--surface)',
              }}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold"
                      style={{ backgroundColor: lvl.bg, color: lvl.color }}
                    >
                      <Award className="h-3.5 w-3.5" />
                      <span>{lvl.label}</span>
                    </span>
                    <span
                      className="rounded border px-2 py-0.5 font-medium"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--bg)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      Role: {shortRoleLabel(cert.role)}
                    </span>
                    {publicCount === courses.length && courses.length > 0 ? (
                      <span
                        className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium"
                        style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <span>{publicCount}/{courses.length} khóa có song ngữ VI</span>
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

                  <h2 className="font-serif-editorial mt-2.5 text-2xl font-medium">
                    {cert.title}
                  </h2>
                  {cert.descriptionVi && (
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {cert.descriptionVi}
                    </p>
                  )}

                  <div className="mt-3.5 flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-3 min-w-[220px] flex-1 max-w-sm">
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
                        {doneCourses}/{courses.length} khóa · {doneLessons}/{totalLessons} bài ({pct}%)
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 no-underline hover:underline"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        <span>Lộ trình gốc</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      {cert.examUrl && (
                        <a
                          href={cert.examUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium no-underline hover:underline"
                          style={{ color: 'var(--accent)' }}
                        >
                          <span>Thông tin kỳ thi</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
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
                  <span>{isPinned ? 'Đang ghim' : 'Ghim chứng chỉ này'}</span>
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
      </div>
    </div>
  );
};
