import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { fetchCatalog, prefetchCourse } from '../lib/data';
import { usePageMeta } from '../lib/usePageMeta';
import { getAllLessonStates, getCourseProgressCounts, subscribeStore } from '../lib/storage';
import type { CatalogData, CourseSummary, LessonUserState } from '../types/academy';

export const RoadmapsPage: React.FC = () => {
  const [catalog, setCatalog] = useState<CatalogData | null>(null);
  const [allStates, setAllStates] = useState<Record<string, LessonUserState>>(getAllLessonStates);

  usePageMeta('Lộ trình học', 'Lộ trình học 5 nhánh: người dùng hằng ngày, lập trình viên Claude Code, kỹ sư AI, quản trị Enterprise và AI Fluency theo lĩnh vực.');

  useEffect(() => {
    fetchCatalog().then(setCatalog);
    return subscribeStore(() => setAllStates(getAllLessonStates()));
  }, []);

  if (!catalog) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="h-64 animate-pulse rounded-xl" style={{ backgroundColor: 'var(--bg-subtle)' }} />
      </div>
    );
  }

  const courseByCode = new Map<string, CourseSummary>();
  for (const c of catalog.courses) {
    courseByCode.set(c.code, c);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <p className="text-xs font-medium uppercase tracking-[0.12em]" style={{ color: 'var(--accent)' }}>
          Định hướng học tập · 5 Nhánh chuyên môn
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-medium sm:text-4xl">
          Lộ trình học từ Cơ bản đến Chuyên sâu
        </h1>
        <p className="mt-2 max-w-2xl text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
          Thay vì học dàn trải 29 khóa, chọn đúng nhánh phù hợp với vai trò của bạn và đi theo thứ tự
          đánh số từ trên xuống dưới.
        </p>
      </header>

      <div className="mt-8 space-y-8">
        {catalog.roadmaps.map((rm) => {
          const courses = rm.courseCodes
            .map((code) => courseByCode.get(code))
            .filter((c): c is CourseSummary => Boolean(c));

          const rmTotalLessons = courses.reduce((s, c) => s + c.totalLessons, 0);
          const rmDoneLessons = courses.reduce(
            (s, c) => s + getCourseProgressCounts(c.id, allStates).completedCount,
            0
          );

          return (
            <section
              key={rm.id}
              className="rounded-xl border p-6"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-serif-editorial text-2xl font-medium">{rm.title}</h2>
                  <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {rm.subtitle}
                  </p>
                </div>
                <span
                  className="font-mono-tabular shrink-0 self-start rounded-md border px-3 py-1 text-xs font-medium"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                >
                  {rmDoneLessons} / {rmTotalLessons} bài
                </span>
              </div>

              <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                {courses.map((c, idx) => {
                  const { completedCount } = getCourseProgressCounts(c.id, allStates);
                  const done = completedCount >= c.totalLessons && c.totalLessons > 0;
                  return (
                    <li key={c.id}>
                      <Link
                        to={`/course/${c.id}`}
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
                                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                              >
                                MỚI
                              </span>
                            )}
                          </div>
                          <div className="mt-1 font-medium text-[15px] group-hover:underline">
                            {c.title}
                          </div>
                          <div className="mt-0.5 text-xs font-mono-tabular" style={{ color: 'var(--ink-muted)' }}>
                            {completedCount}/{c.totalLessons} bài hoàn thành
                          </div>
                        </div>
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: 'var(--success)' }} />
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
