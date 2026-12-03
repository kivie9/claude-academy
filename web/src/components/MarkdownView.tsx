import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Check, Copy, X } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export const EditorialCodeBlock: React.FC<CodeBlockProps> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="my-2 overflow-hidden rounded-lg border"
      style={{
        backgroundColor: 'var(--code-bg)',
        borderColor: 'var(--code-border)',
        color: 'var(--code-ink)',
      }}
    >
      <div
        className="flex items-center justify-between border-b px-3.5 py-2 text-xs"
        style={{ borderColor: 'var(--code-border)' }}
      >
        <span className="font-mono-tabular uppercase tracking-wider opacity-70">
          {language || 'code / terminal'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[28px] items-center gap-1.5 rounded px-2 py-0.5 text-xs transition-colors hover:bg-white/10"
          aria-label="Sao chép đoạn code"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.8} />
              <span className="text-emerald-400">Đã chép</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 opacity-75" strokeWidth={1.6} />
              <span className="opacity-85">Sao chép</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13.5px] leading-[1.6] font-mono-tabular">
        <code>{code}</code>
      </pre>
    </div>
  );
};

interface MarkdownViewProps {
  content: string;
  className?: string;
  fontSize?: number;
}

export const MarkdownView: React.FC<MarkdownViewProps> = ({
  content,
  className = '',
  fontSize,
}) => {
  const [zoomSrc, setZoomSrc] = useState<{ src: string; alt: string } | null>(null);

  return (
    <>
      <div
        className={`prose-editorial ${className}`}
        style={fontSize ? { fontSize: `${fontSize}px` } : undefined}
      >
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            pre({ children }) {
              return <>{children}</>;
            },
            code({ className: codeClass, children, ...props }) {
              const match = /language-([\w-]+)/.exec(codeClass || '');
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
              return (
                <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
                  {children}
                </a>
              );
            },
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
          }}
        >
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
};
