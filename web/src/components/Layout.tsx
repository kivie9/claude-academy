import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, WifiOff, X } from 'lucide-react';
import { DEFAULT_STATS, ROUTES, SITE_META } from '../constants/academy';
import { useCatalog } from '../hooks/useCatalog';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useCompletedLessonsCount, useStudyPreferences } from '../hooks/useStudyStore';
import { useAuthSync } from '../lib/AuthSyncProvider';
import { updatePreferences } from '../lib/storage';
import { ErrorBoundary } from './ErrorBoundary';
import { PageSkeleton } from './PageSkeleton';
import { AccountMenu } from './layout/AccountMenu';
import { HeaderDropdown } from './layout/HeaderDropdown';
import { MobileNavDrawer } from './layout/MobileNavDrawer';
import { SiteFooter } from './layout/SiteFooter';
import {
  activeStyle,
  buildMobileGroups,
  buildSubmenus,
  type DropdownKey,
} from './layout/navConfig';

const SearchModal = React.lazy(() =>
  import('./SearchModal').then((m) => ({ default: m.SearchModal }))
);

export const Layout: React.FC = () => {
  const { catalog } = useCatalog();
  const isOnline = useOnlineStatus();
  const prefs = useStudyPreferences();
  const completedTotal = useCompletedLessonsCount();
  const { user, isPending, syncStatus, syncNow, signOut } = useAuthSync();
  const { pathname, search, hash } = useLocation();

  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<DropdownKey | null>('courses');
  const [openMenu, setOpenMenu] = useState<DropdownKey | null>(null);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const navContainerRef = useRef<HTMLElement>(null);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const totalCoursesCount = catalog?.totalCourses ?? DEFAULT_STATS.TOTAL_COURSES;
  const totalLessonsCount = catalog?.totalLessons ?? DEFAULT_STATS.TOTAL_LESSONS;
  const totalUpdatesCount = catalog?.totalUpdates ?? 57;

  const { publicCount, partnerCount } = useMemo(() => {
    if (!catalog) return { publicCount: 29, partnerCount: 51 };
    let pub = 0;
    let part = 0;
    for (const c of catalog.courses) {
      if (c.isPartner) part++;
      else pub++;
    }
    return { publicCount: pub, partnerCount: part };
  }, [catalog]);

  const isCoursesActive =
    pathname === ROUTES.HOME ||
    pathname.startsWith('/course/') ||
    pathname === ROUTES.UPDATES;
  const isCertsActive =
    pathname === ROUTES.CERTIFICATIONS || pathname.startsWith('/certifications/');
  const isRoadmapsActive =
    pathname === ROUTES.ROADMAPS || pathname.startsWith('/roadmaps/');
  const isDashboardActive = pathname === ROUTES.DASHBOARD || pathname === ROUTES.NOTEBOOK;
  const isCheatSheetsActive = pathname === ROUTES.CHEATSHEETS;
  const isAccountActive = pathname === ROUTES.ACCOUNT;

  const submenus = useMemo(
    () =>
      buildSubmenus({
        totalCoursesCount,
        publicCount,
        partnerCount,
        totalUpdates: totalUpdatesCount,
      }),
    [totalCoursesCount, publicCount, partnerCount, totalUpdatesCount]
  );

  const mobileGroups = useMemo(
    () => buildMobileGroups({ isCoursesActive, isCertsActive, isRoadmapsActive }),
    [isCoursesActive, isCertsActive, isRoadmapsActive]
  );

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
    setAccountMenuOpen(false);
  }, [pathname, search, hash]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent): void => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        if (openMenu) setOpenMenu(null);
        if (accountMenuOpen) setAccountMenuOpen(false);
        if (mobileMenuOpen) setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen, openMenu, accountMenuOpen]);

  const cancelCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const handleHoverEnter = useCallback(
    (key: DropdownKey) => {
      cancelCloseTimer();
      setOpenMenu(key);
    },
    [cancelCloseTimer]
  );

  const handleHoverLeave = useCallback(() => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  }, [cancelCloseTimer]);

  const handleToggleDropdown = useCallback((key: DropdownKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  }, []);

  const handleCloseDropdown = useCallback(() => {
    setOpenMenu(null);
  }, []);

  const toggleTheme = useCallback(() => {
    updatePreferences({ theme: prefs.theme === 'dark' ? 'light' : 'dark' });
  }, [prefs.theme]);

  const handleCloseSearch = useCallback(() => {
    setSearchOpen(false);
  }, []);

  const handleToggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        setExpandedMobileGroup(
          isCertsActive ? 'certifications' : isRoadmapsActive ? 'roadmaps' : 'courses'
        );
      }
      return next;
    });
  }, [isCertsActive, isRoadmapsActive]);

  const handleSignOut = useCallback(async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut(false);
    } finally {
      setSigningOut(false);
      setAccountMenuOpen(false);
      setMobileMenuOpen(false);
    }
  }, [signingOut, signOut]);

  const isSubmenuItemActive = useCallback(
    (to: string): boolean => {
      if (to.includes('?')) {
        return `${pathname}${search}` === to;
      }
      return pathname === to && !search;
    },
    [pathname, search]
  );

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
        <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex items-center gap-3 lg:gap-4 min-w-0">
            <Link
              to={ROUTES.HOME}
              className="flex items-baseline no-underline shrink-0 whitespace-nowrap"
              style={{ color: 'var(--ink)' }}
            >
              <span className="font-serif-editorial text-lg sm:text-[19px] font-semibold tracking-tight">
                {SITE_META.NAME}
              </span>
            </Link>

            <span
              className="hidden md:block h-4 w-px shrink-0"
              style={{ backgroundColor: 'var(--border-strong)' }}
              aria-hidden="true"
            />

            <nav
              ref={navContainerRef}
              className="hidden md:flex items-center gap-0.5 whitespace-nowrap"
              aria-label="Điều hướng chính"
            >
              <HeaderDropdown
                menuKey="courses"
                label="Khóa học"
                active={isCoursesActive}
                toFallback={ROUTES.HOME}
                isOpen={openMenu === 'courses'}
                items={submenus.courses}
                onHoverEnter={handleHoverEnter}
                onHoverLeave={handleHoverLeave}
                onToggle={handleToggleDropdown}
                onClose={handleCloseDropdown}
              />
              <HeaderDropdown
                menuKey="certifications"
                label="Chứng chỉ"
                active={isCertsActive}
                toFallback={ROUTES.CERTIFICATIONS}
                isOpen={openMenu === 'certifications'}
                items={submenus.certifications}
                onHoverEnter={handleHoverEnter}
                onHoverLeave={handleHoverLeave}
                onToggle={handleToggleDropdown}
                onClose={handleCloseDropdown}
              />
              <HeaderDropdown
                menuKey="roadmaps"
                label="Lộ trình"
                active={isRoadmapsActive}
                toFallback={ROUTES.ROADMAPS}
                isOpen={openMenu === 'roadmaps'}
                items={submenus.roadmaps}
                onHoverEnter={handleHoverEnter}
                onHoverLeave={handleHoverLeave}
                onToggle={handleToggleDropdown}
                onClose={handleCloseDropdown}
              />
              <NavLink
                to={ROUTES.CHEATSHEETS}
                className={`hidden lg:inline-flex h-8 items-center rounded-lg px-2.5 text-[13.5px] font-medium no-underline transition-colors ${
                  isCheatSheetsActive ? '' : 'header-hover'
                }`}
                style={activeStyle(isCheatSheetsActive, 'var(--ink-secondary)')}
                title={`Thư viện Cheat Sheet ${totalCoursesCount} khóa học`}
              >
                <span>Cheat Sheet</span>
              </NavLink>
              <NavLink
                to={ROUTES.DASHBOARD}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13.5px] font-medium no-underline transition-colors ${
                  isDashboardActive ? '' : 'header-hover'
                }`}
                style={activeStyle(isDashboardActive, 'var(--ink-secondary)')}
                title={`Tiến độ & Sổ tay học tập (${completedTotal}/${totalLessonsCount} bài đã hoàn thành)`}
              >
                <span>Sổ tay</span>
                <span
                  className="hidden xl:inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-mono-tabular leading-none"
                  style={{
                    backgroundColor: isDashboardActive ? 'var(--surface)' : 'var(--bg-subtle)',
                    color: isDashboardActive ? 'var(--accent)' : 'var(--ink-muted)',
                  }}
                >
                  {completedTotal}/{totalLessonsCount}
                </span>
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Tìm kiếm bài học (Ctrl+K)"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border px-2 lg:px-2.5 text-xs whitespace-nowrap transition-colors header-hover"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              <Search className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
              <span className="hidden lg:inline">Tìm...</span>
              <kbd
                className="hidden xl:inline-block rounded px-1 py-0.5 text-[10px] font-mono-tabular leading-none"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--ink-muted)',
                }}
              >
                Ctrl K
              </kbd>
            </button>

            <AccountMenu
              menuRef={accountMenuRef}
              user={user}
              isPending={isPending}
              isAccountActive={isAccountActive}
              accountMenuOpen={accountMenuOpen}
              signingOut={signingOut}
              syncStatus={syncStatus}
              completedTotal={completedTotal}
              totalLessonsCount={totalLessonsCount}
              onToggleMenu={() => setAccountMenuOpen((v) => !v)}
              onCloseMenu={() => setAccountMenuOpen(false)}
              onSyncNow={syncNow}
              onSignOut={handleSignOut}
            />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                prefs.theme === 'dark'
                  ? 'Chuyển sang nền sáng (Warm Paper)'
                  : 'Chuyển sang nền tối (Warm Obsidian)'
              }
              className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors header-hover"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {prefs.theme === 'dark' ? (
                <Sun className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleMobileMenu}
              aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={mobileMenuOpen}
              className={`flex h-8 w-8 items-center justify-center rounded-lg md:hidden transition-colors ${
                mobileMenuOpen ? '' : 'header-hover'
              }`}
              style={
                mobileMenuOpen
                  ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
                  : { color: 'var(--ink-secondary)' }
              }
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <MobileNavDrawer
            user={user}
            isPending={isPending}
            syncStatus={syncStatus}
            signingOut={signingOut}
            isCheatSheetsActive={isCheatSheetsActive}
            isDashboardActive={isDashboardActive}
            totalCoursesCount={totalCoursesCount}
            totalLessonsCount={totalLessonsCount}
            completedTotal={completedTotal}
            expandedMobileGroup={expandedMobileGroup}
            mobileGroups={mobileGroups}
            submenus={submenus}
            isSubmenuItemActive={isSubmenuItemActive}
            onToggleGroup={(key) => setExpandedMobileGroup((prev) => (prev === key ? null : key))}
            onClose={() => setMobileMenuOpen(false)}
            onSignOut={handleSignOut}
          />
        )}
      </header>

      {!isOnline && (
        <div
          role="status"
          className="border-b px-4 py-2 text-xs"
          style={{
            backgroundColor: 'var(--callout-bg)',
            borderColor: 'var(--callout-border)',
            color: 'var(--callout-ink)',
          }}
        >
          <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2 sm:px-2">
            <span className="inline-flex items-center gap-2 font-medium">
              <WifiOff className="h-3.5 w-3.5 shrink-0" />
              <span>
                Đang ở chế độ ngoại tuyến (Offline) · Các khóa đã lưu vẫn đọc bình thường, ghi chú
                được lưu cục bộ.
              </span>
            </span>
            <Link
              to={`${ROUTES.DASHBOARD}?tab=offline`}
              className="font-semibold underline shrink-0"
              style={{ color: 'var(--callout-ink)' }}
            >
              Quản lý Offline
            </Link>
          </div>
        </div>
      )}

      <main className="flex-1">
        <ErrorBoundary key={pathname} compact>
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>

      <SiteFooter
        totalCoursesCount={totalCoursesCount}
        totalLessonsCount={totalLessonsCount}
        completedTotal={completedTotal}
        userEmail={user?.email}
      />

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal onClose={handleCloseSearch} />
        </Suspense>
      )}
    </div>
  );
};
