import { ROUTES } from '../constants/academy';
import type { CatalogData, CourseSummary } from '../types/academy';

export {
  getCourseVisualMeta,
  type CourseIconKey,
  type CourseVisualMeta,
  type CourseVisualTone,
} from './courseVisuals';

export type SourceScope = 'all' | 'public' | 'partner' | 'new';

export interface JourneySection {
  id: string;
  stepLabel: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  variant: 'featured' | 'compact';
  courses: CourseSummary[];
  ctaLink?: { label: string; to: string };
  showCertTracks?: boolean;
  showPartnerBrowseCta?: boolean;
  totalBadgeCount?: number;
}

const STARTER_IDS = [
  '01-claude-101',
  '02-claude-code-101',
  '04-introduction-to-claude-cowork',
  '24-introduction-to-claude-tag',
  '03-claude-platform-101',
];

const CODE_IDS = [
  '05-claude-code-in-action',
  '16-introduction-to-agent-skills',
  '17-introduction-to-subagents',
  '25-ai-native-sdlc-playbook',
];

const API_MCP_IDS = [
  '28-introduction-to-evals',
  '27-tool-use-with-the-messages-api',
  '08-introduction-to-model-context-protocol',
  '11-model-context-protocol-advanced-topics',
  '07-claude-with-the-anthropic-api',
  '12-claude-in-amazon-bedrock',
  '13-claude-with-google-vertex',
];

const FLUENCY_IDS = [
  '06-ai-fluency-framework-foundations',
  '18-ai-capabilities-and-limitations',
  '26-building-effective-human-agent-teams',
  '20-ai-fluency-for-builders',
  '22-ai-fluency-for-creative-work',
  '19-ai-fluency-for-small-businesses',
  '15-ai-fluency-for-nonprofits',
  '09-ai-fluency-for-educators',
  '10-ai-fluency-for-students',
  '14-teaching-ai-fluency',
  '21-01-ai-fluency-for-pk12-educators',
  '21-02-ai-fluency-for-pk-12-train-the-trainer',
];

const FLUENCY_AND_ENTERPRISE_PUBLIC_IDS = [
  '06-ai-fluency-framework-foundations',
  '18-ai-capabilities-and-limitations',
  '26-building-effective-human-agent-teams',
  '23-deploying-claude-enterprise-with-confidence',
  '20-ai-fluency-for-builders',
  '22-ai-fluency-for-creative-work',
  '19-ai-fluency-for-small-businesses',
  '15-ai-fluency-for-nonprofits',
  '09-ai-fluency-for-educators',
  '10-ai-fluency-for-students',
  '14-teaching-ai-fluency',
  '21-01-ai-fluency-for-pk12-educators',
  '21-02-ai-fluency-for-pk-12-train-the-trainer',
];

const ENTERPRISE_HIGHLIGHT_IDS = [
  '23-deploying-claude-enterprise-with-confidence',
  'P40-claude-security',
  'P41-opus-47-and-cyber',
  'P37-driving-enterprise-adoption-of-claude',
  'P42-working-with-claude-fable-51',
  'P43-bring-the-claude-55-models-to-your-clients',
  'P44-partner-overview-whats-new-with-opus-48',
  'P45-partner-basecamp',
];

function pickByIds(ids: string[], byId: Map<string, CourseSummary>): CourseSummary[] {
  const result: CourseSummary[] = [];
  for (const id of ids) {
    const course = byId.get(id);
    if (course) result.push(course);
  }
  return result;
}

