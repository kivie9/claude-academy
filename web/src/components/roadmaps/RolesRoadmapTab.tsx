import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, ExternalLink } from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import { shortCertLabel, shortRoleLabel } from '../../lib/tracks';
import type {
  CourseProgressCounts,
  CourseSummary,
  RoleGuideSpec,
  RoleSpec,
} from '../../types/academy';

interface RolesRoadmapTabProps {
  roles: RoleSpec[];
  roleGuides: RoleGuideSpec[];
  courseById: Map<string, CourseSummary>;
  progressMap: Map<string, CourseProgressCounts>;
}

export const RolesRoadmapTab: React.FC<RolesRoadmapTabProps> = ({
  roles,
  roleGuides,
  courseById,
  progressMap,
}) => {
  return (
    <div className="mt-7 space-y-8">
      <div className="grid gap-4 md:grid-cols-2">
        {roles.map((role) => {
          const courses = role.courses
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

          return (
            <Link
              key={role.id}
              to={ROUTES.rolePath(role.id)}
              className="card-interactive group flex flex-col justify-between p-6 no-underline"
              style={{ color: 'var(--ink)' }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>Role Path</span>
                  </span>
                  <span className="font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
                    {courses.length} khóa · {totalLessons} bài
                  </span>
                </div>

                <h2 className="font-serif-editorial mt-3 text-xl font-medium leading-snug group-hover:underline decoration-1 underline-offset-4">
                  {role.title}
                </h2>
                {role.descriptionVi && (
                  <p
                    className="mt-1.5 line-clamp-2 text-sm leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {role.descriptionVi}
                  </p>
                )}

                {role.targetCertifications.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span style={{ color: 'var(--ink-muted)' }}>Chứng chỉ đích:</span>
                    {role.targetCertifications.map((certId) => (
                      <span
                        key={certId}
                        className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        <Award className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                        <span>{shortCertLabel(certId)}</span>
                      </span>
                    ))}
                  </div>
                )}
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
                  <Link
                    to={ROUTES.rolePath(g.recommendedRole)}
                    className="inline-flex items-center gap-1 text-xs font-semibold no-underline hover:underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span>Mở lộ trình {shortRoleLabel(g.recommendedRole)}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
