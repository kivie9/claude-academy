import { ACADEMY_SLUG_ALIASES } from './catalog-config.mjs';

const FILE_EXT_RE = /\.(pdf|ipynb|zip|txt|csv|md|docx|json)$/i;
const DOWNLOAD_LABEL_RE = /^(download|tải xuống)$/i;

export function buildRouteMaps(loadedCourses) {
  const courseSlugToId = new Map(Object.entries(ACADEMY_SLUG_ALIASES));
  const lessonPathToInternalRoute = new Map([
    [
      '/choosing-the-right-effort-level-in-claude-code',
      '/course/P21-cost-and-latency-optimization-at-scale/01-02-choosing-the-right-effort-level-in-claude-code',
    ],
  ]);

  for (const { spec, rawCourse } of loadedCourses) {
    if (rawCourse.slug) {
      courseSlugToId.set(rawCourse.slug, spec.courseId);
    }
    if (rawCourse.academy_url) {
      const m = rawCourse.academy_url.match(/\/courses\/([a-z0-9-]+)\/?$/i);
      if (m) courseSlugToId.set(m[1], spec.courseId);
    }

    for (const sec of rawCourse.sections || []) {
      for (const les of sec.lessons || []) {
        const sPad = String(sec.index).padStart(2, '0');
        const lPad = String(les.index).padStart(2, '0');
        const lessonSlug = `${sPad}-${lPad}-${les.slug || 'lesson'}`;
        const internalRoute = `/course/${spec.courseId}/${lessonSlug}`;

        for (const candidateUrl of [les.academy_url, les.url]) {
          if (!candidateUrl) continue;
          const acMatch = candidateUrl.match(
            /https?:\/\/academy\.claude\.com(\/courses\/[a-z0-9-]+\/[a-z0-9-]+)/i
          );
          if (acMatch) {
            lessonPathToInternalRoute.set(acMatch[1], internalRoute);
            lessonPathToInternalRoute.set(candidateUrl.replace(/\/+$/, ''), internalRoute);
          }
          const psMatch = candidateUrl.match(
            /https?:\/\/anthropic-partners\.skilljar\.com(\/[a-z0-9-]+\/\d+)/i
          );
          if (psMatch) {
            lessonPathToInternalRoute.set(psMatch[1], internalRoute);
            lessonPathToInternalRoute.set(candidateUrl.replace(/\/+$/, ''), internalRoute);
          }
        }
      }
    }
  }

  return { courseSlugToId, lessonPathToInternalRoute };
}

export function rewriteContentUrls(md, maps) {
  if (!md || typeof md !== 'string') return md;
  const { courseSlugToId, lessonPathToInternalRoute } = maps;

  return md.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (full, bang, label, rawUrl) => {
    const isImg = bang === '!';
    if (isImg) {
      if (rawUrl.startsWith('/assets/')) {
        return `![${label}](https://academy.claude.com${rawUrl})`;
      }
      return full;
    }

    const hashIdx = rawUrl.indexOf('#');
    const rawBase = hashIdx >= 0 ? rawUrl.slice(0, hashIdx) : rawUrl;
    const hash = hashIdx >= 0 ? rawUrl.slice(hashIdx) : '';
    const baseUrl = rawBase.length > 1 ? rawBase.replace(/\/+$/, '') : rawBase;

    if (/^(?:Embedded|Nhúng):/i.test(label.trim())) {
      return full;
    }

    if (
      (/^https?:\/\/anthropic\.skilljar\.com\/[^/]+\/\d+$/i.test(baseUrl) ||
        /^https?:\/\/academy\.claude\.com\/courses\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/i.test(baseUrl)) &&
      (FILE_EXT_RE.test(label.trim()) || DOWNLOAD_LABEL_RE.test(label.trim()))
    ) {
      return full;
    }

    if (baseUrl === 'https://academy.claude.com/collections/ai-fluency') {
      return `[${label}](/?q=AI%20Fluency)`;
    }

    const acadMatch = baseUrl.match(
      /^(?:https?:\/\/academy\.claude\.com)?\/courses\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/i
    );
    if (acadMatch) {
      const cslug = acadMatch[1];
      const lslug = acadMatch[2];
      if (lslug) {
        const lessonRoute = lessonPathToInternalRoute.get(`/courses/${cslug}/${lslug}`);
        if (lessonRoute) {
          return `[${label}](${lessonRoute}${hash})`;
        }
      }
      const courseId = courseSlugToId.get(cslug);
      if (courseId) {
        return `[${label}](/course/${courseId}${hash})`;
      }
    }

    const skilljarMatch = baseUrl.match(
      /^https?:\/\/(?:anthropic|anthropic-partners)\.skilljar\.com\/([a-z0-9-]+)$/i
    );
    if (skilljarMatch) {
      const courseId = courseSlugToId.get(skilljarMatch[1]);
      if (courseId) {
        return `[${label}](/course/${courseId}${hash})`;
      }
    }

    if (/^\/[a-z0-9-]+\/\d+$/i.test(baseUrl)) {
      const route = lessonPathToInternalRoute.get(baseUrl);
      if (route) {
        return `[${label}](${route}${hash})`;
      }
    }

    const singleSegMatch = baseUrl.match(/^\/([a-z0-9-]+)$/i);
    if (singleSegMatch) {
      const seg = singleSegMatch[1];
      const courseId = courseSlugToId.get(seg);
      if (courseId) {
        return `[${label}](/course/${courseId}${hash})`;
      }
      const lessonRoute = lessonPathToInternalRoute.get(`/${seg}`);
      if (lessonRoute) {
        return `[${label}](${lessonRoute}${hash})`;
      }
      if (seg === 'enterprise-train-the-trainer') {
        return `[${label}](https://anthropic-partners.skilljar.com/enterprise-train-the-trainer${hash})`;
      }
    }

    if (/^\/(?:tutorials|use-cases|collections|all)(?:[/?#]|$)/i.test(rawUrl)) {
      return `[${label}](https://academy.claude.com${rawUrl})`;
    }

    if (baseUrl === 'https://www.claude.com/courses') {
      if (/\bp?k-12\b/i.test(label)) {
        return `[${label}](/course/21-01-ai-fluency-for-pk12-educators)`;
      }
      return `[${label}](/?source=public)`;
    }
    if (baseUrl === 'https://www.anthropic.com/learn' && /ai fluency/i.test(label)) {
      return `[${label}](/course/06-ai-fluency-framework-foundations)`;
    }

    return full;
  });
}
