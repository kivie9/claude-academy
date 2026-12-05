import { useEffect, useState } from 'react';
import { fetchCourse, getCachedCourse } from '../lib/data';
import type { CourseFull } from '../types/academy';

export interface UseCourseResult {
  course: CourseFull | null;
  error: string;
  loading: boolean;
}

export function useCourse(courseId: string): UseCourseResult {
  const [course, setCourse] = useState<CourseFull | null>(() => getCachedCourse(courseId));
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(() => Boolean(courseId) && !getCachedCourse(courseId));

  useEffect(() => {
    if (!courseId) {
      setCourse(null);
      setError('Không tìm thấy mã khóa học.');
      setLoading(false);
      return;
    }

    let cancelled = false;
    const cached = getCachedCourse(courseId);
    setCourse(cached);
    setError('');
    setLoading(!cached);

    fetchCourse(courseId)
      .then((data) => {
        if (!cancelled) {
          setCourse(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Không tải được dữ liệu khóa học.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [courseId]);

  return { course, error, loading };
}
