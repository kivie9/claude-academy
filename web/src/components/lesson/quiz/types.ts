import type { QuizData, QuizOption, QuizQuestion } from '../../../types/academy';

export type QuizMode = 'practice' | 'exam';
export type ReviewFilter = 'all' | 'wrong';

export interface DisplayQuestion extends QuizQuestion {
  displayOptions: QuizOption[];
  originalIndex: number;
}

export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  let s = (seed || 1) >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getSourceBadge(source: QuizData['source']): string {
  if (source === 'generated_review') return 'Ôn tập tổng hợp cuối khóa';
  if (source === 'partner') return 'Quiz mô-đun · Partner Academy';
  return 'Quiz chính thức · Claude Academy';
}
