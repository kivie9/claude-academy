import React from 'react';
import { Link } from 'react-router-dom';
import { FEATURED_COURSES, NAV_ITEMS, ROUTES, SITE_META } from '../../constants/academy';

interface SiteFooterProps {
  totalCoursesCount: number;
  totalLessonsCount: number;
  completedTotal: number;
  userEmail?: string | null;
}

export const SiteFooter: React.FC<SiteFooterProps> = React.memo(
  ({ totalCoursesCount, totalLessonsCount, completedTotal, userEmail }) => {
    return (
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
                <li>
                  <Link
                    to={`${ROUTES.DASHBOARD}?tab=offline`}
                    className="no-underline hover:underline"
                    style={{ color: 'var(--footer-muted)' }}
                  >
                    Học Offline & Cài app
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
                  {userEmail
                    ? `Đang đồng bộ Cloud (${userEmail})`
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
    );
  }
);
