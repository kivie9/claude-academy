import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Cloud,
  Compass,
  Download,
  FileText,
  Flame,
  Pin,
  RefreshCw,
  Search,
  Upload,
} from 'lucide-react';
import { StudyHeatmap } from '../components/StudyHeatmap';
import {
  DEFAULT_STATS,
  FILTER_ALL,
  ROUTES,
  STUDY_DEFAULTS,
} from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  useAllLessonStates,
  useDailyLogs,
  useStudyPreferences,
} from '../hooks/useStudyStore';
import { useAuthSync } from '../lib/AuthSyncProvider';
import { downloadTextFile } from '../lib/download';
import {
  buildCourseProgressMap,
  computeStudyStreak,
  deriveLessonStatus,
  exportStudyBackup,
  importStudyBackup,
  setWeeklyLessonGoal,
  toggleLessonNeedsReview,
} from '../lib/storage';
import type { CourseSummary, LessonUserState, StudyBackupPayload } from '../types/academy';

type DashboardTab = 'inprogress' | 'review' | 'notes' | 'backup';

interface NotebookPageProps {
  defaultTab?: DashboardTab;
}

interface LessonEntryItem {
  key: string;
  courseId: string;
  lessonSlug: string;
  courseTitle: string;
  state: LessonUserState;
}

const DASHBOARD_TABS = [
  { id: 'inprogress', label: 'Đang học dở' },
  { id: 'review', label: 'Cần ôn lại' },
  { id: 'notes', label: 'Ghi chú' },
  { id: 'backup', label: 'Sao lưu & Khôi phục' },
] as const;

