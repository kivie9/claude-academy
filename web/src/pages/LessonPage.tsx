import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Captions,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Download,
  ExternalLink,
  FileDown,
  Lightbulb,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Video,
  X,
} from 'lucide-react';
import { MarkdownView } from '../components/MarkdownView';
import { fetchCourse } from '../lib/data';
import {
  parseLessonSections,
  type ParsedBlockItem,
  type ParsedLessonSection,
} from '../lib/lessonSections';
import { usePageMeta } from '../lib/usePageMeta';
import {
  getLessonState,
  getPreferences,
  recordLastVisited,
  saveLessonState,
  setReadingMode,
  subscribeStore,
  toggleLessonCompleted,
  updatePreferences,
} from '../lib/storage';
import { buildBilingualMarkdownExport } from '../lib/translation-prompt';
import type { CourseFull, LessonBlock, LessonData, LessonUserState, ReadingMode } from '../types/academy';

interface FlatLessonRef {
  sectionIndex: number;
  sectionTitle: string;
  lesson: LessonData;
}

export const LessonPage: React.FC = () => {
  const { courseId = '', lessonSlug = '' } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState<CourseFull | null>(null);
  const [error, setError] = useState('');
  const [prefs, setPrefs] = useState(getPreferences);
  const [lessonState, setLessonState] = useState<LessonUserState>({});
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [transcriptOpen, setTranscriptOpen] = useState(true);
  const [activeTocId, setActiveTocId] = useState<string>('');

  useEffect(() => {
    setError('');
    fetchCourse(courseId)
      .then(setCourse)
      .catch((err) => setError(err.message));
  }, [courseId]);

  const flatLessons: FlatLessonRef[] = useMemo(() => {
    if (!course) return [];
    const arr: FlatLessonRef[] = [];
    for (const sec of course.sections) {
      for (const les of sec.lessons) {
        arr.push({ sectionIndex: sec.index, sectionTitle: sec.title, lesson: les });
      }
    }
    return arr;
  }, [course]);

  const currentIdx = useMemo(
    () => flatLessons.findIndex((x) => x.lesson.slug === lessonSlug),
    [flatLessons, lessonSlug]
  );

  const currentRef = currentIdx >= 0 ? flatLessons[currentIdx] : flatLessons[0] || null;
  const lesson = currentRef?.lesson || null;
  const prevRef = currentIdx > 0 ? flatLessons[currentIdx - 1] : null;
  const nextRef =
    currentIdx >= 0 && currentIdx < flatLessons.length - 1 ? flatLessons[currentIdx + 1] : null;

  const parsed = useMemo(
    () => parseLessonSections(lesson?.blocks || []),
    [lesson?.blocks]
  );

  usePageMeta(
    lesson && course ? `${lesson.titleVi || lesson.title} – ${course.titleVi || course.title}` : null,
    course ? course.taglineVi || course.tagline : null
  );

  useEffect(() => {
    if (!course || !lesson) return;
    setLessonState(getLessonState(course.id, lesson.slug));
    setMobileDrawerOpen(false);
    recordLastVisited(course.id, course.title, lesson.slug, lesson.title);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [course, lesson]);

  useEffect(() => {
    return subscribeStore(() => {
      setPrefs(getPreferences());
      if (course && lesson) {
        setLessonState(getLessonState(course.id, lesson.slug));
      }
    });
  }, [course, lesson]);

  // Scroll-spy for right-side "Trong bài này" outline
  useEffect(() => {
    if (parsed.tocItems.length === 0) {
      setActiveTocId('');
      return;
    }
    setActiveTocId(parsed.tocItems[0].id);

    const elements = parsed.tocItems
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
      { rootMargin: '-115px 0px -65% 0px', threshold: 0.01 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [parsed.tocItems, prefs.readingMode, lesson?.slug]);

  // Keyboard shortcuts: Alt+1..4 reading mode, `[` toggle sidebar
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.altKey && e.key === '1') {
        e.preventDefault();
        setReadingMode('side-by-side');
      } else if (e.altKey && e.key === '2') {
        e.preventDefault();
        setReadingMode('interleaved');
      } else if (e.altKey && e.key === '3') {
        e.preventDefault();
        setReadingMode('en');
      } else if (e.altKey && e.key === '4') {
        e.preventDefault();
        setReadingMode('vi');
      } else if (e.key === '[' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        updatePreferences({ sidebarOpen: !getPreferences().sidebarOpen });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleExportMarkdown = () => {
    if (!course || !lesson) return;
    const md = buildBilingualMarkdownExport(course.title, lesson, lessonState);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lesson.slug}.bilingual.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm" style={{ color: 'var(--accent)' }}>
          <ArrowLeft className="h-4 w-4" /> Về danh sách khóa học
        </Link>
        <div
          className="mt-4 rounded-xl border p-6 text-sm"
          style={{ borderColor: 'var(--callout-border)', backgroundColor: 'var(--callout-bg)', color: 'var(--callout-ink)' }}
        >
          {error}
        </div>
      </div>
    );
  }

  if (!course || !lesson) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="h-14 animate-pulse rounded-lg" style={{ backgroundColor: 'var(--bg-subtle)' }} />
        <div className="mt-6 h-96 animate-pulse rounded-xl" style={{ backgroundColor: 'var(--bg-subtle)' }} />
      </div>
    );
  }

  const isStandaloneImageBlock = (md: string) => /^!\[[^\]]*\]\([^\)]+\)$/.test(md.trim());
  const preferVi = prefs.readingMode === 'vi';
  const isSideBySide = prefs.readingMode === 'side-by-side';

  const modeOptions: { id: ReadingMode; label: string }[] = [
    { id: 'vi', label: 'Tiếng Việt (VI)' },
    { id: 'side-by-side', label: 'Song song (EN | VI)' },
    { id: 'interleaved', label: 'Xen kẽ (EN ↓ VI)' },
    { id: 'en', label: 'Tiếng Anh (EN)' },
  ];

  const renderSidebarContent = () => {
    let completedInCourse = 0;
    for (const ref of flatLessons) {
      if (getLessonState(course.id, ref.lesson.slug).completed) completedInCourse++;
    }
    return (
      <div className="flex h-full flex-col">
        <div className="border-b px-4 py-3.5" style={{ borderColor: 'var(--border)' }}>
          <Link
            to={`/course/${course.id}`}
            className="text-xs font-medium no-underline hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            ← Tổng quan khóa {course.code}
          </Link>
          <div className="font-serif-editorial mt-1 text-base font-medium leading-snug" style={{ color: 'var(--ink)' }}>
            {preferVi && course.titleVi ? course.titleVi : course.title}
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.round((completedInCourse / Math.max(flatLessons.length, 1)) * 100)}%`,
                  backgroundColor: 'var(--success)',
                }}
              />
            </div>
            <span className="font-mono-tabular text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              {completedInCourse}/{flatLessons.length}
            </span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-3.5" aria-label="Mục lục bài học">
          {course.sections.map((sec, idx) => (
            <div
              key={sec.index}
              className={idx > 0 ? 'pt-3.5 border-t' : ''}
              style={idx > 0 ? { borderColor: 'var(--border)' } : undefined}
            >
              <div
                className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--ink-muted)' }}
              >
                {sec.index}. {preferVi && sec.titleVi ? sec.titleVi : sec.title}
              </div>
              <ul className="space-y-0.5">
                {sec.lessons.map((l) => {
                  const active = l.slug === lesson.slug;
                  const st = getLessonState(course.id, l.slug);
                  const done = Boolean(st.completed);
                  const displayTitle = preferVi ? (l.titleVi || l.title) : l.title;
                  return (
                    <li key={l.slug}>
                      <Link
                        to={`/course/${course.id}/${l.slug}`}
                        className="relative flex items-start gap-2 rounded-lg px-2.5 py-2 text-[13px] leading-snug no-underline transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--surface)' : 'transparent',
                          color: active ? 'var(--ink)' : 'var(--ink-secondary)',
                          fontWeight: active ? 600 : 400,
                          boxShadow: active ? 'var(--shadow-card)' : 'none',
                        }}
                      >
                        {active && (
                          <span
                            className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r"
                            style={{ backgroundColor: 'var(--accent)' }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="mt-0.5 shrink-0">
                          {done ? (
                            <CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--success)' }} />
                          ) : (
                            <Circle className="h-3.5 w-3.5 opacity-45" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="font-mono-tabular mr-1 opacity-65">
                            {sec.index}.{l.index}
                          </span>
                          {displayTitle}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    );
  };

  const renderViReadOnly = (viText: string) => {
    if (viText.trim()) {
      return <MarkdownView content={viText} fontSize={prefs.fontSize} />;
    }

    return (
      <p className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
        Đoạn này chưa có bản dịch tiếng Việt.
      </p>
    );
  };

  const renderRawBlockByMode = (block: LessonBlock, promptBadge?: boolean) => {
    if (block.type === 'hr') {
      return <hr key={block.id} className="my-6" style={{ borderColor: 'var(--border)' }} />;
    }

    if (block.type === 'code' || isStandaloneImageBlock(block.en)) {
      return (
        <div key={block.id} className="my-2">
          <MarkdownView content={block.en} fontSize={prefs.fontSize} />
        </div>
      );
    }

    const viText = block.vi || '';
    const badge = promptBadge ? (
      <span
        className="mb-1.5 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider font-mono-tabular"
        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
      >
        Prompt
      </span>
    ) : null;

    if (prefs.readingMode === 'en') {
      return (
        <div key={block.id}>
          {badge}
          <MarkdownView content={block.en} fontSize={prefs.fontSize} />
        </div>
      );
    }

    if (prefs.readingMode === 'vi') {
      return (
        <div key={block.id}>
          {badge}
          {viText.trim() ? (
            <MarkdownView content={viText} fontSize={prefs.fontSize} />
          ) : (
            <div className="opacity-70">
              <span
                className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] font-medium"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-muted)' }}
              >
                Chưa dịch — hiển thị gốc EN
              </span>
              <MarkdownView content={block.en} fontSize={prefs.fontSize} />
            </div>
          )}
        </div>
      );
    }

    if (prefs.readingMode === 'interleaved') {
      return (
        <div
          key={block.id}
          className="space-y-2.5 border-b pb-4 last:border-b-0 last:pb-0"
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            {badge}
            <MarkdownView content={block.en} fontSize={prefs.fontSize} />
          </div>
          <div className="pl-3 border-l-2" style={{ borderColor: 'var(--accent)' }}>
            {renderViReadOnly(viText)}
          </div>
        </div>
      );
    }

    return (
      <div
        key={block.id}
        className="grid gap-4 lg:grid-cols-2 lg:gap-8 items-start border-b pb-4 last:border-b-0 last:pb-0"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="min-w-0">
          {badge}
          <MarkdownView content={block.en} fontSize={prefs.fontSize} />
        </div>
        <div className="min-w-0">
          {badge}
          {renderViReadOnly(viText)}
        </div>
      </div>
    );
  };

  const renderParsedItem = (item: ParsedBlockItem) => {
    if (item.kind === 'embed-youtube') {
      return (
        <div key={item.id} className="card-elevated overflow-hidden my-5">
          <div className="relative aspect-video w-full bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?rel=0`}
              title={lesson.title}
              className="absolute inset-0 h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      );
    }

    if (item.kind === 'embed-interactive') {
      const displayTitle = preferVi ? item.titleVi : item.titleEn;
      return (
        <div key={item.id} className="card-elevated overflow-hidden my-5">
          <div
            className="flex items-center justify-between gap-2 border-b px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: 'var(--surface-tint)',
              borderColor: 'var(--border)',
              color: 'var(--accent)',
            }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{preferVi ? 'Bài tập tương tác · Claude Academy' : 'Interactive Exercise · Claude Academy'}</span>
            </span>
          </div>
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h4 className="font-serif-editorial text-lg font-medium leading-snug" style={{ color: 'var(--ink)' }}>
                {displayTitle}
              </h4>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {preferVi
                  ? 'Bài tập kéo-thả tương tác gốc trên academy.claude.com — mở trong tab mới để thực hành trực tiếp.'
                  : 'Interactive exercise hosted on academy.claude.com — open in a new tab to try it directly.'}
              </p>
            </div>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white no-underline transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <span>{preferVi ? 'Mở bài tập tương tác' : 'Open interactive exercise'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      );
    }

    if (item.kind === 'pro-tip') {
      const titleText = preferVi
        ? item.titleBlock.vi || item.titleBlock.en
        : item.titleBlock.en;
      return (
        <div
          key={item.id}
          className="my-4 rounded-xl border px-4 py-3.5"
          style={{
            backgroundColor: 'var(--tip-bg)',
            borderColor: 'var(--tip-border)',
            color: 'var(--tip-ink)',
          }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
            <Lightbulb className="h-4 w-4 shrink-0" />
            <span>{titleText}</span>
          </div>
          <div className="mt-2">
            {renderRawBlockByMode(item.bodyBlock)}
          </div>
        </div>
      );
    }

    if (item.kind === 'open-in-claude') {
      const label = preferVi ? item.labelVi : item.labelEn;
      return (
        <div key={item.id} className="my-3">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold no-underline transition-colors hover:opacity-85"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
            }}
          >
            <span>{label}</span>
            <ExternalLink className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
          </a>
        </div>
      );
    }

    return renderRawBlockByMode(item.block, item.promptBadge);
  };

  const renderSectionHeading = (sec: ParsedLessonSection, sizeClass = 'text-[1.42rem] sm:text-[1.58rem]') => {
    if (!sec.headingBlock) return null;
    if (isSideBySide) {
      return (
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-8 mb-4">
          <h2 className={`font-serif-editorial font-medium leading-tight ${sizeClass}`} style={{ color: 'var(--ink)' }}>
            {sec.titleEn}
          </h2>
          <h2 className={`font-serif-editorial font-medium leading-tight ${sizeClass}`} style={{ color: 'var(--ink)' }}>
            {sec.titleVi}
          </h2>
        </div>
      );
    }
    if (prefs.readingMode === 'interleaved') {
      return (
        <div className="mb-4">
          <h2 className={`font-serif-editorial font-medium leading-tight ${sizeClass}`} style={{ color: 'var(--ink)' }}>
            {sec.titleEn}
          </h2>
          {sec.titleVi && sec.titleVi !== sec.titleEn && (
            <p className="mt-1 text-sm font-medium" style={{ color: 'var(--accent)' }}>
              {sec.titleVi}
            </p>
          )}
        </div>
      );
    }
    const text = preferVi ? sec.titleVi || sec.titleEn : sec.titleEn;
    return (
      <h2 className={`font-serif-editorial font-medium leading-tight mb-4 ${sizeClass}`} style={{ color: 'var(--ink)' }}>
        {text}
      </h2>
    );
  };

  const renderObjectiveItem = (item: ParsedBlockItem) => {
    if (item.kind !== 'block') return renderParsedItem(item);
    const b = item.block;
    const isBullet = b.en.trim().startsWith('- ') || b.en.trim().startsWith('* ');
    if (!isBullet) {
      return renderRawBlockByMode(b);
    }

    const stripBullet = (s: string) => s.trim().replace(/^[-*]\s+/, '');
    const cleanBlock: LessonBlock = {
      ...b,
      en: stripBullet(b.en),
      vi: b.vi ? stripBullet(b.vi) : '',
    };

    if (isSideBySide) {
      return (
        <div key={b.id} className="grid gap-4 lg:grid-cols-2 lg:gap-8 items-start">
          <div className="flex items-start gap-2.5 min-w-0">
            <ChevronRight className="mt-1.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <div className="min-w-0 flex-1">
              <MarkdownView content={cleanBlock.en} fontSize={prefs.fontSize} />
            </div>
          </div>
          <div className="flex items-start gap-2.5 min-w-0">
            <ChevronRight className="mt-1.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <div className="min-w-0 flex-1">
              {renderViReadOnly(cleanBlock.vi)}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div key={b.id} className="flex items-start gap-2.5">
        <ChevronRight className="mt-1.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
        <div className="min-w-0 flex-1">
          {renderRawBlockByMode(cleanBlock)}
        </div>
      </div>
    );
  };

  const renderSection = (sec: ParsedLessonSection) => {
    if (sec.kind === 'objectives') {
      return (
        <section key={sec.id} className="card-elevated mt-7 p-5 sm:p-7">
          {renderSectionHeading(sec, 'text-xl sm:text-[1.35rem]')}
          <div className="space-y-2.5">
            {sec.items.map((item) => renderObjectiveItem(item))}
          </div>
        </section>
      );
    }

    if (sec.kind === 'roadmap' && sec.roadmapItems) {
      const eyebrowText = isSideBySide
        ? 'Course roadmap · Lộ trình khóa học'
        : preferVi
          ? sec.titleVi || 'Lộ trình khóa học'
          : sec.titleEn || 'Course roadmap';

      return (
        <section key={sec.id} className="card-elevated mt-6 p-5 sm:p-7">
          <div
            className="text-[11px] font-semibold uppercase tracking-[0.12em]"
            style={{ color: 'var(--ink-muted)' }}
          >
            {eyebrowText}
          </div>
          {sec.subtitleBlock && (
            <div className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {renderRawBlockByMode(sec.subtitleBlock)}
            </div>
          )}
          <ol className="mt-4 divide-y" style={{ borderColor: 'var(--border)' }}>
            {sec.roadmapItems.map((rm) => {
              const titleEn = rm.titleBlock.en.trim();
              const titleVi = (rm.titleBlock.vi || rm.titleBlock.en).trim();
              const descEn = rm.descBlock.en.trim();
              const descVi = (rm.descBlock.vi || '').trim();

              return (
                <li
                  key={rm.titleBlock.id}
                  className="flex items-start gap-4 py-3.5 first:pt-1 last:pb-0"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <span
                    className="font-mono-tabular mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {rm.index}
                  </span>

                  {isSideBySide ? (
                    <div className="grid flex-1 gap-4 lg:grid-cols-2 lg:gap-8 min-w-0">
                      <div className="min-w-0">
                        <div className="text-[15px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                          {titleEn}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          {descEn}
                        </p>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[15px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                          {titleVi}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          {descVi || descEn}
                        </p>
                      </div>
                    </div>
                  ) : prefs.readingMode === 'interleaved' ? (
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div>
                        <div className="text-[15px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                          {titleEn}
                        </div>
                        <p className="mt-0.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          {descEn}
                        </p>
                      </div>
                      <div className="pl-3 border-l-2" style={{ borderColor: 'var(--accent)' }}>
                        <div className="text-[14.5px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                          {titleVi}
                        </div>
                        {descVi && (
                          <p className="mt-0.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                            {descVi}
                          </p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="min-w-0 flex-1">
                      <div className="text-[15px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                        {preferVi ? titleVi : titleEn}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {preferVi ? descVi || descEn : descEn}
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      );
    }

    if (sec.kind === 'lead') {
      return (
        <section key={sec.id} className="mt-7 space-y-4">
          {sec.items.map((item) => renderParsedItem(item))}
        </section>
      );
    }

    if (sec.kind === 'takeaways') {
      return (
        <section
          key={sec.id}
          id={sec.id}
          data-section-anchor
          className="mt-9 rounded-2xl p-5 sm:p-7"
          style={{
            backgroundColor: 'var(--surface-tint)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div
            className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em]"
            style={{ color: 'var(--accent)' }}
          >
            {preferVi ? 'Điểm chính cần nhớ' : 'Key Takeaways'}
          </div>
          {renderSectionHeading(sec, 'text-xl sm:text-[1.4rem]')}
          <div className="space-y-3.5">
            {sec.items.map((item) => renderParsedItem(item))}
          </div>
        </section>
      );
    }

    if (sec.kind === 'reflection') {
      return (
        <section
          key={sec.id}
          id={sec.id}
          data-section-anchor
          className="mt-10 rounded-2xl p-5 sm:p-7"
          style={{
            background: 'var(--reflection-bg)',
            border: '1px solid var(--reflection-border)',
          }}
        >
          <div
            className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em]"
            style={{ color: 'var(--accent)' }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{preferVi ? 'Suy ngẫm & Thực hành' : 'Reflection & Practice'}</span>
          </div>
          {renderSectionHeading(sec, 'text-xl sm:text-[1.4rem]')}
          <div className="space-y-4">
            {sec.items.map((item) => renderParsedItem(item))}
          </div>
        </section>
      );
    }

    if (sec.kind === 'whats-next') {
      return (
        <section
          key={sec.id}
          id={sec.id}
          data-section-anchor
          className="mt-10 border-t pt-8"
          style={{ borderColor: 'var(--border)' }}
        >
          {renderSectionHeading(sec)}
          <div className="space-y-4">
            {sec.items.map((item) => renderParsedItem(item))}
          </div>
        </section>
      );
    }

    // Standard H2/H3 section
    return (
      <section
        key={sec.id}
        id={sec.id}
        data-section-anchor
        className="mt-10 border-t pt-8 first:mt-6 first:border-t-0 first:pt-0"
        style={{ borderColor: 'var(--border)' }}
      >
        {renderSectionHeading(sec)}
        <div className="space-y-4">
          {sec.items.map((item) => renderParsedItem(item))}
        </div>
      </section>
    );
  };

  return (
    <div className="flex min-h-[calc(100vh-56px)]">
      {/* Desktop Sidebar */}
      {prefs.sidebarOpen && (
        <aside
          className="hidden lg:block w-[276px] shrink-0 border-r sticky top-14 h-[calc(100vh-56px)]"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
        >
          {renderSidebarContent()}
        </aside>
      )}

      {/* Mobile Slide-Over Sidebar */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-black/50"
          role="dialog"
          aria-modal="true"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div
            className="h-full w-[85vw] max-w-[320px] border-r"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end border-b px-3 py-2" style={{ borderColor: 'var(--border)' }}>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Đóng mục lục"
                className="flex h-9 w-9 items-center justify-center rounded-md"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderSidebarContent()}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="min-w-0 flex-1">
        {/* Slim Frosted Reader Toolbar */}
        <div
          className="sticky top-14 z-30 border-b px-4 py-2 sm:px-6 backdrop-blur-md"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--toolbar-bg)' }}
        >
          <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => updatePreferences({ sidebarOpen: !prefs.sidebarOpen })}
                aria-label="Ẩn/hiện mục lục khóa học (phím [)"
                title="Ẩn/hiện mục lục (phím [)"
                className="hidden lg:flex h-8 w-8 shrink-0 items-center justify-center rounded-md border"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink-secondary)',
                }}
              >
                {prefs.sidebarOpen ? (
                  <PanelLeftClose className="h-4 w-4" />
                ) : (
                  <PanelLeftOpen className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                className="inline-flex lg:hidden h-8 shrink-0 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium whitespace-nowrap"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <PanelLeftOpen className="h-4 w-4 shrink-0" />
                <span>Mục lục</span>
              </button>

              {/* 4 Reading Modes */}
              <div
                className="inline-flex min-w-0 max-w-full overflow-x-auto rounded-lg border p-0.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                role="tablist"
                aria-label="Chế độ đọc"
              >
                {modeOptions.map((opt) => {
                  const active = prefs.readingMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setReadingMode(opt.id)}
                      className="rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap"
                      style={{
                        backgroundColor: active ? 'var(--surface)' : 'transparent',
                        color: active ? 'var(--ink)' : 'var(--ink-secondary)',
                        boxShadow: active ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {/* Font size */}
              <div
                className="hidden sm:inline-flex items-center rounded-md border"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                <button
                  type="button"
                  onClick={() =>
                    updatePreferences({ fontSize: Math.max(14, prefs.fontSize - 1) })
                  }
                  aria-label="Giảm cỡ chữ"
                  className="h-8 px-2.5 text-xs font-medium hover:opacity-75"
                >
                  A-
                </button>
                <span
                  className="font-mono-tabular px-1.5 text-[11px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {prefs.fontSize}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updatePreferences({ fontSize: Math.min(20, prefs.fontSize + 1) })
                  }
                  aria-label="Tăng cỡ chữ"
                  className="h-8 px-2.5 text-xs font-medium hover:opacity-75"
                >
                  A+
                </button>
              </div>

              <button
                type="button"
                onClick={handleExportMarkdown}
                aria-label="Xuất file .bilingual.md"
                title="Tải về file .bilingual.md của bài học này"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden md:inline">.md</span>
              </button>
            </div>
          </div>
        </div>

        {/* Reading Container + Right Outline */}
        <div
          className={
            isSideBySide
              ? 'mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-10'
              : 'mx-auto flex max-w-[1140px] justify-center gap-10 px-4 py-8 sm:px-8 sm:py-10'
          }
        >
          <article className={isSideBySide ? 'min-w-0' : 'min-w-0 flex-1 max-w-[760px]'}>
            {/* Lesson Header */}
            <header className="pb-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  <Link
                    to={`/course/${course.id}`}
                    className="font-medium no-underline hover:underline"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    ← {preferVi && course.titleVi ? course.titleVi : course.title}
                  </Link>
                  <span>/</span>
                  <span>
                    Chương {lesson.sectionIndex} ·{' '}
                    {preferVi && lesson.sectionTitleVi
                      ? lesson.sectionTitleVi
                      : lesson.sectionTitle}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleLessonCompleted(course.id, lesson.slug)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    borderColor: lessonState.completed ? 'var(--success)' : 'var(--border-strong)',
                    backgroundColor: lessonState.completed ? 'var(--success-soft)' : 'var(--surface)',
                    color: lessonState.completed ? 'var(--success)' : 'var(--ink)',
                  }}
                >
                  {lessonState.completed ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Đã hoàn thành</span>
                    </>
                  ) : (
                    <>
                      <Circle className="h-3.5 w-3.5" />
                      <span>Đánh dấu hoàn thành</span>
                    </>
                  )}
                </button>
              </div>

              <h1
                className="font-serif-editorial mt-4 text-3xl font-medium leading-[1.18] tracking-tight sm:text-[2.3rem]"
                style={{ color: 'var(--ink)' }}
              >
                {preferVi && lesson.titleVi ? lesson.titleVi : lesson.title}
              </h1>

              {/* Metadata Pills Row */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                  style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span className="font-mono-tabular">
                    Bài {lesson.sectionIndex}.{lesson.index}
                  </span>
                </span>

                {parsed.estimatedTime && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>{preferVi ? parsed.estimatedTime.vi : parsed.estimatedTime.en}</span>
                  </span>
                )}

                {preferVi && lesson.titleVi && lesson.titleVi !== lesson.title ? (
                  <span className="text-xs font-medium px-1" style={{ color: 'var(--ink-muted)' }}>
                    EN: {lesson.title}
                  </span>
                ) : (
                  lesson.titleVi &&
                  lesson.titleVi !== lesson.title && (
                    <span className="text-xs font-medium px-1" style={{ color: 'var(--accent)' }}>
                      {lesson.titleVi}
                    </span>
                  )
                )}

                {lesson.url && (
                  <a
                    href={lesson.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs no-underline hover:underline px-1"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <span>Mở bài gốc</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </header>

            {/* Sleeker Editorial SDK / Model Update Callouts */}
            {lesson.academyUpdates.length > 0 && (
              <div
                className="mt-5 rounded-xl border border-l-[3px] px-4 py-3.5"
                style={{
                  borderColor: 'var(--border)',
                  borderLeftColor: 'var(--callout-border)',
                  backgroundColor: 'var(--callout-bg)',
                  color: 'var(--callout-ink)',
                }}
              >
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span>Cập nhật từ Claude Academy</span>
                </div>
                <div className="mt-1.5 space-y-2 text-[13.5px]">
                  {lesson.academyUpdates.map((upd, i) => {
                    const text =
                      preferVi
                        ? lesson.academyUpdatesVi?.[i] || upd
                        : upd;
                    return <MarkdownView key={i} content={text} fontSize={13.5} />;
                  })}
                </div>
              </div>
            )}

            {/* Embedded YouTube Player */}
            {lesson.youtubeId && (
              <div className="card-elevated mt-6 overflow-hidden">
                <div className="relative aspect-video w-full bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?rel=0`}
                    title={lesson.title}
                    className="absolute inset-0 h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* JWPlayer Video Indicator */}
            {!lesson.youtubeId && lesson.videoLabels.length > 0 && (
              <div
                className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-xs"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                <div className="flex items-center gap-2" style={{ color: 'var(--ink-secondary)' }}>
                  <Video className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <span>
                    Video bài giảng: <strong style={{ color: 'var(--ink)' }}>{lesson.videoLabels.join(' · ')}</strong>
                  </span>
                </div>
                {lesson.transcript.length > 0 && (
                  <span style={{ color: 'var(--success)' }}>Đã trích xuất phụ đề chi tiết bên dưới</span>
                )}
              </div>
            )}

            {/* Attachments */}
            {lesson.attachments.length > 0 && (
              <div
                className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border px-4 py-3 text-xs"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: 'var(--ink-secondary)' }}>
                  <FileDown className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  Tệp đính kèm của bài học:
                </span>
                {lesson.attachments.map((att, i) => (
                  <a
                    key={i}
                    href={lesson.skilljarUrl || lesson.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tabular rounded border px-2 py-0.5 no-underline hover:underline"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--ink)',
                    }}
                  >
                    {att.filename || att.label}
                  </a>
                ))}
              </div>
            )}

            {/* Main Semantic Lesson Sections */}
            <div className="mt-4">
              {lesson.blocks.length === 0 ? (
                <div
                  className="card-elevated mt-6 p-6 text-sm"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {lesson.isQuiz ? (
                    <>
                      Đây là trang <strong>Bài kiểm tra / Chứng chỉ (Quiz)</strong>. Trạng thái làm bài trên
                      tài khoản gốc của bạn vẫn được giữ nguyên — bạn có thể{' '}
                      <a href={lesson.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                        mở trang gốc để làm bài kiểm tra
                      </a>{' '}
                      sau khi học xong chương này.
                    </>
                  ) : (
                    'Bài học này chủ yếu gồm video bài giảng phía trên và phần phụ đề/transcript bên dưới.'
                  )}
                </div>
              ) : (
                <>
                  {isSideBySide && (
                    <div
                      className="mt-6 hidden lg:grid grid-cols-2 gap-8 border-b pb-2 text-xs font-semibold uppercase tracking-wider"
                      style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
                    >
                      <div>Original English (EN)</div>
                      <div>Tiếng Việt (VI)</div>
                    </div>
                  )}

                  {parsed.sections.map((sec) => renderSection(sec))}
                </>
              )}
            </div>

            {/* Video Transcript Section */}
            {lesson.transcript.length > 0 && (
              <section className="card-elevated mt-10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setTranscriptOpen((v) => !v)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                  style={{ backgroundColor: 'var(--surface-tint)' }}
                >
                  <div className="flex items-center gap-2.5">
                    <Captions className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                    <span className="font-serif-editorial text-lg font-medium" style={{ color: 'var(--ink)' }}>
                      Phụ đề & Lời giảng Video ({lesson.transcript.length} đoạn)
                    </span>
                  </div>
                  {transcriptOpen ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>

                {transcriptOpen && (
                  <div className="divide-y p-5 space-y-4 border-t" style={{ borderColor: 'var(--border)' }}>
                    {lesson.transcript.map((tr) => {
                      const viTr = tr.vi || '';
                      const enBlock = (
                        <div className="text-[15px] leading-relaxed" style={{ fontSize: `${prefs.fontSize}px`, color: 'var(--ink-prose)' }}>
                          {tr.timestamp && (
                            <span
                              className="font-mono-tabular mr-2 inline-block rounded px-1.5 py-0.5 text-[11px] font-medium"
                              style={{
                                backgroundColor: 'var(--bg-subtle)',
                                color: 'var(--accent)',
                              }}
                            >
                              {tr.timestamp}
                            </span>
                          )}
                          <span>{tr.en}</span>
                        </div>
                      );

                      if (prefs.readingMode === 'en') {
                        return (
                          <div key={tr.id} className="pt-3 first:pt-0">
                            {enBlock}
                          </div>
                        );
                      }

                      if (prefs.readingMode === 'vi') {
                        return (
                          <div key={tr.id} className="pt-3 first:pt-0">
                            {viTr.trim() ? (
                              <p
                                className="text-[15px] leading-relaxed"
                                style={{ fontSize: `${prefs.fontSize}px`, color: 'var(--ink-prose)' }}
                              >
                                {tr.timestamp && (
                                  <span
                                    className="font-mono-tabular mr-2 inline-block rounded px-1.5 py-0.5 text-[11px] font-medium"
                                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--accent)' }}
                                  >
                                    {tr.timestamp}
                                  </span>
                                )}
                                {viTr}
                              </p>
                            ) : (
                              <div className="opacity-70">{enBlock}</div>
                            )}
                          </div>
                        );
                      }

                      if (prefs.readingMode === 'interleaved') {
                        return (
                          <div key={tr.id} className="pt-3 first:pt-0 space-y-2">
                            {enBlock}
                            <div className="pl-3 border-l-2" style={{ borderColor: 'var(--accent)' }}>
                              {renderViReadOnly(viTr)}
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={tr.id}
                          className="grid gap-4 lg:grid-cols-2 lg:gap-8 pt-4 first:pt-0"
                        >
                          <div className="min-w-0">{enBlock}</div>
                          <div className="min-w-0">
                            {renderViReadOnly(viTr)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* Personal Notes Box */}
            <section className="card-elevated mt-10 p-5 sm:p-6">
              <label
                htmlFor="lesson-notes"
                className="font-serif-editorial block text-lg font-medium"
                style={{ color: 'var(--ink)' }}
              >
                Ghi chú cá nhân & Từ khóa rút ra
              </label>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                Tự động lưu vào trình duyệt và đồng bộ sang trang “Sổ tay & Sao lưu”.
              </p>
              <textarea
                id="lesson-notes"
                rows={4}
                value={lessonState.notes || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  saveLessonState(course.id, lesson.slug, (prev) => ({
                    ...prev,
                    notes: val,
                  }));
                }}
                placeholder="Ghi lại ý chính, câu lệnh hay hoặc thuật ngữ cần nhớ..."
                className="mt-3 w-full rounded-xl border p-3.5 text-sm leading-relaxed outline-none"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg)',
                  color: 'var(--ink)',
                }}
              />
            </section>

            {/* Footer Prev/Next Navigation */}
            <nav
              aria-label="Điều hướng bài học"
              className="mt-12 grid gap-4 border-t pt-8 sm:grid-cols-2"
              style={{ borderColor: 'var(--border)' }}
            >
              {prevRef ? (
                <Link
                  to={`/course/${course.id}/${prevRef.lesson.slug}`}
                  className="card-interactive flex items-center gap-3.5 p-4 sm:p-5 no-underline"
                  style={{ color: 'var(--ink)' }}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Bài trước
                    </div>
                    <div className="truncate text-sm font-semibold mt-0.5">
                      {preferVi && prevRef.lesson.titleVi
                        ? prevRef.lesson.titleVi
                        : prevRef.lesson.title}
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextRef && (
                <button
                  type="button"
                  onClick={() => {
                    if (!lessonState.completed) {
                      toggleLessonCompleted(course.id, lesson.slug);
                    }
                    navigate(`/course/${course.id}/${nextRef.lesson.slug}`);
                  }}
                  className="card-interactive flex items-center justify-between gap-3.5 p-4 sm:p-5 text-left"
                  style={{ color: 'var(--ink)' }}
                >
                  <div className="min-w-0">
                    <div
                      className="text-xs font-semibold"
                      style={{ color: lessonState.completed ? 'var(--ink-muted)' : 'var(--accent)' }}
                    >
                      {lessonState.completed ? 'Bài tiếp theo' : 'Hoàn thành & Sang bài tiếp'}
                    </div>
                    <div className="truncate text-sm font-semibold mt-0.5">
                      {preferVi && nextRef.lesson.titleVi
                        ? nextRef.lesson.titleVi
                        : nextRef.lesson.title}
                    </div>
                  </div>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: lessonState.completed ? 'var(--bg-subtle)' : 'var(--accent-soft)',
                      color: lessonState.completed ? 'var(--ink-secondary)' : 'var(--accent)',
                    }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              )}
            </nav>
          </article>

          {/* Right Sticky "Trong bài này" Outline (hidden in side-by-side mode) */}
          {!isSideBySide && parsed.tocItems.length >= 2 && (
            <aside className="hidden xl:block w-[224px] shrink-0">
              <div className="sticky top-[116px] space-y-5">
                <div className="card-elevated p-3.5">
                  <div className="font-mono-tabular text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    Bài {currentIdx + 1} / {flatLessons.length} ·{' '}
                    {preferVi && course.titleVi ? course.titleVi : course.title}
                  </div>
                  <div className="mt-1 text-[13px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                    {preferVi && lesson.titleVi ? lesson.titleVi : lesson.title}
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
                    {parsed.tocItems.map((item) => {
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
          )}
        </div>
      </div>
    </div>
  );
};