function buildPartnerJourneySections(partnerCourses: CourseSummary[]): JourneySection[] {
  const placedIds = new Set<string>();

  const takeByCategories = (categories: string[]): CourseSummary[] => {
    const catSet = new Set(categories);
    const matched = partnerCourses.filter((c) => catSet.has(c.category));
    for (const c of matched) placedIds.add(c.id);
    return matched;
  };

  const sections: JourneySection[] = (
    [
      {
        id: 'partner-associate',
        stepLabel: 'Chứng chỉ 1 · Foundations',
        shortLabel: 'Associate',
        title: 'Associate – Foundations',
        subtitle: 'Tư vấn, thiết lập và vận hành Claude hiệu quả trong tổ chức.',
        variant: 'compact',
        courses: takeByCategories(['Partner Academy · Associate – Foundations']),
        ctaLink: {
          label: 'Mở lộ trình chứng chỉ',
          to: ROUTES.certificationPath('claude-certified-associate-foundations'),
        },
      },
      {
        id: 'partner-dev-foundations',
        stepLabel: 'Chứng chỉ 2 · Foundations',
        shortLabel: 'Dev Foundations',
        title: 'Developer – Foundations',
        subtitle: 'Nền tảng MSO, Prompting, Agents, MCP và kỹ thuật Production cơ bản.',
        variant: 'compact',
        courses: takeByCategories(['Partner Academy · Developer – Foundations']),
        ctaLink: {
          label: 'Mở lộ trình chứng chỉ',
          to: ROUTES.certificationPath('claude-certified-developer-foundations'),
        },
      },
      {
        id: 'partner-dev-pro',
        stepLabel: 'Chứng chỉ 3 · Professional',
        shortLabel: 'Dev Pro',
        title: 'Developer – Professional',
        subtitle: 'Kiến trúc Agent nâng cao, Observability, Evals, Guardrails và tối ưu quy mô lớn.',
        variant: 'compact',
        courses: takeByCategories(['Partner Academy · Developer – Professional']),
        ctaLink: {
          label: 'Mở lộ trình chứng chỉ',
          to: ROUTES.certificationPath('claude-certified-developer-professional'),
        },
      },
      {
        id: 'partner-arch-pro',
        stepLabel: 'Chứng chỉ 4 · Professional',
        shortLabel: 'Architect Pro',
        title: 'Architect – Professional',
        subtitle: 'Thiết kế giải pháp doanh nghiệp, Responsible AI và chiến lược Go-to-Market.',
        variant: 'compact',
        courses: takeByCategories(['Partner Academy · Architect – Professional']),
        ctaLink: {
          label: 'Mở lộ trình chứng chỉ',
          to: ROUTES.certificationPath('claude-certified-architect-professional'),
        },
      },
      {
        id: 'partner-badge-code',
        stepLabel: 'Huy hiệu · Claude Code',
        shortLabel: 'Badge Claude Code',
        title: 'Claude Partner Badge: Claude Code',
        subtitle: '10 học phần triển khai, bảo mật, đo lường và Delivery Readiness với Claude Code.',
        variant: 'compact',
        courses: takeByCategories(['Partner Academy · Claude Partner Badge: Claude Code']),
        ctaLink: {
          label: 'Mở lộ trình huy hiệu',
          to: ROUTES.certificationPath('partner-badge-claude-code'),
        },
      },
      {
        id: 'partner-enterprise-briefings',
        stepLabel: 'Chuyên đề · Doanh nghiệp & Model',
        shortLabel: 'Doanh nghiệp & Model',
        title: 'Doanh nghiệp, Bảo mật & Model Briefings',
        subtitle: 'Bán hàng Enterprise, An ninh mạng (Cyber), cập nhật Model mới và Partner Basecamp.',
        variant: 'compact',
        courses: takeByCategories([
          'Partner Academy · Enterprise & Sales',
          'Partner Academy · Security',
          'Partner Academy · Security & Model Briefings',
          'Partner Academy · Model Briefings',
          'Partner Academy · Partner Onboarding',
        ]),
      },
      {
        id: 'partner-webinars',
        stepLabel: 'Hội thảo · CPN Connect',
        shortLabel: 'Webinars',
        title: 'Partner Webinars & Cộng đồng',
        subtitle: 'Chuỗi Claude Partner Network Connect và tài liệu hướng dẫn hợp tác.',
        variant: 'compact',
        courses: takeByCategories(['Partner Academy · Partner Webinars']),
      },
    ] satisfies JourneySection[]
  ).filter((s) => s.courses.length > 0);

  const remainingPartner = partnerCourses.filter((c) => !placedIds.has(c.id));
  if (remainingPartner.length > 0) {
    sections.push({
      id: 'partner-more',
      stepLabel: 'Mở rộng',
      shortLabel: 'Khác',
      title: 'Các học phần Partner khác',
      subtitle: 'Các khóa học bổ sung từ Partner Academy.',
      variant: 'compact',
      courses: remainingPartner,
    });
  }

  return sections;
}

function buildCorePublicSections(
  starterCourses: CourseSummary[],
  codeCourses: CourseSummary[],
  apiMcpCourses: CourseSummary[]
): JourneySection[] {
  return [
    {
      id: 'start-journey',
      stepLabel: 'Chặng 1 · Khởi đầu',
      shortLabel: 'Bắt đầu',
      title: 'Bắt đầu hành trình',
      subtitle: '5 khóa nền tảng thiết yếu — chọn đúng công cụ Claude bạn muốn làm chủ trước tiên.',
      variant: 'featured',
      courses: starterCourses,
    },
    {
      id: 'claude-code',
      stepLabel: 'Chặng 2 · Lập trình & Agent',
      shortLabel: 'Claude Code',
      title: 'Làm chủ Claude Code & Agents',
      subtitle: 'Đi sâu vào Agentic Loop, Agent Skills, Subagents và quy trình phát triển phần mềm AI-native.',
      variant: 'compact',
      courses: codeCourses,
      ctaLink: { label: 'Xem lộ trình Claude Code', to: `${ROUTES.ROADMAPS}?tab=topics` },
    },
    {
      id: 'api-mcp',
      stepLabel: 'Chặng 3 · Kỹ thuật AI',
      shortLabel: 'API & MCP',
      title: 'Xây dựng với Claude API, MCP & Cloud',
      subtitle:
        'Từ Evals, Tool Use và Model Context Protocol (MCP) đến triển khai trên Anthropic API, Bedrock & Vertex.',
      variant: 'compact',
      courses: apiMcpCourses,
      ctaLink: { label: 'Xem lộ trình Kỹ sư AI', to: `${ROUTES.ROADMAPS}?tab=topics` },
    },
  ];
}

