import React from 'react';
import { Compass, Filter, LayoutGrid, Route, Search } from 'lucide-react';
import { FILTER_ALL } from '../../constants/academy';
import type { JourneySection, SourceScope } from '../../lib/courseSections';
import { shortCategoryLabel, shortCertLabel, shortRoleLabel } from '../../lib/tracks';
import type { CertificationSpec, RoleSpec } from '../../types/academy';
import { CustomSelect } from '../CustomSelect';

export type ProgressFilter = 'all' | 'active' | 'review' | 'done';

interface HomeFilterBarProps {
  sourceScope: SourceScope;
  sourceCounts: { total: number; publicCount: number; partnerCount: number; newCount: number };
  isJourneyMode: boolean;
  queryText: string;
  trackFilter: string;
  progressFilter: ProgressFilter;
  selectedCategory: string;
  certs: CertificationSpec[];
  roles: RoleSpec[];
  journeySections: JourneySection[];
  categories: [string, number][];
  scopedCoursesCount: number;
  filteredCoursesCount: number;
  hasActiveFilters: boolean;
  onScopeChange: (scope: SourceScope) => void;
  onSwitchToJourneyMode: () => void;
  onSwitchToGridMode: () => void;
  onQueryChange: (val: string) => void;
  onTrackFilterChange: (val: string) => void;
  onProgressFilterChange: (val: ProgressFilter) => void;
  onCategoryChange: (cat: string) => void;
  onResetAllFilters: () => void;
}

