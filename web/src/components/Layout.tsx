import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookMarked,
  Briefcase,
  ChevronDown,
  ChevronRight,
  Compass,
  Layers,
  LogIn,
  LogOut,
  Menu,
  Moon,
  RefreshCw,
  Search,
  ShieldCheck,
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
import { ErrorBoundary } from './ErrorBoundary';
import { PageSkeleton } from './PageSkeleton';
import { SearchModal } from './SearchModal';

type DropdownKey = 'courses' | 'certifications' | 'roadmaps';

interface SubmenuItem {
  to: string;
  label: string;
  desc: string;
  icon: React.ReactNode;
}

const SYNC_DOT_COLORS: Record<SyncStatus, string> = {
  guest: 'var(--ink-muted)',
  idle: 'var(--ink-muted)',
  offline: 'var(--ink-muted)',
  synced: 'var(--success)',
  syncing: 'var(--accent)',
  error: 'var(--callout-border)',
};

const SYNC_STATUS_LABELS: Record<SyncStatus, string> = {
  guest: 'Chế độ khách',
  idle: 'Sẵn sàng đồng bộ',
  offline: 'Ngoại tuyến',
  synced: 'Đã đồng bộ Cloud',
  syncing: 'Đang đồng bộ...',
  error: 'Lỗi đồng bộ',
};

function getUserInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const activeStyle = (active: boolean, inactiveColor: string): React.CSSProperties => ({
  color: active ? 'var(--accent)' : inactiveColor,
  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
});

