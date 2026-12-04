-- Better Auth core tables (SQLite / D1)
CREATE TABLE IF NOT EXISTS user (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  email_verified INTEGER NOT NULL DEFAULT 0,
  image TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS session (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  token TEXT NOT NULL UNIQUE,
  expires_at INTEGER NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS account (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  account_id TEXT NOT NULL,
  provider_id TEXT NOT NULL,
  access_token TEXT,
  refresh_token TEXT,
  id_token TEXT,
  access_token_expires_at INTEGER,
  refresh_token_expires_at INTEGER,
  scope TEXT,
  password TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS verification (
  id TEXT PRIMARY KEY,
  identifier TEXT NOT NULL,
  value TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  created_at INTEGER,
  updated_at INTEGER
);

-- Study progress & sync tables
CREATE TABLE IF NOT EXISTS user_study_profile (
  user_id TEXT PRIMARY KEY REFERENCES user(id) ON DELETE CASCADE,
  preferences_json TEXT NOT NULL DEFAULT '{}',
  course_titles_vi_json TEXT NOT NULL DEFAULT '{}',
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  lesson_key TEXT NOT NULL,
  course_id TEXT NOT NULL,
  lesson_slug TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'not_started',
  completed INTEGER NOT NULL DEFAULT 0,
  completed_at TEXT,
  needs_review INTEGER NOT NULL DEFAULT 0,
  review_flagged_at TEXT,
  scroll_pct INTEGER NOT NULL DEFAULT 0,
  last_section_id TEXT,
  notes TEXT NOT NULL DEFAULT '',
  tags_json TEXT NOT NULL DEFAULT '[]',
  title_vi TEXT,
  blocks_vi_json TEXT,
  transcript_vi_json TEXT,
  time_spent_sec INTEGER NOT NULL DEFAULT 0,
  last_visited_at TEXT,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, lesson_key)
);

CREATE TABLE IF NOT EXISTS study_daily_log (
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  study_date TEXT NOT NULL,
  lessons_completed INTEGER NOT NULL DEFAULT 0,
  minutes_spent INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, study_date)
);

CREATE INDEX IF NOT EXISTS idx_session_user_id ON session(user_id);
CREATE INDEX IF NOT EXISTS idx_account_user_id ON account(user_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_updated ON lesson_progress(user_id, updated_at);
CREATE INDEX IF NOT EXISTS idx_study_daily_log_user_updated ON study_daily_log(user_id, updated_at);
