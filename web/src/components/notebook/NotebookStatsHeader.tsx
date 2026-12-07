import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Clock, Compass, Flame, Pin } from 'lucide-react';
import { ROUTES, STUDY_DEFAULTS } from '../../constants/academy';
import { setWeeklyLessonGoal } from '../../lib/storage';
import type { PinnedTrackSummary } from '../../lib/tracks';
import type { StudyDailyLog } from '../../types/academy';
import { CustomSelect } from '../CustomSelect';
import { StudyHeatmap } from '../StudyHeatmap';

interface NotebookStatsHeaderProps {
  completedCount: number;
  totalLessons: number;
  inProgressCount: number;
  reviewCount: number;
  streakStats: {
    currentStreak: number;
    longestStreak: number;
    studiedToday: boolean;
    thisWeekLessons: number;
    thisWeekMinutes: number;
    totalMinutes: number;
  };
  weeklyGoal: number;
  dailyLogs: Record<string, StudyDailyLog>;
  pinnedRoadmap: PinnedTrackSummary | null;
}

export const NotebookStatsHeader: React.FC<NotebookStatsHeaderProps> = React.memo(
  ({
    completedCount,
    totalLessons,
    inProgressCount,
    reviewCount,
    streakStats,
    weeklyGoal,
    dailyLogs,
    pinnedRoadmap,
  }) => {
    const weekPct = Math.min(100, Math.round((streakStats.thisWeekLessons / weeklyGoal) * 100));

    return (
      <>
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="card-elevated p-4">
            <div
              className="flex items-center justify-between text-xs"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span>Hoàn thành</span>
              <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--success)' }} />
            </div>
            <div className="font-mono-tabular mt-1.5 text-2xl font-semibold">
              {completedCount}
              <span className="text-xs font-normal" style={{ color: 'var(--ink-muted)' }}>
                /{totalLessons}
              </span>
            </div>
            <div className="mt-1 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
              {Math.round((completedCount / Math.max(totalLessons, 1)) * 100)}% toàn chương trình
            </div>
          </div>

          <div className="card-elevated p-4">
            <div
              className="flex items-center justify-between text-xs"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span>Đang đọc dở</span>
              <Clock className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            </div>
            <div className="font-mono-tabular mt-1.5 text-2xl font-semibold">
              {inProgressCount}
            </div>
            <div className="mt-1 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
              Lưu sẵn vị trí cuộn trang
            </div>
          </div>

          <div className="card-elevated p-4">
            <div
              className="flex items-center justify-between text-xs"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span>Cần ôn lại</span>
              <Bookmark className="h-4 w-4" style={{ color: 'var(--callout-border)' }} />
            </div>
            <div className="font-mono-tabular mt-1.5 text-2xl font-semibold">
              {reviewCount}
            </div>
            <div className="mt-1 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
              Bài đánh dấu ôn tập
            </div>
          </div>

          <div className="card-elevated p-4">
            <div
              className="flex items-center justify-between text-xs"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span>Chuỗi ngày học</span>
              <Flame className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            </div>
            <div className="font-mono-tabular mt-1.5 text-2xl font-semibold">
              {streakStats.currentStreak}{' '}
              <span className="text-xs font-normal" style={{ color: 'var(--ink-muted)' }}>
                ngày
              </span>
            </div>
            <div className="mt-1 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
              Kỷ lục: {streakStats.longestStreak} ngày · {streakStats.totalMinutes} phút
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="card-elevated p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif-editorial text-lg font-medium">Mục tiêu tuần này</h2>
                <CustomSelect
                  ariaLabel="Chọn mục tiêu số bài mỗi tuần"
                  value={String(weeklyGoal)}
                  onChange={(v) => setWeeklyLessonGoal(Number(v))}
                  align="right"
                  minMenuWidth={130}
                  triggerClassName="font-mono-tabular"
                  options={STUDY_DEFAULTS.WEEKLY_GOAL_OPTIONS.map((n) => ({
                    value: String(n),
                    label: `${n} bài/tuần`,
                  }))}
                />
              </div>
              <div className="font-mono-tabular mt-4 text-3xl font-semibold">
                {streakStats.thisWeekLessons}
                <span className="text-sm font-normal" style={{ color: 'var(--ink-muted)' }}>
                  {' '}
                  / {weeklyGoal} bài
                </span>
              </div>
              <div
                className="mt-3 h-2 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: 'var(--bg-subtle)' }}
              >
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${weekPct}%`,
                    backgroundColor: weekPct >= 100 ? 'var(--success)' : 'var(--accent)',
                  }}
                />
              </div>
            </div>
            <p className="mt-3 text-xs" style={{ color: 'var(--ink-secondary)' }}>
              Tuần này bạn đã học {streakStats.thisWeekMinutes} phút.{' '}
              {streakStats.studiedToday
                ? 'Hôm nay bạn đã có hoạt động học tập!'
                : 'Hôm nay hãy học thêm 1 bài để giữ streak nhé.'}
            </p>
          </div>

          <div className="card-elevated p-5 lg:col-span-2">
            <StudyHeatmap dailyLogs={dailyLogs} weeks={STUDY_DEFAULTS.HEATMAP_WEEKS} />
          </div>
        </section>

        <section className="card-elevated p-5">
          {pinnedRoadmap ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 space-y-1.5 flex-1">
                <div
                  className="flex items-center gap-2 text-xs font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  <Pin className="h-3.5 w-3.5" />
                  <span>Lộ trình đang ghim</span>
                </div>
                <div className="font-serif-editorial text-xl font-medium">
                  {pinnedRoadmap.title}
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className="h-1.5 flex-1 max-w-xs overflow-hidden rounded-full"
                    style={{ backgroundColor: 'var(--bg-subtle)' }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.round(
                          (pinnedRoadmap.doneLessons / Math.max(pinnedRoadmap.totalLessons, 1)) * 100
                        )}%`,
                        backgroundColor: 'var(--accent)',
                      }}
                    />
                  </div>
                  <span className="font-mono-tabular text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {pinnedRoadmap.doneLessons}/{pinnedRoadmap.totalLessons} bài
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {pinnedRoadmap.nextCourse && (
                  <Link
                    to={ROUTES.coursePath(pinnedRoadmap.nextCourse.id)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium text-white no-underline"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <span>Học tiếp: {pinnedRoadmap.nextCourse.code}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                <Link
                  to={pinnedRoadmap.routeTo}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium no-underline"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  Đổi lộ trình
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Compass className="h-5 w-5 shrink-0" style={{ color: 'var(--accent)' }} />
                <div>
                  <div className="text-sm font-semibold">Chưa ghim lộ trình học chính</div>
                  <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    Ghim 1 Chứng chỉ, Vai trò hoặc Lộ trình chuyên môn để trang chủ và bảng điều khiển
                    tự động gợi ý bước học tiếp theo.
                  </p>
                </div>
              </div>
              <Link
                to={ROUTES.ROADMAPS}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium no-underline"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg)',
                  color: 'var(--ink)',
                }}
              >
                <span>Chọn lộ trình ngay</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </section>
      </>
    );
  }
);
