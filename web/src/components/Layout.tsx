import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  AlertTriangle,
  BookMarked,
  Compass,
  Menu,
  Moon,
  NotebookPen,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  getAllLessonStates,
  getPreferences,
  subscribeStore,
  updatePreferences,
} from '../lib/storage';
import { SearchModal } from './SearchModal';

export const Layout: React.FC = () => {
  const [prefs, setPrefs] = useState(getPreferences);
  const [completedTotal, setCompletedTotal] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      setPrefs(getPreferences());
      const all = getAllLessonStates();
      setCompletedTotal(Object.values(all).filter((s) => s.completed).length);
    };
    sync();
    return subscribeStore(sync);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = () => {
    updatePreferences({ theme: prefs.theme === 'dark' ? 'light' : 'dark' });
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? '' : 'hover:opacity-80'
    }`;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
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
              to="/"
              className="flex items-baseline gap-2 no-underline shrink-0 whitespace-nowrap"
              style={{ color: 'var(--ink)' }}
            >
              <span className="font-serif-editorial text-xl font-semibold tracking-tight">
                Claude Academy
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

            <nav className="hidden md:flex items-center gap-0.5 lg:gap-1 whitespace-nowrap" aria-label="Điều hướng chính">
              <NavLink
                to="/"
                end
                className={navLinkClass}
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : 'var(--ink-secondary)',
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                })}
              >
                <BookMarked className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span>29 Khóa học</span>
              </NavLink>
              <NavLink
                to="/roadmaps"
                className={navLinkClass}
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : 'var(--ink-secondary)',
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                })}
              >
                <Compass className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span>Lộ trình</span>
              </NavLink>
              <NavLink
                to="/updates"
                className={navLinkClass}
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : 'var(--ink-secondary)',
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                })}
              >
                <AlertTriangle className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span>Cập nhật SDK</span>
              </NavLink>
              <NavLink
                to="/notebook"
                className={navLinkClass}
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : 'var(--ink-secondary)',
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                })}
              >
                <NotebookPen className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span>Sổ tay</span>
              </NavLink>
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
              {completedTotal}/530 bài
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={prefs.theme === 'dark' ? 'Chuyển sang nền sáng (Warm Paper)' : 'Chuyển sang nền tối (Warm Obsidian)'}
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
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium"
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent)' : 'var(--ink)',
                backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
              })}
            >
              29 Khóa học
            </NavLink>
            <NavLink
              to="/roadmaps"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium"
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent)' : 'var(--ink)',
                backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
              })}
            >
              Lộ trình 5 nhánh
            </NavLink>
            <NavLink
              to="/updates"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium"
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent)' : 'var(--ink)',
                backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
              })}
            >
              Cập nhật SDK & Model
            </NavLink>
            <NavLink
              to="/notebook"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium"
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent)' : 'var(--ink)',
                backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
              })}
            >
              Sổ tay & Sao lưu ({completedTotal}/530 bài)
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
                Claude Academy
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--footer-muted)' }}>
                Nền tảng tự học song ngữ Anh – Việt trọn bộ 29 khóa học và 530 bài giảng từ Anthropic & Claude Academy.
              </p>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--footer-ink)' }}>
                Khám phá
              </div>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link to="/" className="no-underline hover:underline" style={{ color: 'var(--footer-muted)' }}>
                    29 Khóa học
                  </Link>
                </li>
                <li>
                  <Link to="/roadmaps" className="no-underline hover:underline" style={{ color: 'var(--footer-muted)' }}>
                    Lộ trình 5 nhánh
                  </Link>
                </li>
                <li>
                  <Link to="/updates" className="no-underline hover:underline" style={{ color: 'var(--footer-muted)' }}>
                    Cập nhật SDK & Model
                  </Link>
                </li>
                <li>
                  <Link to="/notebook" className="no-underline hover:underline" style={{ color: 'var(--footer-muted)' }}>
                    Sổ tay & Sao lưu
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--footer-ink)' }}>
                Khóa học nổi bật
              </div>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link to="/course/01-claude-101" className="no-underline hover:underline" style={{ color: 'var(--footer-muted)' }}>
                    Claude 101
                  </Link>
                </li>
                <li>
                  <Link to="/course/02-claude-code-101" className="no-underline hover:underline" style={{ color: 'var(--footer-muted)' }}>
                    Claude Code 101
                  </Link>
                </li>
                <li>
                  <Link to="/course/03-claude-platform-101" className="no-underline hover:underline" style={{ color: 'var(--footer-muted)' }}>
                    Claude Platform 101
                  </Link>
                </li>
                <li>
                  <Link to="/course/06-ai-fluency-framework-foundations" className="no-underline hover:underline" style={{ color: 'var(--footer-muted)' }}>
                    AI Fluency Foundations
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--footer-ink)' }}>
                Nguồn gốc
              </div>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a
                    href="https://academy.claude.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline hover:underline"
                    style={{ color: 'var(--footer-muted)' }}
                  >
                    academy.claude.com ↗
                  </a>
                </li>
                <li style={{ color: 'var(--footer-muted)' }}>
                  Bản dịch & ghi chú lưu cục bộ trên trình duyệt.
                </li>
              </ul>
            </div>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-6 text-xs"
            style={{ borderColor: 'rgba(255,255,255,0.1)', color: 'var(--footer-muted)' }}
          >
            <span>Claude Academy VN · Song ngữ EN / VI</span>
            <span>{completedTotal}/530 bài đã hoàn thành</span>
          </div>
        </div>
      </footer>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};
