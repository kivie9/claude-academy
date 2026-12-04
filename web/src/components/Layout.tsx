import React, { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookMarked,
  Compass,
  LogIn,
  Menu,
  Moon,
  Search,
  Sun,
  User as UserIcon,
  X,
} from 'lucide-react';
import {
  DEFAULT_STATS,
  FEATURED_COURSES,
  NAV_ITEMS,
  ROUTES,
  SITE_META,
} from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { useCompletedLessonsCount, useStudyPreferences } from '../hooks/useStudyStore';
import { useAuthSync } from '../lib/AuthSyncProvider';
import { updatePreferences } from '../lib/storage';
import type { SyncStatus } from '../types/academy';
import { SearchModal } from './SearchModal';

const NAV_ICONS: Record<(typeof NAV_ITEMS)[number]['iconKey'], React.ReactNode> = {
  courses: <BookMarked className="h-4 w-4 shrink-0" strokeWidth={1.6} />,
  certifications: <Award className="h-4 w-4 shrink-0" strokeWidth={1.6} />,
  roadmaps: <Compass className="h-4 w-4 shrink-0" strokeWidth={1.6} />,
  updates: <AlertTriangle className="h-4 w-4 shrink-0" strokeWidth={1.6} />,
  dashboard: <BarChart3 className="h-4 w-4 shrink-0" strokeWidth={1.6} />,
};

const SYNC_DOT_COLORS: Record<SyncStatus, string> = {
  guest: 'var(--ink-muted)',
  idle: 'var(--ink-muted)',
  offline: 'var(--ink-muted)',
  synced: 'var(--success)',
  syncing: 'var(--accent)',
  error: 'var(--callout-border)',
};

const navLinkClass = ({ isActive }: { isActive: boolean }): string =>
  `inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
    isActive ? '' : 'hover:opacity-80'
  }`;

const activeStyle = (active: boolean, inactiveColor: string): React.CSSProperties => ({
  color: active ? 'var(--accent)' : inactiveColor,
  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
});

