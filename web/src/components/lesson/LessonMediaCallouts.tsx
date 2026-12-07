import React from 'react';
import { AlertTriangle, FileDown, Video, WifiOff } from 'lucide-react';
import { YOUTUBE_EMBED_BASE_URL } from '../../constants/academy';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import type { LessonData } from '../../types/academy';
import { MarkdownView } from '../MarkdownView';

interface LessonMediaCalloutsProps {
  lesson: LessonData;
  preferVi: boolean;
}

export const LessonMediaCallouts: React.FC<LessonMediaCalloutsProps> = React.memo(
  ({ lesson, preferVi }) => {
    const isOnline = useOnlineStatus();
    return (
      <>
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
                const text = preferVi ? lesson.academyUpdatesVi?.[i] || upd : upd;
                return <MarkdownView key={i} content={text} fontSize={13.5} />;
              })}
            </div>
          </div>
        )}

        {lesson.youtubeId && isOnline && (
          <div className="card-elevated mt-6 overflow-hidden">
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`${YOUTUBE_EMBED_BASE_URL}/${lesson.youtubeId}?rel=0`}
                title={lesson.title}
                className="absolute inset-0 h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {lesson.youtubeId && !isOnline && (
          <div
            className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3.5 text-xs"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <div className="flex items-center gap-2.5" style={{ color: 'var(--ink-secondary)' }}>
              <WifiOff className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <span>
                Video YouTube cần kết nối mạng. Toàn bộ nội dung bài giảng và phụ đề song ngữ bên
                dưới vẫn đọc được bình thường khi offline.
              </span>
            </div>
          </div>
        )}

        {!lesson.youtubeId && lesson.videoLabels.length > 0 && (
          <div
            className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-xs"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <div className="flex items-center gap-2" style={{ color: 'var(--ink-secondary)' }}>
              <Video className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <span>
                Video bài giảng:{' '}
                <strong style={{ color: 'var(--ink)' }}>
                  {lesson.videoLabels.join(' · ')}
                </strong>
              </span>
            </div>
            {lesson.transcript.length > 0 && (
              <span style={{ color: 'var(--success)' }}>
                Đã trích xuất phụ đề chi tiết bên dưới
              </span>
            )}
          </div>
        )}

        {lesson.attachments.length > 0 && (
          <div
            className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border px-4 py-3 text-xs"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <span
              className="inline-flex items-center gap-1.5 font-medium"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <FileDown className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              Tệp đính kèm của bài học:
            </span>
            {lesson.attachments.map((att, i) => (
              <a
                key={i}
                href={lesson.url || lesson.skilljarUrl}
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
      </>
    );
  }
);
