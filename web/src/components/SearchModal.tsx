import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FileQuestion,
  Search,
  Video,
  X,
} from 'lucide-react';
import { DEFAULT_STATS, ROUTES, SEARCH_CONFIG, UI_TIMING } from '../constants/academy';
import { fetchSearchIndex } from '../lib/data';
import type { SearchIndexItem } from '../types/academy';

interface SearchModalProps {
  onClose: () => void;
}

interface IndexedSearchItem {
  item: SearchIndexItem;
  titleLow: string;
  titleViLow: string;
  courseLow: string;
  headLow: string;
  haystack: string;
}

export const SearchModal: React.FC<SearchModalProps> = React.memo(({ onClose }) => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [items, setItems] = useState<SearchIndexItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    fetchSearchIndex()
      .then((data) => {
        if (!cancelled) setItems(data);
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

  const indexedItems = useMemo<IndexedSearchItem[]>(() => {
    return items.map((it) => {
      const titleLow = it.lessonTitle.toLowerCase();
      const titleViLow = (it.lessonTitleVi || '').toLowerCase();
      const courseLow = it.courseTitle.toLowerCase();
      const secLow = it.sectionTitle.toLowerCase();
      const headLow = it.headings.join(' ').toLowerCase();
      const excerptLow = it.excerpt.toLowerCase();
      return {
        item: it,
        titleLow,
        titleViLow,
        courseLow,
        headLow,
        haystack: `${it.courseCode} ${courseLow} ${secLow} ${titleLow} ${titleViLow} ${headLow} ${excerptLow}`,
      };
    });
  }, [items]);

  const results = useMemo<SearchIndexItem[]>(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return items.slice(0, SEARCH_CONFIG.DEFAULT_LIMIT);

    const terms = q.split(/\s+/).filter(Boolean);
    const { WEIGHTS } = SEARCH_CONFIG;
    const scored: { item: SearchIndexItem; score: number }[] = [];

    for (const entry of indexedItems) {
      if (!terms.every((t) => entry.haystack.includes(t))) continue;

      let score = WEIGHTS.BASE;
      if (entry.titleLow.includes(q) || entry.titleViLow.includes(q)) {
        score += WEIGHTS.EXACT_TITLE;
      }
      if (terms.every((t) => entry.titleLow.includes(t))) {
        score += WEIGHTS.ALL_TITLE_TERMS;
      }
      if (entry.courseLow.includes(q)) {
        score += WEIGHTS.COURSE_MATCH;
      }
      if (entry.headLow.includes(q)) {
        score += WEIGHTS.HEADING_MATCH;
      }
      scored.push({ item: entry.item, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, SEARCH_CONFIG.MAX_RESULTS).map((s) => s.item);
  }, [items, indexedItems, deferredQuery]);

  useEffect(() => {
    setActiveIdx(0);
  }, [deferredQuery]);

  useEffect(() => {
    itemRefs.current[activeIdx]?.scrollIntoView({ block: 'nearest' });
  }, [activeIdx]);

  const handleSelect = (item: SearchIndexItem): void => {
    onClose();
    navigate(ROUTES.lessonPath(item.courseId, item.lessonSlug));
  };

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((prev) => Math.min(prev + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && results[activeIdx]) {
      e.preventDefault();
      handleSelect(results[activeIdx]);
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
            placeholder="Tìm theo tên bài học, từ khóa kỹ thuật (CLAUDE.md, MCP, tool use, evals...)..."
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
          ) : results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
              Không tìm thấy bài học phù hợp với từ khóa “{query}”.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((it, idx) => {
                const active = idx === activeIdx;
                return (
                  <li key={`${it.courseId}/${it.lessonSlug}`} role="option" aria-selected={active}>
                    <button
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => handleSelect(it)}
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
            Tìm kiếm tức thì trên toàn bộ {items.length || DEFAULT_STATS.TOTAL_LESSONS} bài học
          </span>
          <span className="hidden sm:inline font-mono-tabular">
            ↑↓ Di chuyển · Enter Mở · Esc Đóng
          </span>
        </div>
      </div>
    </div>
  );
});
