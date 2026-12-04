import React, { useEffect, useState } from 'react';
import { TOC_CONFIG } from '../../constants/academy';
import type { SectionKind } from '../../lib/lessonSections';
import type { ReadingMode } from '../../types/academy';

interface TocItem {
  id: string;
  titleEn: string;
  titleVi: string;
  kind: SectionKind;
}

interface LessonTocProps {
  tocItems: TocItem[];
  readingMode: ReadingMode;
  lessonSlug: string;
  courseTitle: string;
  lessonTitle: string;
  lessonNumber: number;
  totalLessons: number;
}

export const LessonToc: React.FC<LessonTocProps> = React.memo(
  ({
    tocItems,
    readingMode,
    lessonSlug,
    courseTitle,
    lessonTitle,
    lessonNumber,
    totalLessons,
  }) => {
    const [activeTocId, setActiveTocId] = useState<string>(tocItems[0]?.id ?? '');
    const preferVi = readingMode === 'vi' || readingMode === 'peek';

    useEffect(() => {
      if (tocItems.length === 0) {
        setActiveTocId('');
        return;
      }
      const initialHash = decodeURIComponent(window.location.hash.replace(/^#/, ''));
      setActiveTocId(
        tocItems.some((t) => t.id === initialHash) ? initialHash : tocItems[0].id
      );

      const elements = tocItems
        .map((t) => document.getElementById(t.id))
        .filter((el): el is HTMLElement => Boolean(el));

      if (elements.length === 0) return;

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length > 0) {
            setActiveTocId(visible[0].target.id);
          }
        },
        { rootMargin: TOC_CONFIG.ROOT_MARGIN, threshold: TOC_CONFIG.THRESHOLD }
      );

      for (const el of elements) observer.observe(el);

      const onHashChange = () => {
        const nextHash = decodeURIComponent(window.location.hash.replace(/^#/, ''));
        if (!nextHash) return;
        const el = document.getElementById(nextHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveTocId(nextHash);
        }
      };
      window.addEventListener('hashchange', onHashChange);

      return () => {
        observer.disconnect();
        window.removeEventListener('hashchange', onHashChange);
      };
    }, [tocItems, readingMode, lessonSlug]);

    if (tocItems.length < TOC_CONFIG.MIN_ITEMS) {
      return null;
    }

    return (
      <aside className="hidden xl:block w-[224px] shrink-0">
        <div className="sticky top-[116px] space-y-5">
          <div className="card-elevated p-3.5">
            <div className="font-mono-tabular text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              Bài {lessonNumber} / {totalLessons} · {courseTitle}
            </div>
            <div
              className="mt-1 text-[13px] font-semibold leading-snug"
              style={{ color: 'var(--ink)' }}
            >
              {lessonTitle}
            </div>
          </div>

          <div>
            <div
              className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Trong bài này
            </div>
            <ul className="border-l" style={{ borderColor: 'var(--border)' }}>
              {tocItems.map((item) => {
                const isActive = activeTocId === item.id;
                const label = preferVi ? item.titleVi : item.titleEn;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById(item.id);
                        if (el) {
                          window.history.pushState(null, '', `#${item.id}`);
                          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          setActiveTocId(item.id);
                        }
                      }}
                      className="-ml-px block border-l-2 py-1.5 pl-3 text-[13px] leading-snug no-underline transition-colors"
                      style={{
                        borderColor: isActive ? 'var(--ink)' : 'transparent',
                        color: isActive ? 'var(--ink)' : 'var(--ink-muted)',
                        fontWeight: isActive ? 500 : 400,
                      }}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </aside>
    );
  }
);
