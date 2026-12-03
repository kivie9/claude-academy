import { useEffect } from 'react';

export const SITE_NAME = 'Claude Academy';
export const DEFAULT_TITLE = 'Claude Academy · Học & Dịch Song ngữ EN / VI';
export const DEFAULT_DESCRIPTION =
  'Nền tảng tự học song ngữ Anh - Việt trọn bộ 29 khóa học và 530 bài giảng từ Anthropic / Claude Academy.';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function truncate(text: string, max = 160) {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

/**
 * Cập nhật <title>, meta description và Open Graph / Twitter cho từng trang.
 * Truyền `title` rỗng để dùng tiêu đề mặc định của site.
 */
export function usePageMeta(title?: string | null, description?: string | null) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE;
    const desc = truncate(description || DEFAULT_DESCRIPTION);

    document.title = fullTitle;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', window.location.href);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
  }, [title, description]);
}