export function buildJourneySections(catalog: CatalogData, scope: SourceScope): JourneySection[] {
  const byId = new Map<string, CourseSummary>(catalog.courses.map((c) => [c.id, c]));

  if (scope === 'new') {
    return [
      {
        id: 'new-releases',
        stepLabel: 'Mới cập nhật',
        shortLabel: 'Mới nhất',
        title: 'Khóa học mới phát hành trên Academy',
        subtitle: 'Các học phần mới nhất vừa ra mắt trên Anthropic Academy.',
        variant: 'featured',
        courses: catalog.courses.filter((c) => c.isNewOnAcademy),
      },
    ];
  }

  if (scope === 'partner') {
    return buildPartnerJourneySections(catalog.courses.filter((c) => c.isPartner));
  }

  const starterCourses = pickByIds(STARTER_IDS, byId);
  const codeCourses = pickByIds(CODE_IDS, byId);
  const apiMcpCourses = pickByIds(API_MCP_IDS, byId);
  const coreSections = buildCorePublicSections(starterCourses, codeCourses, apiMcpCourses);

  if (scope === 'public') {
    const fluencyEnterpriseCourses = pickByIds(FLUENCY_AND_ENTERPRISE_PUBLIC_IDS, byId);
    const placedIds = new Set<string>(
      [...starterCourses, ...codeCourses, ...apiMcpCourses, ...fluencyEnterpriseCourses].map(
        (c) => c.id
      )
    );
    const remainingPublic = catalog.courses.filter((c) => !c.isPartner && !placedIds.has(c.id));

    const sections: JourneySection[] = [
      ...coreSections,
      {
        id: 'ai-fluency',
        stepLabel: 'Chặng 4 · Tư duy & Doanh nghiệp',
        shortLabel: 'AI Fluency',
        title: 'AI Fluency & Triển khai Doanh nghiệp',
        subtitle:
          'Khung năng lực 4D, đội ngũ con người – agent, triển khai Enterprise và ứng dụng theo từng lĩnh vực.',
        variant: 'compact',
        courses: fluencyEnterpriseCourses,
        ctaLink: { label: 'Xem lộ trình AI Fluency', to: `${ROUTES.ROADMAPS}?tab=topics` },
      },
    ];

    if (remainingPublic.length > 0) {
      sections.push({
        id: 'more-public',
        stepLabel: 'Mở rộng',
        shortLabel: 'Khác',
        title: 'Khóa học Claude Academy khác',
        subtitle: 'Các học phần song ngữ bổ sung từ Claude Academy.',
        variant: 'compact',
        courses: remainingPublic,
      });
    }
    return sections;
  }

  const fluencyCourses = pickByIds(FLUENCY_IDS, byId);
  const enterpriseHighlightCourses = pickByIds(ENTERPRISE_HIGHLIGHT_IDS, byId);
  const partnerCount = catalog.courses.filter((c) => c.isPartner).length;
  const placedPublicIds = new Set<string>(
    [
      ...starterCourses,
      ...codeCourses,
      ...apiMcpCourses,
      ...fluencyCourses,
      ...enterpriseHighlightCourses.filter((c) => !c.isPartner),
    ].map((c) => c.id)
  );
  const remainingPublic = catalog.courses.filter((c) => !c.isPartner && !placedPublicIds.has(c.id));

  const sections: JourneySection[] = [
    ...coreSections,
    {
      id: 'ai-fluency',
      stepLabel: 'Chặng 4 · Tư duy & Đội nhóm',
      shortLabel: 'AI Fluency',
      title: 'AI Fluency & Đội ngũ Con người – Agent',
      subtitle:
        'Khung năng lực 4D và ứng dụng AI thực tế cho cá nhân, đội nhóm, sáng tạo nội dung, doanh nghiệp nhỏ và giáo dục.',
      variant: 'compact',
      courses: fluencyCourses,
      ctaLink: { label: 'Xem lộ trình AI Fluency', to: `${ROUTES.ROADMAPS}?tab=topics` },
    },
    {
      id: 'certifications-partner',
      stepLabel: 'Chặng 5 · Chứng chỉ & Doanh nghiệp',
      shortLabel: 'Chứng chỉ & Partner',
      title: 'Chứng chỉ Chính thức, Doanh nghiệp & Partner Academy',
      subtitle:
        'Gom gọn 51 học phần Partner thành 6 Chứng chỉ & Huy hiệu theo vai trò, cùng các khóa Quản trị Doanh nghiệp, Bảo mật và Model mới.',
      variant: 'compact',
      courses: enterpriseHighlightCourses,
      showCertTracks: true,
      showPartnerBrowseCta: true,
      totalBadgeCount: partnerCount + 1,
      ctaLink: { label: 'Xem tất cả 6 Chứng chỉ', to: ROUTES.CERTIFICATIONS },
    },
  ];

  if (remainingPublic.length > 0) {
    sections.push({
      id: 'more-public',
      stepLabel: 'Mở rộng',
      shortLabel: 'Khác',
      title: 'Khóa học Claude Academy khác',
      subtitle: 'Các học phần song ngữ bổ sung từ Claude Academy.',
      variant: 'compact',
      courses: remainingPublic,
    });
  }

  return sections;
}
