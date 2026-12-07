import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { ScrollText, Search, X } from 'lucide-react';
import { CourseCheatSheet } from '../components/CourseCheatSheet';
import { CustomSelect } from '../components/CustomSelect';
import { ErrorBanner } from '../components/ErrorBanner';
import { PageSkeleton } from '../components/PageSkeleton';
import { DEFAULT_STATS, FILTER_ALL } from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import { fetchCheatSheetsIndex } from '../lib/data';
import { shortCategoryLabel, shortCertLabel, shortRoleLabel } from '../lib/tracks';
import type { CheatSheetIndexEntry } from '../types/academy';

type SourceScope = 'all' | 'public' | 'partner';

export const CheatSheetsPage: React.FC = () => {
  const { catalog, error: catalogError } = useCatalog();
  const [entries, setEntries] = useState<CheatSheetIndexEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [queryText, setQueryText] = useState('');
  const deferredQuery = useDeferredValue(queryText);
  const [sourceScope, setSourceScope] = useState<SourceScope>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>(FILTER_ALL);
  const [trackFilter, setTrackFilter] = useState<string>(FILTER_ALL);
  const [allExpanded, setAllExpanded] = useState(false);
  const [expandGeneration, setExpandGeneration] = useState(0);

  usePageMeta(
    'Thư viện Cheat Sheet',
    'Tra cứu nhanh từ khóa, khái niệm cốt lõi và lệnh quan trọng của trọn bộ 80 khóa học Claude Academy song ngữ EN / VI.'
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError('');
    fetchCheatSheetsIndex()
      .then((data) => {
        if (!cancelled) setEntries(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : 'Không tải được dữ liệu Cheat Sheet.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const sourceCounts = useMemo(() => {
    let publicCount = 0;
    let partnerCount = 0;
    let totalTerms = 0;
    for (const e of entries) {
      if (e.isPartner) partnerCount++;
      else publicCount++;
      totalTerms += e.cheatSheet.totalItems;
    }
    return { total: entries.length, publicCount, partnerCount, totalTerms };
  }, [entries]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const e of entries) {
      if (sourceScope === 'public' && e.isPartner) continue;
      if (sourceScope === 'partner' && !e.isPartner) continue;
      counts.set(e.category, (counts.get(e.category) || 0) + 1);
    }
    return Array.from(counts.entries());
  }, [entries, sourceScope]);

  const filteredEntries = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return entries.filter((e) => {
      if (sourceScope === 'public' && e.isPartner) return false;
      if (sourceScope === 'partner' && !e.isPartner) return false;
      if (selectedCategory !== FILTER_ALL && e.category !== selectedCategory) return false;

      if (trackFilter !== FILTER_ALL) {
        if (trackFilter.startsWith('cert:')) {
          if (!e.certifications.includes(trackFilter.slice(5))) return false;
        } else if (trackFilter.startsWith('role:')) {
          if (!e.roles.includes(trackFilter.slice(5))) return false;
        }
      }

      if (!q) return true;

      const courseHay = `${e.code} ${e.title} ${e.titleVi} ${e.category} ${e.cheatSheet.summaryVi}`.toLowerCase();
      if (courseHay.includes(q)) return true;

      for (const grp of e.cheatSheet.groups) {
        if (`${grp.titleVi} ${grp.titleEn || ''}`.toLowerCase().includes(q)) return true;
        for (const it of grp.items) {
          const itemHay = `${it.term} ${it.termVi || ''} ${it.summaryVi}`.toLowerCase();
          if (itemHay.includes(q)) return true;
        }
      }
      return false;
    });
  }, [entries, sourceScope, selectedCategory, trackFilter, deferredQuery]);

  if (catalogError || loadError) {
    return <ErrorBanner message={catalogError || loadError} />;
  }

  if (loading && entries.length === 0) {
    return <PageSkeleton />;
  }

  const certs = catalog?.certifications || [];
  const roles = catalog?.roles || [];
  const hasActiveFilters =
    Boolean(queryText.trim()) ||
    sourceScope !== 'all' ||
    selectedCategory !== FILTER_ALL ||
    trackFilter !== FILTER_ALL;

  const toggleAllExpanded = () => {
    setAllExpanded((v) => !v);
    setExpandGeneration((g) => g + 1);
  };

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6 sm:py-10">
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em]"
              style={{ color: 'var(--accent)' }}
            >
              <ScrollText className="h-3.5 w-3.5" />
              <span>Từ điển & Bảng tra nhanh toàn khóa</span>
            </p>
            <h1 className="font-serif-editorial mt-2 text-3xl font-medium sm:text-4xl">
              Thư viện Cheat Sheet · {sourceCounts.total || DEFAULT_STATS.TOTAL_COURSES} Khóa học
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Tóm tắt toàn bộ từ khóa, khái niệm cốt lõi, lệnh và API quan trọng của từng khóa học để
              bạn quét nhanh nội dung trước khi học hoặc tra cứu ôn tập.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="card-elevated px-4 py-2.5">
              <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                Khóa có Cheat Sheet
              </div>
              <div className="font-mono-tabular mt-0.5 text-lg font-semibold">
                {sourceCounts.total}
              </div>
            </div>
            <div className="card-elevated px-4 py-2.5">
              <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                Tổng từ khóa cốt lõi
              </div>
              <div className="font-mono-tabular mt-0.5 text-lg font-semibold">
                {sourceCounts.totalTerms}
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="py-5 space-y-3">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `Tất cả (${sourceCounts.total})` },
                { id: 'public', label: `Public (${sourceCounts.publicCount})` },
                { id: 'partner', label: `Partner (${sourceCounts.partnerCount})` },
              ] as const
            ).map((tab) => {
              const active = sourceScope === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSourceScope(tab.id);
                    setSelectedCategory(FILTER_ALL);
                  }}
                  className="min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                style={{ color: 'var(--ink-muted)' }}
              />
              <input
                type="text"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Tìm từ khóa, lệnh, tên khóa..."
                aria-label="Tìm kiếm trong thư viện Cheat Sheet"
                className="min-h-[36px] w-full rounded-lg border pl-8 pr-8 text-xs outline-none"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              />
              {queryText && (
                <button
                  type="button"
                  onClick={() => setQueryText('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <CustomSelect
              ariaLabel="Lọc theo danh mục"
              value={selectedCategory}
              onChange={setSelectedCategory}
              active={selectedCategory !== FILTER_ALL}
              minMenuWidth={210}
              triggerClassName="min-h-[36px]"
              options={[
                { value: FILTER_ALL, label: 'Tất cả danh mục' },
                ...categories.map(([cat, count]) => ({
                  value: cat,
                  label: shortCategoryLabel(cat),
                  badge: count,
                })),
              ]}
            />

            <CustomSelect
              ariaLabel="Lọc theo Chứng chỉ hoặc Vai trò"
              value={trackFilter}
              onChange={setTrackFilter}
              active={trackFilter !== FILTER_ALL}
              minMenuWidth={250}
              className="sm:max-w-[210px]"
              triggerClassName="min-h-[36px]"
              options={[{ value: FILTER_ALL, label: 'Tất cả Chứng chỉ & Vai trò' }]}
              groups={[
                {
                  label: 'Chứng chỉ & Huy hiệu',
                  options: certs.map((c) => ({
                    value: `cert:${c.id}`,
                    label: shortCertLabel(c.id),
                    badge: c.courseCount,
                  })),
                },
                {
                  label: 'Vai trò (Roles)',
                  options: roles.map((r) => ({
                    value: `role:${r.id}`,
                    label: `Role: ${shortRoleLabel(r.id)}`,
                    badge: r.courseCount,
                  })),
                },
              ]}
            />

            <button
              type="button"
              onClick={toggleAllExpanded}
              className="min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              {allExpanded ? 'Thu gọn tất cả' : 'Mở rộng tất cả'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <span>
            Hiển thị <strong className="font-mono-tabular" style={{ color: 'var(--ink)' }}>{filteredEntries.length}</strong> / {entries.length} khóa học
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setQueryText('');
                setSourceScope('all');
                setSelectedCategory(FILTER_ALL);
                setTrackFilter(FILTER_ALL);
              }}
              className="font-medium underline hover:opacity-80"
              style={{ color: 'var(--accent)' }}
            >
              Đặt lại bộ lọc
            </button>
          )}
        </div>
      </section>

      {filteredEntries.length === 0 ? (
        <div
          className="rounded-xl border p-12 text-center text-sm space-y-3"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface)',
            color: 'var(--ink-secondary)',
          }}
        >
          <p>Không tìm thấy Cheat Sheet nào khớp với bộ lọc hiện tại.</p>
        </div>
      ) : (
        <div className="space-y-4 pb-6">
          {filteredEntries.map((entry) => (
            <CourseCheatSheet
              key={`${entry.courseId}-${expandGeneration}`}
              courseId={entry.courseId}
              courseCode={entry.code}
              courseTitle={entry.titleVi || entry.title}
              cheatSheet={entry.cheatSheet}
              defaultExpanded={allExpanded || Boolean(deferredQuery.trim())}
              initialQuery={deferredQuery}
              showHeaderLink
            />
          ))}
        </div>
      )}
    </div>
  );
};
