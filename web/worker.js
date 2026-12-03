const SITE_NAME = 'Claude Academy';
const DEFAULT_TITLE = 'Claude Academy · Học & Dịch Song ngữ EN / VI';
const DEFAULT_DESCRIPTION =
  'Nền tảng tự học song ngữ Anh - Việt trọn bộ 29 khóa học và 530 bài giảng từ Anthropic / Claude Academy.';

const STATIC_EXT_RE =
  /\.(?:png|jpe?g|gif|webp|svg|ico|css|js|mjs|json|txt|xml|webmanifest|woff2?|ttf|eot|map|pdf|zip|srt|mp4|webm)$/i;

function truncate(text, max = 160) {
  const clean = String(text || '')
    .replace(/\s+/g, ' ')
    .trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

function normalizePathname(rawPathname) {
  if (!rawPathname || rawPathname === '/') return '/';
  const stripped = rawPathname.replace(/\/+$/, '');
  return stripped || '/';
}

/**
 * Resolve page-specific title, description, canonical path, og:type, and noindex flag
 * for a given route using static course JSONs from `env.ASSETS`.
 */
export async function resolvePageMeta(rawPathname, origin, env) {
  const pathname = normalizePathname(rawPathname);
  const fallback = {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    canonicalPath: pathname === '/index.html' ? '/' : pathname,
    ogType: 'website',
    noindex: false,
  };

  if (pathname === '/' || pathname === '/index.html') {
    return { ...fallback, canonicalPath: '/' };
  }

  if (pathname === '/roadmaps') {
    return {
      title: `Lộ trình học · ${SITE_NAME}`,
      description: truncate(
        'Lộ trình học 5 nhánh: người dùng hằng ngày, lập trình viên Claude Code, kỹ sư AI, quản trị Enterprise và AI Fluency theo lĩnh vực.'
      ),
      canonicalPath: '/roadmaps',
      ogType: 'website',
      noindex: false,
    };
  }

  if (pathname === '/updates') {
    return {
      title: `Cập nhật SDK & Model · ${SITE_NAME}`,
      description: truncate(
        'Tổng hợp breaking changes về model mặc định và phiên bản SDK mới so với bài giảng gốc của Claude Academy.'
      ),
      canonicalPath: '/updates',
      ogType: 'website',
      noindex: false,
    };
  }

  if (pathname === '/notebook') {
    return {
      title: `Sổ tay học tập · ${SITE_NAME}`,
      description: truncate('Ghi chú và tiến độ học tập cá nhân, lưu cục bộ trên trình duyệt.'),
      canonicalPath: '/notebook',
      ogType: 'website',
      noindex: true,
    };
  }

  if (pathname.startsWith('/course/')) {
    const parts = pathname.slice('/course/'.length).split('/').filter(Boolean);
    const courseId = parts[0] ? decodeURIComponent(parts[0]) : '';
    const lessonSlug = parts[1] ? decodeURIComponent(parts[1]) : '';

    if (!courseId || !/^[a-zA-Z0-9._-]+$/.test(courseId) || courseId.includes('..')) {
      return fallback;
    }

    try {
      const courseUrl = new URL(`/data/courses/${encodeURIComponent(courseId)}.json`, origin);
      const res = await env.ASSETS.fetch(new Request(courseUrl.toString(), { method: 'GET' }));
      if (!res.ok) return fallback;

      const course = await res.json();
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
              canonicalPath: `/course/${encodeURIComponent(courseId)}/${encodeURIComponent(lessonSlug)}`,
              ogType: 'article',
              noindex: false,
            };
          }
        }
      }

      return {
        title: `${courseTitle} · ${SITE_NAME}`,
        description: courseDesc,
        canonicalPath: `/course/${encodeURIComponent(courseId)}`,
        ogType: 'website',
        noindex: false,
      };
    } catch {
      return fallback;
    }
  }

  return fallback;
}

export default {
  async fetch(request, env) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return env.ASSETS.fetch(request);
    }

    const url = new URL(request.url);
    const pathname = normalizePathname(url.pathname);

    if (!pathname.startsWith('/course/') && STATIC_EXT_RE.test(pathname)) {
      return env.ASSETS.fetch(request);
    }

    const indexUrl = new URL('/index.html', url.origin);
    const indexRes = await env.ASSETS.fetch(new Request(indexUrl.toString(), { method: 'GET' }));
    if (!indexRes.ok) {
      return indexRes;
    }

    const meta = await resolvePageMeta(pathname, url.origin, env);
    const canonicalUrl = `${url.origin}${meta.canonicalPath}`;
    const ogImageUrl = `${url.origin}/og-image.png`;
    const isHttps = url.protocol === 'https:';

    const headers = new Headers(indexRes.headers);
    headers.delete('content-length');
    headers.delete('etag');
    headers.set('content-type', 'text/html; charset=utf-8');
    headers.set('x-content-type-options', 'nosniff');
    headers.set('referrer-policy', 'strict-origin-when-cross-origin');

    if (request.method === 'HEAD') {
      return new Response(null, { status: indexRes.status, headers });
    }

    const rewriter = new HTMLRewriter()
      .on('title', {
        element(el) {
          el.setInnerContent(meta.title);
        },
      })
      .on('link[rel="canonical"]', {
        element(el) {
          el.setAttribute('href', canonicalUrl);
        },
      })
      .on('meta[name="description"]', {
        element(el) {
          el.setAttribute('content', meta.description);
        },
      })
      .on('meta[property="og:type"]', {
        element(el) {
          el.setAttribute('content', meta.ogType);
        },
      })
      .on('meta[property="og:url"]', {
        element(el) {
          el.setAttribute('content', canonicalUrl);
        },
      })
      .on('meta[property="og:title"]', {
        element(el) {
          el.setAttribute('content', meta.title);
        },
      })
      .on('meta[property="og:description"]', {
        element(el) {
          el.setAttribute('content', meta.description);
        },
      })
      .on('meta[property="og:image"]', {
        element(el) {
          el.setAttribute('content', ogImageUrl);
        },
      })
      .on('meta[property="og:image:secure_url"]', {
        element(el) {
          if (isHttps) {
            el.setAttribute('content', ogImageUrl);
          } else {
            el.remove();
          }
        },
      })
      .on('meta[property="og:image:alt"]', {
        element(el) {
          el.setAttribute('content', meta.title);
        },
      })
      .on('meta[name="twitter:title"]', {
        element(el) {
          el.setAttribute('content', meta.title);
        },
      })
      .on('meta[name="twitter:description"]', {
        element(el) {
          el.setAttribute('content', meta.description);
        },
      })
      .on('meta[name="twitter:image"]', {
        element(el) {
          el.setAttribute('content', ogImageUrl);
        },
      })
      .on('meta[name="twitter:image:alt"]', {
        element(el) {
          el.setAttribute('content', meta.title);
        },
      })
      .on('head', {
        element(el) {
          if (meta.noindex) {
            el.append('<meta name="robots" content="noindex, nofollow" />', { html: true });
          }
        },
      });

    return rewriter.transform(new Response(indexRes.body, { status: indexRes.status, headers }));
  },
};
