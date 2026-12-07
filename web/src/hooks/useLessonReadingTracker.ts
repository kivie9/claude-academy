import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { READING_TRACKING } from '../constants/academy';
import {
  getLessonState,
  getPreferences,
  recordLastVisited,
  recordStudySeconds,
  setReadingMode,
  updateLessonReadingPosition,
  updatePreferences,
} from '../lib/storage';
import type { CourseFull, LessonData, ReadingMode } from '../types/academy';

const SHORTCUT_MODES: Record<string, ReadingMode> = {
  '1': 'side-by-side',
  '2': 'interleaved',
  '3': 'en',
  '4': 'vi',
  '5': 'peek',
};

interface UseLessonReadingTrackerOptions {
  course: CourseFull | null;
  lesson: LessonData | null;
  mobileDrawerOpen: boolean;
  onCloseMobileDrawer: () => void;
}

export function useLessonReadingTracker({
  course,
  lesson,
  mobileDrawerOpen,
  onCloseMobileDrawer,
}: UseLessonReadingTrackerOptions) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [resumeBannerPct, setResumeBannerPct] = useState<number | null>(null);
  const resumeSectionRef = useRef<string | undefined>(undefined);
  const skipScrollSaveUntilRef = useRef<number>(0);

  useEffect(() => {
    if (!course || !lesson) return;
    onCloseMobileDrawer();
    const saved = getLessonState(course.id, lesson.slug);
    const savedPct = saved.scrollPercent || 0;
    resumeSectionRef.current = saved.lastSectionId;
    recordLastVisited(course.id, course.title, lesson.slug, lesson.title);

    const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    if (hashId) {
      skipScrollSaveUntilRef.current = Date.now() + READING_TRACKING.SCROLL_SKIP_MS;
      setResumeBannerPct(null);
      const timerId = window.setTimeout(() => {
        const targetEl = document.getElementById(hashId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      }, READING_TRACKING.RESUME_DELAY_MS);
      return () => window.clearTimeout(timerId);
    }

    const shouldAutoResume =
      searchParams.get('resume') === '1' &&
      !saved.completed &&
      savedPct >= READING_TRACKING.AUTO_RESUME_MIN_PCT &&
      savedPct < READING_TRACKING.AUTO_RESUME_MAX_PCT;

    if (shouldAutoResume) {
      skipScrollSaveUntilRef.current = Date.now() + READING_TRACKING.SCROLL_SKIP_MS;
      setResumeBannerPct(null);
      const timerId = window.setTimeout(() => {
        const targetEl = saved.lastSectionId ? document.getElementById(saved.lastSectionId) : null;
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          window.scrollTo({ top: Math.round((savedPct / 100) * maxScroll), behavior: 'smooth' });
        }
        setSearchParams({}, { replace: true });
      }, READING_TRACKING.RESUME_DELAY_MS);
      return () => window.clearTimeout(timerId);
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setResumeBannerPct(
      !saved.completed &&
        savedPct >= READING_TRACKING.BANNER_MIN_PCT &&
        savedPct < READING_TRACKING.AUTO_RESUME_MAX_PCT
        ? savedPct
        : null
    );
  }, [course, lesson]);

  useEffect(() => {
    if (!course || !lesson) return;
    let timer: number | null = null;
    const onScroll = (): void => {
      if (Date.now() < skipScrollSaveUntilRef.current) return;
      if (timer !== null) return;
      timer = window.setTimeout(() => {
        timer = null;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.max(0, Math.min(100, Math.round((window.scrollY / maxScroll) * 100)));
        const anchors = Array.from(document.querySelectorAll<HTMLElement>('[data-section-anchor]'));
        let activeSecId: string | undefined;
        for (const el of anchors) {
          if (el.getBoundingClientRect().top <= READING_TRACKING.ANCHOR_TOP_OFFSET_PX) {
            activeSecId = el.id;
          }
        }
        updateLessonReadingPosition(course.id, lesson.slug, pct, activeSecId);
      }, READING_TRACKING.SCROLL_SAVE_DEBOUNCE_MS);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [course, lesson]);

  useEffect(() => {
    if (!course || !lesson) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        recordStudySeconds(course.id, lesson.slug, READING_TRACKING.STUDY_HEARTBEAT_SEC);
      }
    }, READING_TRACKING.STUDY_HEARTBEAT_SEC * 1000);
    return () => window.clearInterval(id);
  }, [course, lesson]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape' && mobileDrawerOpen) {
        onCloseMobileDrawer();
        return;
      }
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.altKey && SHORTCUT_MODES[e.key]) {
        e.preventDefault();
        setReadingMode(SHORTCUT_MODES[e.key]);
      } else if (e.key === '[' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        updatePreferences({ sidebarOpen: !getPreferences().sidebarOpen });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileDrawerOpen, onCloseMobileDrawer]);

  const handleJumpToResume = useCallback(() => {
    if (resumeBannerPct === null) return;
    const targetEl = resumeSectionRef.current
      ? document.getElementById(resumeSectionRef.current)
      : null;
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({
        top: Math.round((resumeBannerPct / 100) * maxScroll),
        behavior: 'smooth',
      });
    }
    setResumeBannerPct(null);
  }, [resumeBannerPct]);

  const dismissResumeBanner = useCallback(() => {
    setResumeBannerPct(null);
  }, []);

  return { resumeBannerPct, handleJumpToResume, dismissResumeBanner };
}
