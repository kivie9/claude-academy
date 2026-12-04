import { ROUTES } from '../constants/academy';
import type { CatalogData, CourseProgressCounts, CourseSummary } from '../types/academy';

export interface PinnedTrackSummary {
  id: string;
  kind: 'cert' | 'role' | 'roadmap';
  title: string;
  routeTo: string;
  totalLessons: number;
  doneLessons: number;
  nextCourse?: CourseSummary;
}

const CERT_SHORT_LABELS: Record<string, string> = {
  'claude-certified-associate-foundations': 'Associate Foundations',
  'claude-certified-developer-foundations': 'Developer Foundations',
  'claude-certified-developer-professional': 'Developer Pro',
  'claude-certified-architect-foundations': 'Architect Foundations',
  'claude-certified-architect-professional': 'Architect Pro',
  'partner-badge-claude-code': 'Badge: Claude Code',
};

const ROLE_SHORT_LABELS: Record<string, string> = {
  'claude-associate': 'Associate',
  'claude-developer': 'Developer',
  'claude-architect': 'Architect',
  'claude-fde': 'FDE',
  'claude-sales': 'Sales',
};

export function shortCategoryLabel(category: string): string {
  return category.replace(/^Partner Academy\s*·\s*/i, '').trim();
}

export function shortCertLabel(certId: string): string {
  return CERT_SHORT_LABELS[certId] || certId;
}

export function shortRoleLabel(roleId: string): string {
  return ROLE_SHORT_LABELS[roleId] || roleId;
}

export function resolvePinnedTrack(
  catalog: CatalogData | null,
  activeId: string | null | undefined,
  progressMap: Map<string, CourseProgressCounts>
): PinnedTrackSummary | null {
  if (!catalog || !activeId) return null;

  const byId = new Map<string, CourseSummary>(catalog.courses.map((c) => [c.id, c]));
  const byCode = new Map<string, CourseSummary>(catalog.courses.map((c) => [c.code, c]));

  const summarize = (
    id: string,
    kind: 'cert' | 'role' | 'roadmap',
    title: string,
    routeTo: string,
    courses: CourseSummary[]
  ): PinnedTrackSummary => {
    const totalLessons = courses.reduce((s, c) => s + c.totalLessons, 0);
    const doneLessons = courses.reduce(
      (s, c) => s + (progressMap.get(c.id)?.completedCount ?? 0),
      0
    );
    const nextCourse = courses.find(
      (c) => (progressMap.get(c.id)?.completedCount ?? 0) < c.totalLessons
    );
    return { id, kind, title, routeTo, totalLessons, doneLessons, nextCourse };
  };

  if (activeId.startsWith('cert:')) {
    const certId = activeId.slice(5);
    const cert = (catalog.certifications || []).find((x) => x.id === certId);
    if (!cert) return null;
    const courses = cert.courses
      .map((r) => byId.get(r.courseId))
      .filter((c): c is CourseSummary => Boolean(c));
    return summarize(activeId, 'cert', cert.title, `${ROUTES.CERTIFICATIONS}#${cert.id}`, courses);
  }

  if (activeId.startsWith('role:')) {
    const roleId = activeId.slice(5);
    const role = (catalog.roles || []).find((x) => x.id === roleId);
    if (!role) return null;
    const courses = role.courses
      .map((r) => byId.get(r.courseId))
      .filter((c): c is CourseSummary => Boolean(c));
    return summarize(activeId, 'role', role.title, `${ROUTES.ROADMAPS}?tab=roles#${role.id}`, courses);
  }

  const rm = catalog.roadmaps.find((r) => r.id === activeId);
  if (!rm) return null;
  const courses = rm.courseCodes
    .map((code) => byCode.get(code))
    .filter((c): c is CourseSummary => Boolean(c));
  return summarize(activeId, 'roadmap', rm.title, `${ROUTES.ROADMAPS}?tab=topics`, courses);
}