export const HomeFilterBar: React.FC<HomeFilterBarProps> = ({
  sourceScope,
  sourceCounts,
  isJourneyMode,
  queryText,
  trackFilter,
  progressFilter,
  selectedCategory,
  certs,
  roles,
  journeySections,
  categories,
  scopedCoursesCount,
  filteredCoursesCount,
  hasActiveFilters,
  onScopeChange,
  onSwitchToJourneyMode,
  onSwitchToGridMode,
  onQueryChange,
  onTrackFilterChange,
  onProgressFilterChange,
  onCategoryChange,
  onResetAllFilters,
}) => {
  const scopeTabs: { id: SourceScope; short: string; extra?: string; mobileCount?: string }[] = [
    { id: 'all', short: `Tất cả (${sourceCounts.total})` },
    {
      id: 'public',
      short: 'Claude Academy',
      extra: ` (${sourceCounts.publicCount})`,
      mobileCount: ` (${sourceCounts.publicCount})`,
    },
    {
      id: 'partner',
      short: 'Partner',
      extra: ` Academy · Chứng chỉ (${sourceCounts.partnerCount})`,
      mobileCount: ` (${sourceCounts.partnerCount})`,
    },
    {
      id: 'new',
      short: 'Mới',
      extra: ` trên Academy (${sourceCounts.newCount})`,
      mobileCount: ` (${sourceCounts.newCount})`,
    },
  ];

  return (
    <section id="catalog-controls" className="py-5 space-y-3 scroll-mt-16">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className="flex w-full sm:w-auto sm:flex-wrap overflow-x-auto sm:overflow-visible no-scrollbar rounded-lg border p-1 gap-1 self-start"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
            role="tablist"
            aria-label="Nguồn khóa học"
          >
            {scopeTabs.map((tab) => {
              const active = sourceScope === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onScopeChange(tab.id)}
                  className="shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--surface)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                    boxShadow: active ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                  }}
                >
                  {tab.short}
                  {tab.extra && (
                    <>
                      <span className="hidden sm:inline">{tab.extra}</span>
                      <span className="sm:hidden">{tab.mobileCount}</span>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex rounded-lg border p-1 gap-0.5 shrink-0"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
            role="group"
            aria-label="Chế độ hiển thị"
          >
            <button
              type="button"
              onClick={onSwitchToJourneyMode}
              aria-pressed={isJourneyMode}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: isJourneyMode ? 'var(--surface)' : 'transparent',
                color: isJourneyMode ? 'var(--accent)' : 'var(--ink-secondary)',
                boxShadow: isJourneyMode ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
              }}
            >
              <Route className="h-3.5 w-3.5" />
              <span>Theo lộ trình</span>
            </button>
            <button
              type="button"
              onClick={onSwitchToGridMode}
              aria-pressed={!isJourneyMode}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: !isJourneyMode ? 'var(--surface)' : 'transparent',
                color: !isJourneyMode ? 'var(--accent)' : 'var(--ink-secondary)',
                boxShadow: !isJourneyMode ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
              }}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Tất cả</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center text-xs">
          <div className="relative w-full sm:w-auto">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
            />
            <input
              type="text"
              value={queryText}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Lọc tên, mã khóa, từ khóa..."
              aria-label="Lọc nhanh khóa học"
              className="min-h-[36px] sm:min-h-[34px] w-full sm:w-52 rounded-md border pl-8 pr-2.5 py-1 text-xs outline-none"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            />
          </div>

          <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
            <CustomSelect
              ariaLabel="Lọc theo Chứng chỉ hoặc Vai trò"
              value={trackFilter}
              onChange={onTrackFilterChange}
              active={trackFilter !== FILTER_ALL}
              minMenuWidth={250}
              className="w-full min-w-0 sm:w-auto sm:max-w-[210px]"
              triggerClassName="min-h-[36px] sm:min-h-[34px]"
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

            <CustomSelect
              ariaLabel="Lọc theo tiến độ học"
              value={progressFilter}
              onChange={(v) => onProgressFilterChange(v as ProgressFilter)}
              active={progressFilter !== 'all'}
              align="right"
              minMenuWidth={190}
              className="w-full min-w-0 sm:w-auto"
              triggerClassName="min-h-[36px] sm:min-h-[34px]"
              options={[
                { value: 'all', label: 'Mọi trạng thái học' },
                { value: 'active', label: 'Đang học dở' },
                { value: 'review', label: 'Có bài cần ôn lại' },
                { value: 'done', label: 'Đã hoàn thành' },
              ]}
            />
          </div>
        </div>
      </div>

      {isJourneyMode ? (
        journeySections.length > 1 && (
          <nav
            aria-label="Lối tắt vùng học"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            <span
              className="inline-flex shrink-0 items-center gap-1 mr-1 text-xs"
              style={{ color: 'var(--ink-muted)' }}
            >
              <Compass className="h-3.5 w-3.5" />
              Vùng học:
            </span>
            {journeySections.map((sec, idx) => (
              <a
                key={sec.id}
                href={`#journey-${sec.id}`}
                className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium no-underline transition-colors hover:border-[var(--accent)]"
                style={{
                  borderColor: idx === 0 ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: idx === 0 ? 'var(--accent-soft)' : 'var(--surface)',
                  color: idx === 0 ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                <span className="font-mono-tabular opacity-75">{idx + 1}.</span>
                <span>{sec.shortLabel}</span>
                <span className="font-mono-tabular text-[11px] opacity-75">
                  ({sec.totalBadgeCount ?? sec.courses.length})
                </span>
              </a>
            ))}
          </nav>
        )
      ) : (
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <span
              className="inline-flex shrink-0 items-center gap-1 mr-1 text-xs"
              style={{ color: 'var(--ink-muted)' }}
            >
              <Filter className="h-3.5 w-3.5" />
              Nhóm:
            </span>
            <button
              type="button"
              onClick={() => onCategoryChange(FILTER_ALL)}
              className="shrink-0 whitespace-nowrap min-h-[32px] rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
              style={{
                borderColor: selectedCategory === FILTER_ALL ? 'var(--accent)' : 'var(--border)',
                backgroundColor:
                  selectedCategory === FILTER_ALL ? 'var(--accent-soft)' : 'var(--surface)',
                color:
                  selectedCategory === FILTER_ALL ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              Tất cả ({scopedCoursesCount})
            </button>
            {categories.map(([cat, count]) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className="shrink-0 whitespace-nowrap min-h-[32px] rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {shortCategoryLabel(cat)} ({count})
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <div
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-tint)',
                color: 'var(--ink-secondary)',
              }}
            >
              <span>
                Đang hiển thị{' '}
                <strong className="font-mono-tabular" style={{ color: 'var(--ink)' }}>
                  {filteredCoursesCount}
                </strong>{' '}
                / {scopedCoursesCount} khóa học khớp bộ lọc
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onResetAllFilters}
                  className="font-medium hover:underline"
                  style={{ color: 'var(--ink)' }}
                >
                  Đặt lại bộ lọc
                </button>
                <button
                  type="button"
                  onClick={onSwitchToJourneyMode}
                  className="font-semibold hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  Quay lại chế độ Lộ trình
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
