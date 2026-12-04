import React, { useCallback, useEffect, useRef, useState } from 'react';
import { UI_TIMING } from '../../constants/academy';
import { saveLessonState } from '../../lib/storage';

interface LessonNotesProps {
  courseId: string;
  lessonSlug: string;
  savedNotes: string;
}

export const LessonNotes: React.FC<LessonNotesProps> = React.memo(
  ({ courseId, lessonSlug, savedNotes }) => {
    const [draft, setDraft] = useState(savedNotes);

    const dirtyRef = useRef(false);
    const timerRef = useRef<number | null>(null);
    const draftRef = useRef(savedNotes);
    const targetRef = useRef({ courseId, lessonSlug });

    const flush = useCallback(() => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (!dirtyRef.current) return;
      dirtyRef.current = false;
      const { courseId: targetCourseId, lessonSlug: targetLessonSlug } = targetRef.current;
      const valueToSave = draftRef.current;
      saveLessonState(targetCourseId, targetLessonSlug, (prev) => ({
        ...prev,
        notes: valueToSave,
      }));
    }, []);

    // Flush pending edits for the previous lesson before switching to a new lesson
    useEffect(() => {
      if (
        targetRef.current.courseId !== courseId ||
        targetRef.current.lessonSlug !== lessonSlug
      ) {
        flush();
        targetRef.current = { courseId, lessonSlug };
        draftRef.current = savedNotes;
        setDraft(savedNotes);
      } else if (!dirtyRef.current && draftRef.current !== savedNotes) {
        draftRef.current = savedNotes;
        setDraft(savedNotes);
      }
    }, [courseId, lessonSlug, savedNotes, flush]);

    // Flush on unmount
    useEffect(() => {
      return () => {
        flush();
      };
    }, [flush]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>): void => {
      const val = e.target.value;
      draftRef.current = val;
      dirtyRef.current = true;
      setDraft(val);

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        flush();
      }, UI_TIMING.NOTES_AUTOSAVE_MS);
    };

    return (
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
          value={draft}
          onChange={handleChange}
          onBlur={flush}
          placeholder="Ghi lại ý chính, câu lệnh hay hoặc thuật ngữ cần nhớ..."
          className="mt-3 w-full rounded-xl border p-3.5 text-sm leading-relaxed outline-none"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg)',
            color: 'var(--ink)',
          }}
        />
      </section>
    );
  }
);
