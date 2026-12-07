import type { Env } from './env';

const SITE_NAME = 'Claude Academy';
const DEFAULT_TITLE = 'Claude Academy · Học & Dịch Song ngữ EN / VI';
const DEFAULT_DESCRIPTION =
  'Nền tảng tự học song ngữ Anh - Việt trọn bộ 80 khóa học và 995 bài giảng từ Anthropic / Claude Academy & Partner Academy.';
const META_DESC_MAX = 160;
const OG_IMAGE_PATH = '/og-image.png';
const COURSE_PREFIX = '/course/';
const COURSE_ID_RE = /^[a-zA-Z0-9._-]+$/;
const WHITESPACE_RE = /\s+/g;
const TRAILING_SLASH_RE = /\/+$/;

const STATIC_EXT_RE =
  /\.(?:png|jpe?g|gif|webp|svg|ico|css|js|mjs|json|txt|xml|webmanifest|woff2?|ttf|eot|map|pdf|zip|srt|mp4|webm)$/i;

interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: string;
  noindex: boolean;
}

const STATIC_ROUTE_META: Readonly<Record<string, PageMeta>> = Object.freeze({
  '/certifications': {
    title: `Chứng chỉ & Huy hiệu · ${SITE_NAME}`,
    description:
      'Lộ trình ôn thi 5 Chứng chỉ chính thức (Associate, Developer, Architect) và Huy hiệu Claude Code Partner Badge từ Anthropic.',
    canonicalPath: '/certifications',
    ogType: 'website',
    noindex: false,
  },
  '/roadmaps': {
    title: `Lộ trình học · ${SITE_NAME}`,
    description:
      'Lộ trình học 5 nhánh: người dùng hằng ngày, lập trình viên Claude Code, kỹ sư AI, quản trị Enterprise và AI Fluency theo lĩnh vực.',
    canonicalPath: '/roadmaps',
    ogType: 'website',
    noindex: false,
  },
  '/updates': {
    title: `Cập nhật SDK & Model · ${SITE_NAME}`,
    description:
      'Tổng hợp breaking changes về model mặc định và phiên bản SDK mới so với bài giảng gốc của Claude Academy.',
    canonicalPath: '/updates',
    ogType: 'website',
    noindex: false,
  },
  '/cheatsheets': {
    title: `Thư viện Cheat Sheet · ${SITE_NAME}`,
    description:
      'Tra cứu nhanh từ khóa, khái niệm cốt lõi và lệnh quan trọng của trọn bộ 80 khóa học Claude Academy song ngữ EN / VI.',
    canonicalPath: '/cheatsheets',
    ogType: 'website',
    noindex: false,
  },
  '/notebook': {
    title: `Tiến độ & Sổ tay học tập · ${SITE_NAME}`,
    description: 'Quản lý tiến độ học, mục tiêu, chuỗi ngày học và ghi chú cá nhân.',
    canonicalPath: '/notebook',
    ogType: 'website',
    noindex: true,
  },
  '/dashboard': {
    title: `Tiến độ & Sổ tay học tập · ${SITE_NAME}`,
    description: 'Quản lý tiến độ học, mục tiêu, chuỗi ngày học và ghi chú cá nhân.',
    canonicalPath: '/dashboard',
    ogType: 'website',
    noindex: true,
  },
  '/account': {
    title: `Tài khoản & Đồng bộ · ${SITE_NAME}`,
    description: 'Quản lý tài khoản, đổi mật khẩu và đồng bộ tiến độ học tập đa thiết bị.',
    canonicalPath: '/account',
    ogType: 'website',
    noindex: true,
  },
});

