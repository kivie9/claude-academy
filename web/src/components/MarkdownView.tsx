import React, { useEffect, useMemo, useRef, useState } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import { Link } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import { Check, Copy, X } from 'lucide-react';
import { UI_TIMING } from '../constants/academy';
import { normalizeLanguage, SyntaxHighlightedCode } from '../lib/syntaxHighlight';

const REMARK_PLUGINS = [remarkGfm];
const CODE_LANGUAGE_RE = /language-([\w-]+)/;

interface CodeBlockProps {
  code: string;
  language?: string;
}

export const EditorialCodeBlock: React.FC<CodeBlockProps> = React.memo(({ code, language }) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const detectedLang = normalizeLanguage(language, code);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, UI_TIMING.COPY_FEEDBACK_MS);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="my-2.5 overflow-hidden rounded-xl border"
      style={{
        backgroundColor: 'var(--code-bg)',
        borderColor: 'var(--code-border)',
        color: 'var(--code-ink)',
      }}
    >
      <div
        className="flex items-center justify-between border-b px-3.5 py-1.5 text-xs"
        style={{
          borderColor: 'var(--code-border)',
          backgroundColor: 'var(--code-header-bg)',
        }}
      >
        <span
          className="font-mono-tabular text-[11px] lowercase tracking-wide"
          style={{ color: 'var(--ink-muted)' }}
        >
          {detectedLang && detectedLang !== 'text' ? detectedLang : ''}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="header-hover inline-flex min-h-[26px] items-center gap-1.5 rounded px-2 py-0.5 text-[11.5px] font-medium transition-colors"
          style={{ color: copied ? 'var(--success)' : 'var(--ink-secondary)' }}
          aria-label="Sao chép đoạn code"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>Đã chép</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 opacity-80" strokeWidth={1.6} />
              <span>Sao chép</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13.5px] leading-[1.6] font-mono-tabular">
        <SyntaxHighlightedCode code={code} language={language} />
      </pre>
    </div>
  );
});

const STATIC_MARKDOWN_COMPONENTS: Components = {
  pre({ children }) {
    return <>{children}</>;
  },
  code({ className: codeClass, children, ...props }) {
    const match = CODE_LANGUAGE_RE.exec(codeClass || '');
    const text = String(children).replace(/\n$/, '');
    const isBlock = Boolean(match) || text.includes('\n');
    if (isBlock) {
      return <EditorialCodeBlock code={text} language={match?.[1]} />;
    }
    return (
      <code className={codeClass} {...props}>
        {children}
      </code>
    );
  },
  a({ href, children, ...props }) {
    if (!href) {
      return <a {...props}>{children}</a>;
    }
    if (href.startsWith('/') && !href.startsWith('//')) {
      return (
        <Link to={href} {...(props as Omit<React.ComponentProps<typeof Link>, 'to'>)}>
          {children}
        </Link>
      );
    }
    if (href.startsWith('#')) {
      return (
        <a href={href} {...props}>
          {children}
        </a>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  },
};

interface MarkdownViewProps {
  content: string;
  className?: string;
  fontSize?: number;
}

export const MarkdownView: React.FC<MarkdownViewProps> = React.memo(
  ({ content, className = '', fontSize }) => {
    const [zoomSrc, setZoomSrc] = useState<{ src: string; alt: string } | null>(null);

    useEffect(() => {
      if (!zoomSrc) return;
      const onKey = (e: KeyboardEvent): void => {
        if (e.key === 'Escape') {
          setZoomSrc(null);
        }
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [zoomSrc]);

    const components = useMemo<Components>(
      () => ({
        ...STATIC_MARKDOWN_COMPONENTS,
        img({ src, alt }) {
          if (!src) return null;
          return (
            <img
              src={src}
              alt={alt || ''}
              loading="lazy"
              onClick={() => setZoomSrc({ src, alt: alt || '' })}
              title="Bấm để phóng to ảnh"
            />
          );
        },
      }),
      []
    );

    return (
      <>
        <div
          className={`prose-editorial ${className}`}
          style={fontSize ? { fontSize: `${fontSize}px` } : undefined}
        >
          <ReactMarkdown remarkPlugins={REMARK_PLUGINS} components={components}>
            {content}
          </ReactMarkdown>
        </div>

        {zoomSrc && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Xem ảnh phóng to"
            onClick={() => setZoomSrc(null)}
          >
            <button
              type="button"
              onClick={() => setZoomSrc(null)}
              aria-label="Đóng ảnh"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomSrc.src}
              alt={zoomSrc.alt}
              className="max-h-[90vh] max-w-[94vw] rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </>
    );
  }
);
