import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Search } from 'lucide-react';
import { FILTER_ALL, ROUTES } from '../../constants/academy';
import type { CourseSummary } from '../../types/academy';
import { CustomSelect } from '../CustomSelect';
import type { LessonEntryItem } from './types';

interface NotebookNotesTabProps {
  noteQuery: string;
  noteCourseFilter: string;
  noteCourseIds: string[];
  courseMap: Map<string, CourseSummary>;
  notedEntriesCount: number;
  filteredNotes: LessonEntryItem[];
  onNoteQueryChange: (val: string) => void;
  onNoteCourseFilterChange: (val: string) => void;
  onExportNotesMd: () => void;
}

export const NotebookNotesTab: React.FC<NotebookNotesTabProps> = ({
  noteQuery,
  noteCourseFilter,
  noteCourseIds,
  courseMap,
  notedEntriesCount,
  filteredNotes,
  onNoteQueryChange,
  onNoteCourseFilterChange,
  onExportNotesMd,
}) => {
  return (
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
              onChange={(e) => onNoteQueryChange(e.target.value)}
              placeholder="Tìm trong ghi chú, tên bài học..."
              className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm outline-none"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            />
          </div>
          <CustomSelect
            ariaLabel="Lọc ghi chú theo khóa học"
            value={noteCourseFilter}
            onChange={onNoteCourseFilterChange}
            active={noteCourseFilter !== FILTER_ALL}
            align="right"
            minMenuWidth={240}
            className="max-w-[240px]"
            triggerClassName="min-h-[38px]"
            options={[
              { value: FILTER_ALL, label: 'Tất cả khóa học' },
              ...noteCourseIds.map((cid) => ({
                value: cid,
                label: courseMap.get(cid)?.titleVi || courseMap.get(cid)?.title || cid,
              })),
            ]}
          />
        </div>

        {filteredNotes.length > 0 && (
          <button
            type="button"
            onClick={onExportNotesMd}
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
          {notedEntriesCount === 0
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
  );
};
