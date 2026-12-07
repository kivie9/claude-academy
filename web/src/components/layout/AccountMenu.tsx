import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, ChevronDown, Download, LogOut, RefreshCw, User as UserIcon } from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import type { SyncStatus } from '../../types/academy';
import { getUserInitials, SYNC_DOT_COLORS, SYNC_STATUS_LABELS } from './navConfig';

interface AccountMenuProps {
  menuRef: React.RefObject<HTMLDivElement | null>;
  user: { id: string; name: string; email: string } | null;
  isPending: boolean;
  isAccountActive: boolean;
  accountMenuOpen: boolean;
  signingOut: boolean;
  syncStatus: SyncStatus;
  completedTotal: number;
  totalLessonsCount: number;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onSyncNow: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

export const AccountMenu: React.FC<AccountMenuProps> = ({
  menuRef,
  user,
  isPending,
  isAccountActive,
  accountMenuOpen,
  signingOut,
  syncStatus,
  completedTotal,
  totalLessonsCount,
  onToggleMenu,
  onCloseMenu,
  onSyncNow,
  onSignOut,
}) => {
  const syncDotColor = SYNC_DOT_COLORS[syncStatus];

  if (isPending) {
    return (
      <div
        className="hidden sm:inline-flex h-8 w-20 animate-pulse rounded-lg"
        style={{ backgroundColor: 'var(--bg-subtle)' }}
      />
    );
  }

  if (!user) {
    return (
      <Link
        to={ROUTES.ACCOUNT}
        className={`hidden sm:inline-flex h-8 items-center rounded-lg border px-3 text-xs font-medium no-underline whitespace-nowrap transition-colors ${
          isAccountActive ? '' : 'header-hover'
        }`}
        style={{
          borderColor: isAccountActive ? 'var(--accent)' : 'var(--border)',
          backgroundColor: isAccountActive ? 'var(--accent-soft)' : 'var(--surface)',
          color: isAccountActive ? 'var(--accent)' : 'var(--ink)',
        }}
        title="Đăng nhập để đồng bộ tiến độ"
      >
        <span>Đăng nhập</span>
      </Link>
    );
  }

  return (
    <div ref={menuRef} className="relative hidden sm:block">
      <button
        type="button"
        onClick={onToggleMenu}
        aria-expanded={accountMenuOpen}
        aria-haspopup="menu"
        title={`Tài khoản: ${user.email} (${SYNC_STATUS_LABELS[syncStatus]})`}
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border pl-1 pr-2 text-xs font-medium whitespace-nowrap transition-colors"
        style={{
          borderColor: accountMenuOpen ? 'var(--accent)' : 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
        }}
      >
        <span
          className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold"
          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
        >
          {getUserInitials(user.name)}
          <span
            className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full ring-2 ring-[var(--surface)] ${
              syncStatus === 'syncing' ? 'animate-pulse' : ''
            }`}
            style={{ backgroundColor: syncDotColor }}
          />
        </span>
        <span className="hidden xl:inline max-w-[96px] truncate">{user.name}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
            accountMenuOpen ? 'rotate-180' : ''
          }`}
          style={{ color: 'var(--ink-muted)' }}
        />
      </button>

      {accountMenuOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-1.5 w-72 rounded-xl border p-2"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-card-hover)',
          }}
        >
          <div className="rounded-lg p-2.5" style={{ backgroundColor: 'var(--surface-tint)' }}>
            <div className="flex items-center gap-2.5">
              <span
                className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                {getUserInitials(user.name)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  {user.name}
                </div>
                <div className="truncate text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {user.email}
                </div>
              </div>
            </div>
            <div
              className="mt-2.5 flex items-center justify-between gap-2 border-t pt-2 text-[11.5px]"
              style={{ borderColor: 'var(--border)' }}
            >
              <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--ink-secondary)' }}>
                <span
                  className={`h-2 w-2 rounded-full shrink-0 ${
                    syncStatus === 'syncing' ? 'animate-pulse' : ''
                  }`}
                  style={{ backgroundColor: syncDotColor }}
                />
                <span>{SYNC_STATUS_LABELS[syncStatus]}</span>
              </span>
              <button
                type="button"
                onClick={() => void onSyncNow()}
                disabled={syncStatus === 'syncing'}
                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium header-hover disabled:opacity-50"
                style={{ color: 'var(--accent)' }}
                title="Đồng bộ ngay"
              >
                <RefreshCw className={`h-3 w-3 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                <span>Đồng bộ</span>
              </button>
            </div>
          </div>

          <div className="mt-1.5 space-y-0.5">
            <Link
              to={ROUTES.ACCOUNT}
              onClick={onCloseMenu}
              role="menuitem"
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium no-underline transition-colors header-hover"
              style={{ color: 'var(--ink)' }}
            >
              <UserIcon className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />
              <span>Quản lý tài khoản & Đổi mật khẩu</span>
            </Link>
            <Link
              to={ROUTES.DASHBOARD}
              onClick={onCloseMenu}
              role="menuitem"
              className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs font-medium no-underline transition-colors header-hover"
              style={{ color: 'var(--ink)' }}
            >
              <span className="inline-flex items-center gap-2.5">
                <BarChart3 className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />
                <span>Tiến độ & Sổ tay</span>
              </span>
              <span className="font-mono-tabular text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                {completedTotal}/{totalLessonsCount} bài
              </span>
            </Link>
            <Link
              to={`${ROUTES.DASHBOARD}?tab=offline`}
              onClick={onCloseMenu}
              role="menuitem"
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium no-underline transition-colors header-hover"
              style={{ color: 'var(--ink)' }}
            >
              <Download className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />
              <span>Học Offline & Cài app</span>
            </Link>
          </div>

          <div className="mt-1.5 border-t pt-1.5" style={{ borderColor: 'var(--border)' }}>
            <button
              type="button"
              role="menuitem"
              disabled={signingOut}
              onClick={() => void onSignOut()}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors header-hover disabled:opacity-50"
              style={{ color: 'var(--accent)' }}
            >
              <LogOut className="h-4 w-4 shrink-0" />
              <span>{signingOut ? 'Đang đăng xuất...' : 'Đăng xuất'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
