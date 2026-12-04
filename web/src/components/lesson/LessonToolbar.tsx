import React, { useEffect, useRef } from 'react';
import { Download, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { FONT_SIZE, READING_MODE_OPTIONS } from '../../constants/academy';
import type { ReadingMode } from '../../types/academy';

const ReadingProgressBar: React.FC = React.memo(() => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const update = (): void => {
      rafId = null;
      const el = barRef.current;
      if (!el) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      el.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = (): void => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={barRef}
      className="absolute bottom-0 left-0 right-0 h-[2px] origin-left will-change-transform"
      style={{
        transform: 'scaleX(0)',
        backgroundColor: 'var(--accent)',
      }}
      aria-hidden="true"
    />
  );
});

interface LessonToolbarProps {
  sidebarOpen: boolean;
  readingMode: ReadingMode;
  fontSize: number;
  onToggleSidebar: () => void;
  onOpenMobileDrawer: () => void;
  onChangeReadingMode: (mode: ReadingMode) => void;
  onDecreaseFont: () => void;
  onIncreaseFont: () => void;
  onExportMarkdown: () => void;
}

export const LessonToolbar: React.FC<LessonToolbarProps> = React.memo(
  ({
    sidebarOpen,
    readingMode,
    fontSize,
    onToggleSidebar,
    onOpenMobileDrawer,
    onChangeReadingMode,
    onDecreaseFont,
    onIncreaseFont,
    onExportMarkdown,
  }) => {
    return (
      <div
        className="sticky top-14 z-30 border-b px-4 py-2 sm:px-6 backdrop-blur-md relative"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--toolbar-bg)' }}
      >
        <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <button
              type="button"
              onClick={onToggleSidebar}
              aria-label="Ẩn/hiện mục lục khóa học (phím [)"
              title="Ẩn/hiện mục lục (phím [)"
              className="hidden lg:flex h-8 w-8 shrink-0 items-center justify-center rounded-md border"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              {sidebarOpen ? (
                <PanelLeftClose className="h-4 w-4" />
              ) : (
                <PanelLeftOpen className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenMobileDrawer}
              className="inline-flex lg:hidden h-8 shrink-0 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium whitespace-nowrap"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <PanelLeftOpen className="h-4 w-4 shrink-0" />
              <span>Mục lục</span>
            </button>

            <div
              className="inline-flex min-w-0 max-w-full overflow-x-auto rounded-lg border p-0.5"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
              role="tablist"
              aria-label="Chế độ đọc"
            >
              {READING_MODE_OPTIONS.map((opt) => {
                const active = readingMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onChangeReadingMode(opt.id)}
                    className="rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap"
                    style={{
                      backgroundColor: active ? 'var(--surface)' : 'transparent',
                      color: active ? 'var(--ink)' : 'var(--ink-secondary)',
                      boxShadow: active ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <div
              className="hidden sm:inline-flex items-center rounded-md border"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              <button
                type="button"
                onClick={onDecreaseFont}
                disabled={fontSize <= FONT_SIZE.MIN}
                aria-label="Giảm cỡ chữ"
                className="h-8 px-2.5 text-xs font-medium hover:opacity-75 disabled:opacity-40"
              >
                A-
              </button>
              <span
                className="font-mono-tabular px-1.5 text-[11px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {fontSize}
              </span>
              <button
                type="button"
                onClick={onIncreaseFont}
                disabled={fontSize >= FONT_SIZE.MAX}
                aria-label="Tăng cỡ chữ"
                className="h-8 px-2.5 text-xs font-medium hover:opacity-75 disabled:opacity-40"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={onExportMarkdown}
              aria-label="Xuất file .bilingual.md"
              title="Tải về file .bilingual.md của bài học này"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden md:inline">.md</span>
            </button>
          </div>
        </div>

        <ReadingProgressBar />
      </div>
    );
  }
);
