import React, { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Cloud, RefreshCw } from 'lucide-react';
import { InProgressTab, ReviewTab } from '../components/notebook/NotebookLessonLists';
import { NotebookBackupTab } from '../components/notebook/NotebookBackupTab';
import { NotebookNotesTab } from '../components/notebook/NotebookNotesTab';
import { NotebookStatsHeader } from '../components/notebook/NotebookStatsHeader';
import {
  DASHBOARD_TABS,
  type DashboardTab,
  type LessonEntryItem,
} from '../components/notebook/types';
import {
  COURSE_REVIEW_QUIZ_SLUG,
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
} from '../lib/storage';
import { resolvePinnedTrack } from '../lib/tracks';
import type { CourseSummary, StudyBackupPayload } from '../types/academy';

interface NotebookPageProps {
  defaultTab?: DashboardTab;
}

export const NotebookPage: React.FC<NotebookPageProps> = ({ defaultTab = 'inprogress' }) => {
  const { catalog } = useCatalog();
  const allStates = useAllLessonStates();
  const dailyLogs = useDailyLogs();
  const prefs = useStudyPreferences();
  const [searchParams] = useSearchParams();

  const urlTabParam = searchParams.get('tab');
  const resolvedInitialTab: DashboardTab =
    urlTabParam === 'offline' || urlTabParam === 'backup'
      ? 'backup'
      : urlTabParam === 'notes' || urlTabParam === 'review' || urlTabParam === 'inprogress'
        ? urlTabParam
        : defaultTab;

  const [activeTab, setActiveTab] = useState<DashboardTab>(resolvedInitialTab);
  const [noteQuery, setNoteQuery] = useState('');
  const deferredNoteQuery = useDeferredValue(noteQuery);
  const [noteCourseFilter, setNoteCourseFilter] = useState<string>(FILTER_ALL);
  const [statusMsg, setStatusMsg] = useState('');

  const { user, syncStatus, lastSyncedAt, syncNow } = useAuthSync();

  usePageMeta(
    'Tiến độ & Sổ tay học tập',
    'Quản lý tiến độ học, chuỗi ngày học, lộ trình đã ghim và ghi chú cá nhân.'
  );

  useEffect(() => {
    if (urlTabParam === 'offline' || urlTabParam === 'backup') {
      setActiveTab('backup');
    } else if (urlTabParam === 'notes' || urlTabParam === 'review' || urlTabParam === 'inprogress') {
      setActiveTab(urlTabParam);
    } else {
      setActiveTab(defaultTab);
    }
  }, [defaultTab, urlTabParam]);

  const courseMap = useMemo(() => {
    const byId = new Map<string, CourseSummary>();
    for (const c of catalog?.courses || []) {
      byId.set(c.id, c);
    }
    return byId;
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
      if (lessonSlug === COURSE_REVIEW_QUIZ_SLUG) continue;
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

  const pinnedRoadmap = useMemo(
    () => resolvePinnedTrack(catalog, prefs.activeRoadmapId, progressMap),
    [catalog, prefs.activeRoadmapId, progressMap]
  );

  const handleExportJson = useCallback(() => {
    const payload = exportStudyBackup();
    downloadTextFile(
      JSON.stringify(payload, null, 2),
      `claude-academy-backup-${new Date().toISOString().slice(0, 10)}.json`,
      'application/json'
    );
    setStatusMsg('Đã xuất toàn bộ tiến độ, lịch sử học và ghi chú ra file JSON.');
  }, []);

  const handleExportNotesMd = useCallback(() => {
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
  }, [filteredNotes]);

  const handleImport = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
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
  }, []);

  const totalLessons = catalog?.totalLessons || DEFAULT_STATS.TOTAL_LESSONS;
  const weeklyGoal = prefs.weeklyLessonGoal || STUDY_DEFAULTS.WEEKLY_LESSON_GOAL;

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

      <NotebookStatsHeader
        completedCount={completedCount}
        totalLessons={totalLessons}
        inProgressCount={inProgressEntries.length}
        reviewCount={reviewEntries.length}
        streakStats={streakStats}
        weeklyGoal={weeklyGoal}
        dailyLogs={dailyLogs}
        pinnedRoadmap={pinnedRoadmap}
      />

      <div
        className="flex gap-1.5 overflow-x-auto no-scrollbar border-b pb-3 sm:flex-wrap"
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
              className="shrink-0 whitespace-nowrap min-h-[36px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors"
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

      {activeTab === 'inprogress' && <InProgressTab entries={inProgressEntries} />}
      {activeTab === 'review' && <ReviewTab entries={reviewEntries} />}
      {activeTab === 'notes' && (
        <NotebookNotesTab
          noteQuery={noteQuery}
          noteCourseFilter={noteCourseFilter}
          noteCourseIds={noteCourseIds}
          courseMap={courseMap}
          notedEntriesCount={notedEntries.length}
          filteredNotes={filteredNotes}
          onNoteQueryChange={setNoteQuery}
          onNoteCourseFilterChange={setNoteCourseFilter}
          onExportNotesMd={handleExportNotesMd}
        />
      )}
      {activeTab === 'backup' && (
        <NotebookBackupTab
          catalog={catalog}
          statusMsg={statusMsg}
          onExportJson={handleExportJson}
          onImport={handleImport}
        />
      )}
    </div>
  );
};
