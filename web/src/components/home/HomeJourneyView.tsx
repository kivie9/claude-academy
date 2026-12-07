import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, ShieldCheck } from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import type { JourneySection, SourceScope } from '../../lib/courseSections';
import type {
  CertificationSpec,
  CourseProgressCounts,
  CourseSummary,
} from '../../types/academy';
import { CourseCard } from '../CourseCard';

interface HomeJourneyViewProps {
  journeySections: JourneySection[];
  certs: CertificationSpec[];
  courseById: Map<string, CourseSummary>;
  progressMap: Map<string, CourseProgressCounts>;
  expandedCourses: Set<string>;
  partnerCount: number;
  onToggleChapters: (courseId: string) => void;
  onScopeChange: (scope: SourceScope) => void;
}

export const HomeJourneyView: React.FC<HomeJourneyViewProps> = ({
  journeySections,
  certs,
  courseById,
  progressMap,
  expandedCourses,
  partnerCount,
  onToggleChapters,
  onScopeChange,
}) => {
  return (
    <div className="space-y-12 sm:space-y-16 pt-4">
      {journeySections.map((sec) => {
        const secTotalLessons = sec.courses.reduce((sum, c) => sum + c.totalLessons, 0);
        const secDoneLessons = sec.courses.reduce(
          (sum, c) => sum + (progressMap.get(c.id)?.completedCount ?? 0),
          0
        );

        return (
          <section key={sec.id} id={`journey-${sec.id}`} className="scroll-mt-20">
            <div
              className="mb-4 flex flex-col gap-1.5 border-b pb-2.5 sm:flex-row sm:items-end sm:justify-between"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    {sec.stepLabel}
                  </span>
                  <span className="font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
                    {sec.totalBadgeCount ?? sec.courses.length} khóa
                  </span>
                  {sec.courses.length > 0 && !sec.showCertTracks && secDoneLessons > 0 && (
                    <span className="font-mono-tabular" style={{ color: 'var(--success)' }}>
                      · {secDoneLessons}/{secTotalLessons} bài đã học
                    </span>
                  )}
                </div>
                <h2 className="font-serif-editorial mt-1.5 text-xl font-medium sm:text-2xl">
                  {sec.title}
                </h2>
                <p className="mt-0.5 text-[13.5px]" style={{ color: 'var(--ink-secondary)' }}>
                  {sec.subtitle}
                </p>
              </div>

              {sec.ctaLink && (
                <Link
                  to={sec.ctaLink.to}
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold no-underline hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>{sec.ctaLink.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            {sec.showCertTracks ? (
              <div className="space-y-6">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {certs.map((cert) => {
                    const certCourses = cert.courses
                      .map((ref) => courseById.get(ref.courseId))
                      .filter((c): c is CourseSummary => Boolean(c));
                    const certTotalLessons = certCourses.reduce((s, c) => s + c.totalLessons, 0);
                    const certDoneLessons = certCourses.reduce(
                      (s, c) => s + (progressMap.get(c.id)?.completedCount ?? 0),
                      0
                    );
                    const certPct =
                      certTotalLessons > 0
                        ? Math.round((certDoneLessons / certTotalLessons) * 100)
                        : 0;
                    const levelLabel =
                      cert.level === 'badge'
                        ? 'Partner Badge'
                        : cert.level === 'professional'
                          ? 'Professional'
                          : 'Foundations';

                    return (
                      <Link
                        key={cert.id}
                        to={ROUTES.certificationPath(cert.id)}
                        className="card-interactive group flex flex-col justify-between p-3.5 no-underline"
                        style={{ color: 'var(--ink)' }}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span
                              className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10.5px] font-semibold"
                              style={{
                                backgroundColor:
                                  cert.level === 'badge'
                                    ? 'var(--success-soft)'
                                    : cert.level === 'professional'
                                      ? 'var(--accent-soft)'
                                      : 'var(--bg-subtle)',
                                color:
                                  cert.level === 'badge'
                                    ? 'var(--success)'
                                    : cert.level === 'professional'
                                      ? 'var(--accent)'
                                      : 'var(--ink-secondary)',
                              }}
                            >
                              {cert.level === 'badge' ? (
                                <Award className="h-3 w-3" />
                              ) : (
                                <ShieldCheck className="h-3 w-3" />
                              )}
                              <span>{levelLabel}</span>
                            </span>
                            <span
                              className="font-mono-tabular text-[11px]"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {cert.courseCount} khóa · {certTotalLessons} bài
                            </span>
                          </div>
                          <h3 className="font-serif-editorial mt-2 text-[16px] font-medium leading-snug group-hover:underline decoration-1 underline-offset-4">
                            {cert.titleVi || cert.title}
                          </h3>
                        </div>

                        {certDoneLessons > 0 ? (
                          <div className="mt-3 flex items-center gap-2">
                            <div
                              className="h-1.5 flex-1 overflow-hidden rounded-full"
                              style={{ backgroundColor: 'var(--bg-subtle)' }}
                            >
                              <div
                                className="h-full rounded-full transition-all"
                                style={{
                                  width: `${certPct}%`,
                                  backgroundColor:
                                    certPct === 100 ? 'var(--success)' : 'var(--accent)',
                                }}
                              />
                            </div>
                            <span
                              className="font-mono-tabular text-[10.5px]"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {certDoneLessons}/{certTotalLessons}
                            </span>
                          </div>
                        ) : (
                          <div
                            className="mt-3 flex items-center justify-between text-xs font-medium"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            <span className="group-hover:text-[var(--accent)] transition-colors">
                              Mở lộ trình
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                          </div>
                        )}
                      </Link>
                    );
                  })}
                </div>

                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <h3
                      className="text-xs font-semibold uppercase tracking-[0.08em]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Triển khai Doanh nghiệp, Bảo mật & Model mới
                    </h3>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {sec.courses.map((course) => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        counts={progressMap.get(course.id)}
                        isExpanded={expandedCourses.has(course.id)}
                        onToggleChapters={onToggleChapters}
                        variant="compact"
                      />
                    ))}
                  </div>
                </div>

                {sec.showPartnerBrowseCta && (
                  <div className="flex justify-center pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onScopeChange('partner');
                        document
                          .getElementById('catalog-controls')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent)]"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--surface)',
                        color: 'var(--ink)',
                      }}
                    >
                      <span>Xem trọn bộ {partnerCount} khóa Partner Academy</span>
                      <ArrowRight className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div
                className={
                  sec.variant === 'featured'
                    ? 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
                    : 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                }
              >
                {sec.courses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    counts={progressMap.get(course.id)}
                    isExpanded={expandedCourses.has(course.id)}
                    onToggleChapters={onToggleChapters}
                    variant={sec.variant}
                  />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
};
