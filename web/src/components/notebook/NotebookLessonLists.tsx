import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import { toggleLessonNeedsReview } from '../../lib/storage';
import type { LessonEntryItem } from './types';

export const InProgressTab: React.FC<{ entries: LessonEntryItem[] }> = React.memo(({ entries }) => {
  return (
    <section className="space-y-3">
      {entries.length === 0 ? (
        <div
          className="card-elevated p-8 text-center text-sm"
          style={{ color: 'var(--ink-secondary)' }}
        >
          Hiện chưa có bài học nào đang đọc dở. Khi bạn mở một bài giảng, hệ thống sẽ tự lưu vị
          trí đọc để bạn quay lại nhanh tại đây.
        </div>
      ) : (
        entries.map((item) => {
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
                <div className="font-serif-editorial text-lg font-medium line-clamp-2 leading-snug">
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
  );
});

export const ReviewTab: React.FC<{ entries: LessonEntryItem[] }> = React.memo(({ entries }) => {
  return (
    <section className="space-y-3">
      {entries.length === 0 ? (
        <div
          className="card-elevated p-8 text-center text-sm"
          style={{ color: 'var(--ink-secondary)' }}
        >
          Chưa có bài học nào được đánh dấu &ldquo;Cần ôn lại&rdquo;. Trong mỗi bài giảng, bấm
          nút đánh dấu ở góc trên để thêm vào hàng đợi ôn tập.
        </div>
      ) : (
        entries.map((item) => (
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
  );
});
