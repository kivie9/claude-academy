import React, { useMemo, useState } from 'react';
import { STUDY_DEFAULTS } from '../constants/academy';
import { getTodayDateKey } from '../lib/storage';
import type { StudyDailyLog } from '../types/academy';

type ActivityLevel = 0 | 1 | 2 | 3 | 4;

const HEATMAP_LEVELS: readonly ActivityLevel[] = [0, 1, 2, 3, 4];

const HEATMAP_CELL_COLORS: Record<ActivityLevel, string> = {
  0: 'var(--bg-subtle)',
  1: 'rgba(201, 100, 66, 0.25)',
  2: 'rgba(201, 100, 66, 0.48)',
  3: 'rgba(201, 100, 66, 0.72)',
  4: 'var(--accent)',
};

const WEEKDAY_LABELS = ['T2', '', 'T4', '', 'T6', '', 'CN'] as const;
const DAYS_PER_WEEK = 7;
const SCORE_PER_LESSON = 20;
const LEVEL_THRESHOLDS = { L4: 60, L3: 30, L2: 15 } as const;

interface StudyHeatmapProps {
  dailyLogs: Record<string, StudyDailyLog>;
  weeks?: number;
}

interface DayCell {
  date: string;
  lessonsCompleted: number;
  minutesSpent: number;
  level: ActivityLevel;
  isFuture: boolean;
}

function getActivityLevel(score: number, isFuture: boolean): ActivityLevel {
  if (isFuture || score <= 0) return 0;
  if (score >= LEVEL_THRESHOLDS.L4) return 4;
  if (score >= LEVEL_THRESHOLDS.L3) return 3;
  if (score >= LEVEL_THRESHOLDS.L2) return 2;
  return 1;
}

export const StudyHeatmap: React.FC<StudyHeatmapProps> = React.memo(
  ({ dailyLogs, weeks = STUDY_DEFAULTS.HEATMAP_WEEKS }) => {
    const [hovered, setHovered] = useState<DayCell | null>(null);

    const grid = useMemo(() => {
      const today = new Date();
      const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const todayDayOfWeek = (todayMidnight.getDay() + 6) % DAYS_PER_WEEK;
      const startDate = new Date(todayMidnight);
      startDate.setDate(startDate.getDate() - (weeks - 1) * DAYS_PER_WEEK - todayDayOfWeek);

      const cols: DayCell[][] = [];
      for (let w = 0; w < weeks; w++) {
        const col: DayCell[] = [];
        for (let d = 0; d < DAYS_PER_WEEK; d++) {
          const cur = new Date(startDate);
          cur.setDate(startDate.getDate() + w * DAYS_PER_WEEK + d);
          const dateKey = getTodayDateKey(cur);
          const isFuture = cur.getTime() > todayMidnight.getTime();
          const log = dailyLogs[dateKey];
          const lessonsCompleted = log?.lessonsCompleted || 0;
          const minutesSpent = log?.minutesSpent || 0;
          const score = lessonsCompleted * SCORE_PER_LESSON + minutesSpent;

          col.push({
            date: dateKey,
            lessonsCompleted,
            minutesSpent,
            level: getActivityLevel(score, isFuture),
            isFuture,
          });
        }
        cols.push(col);
      }
      return cols;
    }, [dailyLogs, weeks]);

    return (
      <div className="space-y-3">
        <div
          className="flex items-center justify-between gap-2 text-xs"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <span className="font-medium">
            {hovered
              ? `${hovered.date}: ${hovered.lessonsCompleted} bài xong · ${hovered.minutesSpent} phút học`
              : `Hoạt động học tập ${weeks} tuần gần nhất`}
          </span>
          <div className="flex items-center gap-1.5">
            <span style={{ color: 'var(--ink-muted)' }}>Ít</span>
            {HEATMAP_LEVELS.map((lvl) => (
              <span
                key={lvl}
                className="h-3 w-3 rounded-[3px] border"
                style={{
                  backgroundColor: HEATMAP_CELL_COLORS[lvl],
                  borderColor: 'var(--border)',
                }}
              />
            ))}
            <span style={{ color: 'var(--ink-muted)' }}>Nhiều</span>
          </div>
        </div>

        <div className="overflow-x-auto pb-1">
          <div className="inline-flex gap-1.5">
            <div
              className="grid grid-rows-7 gap-1 pr-1 text-[10px]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {WEEKDAY_LABELS.map((lbl, idx) => (
                <span key={idx} className="flex h-3.5 items-center leading-none">
                  {lbl}
                </span>
              ))}
            </div>

            <div className="flex gap-1">
              {grid.map((col, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-1">
                  {col.map((cell) => (
                    <button
                      key={cell.date}
                      type="button"
                      disabled={cell.isFuture}
                      onMouseEnter={() => setHovered(cell)}
                      onFocus={() => setHovered(cell)}
                      onMouseLeave={() => setHovered(null)}
                      aria-label={`${cell.date}: ${cell.lessonsCompleted} bài, ${cell.minutesSpent} phút`}
                      className="h-3.5 w-3.5 rounded-[3px] border transition-transform hover:scale-110 disabled:opacity-30"
                      style={{
                        backgroundColor: cell.isFuture
                          ? 'transparent'
                          : HEATMAP_CELL_COLORS[cell.level],
                        borderColor: cell.isFuture ? 'transparent' : 'var(--border)',
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
);
