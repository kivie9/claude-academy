import { useEffect } from 'react';
import { SITE_META } from '../constants/academy';

function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function truncate(text: string, max: number = SITE_META.META_DESCRIPTION_MAX_LENGTH): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

/**
 * Update <title>, canonical, meta description, and Open Graph / Twitter tags per route.
 */
export function usePageMeta(
  title?: string | null,
  description?: string | null,
  ogType: 'website' | 'article' = 'website'
): void {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE_META.NAME}` : SITE_META.DEFAULT_TITLE;
    const desc = truncate(description || SITE_META.DEFAULT_DESCRIPTION);
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const ogImageUrl = `${window.location.origin}${SITE_META.OG_IMAGE_PATH}`;

    document.title = fullTitle;
    setLink('canonical', canonicalUrl);
    setMeta('name', 'description', desc);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:image', ogImageUrl);
    setMeta('property', 'og:image:alt', fullTitle);
    if (window.location.protocol === 'https:') {
      setMeta('property', 'og:image:secure_url', ogImageUrl);
    }
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:image', ogImageUrl);
    setMeta('name', 'twitter:image:alt', fullTitle);
  }, [title, description, ogType]);
}
