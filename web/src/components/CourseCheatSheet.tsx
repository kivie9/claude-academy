import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  ScrollText,
  Search,
  X,
} from 'lucide-react';
import { ROUTES, UI_TIMING } from '../constants/academy';
import {
  formatCheatSheetMarkdown,
  isCodeLikeTerm,
  matchesCheatSheetItem,
} from '../lib/cheatSheet';
import type { CheatSheetGroup, CourseCheatSheet as CourseCheatSheetData } from '../types/academy';

interface CourseCheatSheetProps {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  cheatSheet: CourseCheatSheetData;
  defaultExpanded?: boolean;
  expandTrigger?: number;
  collapsible?: boolean;
  initialQuery?: string;
  showHeaderLink?: boolean;
}

export const CourseCheatSheet: React.FC<CourseCheatSheetProps> = React.memo(
  ({
    courseId,
    courseCode,
    courseTitle,
    cheatSheet,
    defaultExpanded = false,
    expandTrigger,
    collapsible = true,
    initialQuery = '',
    showHeaderLink = false,
  }) => {
    const [expanded, setExpanded] = useState(defaultExpanded);
    const [localQuery, setLocalQuery] = useState('');
    const [showAllOnFilter, setShowAllOnFilter] = useState(false);
    const [copied, setCopied] = useState(false);
    const copyTimerRef = useRef<number | null>(null);

    useEffect(() => {
      return () => {
        if (copyTimerRef.current !== null) {
          window.clearTimeout(copyTimerRef.current);
        }
      };
    }, []);

    const isExpanded = !collapsible || expanded;
    const normalizedInitial = initialQuery.trim().toLowerCase();

    useEffect(() => {
      if (normalizedInitial) {
        setExpanded(true);
        setShowAllOnFilter(false);
      }
    }, [normalizedInitial]);

    useEffect(() => {
      if (expandTrigger && expandTrigger > 0) {
        setExpanded(true);
      }
    }, [expandTrigger]);

    const activeQuery = (localQuery || normalizedInitial).trim().toLowerCase();

    const filteredGroups = useMemo<CheatSheetGroup[]>(() => {
      if (!activeQuery || (normalizedInitial && !localQuery && showAllOnFilter)) {
        return cheatSheet.groups;
      }
      return cheatSheet.groups
        .map((grp) => {
          const groupMatch = `${grp.titleVi} ${grp.titleEn || ''}`.toLowerCase().includes(activeQuery);
          if (groupMatch) return grp;
          const items = grp.items.filter((it) => matchesCheatSheetItem(it, activeQuery));
          return { ...grp, items };
        })
        .filter((grp) => grp.items.length > 0);
    }, [cheatSheet.groups, activeQuery, normalizedInitial, localQuery, showAllOnFilter]);

    const matchedCount = useMemo(
      () => filteredGroups.reduce((acc, g) => acc + g.items.length, 0),
      [filteredGroups]
    );

    const handleCopyMarkdown = async () => {
      try {
        const md = formatCheatSheetMarkdown(courseCode, courseTitle, cheatSheet);
        await navigator.clipboard.writeText(md);
        setCopied(true);
        if (copyTimerRef.current !== null) {
          window.clearTimeout(copyTimerRef.current);
        }
        copyTimerRef.current = window.setTimeout(() => {
          setCopied(false);
          copyTimerRef.current = null;
        }, UI_TIMING.COPY_FEEDBACK_MS);
      } catch {
        // Clipboard may be unavailable in restricted contexts
      }
    };

    return (
      <div className="card-elevated overflow-hidden">
        <div
          className="border-b px-4 py-4 sm:px-6 sm:py-5"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <ScrollText className="h-3.5 w-3.5" />
                  <span>Cheat Sheet</span>
                </span>
                <span
                  className="font-mono-tabular rounded border px-2 py-0.5 text-[11px] font-medium"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {cheatSheet.totalItems} từ khóa
                </span>
                {showHeaderLink && (
                  <span
                    className="font-mono-tabular text-xs font-medium"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Khóa {courseCode}
                  </span>
                )}
              </div>

              {showHeaderLink ? (
                <h2 className="font-serif-editorial mt-2 text-xl font-medium leading-snug sm:text-2xl">
                  <Link
                    to={ROUTES.coursePath(courseId)}
                    className="inline-flex items-center gap-1.5 no-underline hover:underline"
                    style={{ color: 'var(--ink)' }}
                  >
                    <span>{courseTitle}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                  </Link>
                </h2>
              ) : (
                <h2 className="font-serif-editorial mt-2 text-xl font-medium sm:text-2xl">
                  Từ khóa & Khái niệm Cốt lõi
                </h2>
              )}

              {cheatSheet.summaryVi && (
                <p
                  className="mt-1.5 max-w-3xl text-sm leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {cheatSheet.summaryVi}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                style={{
                  borderColor: copied ? 'var(--success)' : 'var(--border)',
                  backgroundColor: copied ? 'var(--success-soft)' : 'var(--surface)',
                  color: copied ? 'var(--success)' : 'var(--ink-secondary)',
                }}
                title="Sao chép Cheat Sheet dạng Markdown"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Markdown</span>
                  </>
                )}
              </button>

              {collapsible && (
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink)',
                  }}
                >
                  <span>{expanded ? 'Thu gọn' : 'Mở rộng'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              )}
            </div>
          </div>

          {!isExpanded && cheatSheet.highlights.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {cheatSheet.highlights.map((kw) => (
                <button
                  key={kw}
                  type="button"
                  onClick={() => setExpanded(true)}
                  className="rounded-md border px-2 py-0.5 text-xs font-medium transition-colors hover:opacity-80"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {kw}
                </button>
              ))}
            </div>
          )}
        </div>

        {isExpanded && (
          <div className="p-4 sm:p-6 space-y-5">
            {!showHeaderLink && cheatSheet.totalItems > 6 && (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                    style={{ color: 'var(--ink-muted)' }}
                  />
                  <input
                    type="text"
                    value={localQuery}
                    onChange={(e) => setLocalQuery(e.target.value)}
                    placeholder="Lọc nhanh từ khóa trong khóa học này..."
                    className="h-9 w-full rounded-lg border pl-8 pr-8 text-xs outline-none transition-colors"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--ink)',
                    }}
                  />
                  {localQuery && (
                    <button
                      type="button"
                      onClick={() => setLocalQuery('')}
                      aria-label="Xóa bộ lọc"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                {localQuery && (
                  <span className="font-mono-tabular text-xs" style={{ color: 'var(--ink-muted)' }}>
                    Hiển thị {matchedCount}/{cheatSheet.totalItems} từ khóa
                  </span>
                )}
              </div>
            )}

            {showHeaderLink &&
              normalizedInitial &&
              !localQuery &&
              !showAllOnFilter &&
              matchedCount < cheatSheet.totalItems && (
                <div className="flex items-center justify-between gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  <span>
                    Đang hiển thị {matchedCount}/{cheatSheet.totalItems} từ khóa khớp tìm kiếm.
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAllOnFilter(true)}
                    className="font-medium underline hover:opacity-80"
                    style={{ color: 'var(--accent)' }}
                  >
                    Hiện đủ tất cả từ khóa của khóa này
                  </button>
                </div>
              )}

            {filteredGroups.length === 0 ? (
              <div className="py-6 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
                Không tìm thấy từ khóa nào khớp với “{localQuery || initialQuery}”.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredGroups.map((group, gIdx) => (
                  <div
                    key={`${group.titleVi}-${gIdx}`}
                    className="rounded-xl border p-4 space-y-3"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                  >
                    <div className="border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                      <h3 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                        {group.titleVi}
                      </h3>
                      {group.titleEn && group.titleEn !== group.titleVi && (
                        <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                          {group.titleEn}
                        </p>
                      )}
                    </div>

                    <ul className="space-y-3">
                      {group.items.map((item, idx) => (
                        <li key={`${item.term}-${idx}`} className="space-y-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                            <div className="min-w-0 flex flex-wrap items-baseline gap-x-1.5">
                              <span
                                className={`text-[13.5px] font-semibold ${
                                  isCodeLikeTerm(item.term) ? 'font-mono-tabular' : ''
                                }`}
                                style={{ color: 'var(--ink)' }}
                              >
                                {item.term}
                              </span>
                              {item.termVi && item.termVi !== item.term && (
                                <span className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                                  ({item.termVi})
                                </span>
                              )}
                            </div>

                            {item.lessonSlug && item.sectionIndex != null && item.lessonIndex != null && (
                              <Link
                                to={ROUTES.lessonPath(courseId, item.lessonSlug)}
                                title={item.lessonTitleVi || item.lessonTitle || 'Mở bài học liên quan'}
                                className="font-mono-tabular shrink-0 rounded px-1.5 py-0.5 text-[11px] font-medium no-underline transition-colors hover:underline"
                                style={{
                                  backgroundColor: 'var(--accent-soft)',
                                  color: 'var(--accent)',
                                }}
                              >
                                Bài {item.sectionIndex}.{item.lessonIndex}
                              </Link>
                            )}
                          </div>

                          <p
                            className="text-[13px] leading-relaxed"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            {item.summaryVi}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);
