import {
  clampInt,
  type DailyLogRow,
  DATE_KEY_RE,
  type LessonRow,
  MAX_DAILY_LESSONS,
  MAX_DAILY_LOGS_BATCH,
  MAX_DAILY_MINUTES,
  MAX_LAST_SECTION_ID_LEN,
  MAX_LESSONS_BATCH,
  MAX_NOTES_LEN,
  MAX_TAG_LEN,
  MAX_TAGS_COUNT,
  MAX_TIME_SPENT_SEC,
  MAX_TITLE_VI_LEN,
  MIN_IN_PROGRESS_SCROLL_PCT,
  normalizeIso,
  type ProfileRow,
  safeJsonParse,
  type SyncDailyLogInput,
  type SyncLessonInput,
  type SyncPostBody,
} from './types';

export async function fetchUserSyncData(db: D1Database, userId: string, since?: string | null) {
  const hasSince = Boolean(since && since.trim() && !Number.isNaN(Date.parse(since)));

  const profilePromise = db
    .prepare(
      'SELECT preferences_json, course_titles_vi_json, updated_at FROM user_study_profile WHERE user_id = ?'
    )
    .bind(userId)
    .first<ProfileRow>();

  const lessonsPromise = hasSince
    ? db
        .prepare(
          `SELECT lesson_key, status, completed, completed_at, needs_review, review_flagged_at,
                  scroll_pct, last_section_id, notes, tags_json, title_vi, blocks_vi_json,
                  transcript_vi_json, time_spent_sec, last_visited_at, updated_at
           FROM lesson_progress
           WHERE user_id = ? AND updated_at > ?`
        )
        .bind(userId, since!)
        .all<LessonRow>()
    : db
        .prepare(
          `SELECT lesson_key, status, completed, completed_at, needs_review, review_flagged_at,
                  scroll_pct, last_section_id, notes, tags_json, title_vi, blocks_vi_json,
                  transcript_vi_json, time_spent_sec, last_visited_at, updated_at
           FROM lesson_progress
           WHERE user_id = ?`
        )
        .bind(userId)
        .all<LessonRow>();

  const dailyLogsPromise = hasSince
    ? db
        .prepare(
          `SELECT study_date, lessons_completed, minutes_spent, updated_at
           FROM study_daily_log
           WHERE user_id = ? AND updated_at > ?`
        )
        .bind(userId, since!)
        .all<DailyLogRow>()
    : db
        .prepare(
          `SELECT study_date, lessons_completed, minutes_spent, updated_at
           FROM study_daily_log
           WHERE user_id = ?`
        )
        .bind(userId)
        .all<DailyLogRow>();

  const [profileRow, lessonsRes, dailyLogsRes] = await Promise.all([
    profilePromise,
    lessonsPromise,
    dailyLogsPromise,
  ]);

  const lessons: Record<string, SyncLessonInput> = {};
  for (const row of lessonsRes.results || []) {
    const item: SyncLessonInput = {
      status:
        row.status === 'completed' || row.status === 'in_progress'
          ? row.status
          : row.completed
            ? 'completed'
            : 'not_started',
      completed: Boolean(row.completed),
      needsReview: Boolean(row.needs_review),
      scrollPercent: row.scroll_pct || 0,
      notes: row.notes || '',
      tags: safeJsonParse<string[]>(row.tags_json, []),
      timeSpentSec: row.time_spent_sec || 0,
      updatedAt: row.updated_at,
    };
    if (row.completed_at) item.completedAt = row.completed_at;
    if (row.review_flagged_at) item.reviewMarkedAt = row.review_flagged_at;
    if (row.last_section_id) item.lastSectionId = row.last_section_id;
    if (row.title_vi) item.titleVi = row.title_vi;
    if (row.blocks_vi_json) item.blocksVi = safeJsonParse<Record<string, string>>(row.blocks_vi_json, {});
    if (row.transcript_vi_json) {
      item.transcriptVi = safeJsonParse<Record<string, string>>(row.transcript_vi_json, {});
    }
    if (row.last_visited_at) item.lastVisitedAt = row.last_visited_at;
    lessons[row.lesson_key] = item;
  }

  const dailyLogs: Record<string, SyncDailyLogInput> = {};
  for (const row of dailyLogsRes.results || []) {
    dailyLogs[row.study_date] = {
      date: row.study_date,
      lessonsCompleted: row.lessons_completed || 0,
      minutesSpent: row.minutes_spent || 0,
      updatedAt: row.updated_at,
    };
  }

  const profile = profileRow
    ? {
        preferences: safeJsonParse<Record<string, unknown>>(profileRow.preferences_json, {}),
        courseTitlesVi: safeJsonParse<Record<string, string>>(profileRow.course_titles_vi_json, {}),
        updatedAt: profileRow.updated_at,
      }
    : null;

  return { profile, lessons, dailyLogs };
}