function truncate(text: string | undefined, max = META_DESC_MAX): string {
  const clean = String(text || '')
    .replace(WHITESPACE_RE, ' ')
    .trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

function normalizePathname(rawPathname: string): string {
  if (!rawPathname || rawPathname === '/') return '/';
  const stripped = rawPathname.replace(TRAILING_SLASH_RE, '');
  return stripped || '/';
}

function safeDecodeURIComponent(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

function setAttr(attr: string, value: string): HTMLRewriterElementContentHandlers {
  return {
    element(el) {
      el.setAttribute(attr, value);
    },
  };
}

function setText(value: string): HTMLRewriterElementContentHandlers {
  return {
    element(el) {
      el.setInnerContent(value);
    },
  };
}

export async function resolvePageMeta(
  rawPathname: string,
  origin: string,
  env: Env
): Promise<PageMeta> {
  const pathname = normalizePathname(rawPathname);
  const fallback: PageMeta = {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    canonicalPath: pathname === '/index.html' ? '/' : pathname,
    ogType: 'website',
    noindex: false,
  };

  if (pathname === '/' || pathname === '/index.html') {
    return { ...fallback, canonicalPath: '/' };
  }

  const staticMeta = STATIC_ROUTE_META[pathname];
  if (staticMeta) {
    return {
      ...staticMeta,
      description: truncate(staticMeta.description),
    };
  }

  if (pathname.startsWith(COURSE_PREFIX)) {
    const parts = pathname.slice(COURSE_PREFIX.length).split('/').filter(Boolean);
    const courseId = parts[0] ? safeDecodeURIComponent(parts[0]) : '';
    const lessonSlug = parts[1] ? safeDecodeURIComponent(parts[1]) : '';

    if (
      courseId === null ||
      lessonSlug === null ||
      !courseId ||
      !COURSE_ID_RE.test(courseId) ||
      courseId.includes('..')
    ) {
      return fallback;
    }

    try {
      const courseUrl = new URL(`/data/courses/${encodeURIComponent(courseId)}.json`, origin);
      const res = await env.ASSETS.fetch(new Request(courseUrl.toString(), { method: 'GET' }));
      if (!res.ok) return fallback;

      const course = (await res.json()) as {
        title?: string;
        titleVi?: string;
        tagline?: string;
        taglineVi?: string;
        sections?: Array<{
          lessons?: Array<{ slug?: string; title?: string; titleVi?: string }>;
        }>;
      };
      const courseTitle = course.titleVi || course.title || SITE_NAME;
      const courseDesc = truncate(course.taglineVi || course.tagline || DEFAULT_DESCRIPTION);

      if (lessonSlug && Array.isArray(course.sections)) {
        for (const section of course.sections) {
          if (!Array.isArray(section.lessons)) continue;
          const lesson = section.lessons.find((l) => l && l.slug === lessonSlug);
          if (lesson) {
            const lessonTitle = lesson.titleVi || lesson.title || courseTitle;
            return {
              title: `${lessonTitle} – ${courseTitle} · ${SITE_NAME}`,
              description: courseDesc,
              canonicalPath: `${COURSE_PREFIX}${encodeURIComponent(courseId)}/${encodeURIComponent(lessonSlug)}`,
              ogType: 'article',
              noindex: false,
            };
          }
        }
      }

      return {
        title: `${courseTitle} · ${SITE_NAME}`,
        description: courseDesc,
        canonicalPath: `${COURSE_PREFIX}${encodeURIComponent(courseId)}`,
        ogType: 'website',
        noindex: false,
      };
    } catch {
      return fallback;
    }
  }

  return fallback;
}

export async function handleStaticAndSeo(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return env.ASSETS.fetch(request);
  }

  const url = new URL(request.url);
  const pathname = normalizePathname(url.pathname);

  if (!pathname.startsWith(COURSE_PREFIX) && STATIC_EXT_RE.test(pathname)) {
    return env.ASSETS.fetch(request);
  }

  const indexUrl = new URL('/index.html', url.origin);
  const indexRes = await env.ASSETS.fetch(new Request(indexUrl.toString(), { method: 'GET' }));
  if (!indexRes.ok) {
    return indexRes;
  }

  const meta = await resolvePageMeta(pathname, url.origin, env);
  const canonicalUrl = `${url.origin}${meta.canonicalPath}`;
  const ogImageUrl = `${url.origin}${OG_IMAGE_PATH}`;
  const isHttps = url.protocol === 'https:';

  const headers = new Headers(indexRes.headers);
  headers.delete('content-length');
  headers.delete('etag');
  headers.set('content-type', 'text/html; charset=utf-8');
  headers.set('cache-control', 'no-cache, no-store, must-revalidate');
  headers.set('pragma', 'no-cache');
  headers.set('expires', '0');
  headers.set('x-content-type-options', 'nosniff');
  headers.set('referrer-policy', 'strict-origin-when-cross-origin');

  if (request.method === 'HEAD') {
    return new Response(null, { status: indexRes.status, headers });
  }

  const rewriter = new HTMLRewriter()
    .on('title', setText(meta.title))
    .on('link[rel="canonical"]', setAttr('href', canonicalUrl))
    .on('meta[name="description"]', setAttr('content', meta.description))
    .on('meta[property="og:type"]', setAttr('content', meta.ogType))
    .on('meta[property="og:url"]', setAttr('content', canonicalUrl))
    .on('meta[property="og:title"]', setAttr('content', meta.title))
    .on('meta[property="og:description"]', setAttr('content', meta.description))
    .on('meta[property="og:image"]', setAttr('content', ogImageUrl))
    .on('meta[property="og:image:secure_url"]', {
      element(el) {
        if (isHttps) {
          el.setAttribute('content', ogImageUrl);
        } else {
          el.remove();
        }
      },
    })
    .on('meta[property="og:image:alt"]', setAttr('content', meta.title))
    .on('meta[name="twitter:title"]', setAttr('content', meta.title))
    .on('meta[name="twitter:description"]', setAttr('content', meta.description))
    .on('meta[name="twitter:image"]', setAttr('content', ogImageUrl))
    .on('meta[name="twitter:image:alt"]', setAttr('content', meta.title))
    .on('head', {
      element(el) {
        if (meta.noindex) {
          el.append('<meta name="robots" content="noindex, nofollow" />', { html: true });
        }
      },
    });

  return rewriter.transform(new Response(indexRes.body, { status: indexRes.status, headers }));
}
