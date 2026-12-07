import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  HardDrive,
  Smartphone,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import {
  clearOfflineCourseCache,
  downloadAllForOffline,
  getOfflineCacheStats,
  OFFLINE_CACHE_EVENT,
  type OfflineCacheStats,
  type OfflineDownloadProgress,
} from '../lib/offline';
import { usePwaInstall } from '../lib/pwa';
import type { CatalogData } from '../types/academy';

interface OfflineManagerCardProps {
  catalog: CatalogData | null;
}

export const OfflineManagerCard: React.FC<OfflineManagerCardProps> = ({ catalog }) => {
  const isOnline = useOnlineStatus();
  const { canInstall, isStandalone, isIos, promptInstall } = usePwaInstall();

  const [stats, setStats] = useState<OfflineCacheStats | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [progress, setProgress] = useState<OfflineDownloadProgress | null>(null);
  const [message, setMessage] = useState<{ tone: 'success' | 'warn'; text: string } | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  const refreshStats = useCallback(async () => {
    const next = await getOfflineCacheStats(catalog);
    setStats(next);
  }, [catalog]);

  useEffect(() => {
    void refreshStats();
  }, [refreshStats]);

  useEffect(() => {
    const onCacheChanged = (): void => {
      void refreshStats();
    };
    window.addEventListener(OFFLINE_CACHE_EVENT, onCacheChanged);
    return () => {
      window.removeEventListener(OFFLINE_CACHE_EVENT, onCacheChanged);
    };
  }, [refreshStats]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleDownloadAll = useCallback(async () => {
    if (!catalog || downloading || !isOnline) return;
    const controller = new AbortController();
    abortRef.current = controller;
    setDownloading(true);
    setMessage(null);
    setProgress({
      completed: 0,
      total: catalog.courses.length + 4,
      downloaded: 0,
      skipped: 0,
      failed: 0,
    });

    try {
      const result = await downloadAllForOffline(
        catalog,
        (p) => setProgress(p),
        controller.signal
      );
      if (result.aborted) {
        setMessage({
          tone: 'warn',
          text: `Đã dừng tải (${result.downloaded} tệp mới đã lưu, ${result.skipped} tệp có sẵn).`,
        });
      } else if (result.failed > 0) {
        setMessage({
          tone: 'warn',
          text: `Đã lưu ${result.downloaded + result.skipped}/${result.downloaded + result.skipped + result.failed} tệp (${result.failed} tệp lỗi, bạn có thể bấm tải lại).`,
        });
      } else {
        setMessage({
          tone: 'success',
          text:
            result.downloaded > 0
              ? `Đã tải xong toàn bộ ${catalog.courses.length} khóa học (${result.downloaded} tệp mới). Bạn có thể học offline hoàn toàn.`
              : `Toàn bộ ${catalog.courses.length} khóa học đã sẵn sàng trên thiết bị của bạn.`,
        });
      }
    } catch (err) {
      setMessage({
        tone: 'warn',
        text: err instanceof Error ? err.message : 'Không thể tải gói học offline.',
      });
    } finally {
      abortRef.current = null;
      setDownloading(false);
      await refreshStats();
    }
  }, [catalog, downloading, isOnline, refreshStats]);

  const handleAbort = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const handleClear = useCallback(async () => {
    if (clearing || downloading) return;
    setClearing(true);
    setMessage(null);
    try {
      await clearOfflineCourseCache();
      setProgress(null);
      setMessage({ tone: 'success', text: 'Đã xóa bộ nhớ đệm khóa học offline.' });
    } finally {
      setClearing(false);
      await refreshStats();
    }
  }, [clearing, downloading, refreshStats]);

  const handleInstall = useCallback(async () => {
    await promptInstall();
  }, [promptInstall]);

  const totalCourses = stats?.totalCourses ?? catalog?.courses.length ?? 80;
  const cachedCourses = stats?.cachedCourses ?? 0;
  const cachedCoreFiles = stats?.cachedCoreFiles ?? 0;
  const missingCourses = Math.max(0, totalCourses - cachedCourses);
  const isFullyCached = stats?.isFullyCached ?? false;
  const hasAnyCached = cachedCourses > 0 || cachedCoreFiles > 0;
  const pct =
    progress && progress.total > 0
      ? Math.min(100, Math.round((progress.completed / progress.total) * 100))
      : 0;

  let primaryLabel = 'Tải toàn bộ để học offline (~19 MB)';
  if (!isOnline) {
    primaryLabel = 'Cần kết nối mạng để tải thêm';
  } else if (downloading) {
    primaryLabel = `Đang tải (${pct}%)...`;
  } else if (isFullyCached) {
    primaryLabel = 'Kiểm tra & cập nhật gói offline';
  } else if (cachedCourses > 0) {
    primaryLabel = `Tải bổ sung (còn ${missingCourses} khóa)`;
  }

  return (
    <section className="card-elevated p-6 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-serif-editorial text-xl font-medium">
              Học Offline (PWA) · Tải trọn bộ khóa học
            </h2>
            {stats?.supported && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold font-mono-tabular"
                style={
                  isFullyCached
                    ? { backgroundColor: 'var(--success-soft)', color: 'var(--success)' }
                    : { backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }
                }
              >
                {isFullyCached ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Sẵn sàng học offline</span>
                  </>
                ) : (
                  <>
                    <HardDrive className="h-3.5 w-3.5" />
                    <span>
                      Đã lưu {cachedCourses}/{totalCourses} khóa
                    </span>
                  </>
                )}
              </span>
            )}
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Lưu toàn bộ {totalCourses} khóa học, bản dịch song ngữ EN / VI, quiz, cheat sheet và chỉ
            mục tìm kiếm (~19 MB) vào bộ nhớ thiết bị để đọc khi không có mạng. Video YouTube cần
            internet, nhưng toàn bộ phụ đề và transcript song ngữ vẫn xem được offline.
          </p>
        </div>
      </div>

      {stats && !stats.supported && (
        <div
          className="rounded-lg border px-3.5 py-2.5 text-xs"
          style={{
            borderColor: 'var(--callout-border)',
            backgroundColor: 'var(--callout-bg)',
            color: 'var(--callout-ink)',
          }}
        >
          Trình duyệt hoặc chế độ ẩn danh hiện tại không hỗ trợ Cache Storage để lưu dữ liệu offline.
        </div>
      )}

      {downloading && progress && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono-tabular">
            <span style={{ color: 'var(--ink-secondary)' }}>
              Đang đồng bộ tệp dữ liệu: {progress.completed}/{progress.total}
            </span>
            <span style={{ color: 'var(--accent)' }}>{pct}%</span>
          </div>
          <div
            className="h-2 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-150"
              style={{ width: `${pct}%`, backgroundColor: 'var(--accent)' }}
            />
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => void handleDownloadAll()}
          disabled={!catalog || !isOnline || downloading || stats?.supported === false}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-55"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          {!isOnline ? (
            <WifiOff className="h-4 w-4 shrink-0" />
          ) : (
            <Download className="h-4 w-4 shrink-0" />
          )}
          <span>{primaryLabel}</span>
        </button>

        {downloading && (
          <button
            type="button"
            onClick={handleAbort}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg)',
              color: 'var(--ink)',
            }}
          >
            <X className="h-4 w-4 shrink-0" />
            <span>Dừng tải</span>
          </button>
        )}

        {canInstall && !isStandalone && (
          <button
            type="button"
            onClick={() => void handleInstall()}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium"
            style={{
              borderColor: 'var(--accent)',
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)',
            }}
          >
            <Smartphone className="h-4 w-4 shrink-0" />
            <span>Cài ứng dụng</span>
          </button>
        )}

        {hasAnyCached && !downloading && (
          <button
            type="button"
            onClick={() => void handleClear()}
            disabled={clearing}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium disabled:opacity-50"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-secondary)',
            }}
          >
            <Trash2 className="h-4 w-4 shrink-0" />
            <span>{clearing ? 'Đang xóa...' : 'Xóa dữ liệu offline'}</span>
          </button>
        )}
      </div>

      {isIos && !isStandalone && (
        <p
          className="rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-tint)',
            color: 'var(--ink-secondary)',
          }}
        >
          Trên iPhone/iPad: mở bằng Safari → bấm nút Chia sẻ → Chọn{' '}
          <strong>&ldquo;Thêm vào MH chính&rdquo;</strong> để dùng như ứng dụng.
        </p>
      )}

      {message && (
        <div
          className="rounded-lg px-3.5 py-2.5 text-sm font-medium"
          style={
            message.tone === 'success'
              ? { backgroundColor: 'var(--success-soft)', color: 'var(--success)' }
              : { backgroundColor: 'var(--callout-bg)', color: 'var(--callout-ink)' }
          }
        >
          {message.text}
        </div>
      )}
    </section>
  );
};