export const NotebookPage: React.FC<NotebookPageProps> = ({ defaultTab = 'inprogress' }) => {
  const { catalog } = useCatalog();
  const allStates = useAllLessonStates();
  const dailyLogs = useDailyLogs();
  const prefs = useStudyPreferences();

  const [activeTab, setActiveTab] = useState<DashboardTab>(defaultTab);
  const [noteQuery, setNoteQuery] = useState('');
  const deferredNoteQuery = useDeferredValue(noteQuery);
  const [noteCourseFilter, setNoteCourseFilter] = useState<string>(FILTER_ALL);
  const [statusMsg, setStatusMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { user, syncStatus, lastSyncedAt, syncNow } = useAuthSync();

  usePageMeta(
    'Tiến độ & Sổ tay học tập',
    'Quản lý tiến độ học, chuỗi ngày học, lộ trình đã ghim và ghi chú cá nhân.'
  );

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  const { courseMap, courseByCode } = useMemo(() => {
    const byId = new Map<string, CourseSummary>();
    const byCode = new Map<string, CourseSummary>();
    for (const c of catalog?.courses || []) {
      byId.set(c.id, c);
      byCode.set(c.code, c);
    }
    return { courseMap: byId, courseByCode: byCode };
  }, [catalog]);

  const progressMap = useMemo(() => buildCourseProgressMap(allStates), [allStates]);
  const streakStats = useMemo(() => computeStudyStreak(dailyLogs), [dailyLogs]);

  const { completedCount, inProgressEntries, reviewEntries, notedEntries } = useMemo(() => {
    let completed = 0;
    const inProgress: LessonEntryItem[] = [];
    const review: LessonEntryItem[] = [];
    const noted: LessonEntryItem[] = [];

    for (const [key, st] of Object.entries(allStates)) {
      const slash = key.indexOf('/');
      if (slash <= 0) continue;
      const courseId = key.slice(0, slash);
      const lessonSlug = key.slice(slash + 1);
      const courseTitle =
        courseMap.get(courseId)?.titleVi || courseMap.get(courseId)?.title || courseId;
      const status = deriveLessonStatus(st);

      if (status === 'completed') {
        completed++;
      } else if (status === 'in_progress') {
        inProgress.push({ key, courseId, lessonSlug, courseTitle, state: st });
      }
      if (st.needsReview) {
        review.push({ key, courseId, lessonSlug, courseTitle, state: st });
      }
      if (st.notes?.trim()) {
        noted.push({ key, courseId, lessonSlug, courseTitle, state: st });
      }
    }

    inProgress.sort((a, b) =>
      (b.state.lastVisitedAt || b.state.updatedAt || '').localeCompare(
        a.state.lastVisitedAt || a.state.updatedAt || ''
      )
    );
    review.sort((a, b) =>
      (b.state.reviewMarkedAt || b.state.updatedAt || '').localeCompare(
        a.state.reviewMarkedAt || a.state.updatedAt || ''
      )
    );
    noted.sort((a, b) => (b.state.updatedAt || '').localeCompare(a.state.updatedAt || ''));

    return {
      completedCount: completed,
      inProgressEntries: inProgress,
      reviewEntries: review,
      notedEntries: noted,
    };
  }, [allStates, courseMap]);

  const noteCourseIds = useMemo(
    () => Array.from(new Set(notedEntries.map((n) => n.courseId))),
    [notedEntries]
  );

  const filteredNotes = useMemo(() => {
    const q = deferredNoteQuery.trim().toLowerCase();
    return notedEntries.filter((item) => {
      if (noteCourseFilter !== FILTER_ALL && item.courseId !== noteCourseFilter) return false;
      if (!q) return true;
      return (
        item.courseTitle.toLowerCase().includes(q) ||
        item.lessonSlug.toLowerCase().includes(q) ||
        (item.state.titleVi || '').toLowerCase().includes(q) ||
        (item.state.notes || '').toLowerCase().includes(q)
      );
    });
  }, [notedEntries, deferredNoteQuery, noteCourseFilter]);

  const pinnedRoadmap = useMemo(() => {
    if (!catalog || !prefs.activeRoadmapId) return null;
    const rm = catalog.roadmaps.find((r) => r.id === prefs.activeRoadmapId);
    if (!rm) return null;
    const courses = rm.courseCodes
      .map((code) => courseByCode.get(code))
      .filter((c): c is CourseSummary => Boolean(c));
    const totalLessons = courses.reduce((s, c) => s + c.totalLessons, 0);
    const doneLessons = courses.reduce(
      (s, c) => s + (progressMap.get(c.id)?.completedCount ?? 0),
      0
    );
    const nextCourse = courses.find(
      (c) => (progressMap.get(c.id)?.completedCount ?? 0) < c.totalLessons
    );
    return { rm, courses, totalLessons, doneLessons, nextCourse };
  }, [catalog, prefs.activeRoadmapId, courseByCode, progressMap]);

  const handleExportJson = (): void => {
    const payload = exportStudyBackup();
    downloadTextFile(
      JSON.stringify(payload, null, 2),
      `claude-academy-backup-${new Date().toISOString().slice(0, 10)}.json`,
      'application/json'
    );
    setStatusMsg('Đã xuất toàn bộ tiến độ, lịch sử học và ghi chú ra file JSON.');
  };

  const handleExportNotesMd = (): void => {
    const lines = ['# Ghi chú học tập · Claude Academy VN', ''];
    for (const item of filteredNotes) {
      lines.push(`## ${item.courseTitle} — ${item.state.titleVi || item.lessonSlug}`);
      lines.push('');
      lines.push(item.state.notes?.trim() || '');
      lines.push('');
    }
    downloadTextFile(
      lines.join('\n'),
      `claude-academy-notes-${new Date().toISOString().slice(0, 10)}.md`,
      'text/markdown;charset=utf-8'
    );
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>): Promise<void> => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const json = JSON.parse(text) as StudyBackupPayload;
      const res = importStudyBackup(json);
      setStatusMsg(
        `Đã gộp thông minh dữ liệu của ${res.importedLessons} bài học (giữ bản mới nhất).`
      );
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Lỗi đọc file sao lưu.');
    }
    e.target.value = '';
  };

  const totalLessons = catalog?.totalLessons || DEFAULT_STATS.TOTAL_LESSONS;
  const weeklyGoal = prefs.weeklyLessonGoal || STUDY_DEFAULTS.WEEKLY_LESSON_GOAL;
  const weekPct = Math.min(100, Math.round((streakStats.thisWeekLessons / weeklyGoal) * 100));

  const tabCounts: Record<DashboardTab, number | null> = {
    inprogress: inProgressEntries.length,
    review: reviewEntries.length,
    notes: notedEntries.length,
    backup: null,
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 space-y-7">
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <p
          className="text-xs font-medium uppercase tracking-[0.12em]"
          style={{ color: 'var(--accent)' }}
        >
          Quản lý tiến độ & Sổ tay cá nhân
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif-editorial text-3xl font-medium sm:text-4xl">
              Bảng điều khiển Học tập
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Theo dõi bài đang học dở, danh sách cần ôn lại, chuỗi ngày học và toàn bộ ghi chú cá
              nhân.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {user ? (
              <button
                type="button"
                onClick={() => void syncNow()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`}
                />
                <span>
                  {syncStatus === 'syncing'
                    ? 'Đang đồng bộ...'
                    : lastSyncedAt
                      ? 'Đã đồng bộ Cloud'
                      : 'Đồng bộ ngay'}
                </span>
              </button>
            ) : (
              <Link
                to={ROUTES.ACCOUNT}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium text-white no-underline"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Cloud className="h-3.5 w-3.5" />
                <span>Đăng nhập để đồng bộ Cloud</span>
              </Link>
            )}
          </div>
        </div>
      </header>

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
            {inProgressEntries.length}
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
            {reviewEntries.length}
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
              <select
                aria-label="Chọn mục tiêu số bài mỗi tuần"
                value={weeklyGoal}
                onChange={(e) => setWeeklyLessonGoal(Number(e.target.value))}
                className="rounded-md border px-2 py-1 text-xs font-mono-tabular outline-none"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg)',
                  color: 'var(--ink)',
                }}
              >
                {STUDY_DEFAULTS.WEEKLY_GOAL_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n} bài/tuần
                  </option>
                ))}
              </select>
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
                {pinnedRoadmap.rm.title}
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
                to={ROUTES.ROADMAPS}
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
                  Ghim 1 trong {catalog?.roadmaps.length || DEFAULT_STATS.TOTAL_ROADMAPS} lộ trình
                  để trang chủ và bảng điều khiển tự động gợi ý bước học tiếp theo.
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

      <div
        className="flex flex-wrap gap-1.5 border-b pb-3"
        style={{ borderColor: 'var(--border)' }}
        role="tablist"
      >
        {DASHBOARD_TABS.map((tab) => {
          const active = activeTab === tab.id;
          const count = tabCounts[tab.id];
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className="min-h-[36px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors"
              style={{
                borderColor: active ? 'var(--accent)' : 'var(--border)',
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                color: active ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              {count !== null ? `${tab.label} (${count})` : tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'inprogress' && (
        <section className="space-y-3">
          {inProgressEntries.length === 0 ? (
            <div
              className="card-elevated p-8 text-center text-sm"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Hiện chưa có bài học nào đang đọc dở. Khi bạn mở một bài giảng, hệ thống sẽ tự lưu vị
              trí đọc để bạn quay lại nhanh tại đây.
            </div>
          ) : (
            inProgressEntries.map((item) => {
              const pct = item.state.scrollPercent || 0;
              return (
                <div
                  key={item.key}
                  className="card-elevated flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                      {item.courseTitle}
                    </div>
                    <div className="font-serif-editorial text-lg font-medium truncate">
                      {item.state.titleVi || item.lessonSlug}
                    </div>
                    <div className="mt-2 flex items-center gap-2.5 max-w-sm">
                      <div
                        className="h-1.5 flex-1 overflow-hidden rounded-full"
                        style={{ backgroundColor: 'var(--bg-subtle)' }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, backgroundColor: 'var(--accent)' }}
                        />
                      </div>
                      <span
                        className="font-mono-tabular text-[11px]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        Đã đọc {pct}%
                      </span>
                    </div>
                  </div>
                  <Link
                    to={`${ROUTES.lessonPath(item.courseId, item.lessonSlug)}?resume=1`}
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium text-white no-underline"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <span>Đọc tiếp</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })
          )}
        </section>
      )}

      {activeTab === 'review' && (
        <section className="space-y-3">
          {reviewEntries.length === 0 ? (
            <div
              className="card-elevated p-8 text-center text-sm"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Chưa có bài học nào được đánh dấu &ldquo;Cần ôn lại&rdquo;. Trong mỗi bài giảng, bấm
              nút đánh dấu ở góc trên để thêm vào hàng đợi ôn tập.
            </div>
          ) : (
            reviewEntries.map((item) => (
              <div
                key={item.key}
                className="card-elevated flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="text-xs font-medium" style={{ color: 'var(--callout-border)' }}>
                    {item.courseTitle}
                  </div>
                  <div className="font-serif-editorial text-lg font-medium">
                    {item.state.titleVi || item.lessonSlug}
                  </div>
                  {item.state.notes?.trim() && (
                    <p
                      className="mt-1 line-clamp-1 text-xs"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      Ghi chú: {item.state.notes}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleLessonNeedsReview(item.courseId, item.lessonSlug)}
                    className="min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    Đã ôn xong
                  </button>
                  <Link
                    to={ROUTES.lessonPath(item.courseId, item.lessonSlug)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-white no-underline"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <span>Mở bài học</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </section>
      )}

      {activeTab === 'notes' && (
        <section className="space-y-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[200px]">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                  style={{ color: 'var(--ink-muted)' }}
                />
                <input
                  type="text"
                  value={noteQuery}
                  onChange={(e) => setNoteQuery(e.target.value)}
                  placeholder="Tìm trong ghi chú, tên bài học..."
                  className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm outline-none"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink)',
                  }}
                />
              </div>
              <select
                aria-label="Lọc ghi chú theo khóa học"
                value={noteCourseFilter}
                onChange={(e) => setNoteCourseFilter(e.target.value)}
                className="min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium outline-none max-w-[240px]"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <option value={FILTER_ALL}>Tất cả khóa học</option>
                {noteCourseIds.map((cid) => (
                  <option key={cid} value={cid}>
                    {courseMap.get(cid)?.titleVi || courseMap.get(cid)?.title || cid}
                  </option>
                ))}
              </select>
            </div>

            {filteredNotes.length > 0 && (
              <button
                type="button"
                onClick={handleExportNotesMd}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Xuất ghi chú (.md)</span>
              </button>
            )}
          </div>

          {filteredNotes.length === 0 ? (
            <div
              className="card-elevated p-8 text-center text-sm"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {notedEntries.length === 0
                ? 'Chưa có ghi chú nào. Trong bất kỳ bài học nào, bạn có thể viết ghi chú cá nhân ở cuối trang để tổng hợp tại đây.'
                : 'Không tìm thấy ghi chú nào khớp bộ lọc.'}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredNotes.map((item) => (
                <div key={item.key} className="card-elevated p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                        {item.courseTitle}
                      </div>
                      <div className="font-serif-editorial text-lg font-medium">
                        {item.state.titleVi || item.lessonSlug}
                      </div>
                    </div>
                    <Link
                      to={ROUTES.lessonPath(item.courseId, item.lessonSlug)}
                      className="inline-flex items-center gap-1 text-xs font-medium no-underline hover:underline"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <span>Mở bài học</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  {item.state.notes && (
                    <pre
                      className="mt-3 whitespace-pre-wrap rounded-lg p-3 text-sm font-sans leading-relaxed"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink)' }}
                    >
                      {item.state.notes}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === 'backup' && (
        <section className="card-elevated p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 className="font-serif-editorial text-xl font-medium">
                Sao lưu & Khôi phục dữ liệu học tập (.json)
              </h2>
              <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                Khi nhập file sao lưu, hệ thống dùng chế độ{' '}
                <strong>gộp thông minh (Smart Merge)</strong> theo thời gian cập nhật, không làm
                mất bài bạn mới học gần đây.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Download className="h-4 w-4" />
                <span>Xuất sao lưu (.json)</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg)',
                  color: 'var(--ink)',
                }}
              >
                <Upload className="h-4 w-4" />
                <span>Khôi phục từ file</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleImport}
              />
            </div>
          </div>

          {statusMsg && (
            <div
              className="mt-4 rounded-lg px-3.5 py-2.5 text-sm font-medium"
              style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
            >
              {statusMsg}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