export const Layout: React.FC = () => {
  const { catalog } = useCatalog();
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

  const isCoursesActive =
    pathname === ROUTES.HOME ||
    pathname.startsWith('/course/') ||
    pathname === ROUTES.UPDATES;
  const isCertsActive =
    pathname === ROUTES.CERTIFICATIONS || pathname.startsWith('/certifications/');
  const isRoadmapsActive =
    pathname === ROUTES.ROADMAPS || pathname.startsWith('/roadmaps/');
  const isDashboardActive = pathname === ROUTES.DASHBOARD || pathname === ROUTES.NOTEBOOK;
  const isAccountActive = pathname === ROUTES.ACCOUNT;
  const syncDotColor = SYNC_DOT_COLORS[syncStatus];

  const submenus: Record<DropdownKey, SubmenuItem[]> = {
    courses: [
      {
        to: ROUTES.HOME,
        label: `Tất cả khóa học (${totalCoursesCount})`,
        desc: 'Toàn bộ kho Public & Partner Academy',
        icon: <Layers className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      },
      {
        to: `${ROUTES.HOME}?source=public`,
        label: 'Claude Academy · Song ngữ VI (29)',
        desc: 'Đã dịch sẵn EN / VI & phụ đề video',
        icon: <BookMarked className="h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} />,
      },
      {
        to: `${ROUTES.HOME}?source=partner`,
        label: 'Partner Academy · Chứng chỉ (51)',
        desc: 'Các khóa ôn thi chứng chỉ & chuyên sâu (EN)',
        icon: <Award className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      },
      {
        to: ROUTES.UPDATES,
        label: 'Cập nhật SDK & Model mới',
        desc: '57 ghi chú thay đổi so với bài giảng cũ',
        icon: <AlertTriangle className="h-4 w-4 shrink-0" style={{ color: 'var(--callout-border)' }} />,
      },
    ],
    certifications: [
      {
        to: ROUTES.CERTIFICATIONS,
        label: 'Tất cả Chứng chỉ & Huy hiệu (6)',
        desc: 'Xem tổng quan & tiến độ từng chứng chỉ',
        icon: <Award className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      },
      {
        to: ROUTES.certificationPath('claude-certified-associate-foundations'),
        label: 'Associate – Foundations',
        desc: '8 khóa · Tư vấn & vận hành Claude',
        icon: <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />,
      },
      {
        to: ROUTES.certificationPath('claude-certified-developer-foundations'),
        label: 'Developer – Foundations',
        desc: '5 khóa · API, Agent, MCP & Evals',
        icon: <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />,
      },
      {
        to: ROUTES.certificationPath('claude-certified-developer-professional'),
        label: 'Developer – Professional',
        desc: '8 khóa · Vận hành Production ở quy mô lớn',
        icon: <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      },
      {
        to: ROUTES.certificationPath('claude-certified-architect-foundations'),
        label: 'Architect – Foundations',
        desc: '7 khóa · Đã dịch đầy đủ VI',
        icon: <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} />,
      },
      {
        to: ROUTES.certificationPath('claude-certified-architect-professional'),
        label: 'Architect – Professional',
        desc: '5 khóa · Kiến trúc giải pháp & GTM',
        icon: <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      },
      {
        to: ROUTES.certificationPath('partner-badge-claude-code'),
        label: 'Partner Badge: Claude Code',
        desc: '10 học phần · Delivery Readiness',
        icon: <Award className="h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} />,
      },
    ],
    roadmaps: [
      {
        to: ROUTES.ROADMAPS,
        label: 'Tất cả Vai trò & Lộ trình',
        desc: 'Chọn lộ trình phù hợp công việc của bạn',
        icon: <Compass className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      },
      {
        to: ROUTES.rolePath('claude-associate'),
        label: 'Claude Associate',
        desc: '8 khóa · Tư vấn & chuẩn hóa quy trình',
        icon: <Briefcase className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />,
      },
      {
        to: ROUTES.rolePath('claude-developer'),
        label: 'Claude Developer',
        desc: '9 khóa · Xây dựng & đánh giá Agent',
        icon: <Briefcase className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />,
      },
      {
        to: ROUTES.rolePath('claude-architect'),
        label: 'Claude Architect',
        desc: '10 khóa · Thiết kế kiến trúc giải pháp',
        icon: <Briefcase className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />,
      },
      {
        to: ROUTES.rolePath('claude-fde'),
        label: 'Forward Deployed Engineer (FDE)',
        desc: '10 khóa · Triển khai pilot thực địa',
        icon: <Briefcase className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />,
      },
      {
        to: ROUTES.rolePath('claude-sales'),
        label: 'Claude Sales',
        desc: '2 khóa · Tư vấn & bán giải pháp Enterprise',
        icon: <Briefcase className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />,
      },
      {
        to: `${ROUTES.ROADMAPS}?tab=topics`,
        label: 'Lộ trình theo Chủ đề (5 Nhánh)',
        desc: 'Daily Work, Claude Code, API, Enterprise, Fluency',
        icon: <Layers className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      },
    ],
  };

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
    setAccountMenuOpen(false);
  }, [pathname, search, hash]);

  // Reset scroll position when navigating between routes (unless anchored with a hash)
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  // Lock page scroll while mobile drawer is open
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

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleHoverEnter = (key: DropdownKey) => {
    cancelCloseTimer();
    setOpenMenu(key);
  };

  const handleHoverLeave = () => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const toggleTheme = useCallback(() => {
    updatePreferences({ theme: prefs.theme === 'dark' ? 'light' : 'dark' });
  }, [prefs.theme]);

  const handleCloseSearch = useCallback(() => {
    setSearchOpen(false);
  }, []);

  const handleToggleMobileMenu = () => {
    setMobileMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        setExpandedMobileGroup(
          isCertsActive ? 'certifications' : isRoadmapsActive ? 'roadmaps' : 'courses'
        );
      }
      return next;
    });
  };

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut(false);
    } finally {
      setSigningOut(false);
      setAccountMenuOpen(false);
      setMobileMenuOpen(false);
    }
  };

  const isSubmenuItemActive = (to: string): boolean => {
    if (to.includes('?')) {
      return `${pathname}${search}` === to;
    }
    return pathname === to && !search;
  };

  const renderDropdown = (
    key: DropdownKey,
    label: string,
    icon: React.ReactNode,
    active: boolean,
    toFallback: string
  ) => {
    const isOpen = openMenu === key;
    return (
      <div
        className="relative"
        onMouseEnter={() => handleHoverEnter(key)}
        onMouseLeave={handleHoverLeave}
      >
        <div
          className="inline-flex h-9 items-center rounded-md transition-colors"
          style={activeStyle(active, 'var(--ink-secondary)')}
        >
          <Link
            to={toFallback}
            onClick={() => setOpenMenu(null)}
            className="inline-flex h-full items-center gap-1.5 pl-3 pr-1 text-sm font-medium no-underline hover:opacity-80"
            style={{ color: 'inherit' }}
          >
            {icon}
            <span>{label}</span>
          </Link>
          <button
            type="button"
            aria-label={`Mở menu con ${label}`}
            aria-expanded={isOpen}
            onClick={() => setOpenMenu((prev) => (prev === key ? null : key))}
            className="inline-flex h-full items-center justify-center pl-1 pr-2.5 text-sm hover:opacity-80"
            style={{ color: 'inherit' }}
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {isOpen && (
          <div
            className="absolute left-0 top-full z-50 mt-1.5 w-80 max-h-[75vh] overflow-y-auto overflow-x-hidden whitespace-normal rounded-xl border p-1.5"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-card-hover)',
            }}
            role="menu"
          >
            {submenus[key].map((item, idx) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpenMenu(null)}
                role="menuitem"
                className={`flex items-start gap-2.5 rounded-lg px-3 py-2 no-underline transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.05] ${
                  idx === 0 ? 'mb-1 border-b pb-2.5' : ''
                }`}
                style={idx === 0 ? { borderColor: 'var(--border)' } : undefined}
              >
                <span className="mt-0.5">{item.icon}</span>
                <span className="min-w-0 flex-1 break-words">
                  <span className="block text-[13px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                    {item.desc}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  const mobileGroups: {
    key: DropdownKey;
    title: string;
    icon: React.ReactNode;
    active: boolean;
  }[] = [
    {
      key: 'courses',
      title: 'Khóa học',
      icon: <BookMarked className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      active: isCoursesActive,
    },
    {
      key: 'certifications',
      title: 'Chứng chỉ & Huy hiệu',
      icon: <Award className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      active: isCertsActive,
    },
    {
      key: 'roadmaps',
      title: 'Vai trò & Lộ trình',
      icon: <Compass className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      active: isRoadmapsActive,
    },
  ];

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
          <div className="flex items-center gap-3 lg:gap-5 min-w-0">
            <Link
              to={ROUTES.HOME}
              className="flex items-baseline gap-2 no-underline shrink-0 whitespace-nowrap"
              style={{ color: 'var(--ink)' }}
            >
              <span className="font-serif-editorial text-xl font-semibold tracking-tight">
                {SITE_META.NAME}
              </span>
              <span
                className="hidden 2xl:inline-block rounded border px-1.5 py-0.5 text-[11px] font-medium"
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
              ref={navContainerRef}
              className="hidden md:flex items-center gap-0.5 lg:gap-1 whitespace-nowrap"
              aria-label="Điều hướng chính"
            >
              {renderDropdown(
                'courses',
                'Khóa học',
                <BookMarked className="h-4 w-4 shrink-0" strokeWidth={1.6} />,
                isCoursesActive,
                ROUTES.HOME
              )}
              {renderDropdown(
                'certifications',
                'Chứng chỉ',
                <Award className="h-4 w-4 shrink-0" strokeWidth={1.6} />,
                isCertsActive,
                ROUTES.CERTIFICATIONS
              )}
              {renderDropdown(
                'roadmaps',
                'Lộ trình',
                <Compass className="h-4 w-4 shrink-0" strokeWidth={1.6} />,
                isRoadmapsActive,
                ROUTES.ROADMAPS
              )}
              <NavLink
                to={ROUTES.DASHBOARD}
                className="inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium no-underline transition-colors hover:opacity-80"
                style={activeStyle(isDashboardActive, 'var(--ink-secondary)')}
                title="Tiến độ & Sổ tay học tập"
              >
                <BarChart3 className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span>Sổ tay</span>
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Tìm kiếm bài học (Ctrl+K)"
              className="inline-flex h-9 items-center gap-2 rounded-lg border px-2.5 lg:px-3 text-sm whitespace-nowrap transition-colors"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              <Search className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              <span className="hidden lg:inline text-xs">Tìm bài học...</span>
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
              className="hidden sm:flex h-9 items-center rounded-lg border px-2.5 text-xs font-mono-tabular whitespace-nowrap"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--ink-secondary)',
              }}
              title="Tổng số bài học bạn đã đánh dấu hoàn thành"
            >
              {completedTotal}/{totalLessonsCount} bài
            </div>

            {isPending ? (
              <div
                className="hidden sm:inline-flex h-9 w-24 animate-pulse rounded-lg"
                style={{ backgroundColor: 'var(--bg-subtle)' }}
              />
            ) : user ? (
              <div ref={accountMenuRef} className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((v) => !v)}
                  aria-expanded={accountMenuOpen}
                  aria-haspopup="menu"
                  title={`Tài khoản: ${user.email} (${SYNC_STATUS_LABELS[syncStatus]})`}
                  className="inline-flex h-9 items-center gap-2 rounded-lg border pl-1.5 pr-2.5 text-xs font-medium whitespace-nowrap transition-colors"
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
                  <span className="max-w-[100px] truncate">{user.name}</span>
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
                    <div
                      className="rounded-lg p-2.5"
                      style={{ backgroundColor: 'var(--surface-tint)' }}
                    >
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
                          onClick={() => void syncNow()}
                          disabled={syncStatus === 'syncing'}
                          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium hover:bg-black/[0.04] dark:hover:bg-white/[0.05] disabled:opacity-50"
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
                        onClick={() => setAccountMenuOpen(false)}
                        role="menuitem"
                        className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium no-underline transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
                        style={{ color: 'var(--ink)' }}
                      >
                        <UserIcon className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />
                        <span>Quản lý tài khoản & Đổi mật khẩu</span>
                      </Link>
                      <Link
                        to={ROUTES.DASHBOARD}
                        onClick={() => setAccountMenuOpen(false)}
                        role="menuitem"
                        className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs font-medium no-underline transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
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
                    </div>

                    <div className="mt-1.5 border-t pt-1.5" style={{ borderColor: 'var(--border)' }}>
                      <button
                        type="button"
                        role="menuitem"
                        disabled={signingOut}
                        onClick={() => void handleSignOut()}
                        className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.05] disabled:opacity-50"
                        style={{ color: 'var(--accent)' }}
                      >
                        <LogOut className="h-4 w-4 shrink-0" />
                        <span>{signingOut ? 'Đang đăng xuất...' : 'Đăng xuất'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to={ROUTES.ACCOUNT}
                className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 lg:px-3 text-xs font-medium no-underline whitespace-nowrap transition-colors"
                style={{
                  borderColor: isAccountActive ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: isAccountActive ? 'var(--accent-soft)' : 'var(--surface)',
                  color: isAccountActive ? 'var(--accent)' : 'var(--ink)',
                }}
                title="Đăng nhập để đồng bộ tiến độ"
              >
                <LogIn className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                <span>Đăng nhập</span>
              </Link>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                prefs.theme === 'dark'
                  ? 'Chuyển sang nền sáng (Warm Paper)'
                  : 'Chuyển sang nền tối (Warm Obsidian)'
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors"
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
              onClick={handleToggleMobileMenu}
              aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={mobileMenuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-lg border md:hidden transition-colors"
              style={{
                borderColor: mobileMenuOpen ? 'var(--accent)' : 'var(--border)',
                backgroundColor: mobileMenuOpen ? 'var(--accent-soft)' : 'var(--surface)',
                color: mobileMenuOpen ? 'var(--accent)' : 'var(--ink)',
              }}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <>
            <div
              className="fixed inset-0 top-14 z-30 bg-black/40 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <nav
              className="relative z-40 border-t px-4 py-3.5 space-y-3 md:hidden max-h-[calc(100dvh-56px)] overflow-y-auto shadow-xl"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              aria-label="Menu di động"
            >
              {/* Top Account Card */}
              {isPending ? (
                <div
                  className="h-16 animate-pulse rounded-xl"
                  style={{ backgroundColor: 'var(--bg-subtle)' }}
                />
              ) : user ? (
                <div
                  className="rounded-xl border p-3.5"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface-tint)',
                  }}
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
                      onClick={() => setMobileMenuOpen(false)}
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
                      onClick={() => void handleSignOut()}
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
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface-tint)',
                  }}
                >
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    Đăng nhập để đồng bộ tiến độ giữa điện thoại và máy tính.
                  </p>
                  <Link
                    to={ROUTES.ACCOUNT}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white no-underline"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <LogIn className="h-4 w-4 shrink-0" />
                    <span>Đăng nhập / Đăng ký</span>
                  </Link>
                </div>
              )}

              {/* Quick Progress Shortcut */}
              <Link
                to={ROUTES.DASHBOARD}
                onClick={() => setMobileMenuOpen(false)}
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

              {/* Collapsible Navigation Accordions */}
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
                        onClick={() =>
                          setExpandedMobileGroup((prev) => (prev === group.key ? null : group.key))
                        }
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
                            style={{
                              backgroundColor: 'var(--bg-subtle)',
                              color: 'var(--ink-muted)',
                            }}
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
                                onClick={() => setMobileMenuOpen(false)}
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
        )}
      </header>

      <main className="flex-1">
        <ErrorBoundary key={pathname} compact>
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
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
