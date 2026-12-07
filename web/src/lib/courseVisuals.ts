import type { CourseSummary } from '../types/academy';

export type CourseVisualTone = 'terracotta' | 'sage' | 'lavender' | 'ochre' | 'slate';

export type CourseIconKey =
  | 'chat'
  | 'code'
  | 'users'
  | 'tag'
  | 'cpu'
  | 'git'
  | 'plug'
  | 'flask'
  | 'cloud'
  | 'sparkles'
  | 'building'
  | 'shield'
  | 'award'
  | 'radio';

export interface CourseVisualMeta {
  tone: CourseVisualTone;
  icon: CourseIconKey;
}

export const EXPLICIT_VISUAL_META: Record<string, CourseVisualMeta> = {
  '01-claude-101': { tone: 'terracotta', icon: 'chat' },
  '02-claude-code-101': { tone: 'terracotta', icon: 'code' },
  '04-introduction-to-claude-cowork': { tone: 'sage', icon: 'users' },
  '24-introduction-to-claude-tag': { tone: 'lavender', icon: 'tag' },
  '03-claude-platform-101': { tone: 'terracotta', icon: 'cpu' },
  '05-claude-code-in-action': { tone: 'terracotta', icon: 'git' },
  '16-introduction-to-agent-skills': { tone: 'terracotta', icon: 'git' },
  '17-introduction-to-subagents': { tone: 'terracotta', icon: 'git' },
  '25-ai-native-sdlc-playbook': { tone: 'terracotta', icon: 'git' },
  '28-introduction-to-evals': { tone: 'lavender', icon: 'flask' },
  '08-introduction-to-model-context-protocol': { tone: 'lavender', icon: 'plug' },
  '11-model-context-protocol-advanced-topics': { tone: 'lavender', icon: 'plug' },
  '12-claude-in-amazon-bedrock': { tone: 'slate', icon: 'cloud' },
  '13-claude-with-google-vertex': { tone: 'slate', icon: 'cloud' },
  '23-deploying-claude-enterprise-with-confidence': { tone: 'ochre', icon: 'building' },
};

export function getCourseVisualMeta(course: CourseSummary): CourseVisualMeta {
  const explicit = EXPLICIT_VISUAL_META[course.id];
  if (explicit) return explicit;

  const cat = course.category;
  if (cat === 'Claude Basics & Productivity') {
    return { tone: 'terracotta', icon: 'chat' };
  }
  if (cat === 'Claude Code & Agents' || cat.includes('Claude Code')) {
    return { tone: 'terracotta', icon: 'code' };
  }
  if (cat === 'Claude API & Cloud Engineering') {
    return { tone: 'slate', icon: 'cpu' };
  }
  if (cat.includes('Model Context Protocol')) {
    return { tone: 'lavender', icon: 'plug' };
  }
  if (cat === 'AI Fluency Series') {
    return { tone: 'sage', icon: 'sparkles' };
  }
  if (cat.includes('Security')) {
    return { tone: 'ochre', icon: 'shield' };
  }
  if (cat === 'Enterprise' || cat.includes('Enterprise & Sales')) {
    return { tone: 'ochre', icon: 'building' };
  }
  if (cat.includes('Model Briefings')) {
    return { tone: 'slate', icon: 'sparkles' };
  }
  if (cat.includes('Partner Webinars')) {
    return { tone: 'lavender', icon: 'radio' };
  }
  return { tone: 'ochre', icon: 'award' };
}