export const Layout: React.FC = () => {
  const { catalog } = useCatalog();
  const prefs = useStudyPreferences();
  const completedTotal = useCompletedLessonsCount();
  const { user, syncStatus } = useAuthSync();
  const { pathname } = useLocation();

  const totalCoursesCount = catalog?.totalCourses ?? DEFAULT_STATS.TOTAL_COURSES;
  const totalLessonsCount = catalog?.totalLessons ?? DEFAULT_STATS.TOTAL_LESSONS;

  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDashboardRoute = pathname === ROUTES.DASHBOARD || pathname === ROUTES.NOTEBOOK;
  const syncDotColor = SYNC_DOT_COLORS[syncStatus];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const toggleTheme = useCallback(() => {
    updatePreferences({ theme: prefs.theme === 'dark' ? 'light' : 'dark' });
  }, [prefs.theme]);

  const handleCloseSearch = useCallback(() => {
    setSearchOpen(false);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
    >
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'var(--header-bg)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-4 lg:gap-5 min-w-0">
            <Link
              to={ROUTES.HOME}
              className="flex items-baseline gap-2 no-underline shrink-0 whitespace-nowrap"
              style={{ color: 'var(--ink)' }}
            >
              <span className="font-serif-editorial text-xl font-semibold tracking-tight">
                {SITE_META.NAME}
              </span>
              <span
                className="hidden xl:inline-block rounded border px-1.5 py-0.5 text-[11px] font-medium"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-secondary)',
                  backgroundColor: 'var(--bg-subtle)',
                }}
              >
                Song ngữ EN · VI
              </span>
            </Link>

            <nav
              className="hidden md:flex items-center gap-0.5 lg:gap-1 whitespace-nowrap"
              aria-label="Điều hướng chính"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={navLinkClass}
                  style={({ isActive }) =>
                    activeStyle(
                      item.to === ROUTES.DASHBOARD ? isDashboardRoute : isActive,
                      'var(--ink-secondary)'
                    )
                  }
                >
                  {NAV_ICONS[item.iconKey]}
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Tìm kiếm bài học (Ctrl+K)"
              className="inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-sm whitespace-nowrap transition-colors"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              <Search className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              <span className="hidden sm:inline">Tìm bài học...</span>
              <kbd
                className="hidden xl:inline-block rounded border px-1.5 py-0.5 text-[11px] font-mono-tabular"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--ink-muted)',
                }}
              >
                Ctrl K
              </kbd>
            </button>

            <div
              className="hidden sm:flex h-10 items-center rounded-lg border px-2.5 text-xs font-mono-tabular whitespace-nowrap"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--ink-secondary)',
              }}
              title="Tổng số bài học bạn đã đánh dấu hoàn thành"
            >
              {completedTotal}/{totalLessonsCount} bài
            </div>

            <Link
              to={ROUTES.ACCOUNT}
              className="hidden sm:inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-medium no-underline whitespace-nowrap transition-colors"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
              title={
                user ? `Tài khoản: ${user.email} (${syncStatus})` : 'Đăng nhập để đồng bộ tiến độ'
              }
            >
              {user ? (
                <>
                  <span
                    className={`h-2 w-2 rounded-full shrink-0 ${syncStatus === 'syncing' ? 'animate-pulse' : ''}`}
                    style={{ backgroundColor: syncDotColor }}
                  />
                  <UserIcon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  <span className="max-w-[96px] truncate">{user.name}</span>
                </>
              ) : (
                <>
                  <LogIn className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  <span>Đăng nhập</span>
                </>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                prefs.theme === 'dark'
                  ? 'Chuyển sang nền sáng (Warm Paper)'
                  : 'Chuyển sang nền tối (Warm Obsidian)'
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border transition-colors"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              {prefs.theme === 'dark' ? (
                <Sun className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Mở menu điều hướng"
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border md:hidden"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            className="border-t px-4 py-3 space-y-1 md:hidden"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            aria-label="Menu di động"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-md px-3 py-2 text-sm font-medium"
                style={({ isActive }) =>
                  activeStyle(
                    item.to === ROUTES.DASHBOARD ? isDashboardRoute : isActive,
                    'var(--ink)'
                  )
                }
              >
                {item.to === ROUTES.DASHBOARD
                  ? `${item.mobileLabel} (${completedTotal}/${totalLessonsCount} bài)`
                  : item.mobileLabel}
              </NavLink>
            ))}
            <NavLink
              to={ROUTES.ACCOUNT}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium"
              style={({ isActive }) => activeStyle(isActive, 'var(--ink)')}
            >
              {user ? `Tài khoản: ${user.name}` : 'Đăng nhập / Đồng bộ'}
            </NavLink>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer
        className="border-t"
        style={{
          backgroundColor: 'var(--footer-bg)',
          color: 'var(--footer-ink)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2.5">
              <div className="font-serif-editorial text-xl font-semibold tracking-tight">
                {SITE_META.NAME}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--footer-muted)' }}>
                Nền tảng tự học trọn bộ {totalCoursesCount} khóa học ({totalLessonsCount} bài giảng)
                từ Public Claude Academy & Partner Academy — sắp xếp theo Chứng chỉ, Vai trò và Song ngữ EN / VI.
              </p>
            </div>

            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--footer-ink)' }}
              >
                Khám phá
              </div>
              <ul className="mt-3 space-y-2 text-xs">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="no-underline hover:underline"
                      style={{ color: 'var(--footer-muted)' }}
                    >
                      {item.mobileLabel}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to={ROUTES.ACCOUNT}
                    className="no-underline hover:underline"
                    style={{ color: 'var(--footer-muted)' }}
                  >
                    Tài khoản & Đồng bộ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--footer-ink)' }}
              >
                Khóa học nổi bật
              </div>
              <ul className="mt-3 space-y-2 text-xs">
                {FEATURED_COURSES.map((course) => (
                  <li key={course.id}>
                    <Link
                      to={ROUTES.coursePath(course.id)}
                      className="no-underline hover:underline"
                      style={{ color: 'var(--footer-muted)' }}
                    >
                      {course.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--footer-ink)' }}
              >
                Nguồn gốc
              </div>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a
                    href={SITE_META.ACADEMY_ORIGIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline hover:underline"
                    style={{ color: 'var(--footer-muted)' }}
                  >
                    academy.claude.com ↗
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_META.PARTNER_ACADEMY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline hover:underline"
                    style={{ color: 'var(--footer-muted)' }}
                  >
                    anthropic-partners.skilljar.com ↗
                  </a>
                </li>
                <li style={{ color: 'var(--footer-muted)' }}>
                  {user
                    ? `Đang đồng bộ Cloud (${user.email})`
                    : 'Lưu cục bộ trên trình duyệt · Đăng nhập để đồng bộ.'}
                </li>
              </ul>
            </div>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-6 text-xs"
            style={{ borderColor: 'rgba(255,255,255,0.1)', color: 'var(--footer-muted)' }}
          >
            <span>{SITE_META.NAME} VN · Song ngữ EN / VI</span>
            <span>
              {completedTotal}/{totalLessonsCount} bài đã hoàn thành
            </span>
          </div>
        </div>
      </footer>

      {searchOpen && <SearchModal onClose={handleCloseSearch} />}
    </div>
  );
};
