import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FileQuestion,
  ScrollText,
  Search,
  Video,
  X,
} from 'lucide-react';
import { DEFAULT_STATS, ROUTES, UI_TIMING } from '../constants/academy';
import {
  type CheatSheetTermHit,
  type IndexedSearchItem,
  loadIndexedSearchData,
  searchCheatSheetTerms,
  searchLessons,
  type UnifiedResult,
} from '../lib/search';
import type { SearchIndexItem } from '../types/academy';

interface SearchModalProps {
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = React.memo(({ onClose }) => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [items, setItems] = useState<SearchIndexItem[]>([]);
  const [indexedItems, setIndexedItems] = useState<IndexedSearchItem[]>([]);
  const [termHits, setTermHits] = useState<CheatSheetTermHit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    loadIndexedSearchData()
      .then((bundle) => {
        if (cancelled) return;
        setItems(bundle.items);
        setIndexedItems(bundle.indexedItems);
        setTermHits(bundle.termHits);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Không tải được chỉ mục tìm kiếm.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    const focusTimer = window.setTimeout(
      () => inputRef.current?.focus(),
      UI_TIMING.SEARCH_FOCUS_DELAY_MS
    );

    const onWindowKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onWindowKeyDown);

    return () => {
      cancelled = true;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onWindowKeyDown);
    };
  }, [onClose]);

  const cheatSheetResults = useMemo(
    () => searchCheatSheetTerms(termHits, deferredQuery),
    [termHits, deferredQuery]
  );

  const results = useMemo(
    () => searchLessons(items, indexedItems, deferredQuery),
    [items, indexedItems, deferredQuery]
  );

  const flatResults = useMemo<UnifiedResult[]>(() => {
    const list: UnifiedResult[] = [];
    for (const hit of cheatSheetResults) {
      list.push({ kind: 'cheatsheet', hit });
    }
    for (const item of results) {
      list.push({ kind: 'lesson', item });
    }
    return list;
  }, [cheatSheetResults, results]);

  useEffect(() => {
    setActiveIdx(0);
  }, [deferredQuery]);

  useEffect(() => {
    itemRefs.current[activeIdx]?.scrollIntoView({ block: 'nearest' });
  }, [activeIdx]);

  const handleSelectUnified = (entry: UnifiedResult): void => {
    onClose();
    if (entry.kind === 'cheatsheet') {
      const { courseId, item } = entry.hit;
      navigate(
        item.lessonSlug
          ? ROUTES.lessonPath(courseId, item.lessonSlug)
          : ROUTES.courseCheatSheetPath(courseId)
      );
    } else {
      navigate(ROUTES.lessonPath(entry.item.courseId, entry.item.lessonSlug));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((prev) => Math.min(prev + 1, Math.max(flatResults.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && flatResults[activeIdx]) {
      e.preventDefault();
      handleSelectUnified(flatResults[activeIdx]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label={`Tìm kiếm nhanh ${items.length || DEFAULT_STATS.TOTAL_LESSONS} bài học`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border shadow-2xl"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: 'var(--border)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài học hoặc từ khóa Cheat Sheet (CLAUDE.md, MCP, 4D Framework...)..."
            className="w-full bg-transparent text-[15px] outline-none placeholder:opacity-60"
            style={{ color: 'var(--ink)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="flex h-8 w-8 items-center justify-center rounded-md hover:opacity-80"
            style={{ color: 'var(--ink-muted)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-2" role="listbox" aria-label="Kết quả tìm kiếm">
          {error ? (
            <div className="px-4 py-8 text-center text-sm" style={{ color: 'var(--callout-ink)' }}>
              {error}
            </div>
          ) : loading && items.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
              Đang tải chỉ mục {DEFAULT_STATS.TOTAL_LESSONS} bài học...
            </div>
          ) : flatResults.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
              Không tìm thấy kết quả phù hợp với từ khóa “{query}”.
            </div>
          ) : (
            <div className="space-y-2">
              {cheatSheetResults.length > 0 && (
                <div>
                  <div
                    className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--accent)' }}
                  >
                    Từ khóa Cheat Sheet ({cheatSheetResults.length})
                  </div>
                  <ul className="space-y-1">
                    {cheatSheetResults.map((hit, idx) => {
                      const active = idx === activeIdx;
                      return (
                        <li
                          key={`cs-${hit.courseId}-${hit.item.term}-${idx}`}
                          role="option"
                          aria-selected={active}
                        >
                          <button
                            ref={(el) => {
                              itemRefs.current[idx] = el;
                            }}
                            type="button"
                            onClick={() => handleSelectUnified({ kind: 'cheatsheet', hit })}
                            onMouseEnter={() => setActiveIdx(idx)}
                            className="flex w-full items-start justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors"
                            style={{
                              backgroundColor: active ? 'var(--bg-subtle)' : 'transparent',
                            }}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10.5px] font-semibold"
                                  style={{
                                    backgroundColor: 'var(--accent-soft)',
                                    color: 'var(--accent)',
                                  }}
                                >
                                  <ScrollText className="h-3 w-3" />
                                  <span>Cheat Sheet</span>
                                </span>
                                <span
                                  className="font-mono-tabular text-[11px] font-medium"
                                  style={{ color: 'var(--ink-muted)' }}
                                >
                                  {hit.courseCode}
                                </span>
                                <span className="truncate text-xs" style={{ color: 'var(--ink-secondary)' }}>
                                  {hit.courseTitleVi || hit.courseTitle}
                                </span>
                              </div>
                              <div className="mt-1 flex flex-wrap items-baseline gap-2">
                                <span className="font-medium text-[15px]" style={{ color: 'var(--ink)' }}>
                                  {hit.item.term}
                                </span>
                                {hit.item.termVi && hit.item.termVi !== hit.item.term && (
                                  <span className="text-xs" style={{ color: 'var(--accent)' }}>
                                    ({hit.item.termVi})
                                  </span>
                                )}
                              </div>
                              <p
                                className="mt-0.5 line-clamp-1 text-xs"
                                style={{ color: 'var(--ink-muted)' }}
                              >
                                {hit.item.summaryVi}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {results.length > 0 && (
                <div>
                  {cheatSheetResults.length > 0 && (
                    <div
                      className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Bài học ({results.length})
                    </div>
                  )}
                  <ul className="space-y-1">
                    {results.map((it, lessonIdx) => {
                      const idx = cheatSheetResults.length + lessonIdx;
                      const active = idx === activeIdx;
                      return (
                        <li key={`${it.courseId}/${it.lessonSlug}`} role="option" aria-selected={active}>
                          <button
                            ref={(el) => {
                              itemRefs.current[idx] = el;
                            }}
                            type="button"
                            onClick={() => handleSelectUnified({ kind: 'lesson', item: it })}
                            onMouseEnter={() => setActiveIdx(idx)}
                            className="flex w-full items-start justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors"
                            style={{
                              backgroundColor: active ? 'var(--bg-subtle)' : 'transparent',
                            }}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className="font-mono-tabular rounded px-1.5 py-0.5 text-[11px] font-medium"
                                  style={{
                                    backgroundColor: 'var(--accent-soft)',
                                    color: 'var(--accent)',
                                  }}
                                >
                                  {it.courseCode}
                                </span>
                                <span className="truncate text-xs" style={{ color: 'var(--ink-secondary)' }}>
                                  {it.courseTitle} · {it.sectionTitle}
                                </span>
                                {it.isPartner && (
                                  <span
                                    className="rounded border px-1.5 py-0.2 text-[10px] font-medium"
                                    style={{
                                      borderColor: 'var(--border-strong)',
                                      backgroundColor: 'var(--bg-subtle)',
                                      color: 'var(--ink-secondary)',
                                    }}
                                  >
                                    Partner
                                  </span>
                                )}
                              </div>
                              <div className="mt-1 flex items-center gap-2">
                                <span className="font-medium text-[15px]" style={{ color: 'var(--ink)' }}>
                                  {it.lessonTitle}
                                </span>
                                {it.lessonTitleVi && (
                                  <span className="text-xs" style={{ color: 'var(--accent)' }}>
                                    ({it.lessonTitleVi})
                                  </span>
                                )}
                              </div>
                              {it.excerpt && (
                                <p
                                  className="mt-0.5 line-clamp-1 text-xs"
                                  style={{ color: 'var(--ink-muted)' }}
                                >
                                  {it.excerpt}
                                </p>
                              )}
                            </div>
                            <div
                              className="flex shrink-0 items-center gap-1.5 pt-1"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {it.hasUpdates && (
                                <span title="Có cập nhật SDK/Model mới">
                                  <AlertTriangle
                                    className="h-3.5 w-3.5"
                                    style={{ color: 'var(--callout-border)' }}
                                  />
                                </span>
                              )}
                              {it.hasVideo && (
                                <span title="Có video">
                                  <Video className="h-3.5 w-3.5" />
                                </span>
                              )}
                              {it.isQuiz ? (
                                <span title="Quiz">
                                  <FileQuestion className="h-3.5 w-3.5" />
                                </span>
                              ) : (
                                <BookOpen className="h-3.5 w-3.5" />
                              )}
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2 text-xs"
          style={{
            borderColor: 'var(--border)',
            color: 'var(--ink-muted)',
            backgroundColor: 'var(--bg-subtle)',
          }}
        >
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--success)' }} />
            Tìm kiếm tức thì trên {items.length || DEFAULT_STATS.TOTAL_LESSONS} bài học
            {termHits.length > 0 ? ` & ${termHits.length} từ khóa Cheat Sheet` : ''}
          </span>
          <span className="hidden sm:inline font-mono-tabular">
            ↑↓ Di chuyển · Enter Mở · Esc Đóng
          </span>
        </div>
      </div>
    </div>
  );
});
