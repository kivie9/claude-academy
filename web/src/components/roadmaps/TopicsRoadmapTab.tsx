import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Pin } from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import { prefetchCourse } from '../../lib/data';
import { setActiveRoadmap } from '../../lib/storage';
import type { CourseProgressCounts, CourseSummary, RoadmapSpec } from '../../types/academy';

interface TopicsRoadmapTabProps {
  roadmaps: RoadmapSpec[];
  courseByCode: Map<string, CourseSummary>;
  progressMap: Map<string, CourseProgressCounts>;
  activeRoadmapId?: string | null;
}

export const TopicsRoadmapTab: React.FC<TopicsRoadmapTabProps> = ({
  roadmaps,
  courseByCode,
  progressMap,
  activeRoadmapId,
}) => {
  return (
    <div className="mt-8 space-y-8">
      {roadmaps.map((rm) => {
        const courses = rm.courseCodes
          .map((code) => courseByCode.get(code))
          .filter((c): c is CourseSummary => Boolean(c));

        const rmTotalLessons = courses.reduce((s, c) => s + c.totalLessons, 0);
        const rmDoneLessons = courses.reduce(
          (s, c) => s + (progressMap.get(c.id)?.completedCount ?? 0),
          0
        );
        const rmPct = rmTotalLessons > 0 ? Math.round((rmDoneLessons / rmTotalLessons) * 100) : 0;
        const isPinned = activeRoadmapId === rm.id;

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
  );
};
