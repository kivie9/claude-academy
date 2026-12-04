import React, { useState } from 'react';
import { Captions, ChevronDown, ChevronRight } from 'lucide-react';
import type { ReadingMode, TranscriptItem } from '../../types/academy';
import { ViReadOnlyText } from './LessonSectionView';

interface LessonTranscriptProps {
  transcript: TranscriptItem[];
  readingMode: ReadingMode;
  fontSize: number;
}

export const LessonTranscript: React.FC<LessonTranscriptProps> = React.memo(
  ({ transcript, readingMode, fontSize }) => {
    const [transcriptOpen, setTranscriptOpen] = useState(true);

    if (transcript.length === 0) return null;

    return (
      <section className="card-elevated mt-10 overflow-hidden">
        <button
          type="button"
          onClick={() => setTranscriptOpen((v) => !v)}
          aria-expanded={transcriptOpen}
          className="flex w-full items-center justify-between px-5 py-4 text-left"
          style={{ backgroundColor: 'var(--surface-tint)' }}
        >
          <div className="flex items-center gap-2.5">
            <Captions className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <span
              className="font-serif-editorial text-lg font-medium"
              style={{ color: 'var(--ink)' }}
            >
              Phụ đề & Lời giảng Video ({transcript.length} đoạn)
            </span>
          </div>
          {transcriptOpen ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </button>

        {transcriptOpen && (
          <div
            className="divide-y p-5 space-y-4 border-t"
            style={{ borderColor: 'var(--border)' }}
          >
            {transcript.map((tr) => {
              const viTr = tr.vi || '';
              const timestampBadge = tr.timestamp ? (
                <span
                  className="font-mono-tabular mr-2 inline-block rounded px-1.5 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--accent)',
                  }}
                >
                  {tr.timestamp}
                </span>
              ) : null;

              const enBlock = (
                <div
                  className="text-[15px] leading-relaxed"
                  style={{ fontSize: `${fontSize}px`, color: 'var(--ink-prose)' }}
                >
                  {timestampBadge}
                  <span>{tr.en}</span>
                </div>
              );

              if (readingMode === 'en') {
                return (
                  <div key={tr.id} className="pt-3 first:pt-0">
                    {enBlock}
                  </div>
                );
              }

              if (readingMode === 'vi') {
                return (
                  <div key={tr.id} className="pt-3 first:pt-0">
                    {viTr.trim() ? (
                      <p
                        className="text-[15px] leading-relaxed"
                        style={{ fontSize: `${fontSize}px`, color: 'var(--ink-prose)' }}
                      >
                        {timestampBadge}
                        {viTr}
                      </p>
                    ) : (
                      <div className="opacity-70">{enBlock}</div>
                    )}
                  </div>
                );
              }

              if (readingMode === 'interleaved') {
                return (
                  <div key={tr.id} className="pt-3 first:pt-0 space-y-2">
                    {enBlock}
                    <div className="pl-3 border-l-2" style={{ borderColor: 'var(--accent)' }}>
                      <ViReadOnlyText text={viTr} fontSize={fontSize} />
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
                    <ViReadOnlyText text={viTr} fontSize={fontSize} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    );
  }
);
