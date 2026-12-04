import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { ErrorBanner } from '../components/ErrorBanner';
import { MarkdownView } from '../components/MarkdownView';
import { ROUTES } from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import { fetchUpdatesIndex } from '../lib/data';
import type { UpdatesIndexItem } from '../types/academy';

export const UpdatesPage: React.FC = () => {
  const { catalog, error: catalogError } = useCatalog();
  const [updates, setUpdates] = useState<UpdatesIndexItem[]>([]);
  const [updatesError, setUpdatesError] = useState('');
  const [filterText, setFilterText] = useState('');
  const deferredFilter = useDeferredValue(filterText);

  usePageMeta(
    'Cập nhật SDK & Model',
    'Tổng hợp breaking changes về model mặc định và phiên bản SDK mới so với bài giảng gốc của Claude Academy.'
  );

  useEffect(() => {
    let cancelled = false;
    fetchUpdatesIndex()
      .then((data) => {
        if (!cancelled) setUpdates(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setUpdatesError(err instanceof Error ? err.message : 'Không tải được danh sách cập nhật.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = deferredFilter.trim().toLowerCase();
    if (!q) return updates;
    return updates.filter(
      (u) =>
        u.courseTitle.toLowerCase().includes(q) ||
        u.lessonTitle.toLowerCase().includes(q) ||
        u.updates.some((x) => x.toLowerCase().includes(q))
    );
  }, [updates, deferredFilter]);

  if (catalogError || updatesError) {
    return <ErrorBanner message={catalogError || updatesError} />;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <p
          className="text-xs font-medium uppercase tracking-[0.12em]"
          style={{ color: 'var(--callout-border)' }}
        >
          Bảng tra cứu đính chính kỹ thuật
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-medium sm:text-4xl">
          Thay đổi SDK, Model & MCP mới nhất từ Claude Academy
        </h1>
        <p className="mt-2 max-w-3xl text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
          Khi thực hành code trong các khóa đời đầu (07, 08, 11, 12, 13), một số model cũ như{' '}
          <code>claude-sonnet-4-0</code> đã ngừng hoạt động hoặc SDK đã nâng phiên bản. Bảng dưới đây
          tổng hợp toàn bộ các điểm cần lưu ý.
        </p>
      </header>

      {catalog && (
        <section className="mt-7">
          <h2 className="font-serif-editorial text-2xl font-medium">
            {catalog.breakingChanges.length} thay đổi quan trọng cần biết trước khi chạy code
          </h2>
          <div
            className="mt-4 overflow-x-auto rounded-xl border"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <th className="px-4 py-3 font-semibold">Chủ đề</th>
                  <th className="px-4 py-3 font-semibold">Code cũ trong video</th>
                  <th className="px-4 py-3 font-semibold">Cập nhật mới trên Claude Academy</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {catalog.breakingChanges.map((row, idx) => (
                  <tr key={idx} style={{ borderColor: 'var(--border)' }}>
                    <td className="px-4 py-3 font-medium">{row.topic}</td>
                    <td
                      className="px-4 py-3 font-mono-tabular text-xs"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {row.legacy}
                    </td>
                    <td
                      className="px-4 py-3 text-xs font-medium"
                      style={{ color: 'var(--accent)' }}
                    >
                      {row.updated}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="mt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-serif-editorial text-2xl font-medium">
            Chi tiết từng bài học có ghi chú đính chính ({filtered.length} bài)
          </h2>
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Lọc theo khóa hoặc từ khóa (haiku, prefill, mcp)..."
            aria-label="Lọc cập nhật theo khóa hoặc từ khóa"
            className="min-h-[38px] w-full sm:w-80 rounded-lg border px-3 text-sm outline-none"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
          />
        </div>

        <div className="mt-4 space-y-4">
          {filtered.map((item) => (
            <div
              key={`${item.courseId}/${item.lessonSlug}`}
              className="rounded-xl border p-5"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span
                    className="font-mono-tabular text-xs font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    Khóa {item.courseCode} · {item.courseTitle}
                  </span>
                  <h3 className="font-serif-editorial mt-0.5 text-lg font-medium">
                    {item.lessonTitle}
                  </h3>
                </div>
                <Link
                  to={ROUTES.lessonPath(item.courseId, item.lessonSlug)}
                  className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium no-underline"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--ink)',
                  }}
                >
                  <span>Mở bài học</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div
                className="mt-3 space-y-2 rounded-lg border-l-4 p-3.5 text-sm"
                style={{
                  borderColor: 'var(--callout-border)',
                  backgroundColor: 'var(--callout-bg)',
                  color: 'var(--callout-ink)',
                }}
              >
                {item.updates.map((upd, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <MarkdownView content={upd} fontSize={14} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
