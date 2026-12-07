import React from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  ChevronDown,
  ChevronRight,
  LogIn,
  LogOut,
  ScrollText,
  User as UserIcon,
} from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import type { SyncStatus } from '../../types/academy';
import {
  activeStyle,
  type DropdownKey,
  getUserInitials,
  type MobileNavGroup,
  type SubmenuItem,
  SYNC_DOT_COLORS,
  SYNC_STATUS_LABELS,
} from './navConfig';

interface MobileNavDrawerProps {
  user: { id: string; name: string; email: string } | null;
  isPending: boolean;
  syncStatus: SyncStatus;
  signingOut: boolean;
  isCheatSheetsActive: boolean;
  isDashboardActive: boolean;
  totalCoursesCount: number;
  totalLessonsCount: number;
  completedTotal: number;
  expandedMobileGroup: DropdownKey | null;
  mobileGroups: MobileNavGroup[];
  submenus: Record<DropdownKey, SubmenuItem[]>;
  isSubmenuItemActive: (to: string) => boolean;
  onToggleGroup: (key: DropdownKey) => void;
  onClose: () => void;
  onSignOut: () => Promise<void>;
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  user,
  isPending,
  syncStatus,
  signingOut,
  isCheatSheetsActive,
  isDashboardActive,
  totalCoursesCount,
  totalLessonsCount,
  completedTotal,
  expandedMobileGroup,
  mobileGroups,
  submenus,
  isSubmenuItemActive,
  onToggleGroup,
  onClose,
  onSignOut,
}) => {
  const syncDotColor = SYNC_DOT_COLORS[syncStatus];

  return (
    <>
      <div
        className="fixed inset-0 top-14 z-30 bg-black/40 md:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        className="relative z-40 border-t px-4 py-3.5 space-y-3 md:hidden max-h-[calc(100dvh-56px)] overflow-y-auto shadow-xl"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        aria-label="Menu di động"
      >
        {isPending ? (
          <div className="h-16 animate-pulse rounded-xl" style={{ backgroundColor: 'var(--bg-subtle)' }} />
        ) : user ? (
          <div
            className="rounded-xl border p-3.5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
          >
            <div className="flex items-center gap-3">
              <span
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                {getUserInitials(user.name)}
                <span
                  className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface-tint)] ${
                    syncStatus === 'syncing' ? 'animate-pulse' : ''
                  }`}
                  style={{ backgroundColor: syncDotColor }}
                />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                    {user.name}
                  </span>
                  <span
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-medium"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        syncStatus === 'syncing' ? 'animate-pulse' : ''
                      }`}
                      style={{ backgroundColor: syncDotColor }}
                    />
                    <span>{SYNC_STATUS_LABELS[syncStatus]}</span>
                  </span>
                </div>
                <div className="truncate text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  {user.email}
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link
                to={ROUTES.ACCOUNT}
                onClick={onClose}
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold no-underline"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <UserIcon className="h-3.5 w-3.5 shrink-0" />
                <span>Tài khoản</span>
              </Link>
              <button
                type="button"
                disabled={signingOut}
                onClick={() => void onSignOut()}
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
                style={{
                  borderColor: 'rgba(201, 100, 66, 0.35)',
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                <LogOut className="h-3.5 w-3.5 shrink-0" />
                <span>{signingOut ? 'Đang thoát...' : 'Đăng xuất'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div
            className="rounded-xl border p-3.5 space-y-2.5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-tint)' }}
          >
            <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Đăng nhập để đồng bộ tiến độ giữa điện thoại và máy tính.
            </p>
            <Link
              to={ROUTES.ACCOUNT}
              onClick={onClose}
              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white no-underline"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <LogIn className="h-4 w-4 shrink-0" />
              <span>Đăng nhập / Đăng ký</span>
            </Link>
          </div>
        )}

        <Link
          to={ROUTES.CHEATSHEETS}
          onClick={onClose}
          className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 no-underline transition-colors"
          style={{
            borderColor: isCheatSheetsActive ? 'var(--accent)' : 'var(--border)',
            backgroundColor: isCheatSheetsActive ? 'var(--accent-soft)' : 'var(--bg)',
            color: isCheatSheetsActive ? 'var(--accent)' : 'var(--ink)',
          }}
        >
          <span className="inline-flex items-center gap-2.5 text-sm font-medium">
            <ScrollText className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span>Thư viện Cheat Sheet</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="font-mono-tabular rounded-md border px-2 py-0.5 text-[11px] font-medium"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              {totalCoursesCount} khóa
            </span>
            <ChevronRight className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
          </span>
        </Link>

        <Link
          to={ROUTES.DASHBOARD}
          onClick={onClose}
          className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 no-underline transition-colors"
          style={{
            borderColor: isDashboardActive ? 'var(--accent)' : 'var(--border)',
            backgroundColor: isDashboardActive ? 'var(--accent-soft)' : 'var(--bg)',
            color: isDashboardActive ? 'var(--accent)' : 'var(--ink)',
          }}
        >
          <span className="inline-flex items-center gap-2.5 text-sm font-medium">
            <BarChart3 className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span>Tiến độ & Sổ tay</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="font-mono-tabular rounded-md border px-2 py-0.5 text-[11px] font-medium"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              {completedTotal}/{totalLessonsCount} bài
            </span>
            <ChevronRight className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
          </span>
        </Link>

        <div className="space-y-2">
          {mobileGroups.map((group) => {
            const isOpen = expandedMobileGroup === group.key;
            const items = submenus[group.key];
            return (
              <div
                key={group.key}
                className="overflow-hidden rounded-xl border"
                style={{
                  borderColor: group.active && isOpen ? 'var(--border-strong)' : 'var(--border)',
                  backgroundColor: 'var(--bg)',
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => onToggleGroup(group.key)}
                  className="flex min-h-[44px] w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left"
                  style={{ color: 'var(--ink)' }}
                >
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                    {group.icon}
                    <span>{group.title}</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="font-mono-tabular rounded px-1.5 py-0.5 text-[11px]"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-muted)' }}
                    >
                      {items.length}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      style={{ color: 'var(--ink-muted)' }}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="border-t p-1.5 space-y-0.5"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                  >
                    {items.map((item) => {
                      const itemActive = isSubmenuItemActive(item.to);
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={onClose}
                          className="flex min-h-[40px] items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] font-medium no-underline transition-colors"
                          style={activeStyle(itemActive, 'var(--ink)')}
                        >
                          {item.icon}
                          <span className="min-w-0 flex-1 truncate">{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>
    </>
  );
};