export function buildSyncUpsertStatements(
  db: D1Database,
  userId: string,
  body: SyncPostBody,
  nowIso: string
): {
  statements: D1PreparedStatement[];
  appliedLessons: number;
  appliedDailyLogs: number;
} {
  const statements: D1PreparedStatement[] = [];
  let appliedLessons = 0;
  let appliedDailyLogs = 0;

  if (body.profile && typeof body.profile === 'object') {
    const prefsJson = JSON.stringify(body.profile.preferences || {});
    const titlesJson = JSON.stringify(body.profile.courseTitlesVi || {});
    const updatedAt = normalizeIso(body.profile.updatedAt, nowIso);
    statements.push(
      db
        .prepare(
          `INSERT INTO user_study_profile (user_id, preferences_json, course_titles_vi_json, updated_at)
           VALUES (?, ?, ?, ?)
           ON CONFLICT(user_id) DO UPDATE SET
             preferences_json = excluded.preferences_json,
             course_titles_vi_json = excluded.course_titles_vi_json,
             updated_at = excluded.updated_at
           WHERE excluded.updated_at >= user_study_profile.updated_at`
        )
        .bind(userId, prefsJson, titlesJson, updatedAt)
    );
  }

  if (body.lessons && typeof body.lessons === 'object') {
    const entries = Object.entries(body.lessons).slice(0, MAX_LESSONS_BATCH);
    for (const [lessonKey, rawState] of entries) {
      if (!rawState || typeof rawState !== 'object') continue;
      const slashIdx = lessonKey.indexOf('/');
      if (slashIdx <= 0 || slashIdx === lessonKey.length - 1) continue;
      const courseId = lessonKey.slice(0, slashIdx);
      const lessonSlug = lessonKey.slice(slashIdx + 1);

      const rawScroll = rawState.scrollPercent ?? rawState.scrollPct;
      const rawReviewAt = rawState.reviewMarkedAt ?? rawState.reviewFlaggedAt;
      const completed = rawState.completed ? 1 : 0;
      const status = completed
        ? 'completed'
        : rawState.status === 'in_progress' || (rawScroll && rawScroll >= MIN_IN_PROGRESS_SCROLL_PCT)
          ? 'in_progress'
          : 'not_started';
      const completedAt =
        completed && typeof rawState.completedAt === 'string' ? rawState.completedAt : null;
      const needsReview = rawState.needsReview ? 1 : 0;
      const reviewFlaggedAt =
        needsReview && typeof rawReviewAt === 'string' ? rawReviewAt : null;
      const scrollPct = clampInt(rawScroll, 0, 100, 0);
      const lastSectionId =
        typeof rawState.lastSectionId === 'string'
          ? rawState.lastSectionId.slice(0, MAX_LAST_SECTION_ID_LEN)
          : null;
      const notes =
        typeof rawState.notes === 'string' ? rawState.notes.slice(0, MAX_NOTES_LEN) : '';
      const tags = Array.isArray(rawState.tags)
        ? rawState.tags
            .filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
            .map((t) => t.trim().slice(0, MAX_TAG_LEN))
            .slice(0, MAX_TAGS_COUNT)
        : [];
      const tagsJson = JSON.stringify(tags);
      const titleVi =
        typeof rawState.titleVi === 'string' ? rawState.titleVi.slice(0, MAX_TITLE_VI_LEN) : null;
      const blocksViJson =
        rawState.blocksVi && typeof rawState.blocksVi === 'object'
          ? JSON.stringify(rawState.blocksVi)
          : null;
      const transcriptViJson =
        rawState.transcriptVi && typeof rawState.transcriptVi === 'object'
          ? JSON.stringify(rawState.transcriptVi)
          : null;
      const timeSpentSec = clampInt(rawState.timeSpentSec, 0, MAX_TIME_SPENT_SEC, 0);
      const lastVisitedAt =
        typeof rawState.lastVisitedAt === 'string' ? rawState.lastVisitedAt : null;
      const updatedAt = normalizeIso(rawState.updatedAt, nowIso);

      statements.push(
        db
          .prepare(
            `INSERT INTO lesson_progress (
               user_id, lesson_key, course_id, lesson_slug, status, completed, completed_at,
               needs_review, review_flagged_at, scroll_pct, last_section_id, notes, tags_json,
               title_vi, blocks_vi_json, transcript_vi_json, time_spent_sec, last_visited_at, updated_at
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON CONFLICT(user_id, lesson_key) DO UPDATE SET
               status = excluded.status,
               completed = excluded.completed,
               completed_at = excluded.completed_at,
               needs_review = excluded.needs_review,
               review_flagged_at = excluded.review_flagged_at,
               scroll_pct = excluded.scroll_pct,
               last_section_id = excluded.last_section_id,
               notes = excluded.notes,
               tags_json = excluded.tags_json,
               title_vi = excluded.title_vi,
               blocks_vi_json = excluded.blocks_vi_json,
               transcript_vi_json = excluded.transcript_vi_json,
               time_spent_sec = MAX(lesson_progress.time_spent_sec, excluded.time_spent_sec),
               last_visited_at = COALESCE(excluded.last_visited_at, lesson_progress.last_visited_at),
               updated_at = excluded.updated_at
             WHERE excluded.updated_at >= lesson_progress.updated_at`
          )
          .bind(
            userId,
            lessonKey,
            courseId,
            lessonSlug,
            status,
            completed,
            completedAt,
            needsReview,
            reviewFlaggedAt,
            scrollPct,
            lastSectionId,
            notes,
            tagsJson,
            titleVi,
            blocksViJson,
            transcriptViJson,
            timeSpentSec,
            lastVisitedAt,
            updatedAt
          )
      );
      appliedLessons++;
    }
  }

  if (body.dailyLogs && typeof body.dailyLogs === 'object') {
    const entries = Object.entries(body.dailyLogs).slice(0, MAX_DAILY_LOGS_BATCH);
    for (const [dateKey, rawLog] of entries) {
      if (!DATE_KEY_RE.test(dateKey) || !rawLog || typeof rawLog !== 'object') continue;
      const lessonsCompleted = clampInt(rawLog.lessonsCompleted, 0, MAX_DAILY_LESSONS, 0);
      const minutesSpent = clampInt(rawLog.minutesSpent, 0, MAX_DAILY_MINUTES, 0);
      const updatedAt = normalizeIso(rawLog.updatedAt, nowIso);

      statements.push(
        db
          .prepare(
            `INSERT INTO study_daily_log (user_id, study_date, lessons_completed, minutes_spent, updated_at)
             VALUES (?, ?, ?, ?, ?)
             ON CONFLICT(user_id, study_date) DO UPDATE SET
               lessons_completed = MAX(study_daily_log.lessons_completed, excluded.lessons_completed),
               minutes_spent = MAX(study_daily_log.minutes_spent, excluded.minutes_spent),
               updated_at = CASE
                 WHEN excluded.updated_at >= study_daily_log.updated_at THEN excluded.updated_at
                 ELSE study_daily_log.updated_at
               END`
          )
          .bind(userId, dateKey, lessonsCompleted, minutesSpent, updatedAt)
      );
      appliedDailyLogs++;
    }
  }

  return { statements, appliedLessons, appliedDailyLogs };
}
