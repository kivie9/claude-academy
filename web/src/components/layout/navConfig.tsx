import React from 'react';
import {
  AlertTriangle,
  Award,
  BookMarked,
  Briefcase,
  Compass,
  Layers,
  ScrollText,
  ShieldCheck,
} from 'lucide-react';
import { ROUTES } from '../../constants/academy';
import type { SyncStatus } from '../../types/academy';

export type DropdownKey = 'courses' | 'certifications' | 'roadmaps';

export interface SubmenuItem {
  to: string;
  label: string;
  desc: string;
  icon: React.ReactNode;
}

export interface MobileNavGroup {
  key: DropdownKey;
  title: string;
  icon: React.ReactNode;
  active: boolean;
}

export const SYNC_DOT_COLORS: Record<SyncStatus, string> = {
  guest: 'var(--ink-muted)',
  idle: 'var(--ink-muted)',
  offline: 'var(--ink-muted)',
  synced: 'var(--success)',
  syncing: 'var(--accent)',
  error: 'var(--callout-border)',
};

export const SYNC_STATUS_LABELS: Record<SyncStatus, string> = {
  guest: 'Chế độ khách',
  idle: 'Sẵn sàng đồng bộ',
  offline: 'Ngoại tuyến',
  synced: 'Đã đồng bộ Cloud',
  syncing: 'Đang đồng bộ...',
  error: 'Lỗi đồng bộ',
};

export function getUserInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const activeStyle = (active: boolean, inactiveColor: string): React.CSSProperties =>
  active
    ? { color: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }
    : { color: inactiveColor };

export function buildSubmenus(counts: {
  totalCoursesCount: number;
  publicCount: number;
  partnerCount: number;
  totalUpdates: number;
}): Record<DropdownKey, SubmenuItem[]> {
  const { totalCoursesCount, publicCount, partnerCount, totalUpdates } = counts;
  return {
    courses: [
      {
        to: ROUTES.HOME,
        label: `Tất cả khóa học (${totalCoursesCount})`,
        desc: 'Toàn bộ kho Public & Partner Academy',
        icon: <Layers className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      },
      {
        to: `${ROUTES.HOME}?source=public`,
        label: `Claude Academy (${publicCount})`,
        desc: 'Các khóa học công khai từ Claude Academy',
        icon: <BookMarked className="h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} />,
      },
      {
        to: `${ROUTES.HOME}?source=partner`,
        label: `Partner Academy · Chứng chỉ (${partnerCount})`,
        desc: 'Các khóa ôn thi chứng chỉ & chuyên sâu',
        icon: <Award className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      },
      {
        to: ROUTES.UPDATES,
        label: 'Cập nhật SDK & Model mới',
        desc: `${totalUpdates} ghi chú thay đổi so với bài giảng cũ`,
        icon: <AlertTriangle className="h-4 w-4 shrink-0" style={{ color: 'var(--callout-border)' }} />,
      },
      {
        to: ROUTES.CHEATSHEETS,
        label: `Thư viện Cheat Sheet (${totalCoursesCount})`,
        desc: `Tra nhanh từ khóa & khái niệm cốt lõi của ${totalCoursesCount} khóa`,
        icon: <ScrollText className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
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
}

export function buildMobileGroups(activeFlags: {
  isCoursesActive: boolean;
  isCertsActive: boolean;
  isRoadmapsActive: boolean;
}): MobileNavGroup[] {
  return [
    {
      key: 'courses',
      title: 'Khóa học',
      icon: <BookMarked className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      active: activeFlags.isCoursesActive,
    },
    {
      key: 'certifications',
      title: 'Chứng chỉ & Huy hiệu',
      icon: <Award className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      active: activeFlags.isCertsActive,
    },
    {
      key: 'roadmaps',
      title: 'Vai trò & Lộ trình',
      icon: <Compass className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />,
      active: activeFlags.isRoadmapsActive,
    },
  ];
}
