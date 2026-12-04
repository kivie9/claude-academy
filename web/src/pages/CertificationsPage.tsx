import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, ShieldCheck } from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import { PageSkeleton } from '../components/PageSkeleton';
import { ROUTES } from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAllLessonStates } from '../hooks/useStudyStore';
import { buildCourseProgressMap } from '../lib/storage';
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
  const [filter, setFilter] = useState<CertFilter>('all');

  usePageMeta(
    'Chứng chỉ & Huy hiệu',
    'Lộ trình ôn thi 5 Chứng chỉ chính thức (Associate, Developer, Architect) và Huy hiệu Claude Code Partner Badge từ Anthropic.'
  );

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
          Chọn chứng chỉ bạn muốn ôn thi để xem trọn bộ các khóa học, đề cương từng chương và bài giảng chi tiết. Các khóa dùng chung tự động đồng bộ tiến độ giữa mọi chứng chỉ.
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

      <div className="mt-7 grid gap-4 md:grid-cols-2">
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
          const lvl = LEVEL_META[cert.level];

          return (
            <Link
              key={cert.id}
              to={ROUTES.certificationPath(cert.id)}
              className="card-interactive group flex flex-col justify-between p-6 no-underline"
              style={{ color: 'var(--ink)' }}
            >
              <div>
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
                    {shortRoleLabel(cert.role)}
                  </span>
                  {publicCount === courses.length && courses.length > 0 ? (
                    <span
                      className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium"
                      style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
                    >
                      <ShieldCheck className="h-3 w-3" />
                      <span>Song ngữ VI</span>
                    </span>
                  ) : (
                    <span
                      className="rounded px-2 py-0.5 font-medium"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-muted)' }}
                    >
                      Partner · EN
                    </span>
                  )}
                </div>

                <h2 className="font-serif-editorial mt-3 text-xl font-medium leading-snug group-hover:underline decoration-1 underline-offset-4">
                  {cert.title}
                </h2>
                {cert.descriptionVi && (
                  <p
                    className="mt-1.5 line-clamp-2 text-sm leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {cert.descriptionVi}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {courses.slice(0, 3).map((c) => (
                    <span
                      key={c.id}
                      className="rounded px-2 py-0.5 text-[11px] font-medium"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {c.code} · {c.titleVi || c.title}
                    </span>
                  ))}
                  {courses.length > 3 && (
                    <span
                      className="rounded px-2 py-0.5 text-[11px]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      +{courses.length - 3} khóa khác
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <div className="flex items-center gap-3">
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
                    {doneCourses}/{courses.length} khóa · {doneLessons}/{totalLessons} bài
                  </span>
                </div>

                <div
                  className="mt-3 flex items-center justify-between text-xs font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>Mở chi tiết & danh sách chương</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
