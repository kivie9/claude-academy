import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Upload } from 'lucide-react';
import { fetchCatalog } from '../lib/data';
import { usePageMeta } from '../lib/usePageMeta';
import {
  exportStudyBackup,
  getAllLessonStates,
  importStudyBackup,
  subscribeStore,
} from '../lib/storage';
import type { CatalogData, LessonUserState } from '../types/academy';

export const NotebookPage: React.FC = () => {
  const [catalog, setCatalog] = useState<CatalogData | null>(null);
  const [allStates, setAllStates] = useState<Record<string, LessonUserState>>(getAllLessonStates);
  const [statusMsg, setStatusMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  usePageMeta('Sổ tay học tập', 'Ghi chú và tiến độ học tập cá nhân, lưu cục bộ trên trình duyệt.');

  useEffect(() => {
    fetchCatalog().then(setCatalog);
    return subscribeStore(() => setAllStates(getAllLessonStates()));
  }, []);

  const notedEntries = useMemo(() => {
    const out: {
      key: string;
      courseId: string;
      lessonSlug: string;
      courseTitle: string;
      state: LessonUserState;
    }[] = [];
    const titleMap = new Map(catalog?.courses.map((c) => [c.id, c.title]) || []);
    for (const [key, st] of Object.entries(allStates)) {
      if (!st.notes?.trim()) continue;
      const [courseId, lessonSlug] = key.split('/');
      out.push({
        key,
        courseId,
        lessonSlug,
        courseTitle: titleMap.get(courseId) || courseId,
        state: st,
      });
    }
    return out.sort((a, b) => (b.state.updatedAt || '').localeCompare(a.state.updatedAt || ''));
  }, [allStates, catalog]);

  const handleExport = () => {
    const payload = exportStudyBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `claude-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Đã xuất toàn bộ tiến độ và ghi chú ra file JSON.');
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const json = JSON.parse(text);
      const res = importStudyBackup(json);
      setStatusMsg(`Đã khôi phục thành công dữ liệu của ${res.importedLessons} bài học.`);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Lỗi đọc file sao lưu.');
    }
    e.target.value = '';
  };

  const completedCount = Object.values(allStates).filter((s) => s.completed).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <p className="text-xs font-medium uppercase tracking-[0.12em]" style={{ color: 'var(--accent)' }}>
          Dữ liệu cá nhân (Lưu cục bộ trên trình duyệt)
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-medium sm:text-4xl">
          Sổ tay Học tập & Sao lưu Tiến độ
        </h1>
        <p className="mt-2 max-w-2xl text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
          Vì website triển khai tĩnh hoàn toàn trên Cloudflare (0đ, không cần server/đăng nhập), mọi
          checklist tiến độ và ghi chú cá nhân của bạn được lưu trực tiếp trong trình duyệt. Hãy xuất
          file sao lưu định kỳ khi muốn chuyển sang máy khác.
        </p>
      </header>

      {/* Backup & Restore Card */}
      <section
        className="mt-7 rounded-xl border p-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="font-serif-editorial text-xl font-medium">
              Sao lưu & Khôi phục dữ liệu học tập
            </h2>
            <p className="text-sm font-mono-tabular" style={{ color: 'var(--ink-secondary)' }}>
              Đang lưu: <strong>{completedCount}</strong> bài hoàn thành ·{' '}
              <strong>{notedEntries.length}</strong> ghi chú
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExport}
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

      {/* Personal Notes List */}
      <section className="mt-8">
        <h2 className="font-serif-editorial text-2xl font-medium">
          Ghi chú & Từ vựng đã lưu ({notedEntries.length})
        </h2>

        {notedEntries.length === 0 ? (
          <div
            className="mt-4 rounded-xl border p-8 text-center text-sm"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink-secondary)' }}
          >
            Chưa có ghi chú nào. Trong bất kỳ bài học nào, bạn có thể viết ghi chú cá nhân ở cuối trang để tổng hợp tại đây.
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {notedEntries.map((item) => (
              <div
                key={item.key}
                className="rounded-xl border p-5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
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
                    to={`/course/${item.courseId}/${item.lessonSlug}`}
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
    </div>
  );
};
