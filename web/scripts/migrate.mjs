import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import pg from "pg";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadEnv(file, override = false) {
  const abs = path.join(root, file);
  if (!fs.existsSync(abs)) return;
  for (const line of fs.readFileSync(abs, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const cut = trimmed.indexOf("=");
    if (cut < 1) continue;
    const key = trimmed.slice(0, cut);
    let value = trimmed.slice(cut + 1);
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (override || !process.env[key]) process.env[key] = value;
  }
}

loadEnv(".env");
loadEnv(".env.local");
if (process.env.VERCEL !== "1" && process.env.NODE_ENV !== "production") {
  loadEnv(".env.development.local", true);
}

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const local = /localhost|127\.0\.0\.1|@db:/.test(url);
const pool = new pg.Pool({
  connectionString: url,
  ssl: local ? undefined : { rejectUnauthorized: false },
});

const sql = `
CREATE TABLE IF NOT EXISTS "user" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "emailVerified" BOOLEAN NOT NULL DEFAULT FALSE,
  "image" TEXT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "session" (
  "id" TEXT PRIMARY KEY,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  "token" TEXT NOT NULL UNIQUE,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "ipAddress" TEXT,
  "userAgent" TEXT,
  "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "account" (
  "id" TEXT PRIMARY KEY,
  "accountId" TEXT NOT NULL,
  "providerId" TEXT NOT NULL,
  "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "accessToken" TEXT,
  "refreshToken" TEXT,
  "idToken" TEXT,
  "accessTokenExpiresAt" TIMESTAMPTZ,
  "refreshTokenExpiresAt" TIMESTAMPTZ,
  "scope" TEXT,
  "password" TEXT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "verification" (
  "id" TEXT PRIMARY KEY,
  "identifier" TEXT NOT NULL,
  "value" TEXT NOT NULL,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  "createdAt" TIMESTAMPTZ DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "rateLimit" (
  "id" TEXT PRIMARY KEY,
  "key" TEXT NOT NULL UNIQUE,
  "count" INTEGER NOT NULL,
  "lastRequest" BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS course_state (
  user_id TEXT PRIMARY KEY REFERENCES "user"("id") ON DELETE CASCADE,
  last_lesson_id TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS course_lesson_progress (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  current_step_id TEXT,
  completed_step_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS course_pass (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  passed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  lines JSONB NOT NULL DEFAULT '[]'::jsonb,
  PRIMARY KEY (user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS course_work_file (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  path TEXT NOT NULL,
  content TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, lesson_id, path)
);

CREATE TABLE IF NOT EXISTS learner_entitlement (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  product TEXT NOT NULL,
  granted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, product)
);

CREATE TABLE IF NOT EXISTS book_progress (
  user_id TEXT PRIMARY KEY REFERENCES "user"("id") ON DELETE CASCADE,
  last_slug TEXT,
  completed_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  mode TEXT NOT NULL DEFAULT 'core',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE book_progress ADD COLUMN IF NOT EXISTS last_heading TEXT;
ALTER TABLE book_progress ADD COLUMN IF NOT EXISTS choices JSONB NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE book_progress ADD COLUMN IF NOT EXISTS theme TEXT NOT NULL DEFAULT 'paper';
ALTER TABLE book_progress ADD COLUMN IF NOT EXISTS type_size TEXT NOT NULL DEFAULT 'm';

CREATE TABLE IF NOT EXISTS library_progress (
  user_id TEXT PRIMARY KEY REFERENCES "user"("id") ON DELETE CASCADE,
  last_slug TEXT,
  studied_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  path_id TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS card_learner (
  user_id TEXT PRIMARY KEY REFERENCES "user"("id") ON DELETE CASCADE,
  timezone TEXT NOT NULL DEFAULT 'UTC',
  desired_retention DOUBLE PRECISION NOT NULL DEFAULT 0.9,
  new_cards_per_day INTEGER NOT NULL DEFAULT 10,
  weekly_goal_target INTEGER NOT NULL DEFAULT 3,
  weeks_kept INTEGER NOT NULL DEFAULT 0,
  field_leaves INTEGER NOT NULL DEFAULT 0,
  last_topic_slug TEXT,
  last_cluster_id TEXT,
  last_mode TEXT,
  last_session_id UUID,
  standing TEXT NOT NULL DEFAULT 'unseen',
  diagnostic_done BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS card_state (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  card_id TEXT NOT NULL,
  topic_slug TEXT NOT NULL,
  cluster_id TEXT NOT NULL,
  card_type TEXT NOT NULL,
  stability DOUBLE PRECISION NOT NULL,
  difficulty DOUBLE PRECISION NOT NULL,
  due_at TIMESTAMPTZ NOT NULL,
  last_review_at TIMESTAMPTZ,
  reps INTEGER NOT NULL DEFAULT 0,
  lapses INTEGER NOT NULL DEFAULT 0,
  scheduled_days DOUBLE PRECISION NOT NULL DEFAULT 0,
  learning_step INTEGER NOT NULL DEFAULT 0,
  state SMALLINT NOT NULL,
  schedule_status TEXT NOT NULL,
  introduced_at TIMESTAMPTZ NOT NULL,
  last_rating SMALLINT,
  last_correct BOOLEAN,
  suspended BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, card_id)
);

CREATE TABLE IF NOT EXISTS card_play_session (
  id UUID PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  status TEXT NOT NULL,
  mode TEXT NOT NULL,
  queue_kind TEXT,
  topic_slug TEXT,
  cluster_id TEXT,
  deck_id TEXT,
  timezone TEXT NOT NULL,
  local_date DATE NOT NULL,
  week_start DATE NOT NULL,
  time_limit_ms INTEGER,
  new_limit INTEGER NOT NULL DEFAULT 0,
  affects_fsrs BOOLEAN NOT NULL,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ended_at TIMESTAMPTZ,
  new_introduced INTEGER NOT NULL DEFAULT 0,
  reviews_done INTEGER NOT NULL DEFAULT 0,
  attempts_done INTEGER NOT NULL DEFAULT 0,
  correct_count INTEGER NOT NULL DEFAULT 0,
  again_count INTEGER NOT NULL DEFAULT 0,
  critical_miss_count INTEGER NOT NULL DEFAULT 0,
  combo_count INTEGER NOT NULL DEFAULT 0,
  combo_tier INTEGER NOT NULL DEFAULT 0,
  combo_best INTEGER NOT NULL DEFAULT 0,
  hold_ready BOOLEAN NOT NULL DEFAULT FALSE,
  miss_streak INTEGER NOT NULL DEFAULT 0,
  score INTEGER NOT NULL DEFAULT 0,
  won BOOLEAN,
  recap JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS card_play_session_card (
  session_id UUID NOT NULL REFERENCES card_play_session(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  card_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  reason TEXT NOT NULL DEFAULT 'due',
  affects_fsrs BOOLEAN NOT NULL,
  status TEXT NOT NULL,
  shown_at TIMESTAMPTZ,
  done_at TIMESTAMPTZ,
  PRIMARY KEY (session_id, position)
);

CREATE TABLE IF NOT EXISTS card_review (
  id UUID PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  session_id UUID NOT NULL REFERENCES card_play_session(id) ON DELETE CASCADE,
  card_id TEXT NOT NULL,
  topic_slug TEXT NOT NULL,
  cluster_id TEXT NOT NULL,
  card_type TEXT NOT NULL,
  mode TEXT NOT NULL,
  reviewed_at TIMESTAMPTZ NOT NULL,
  local_date DATE NOT NULL,
  rating SMALLINT NOT NULL,
  correct BOOLEAN NOT NULL,
  critical_miss BOOLEAN NOT NULL DEFAULT FALSE,
  response JSONB NOT NULL,
  duration_ms INTEGER,
  is_new BOOLEAN NOT NULL,
  pre_stability DOUBLE PRECISION NOT NULL,
  pre_difficulty DOUBLE PRECISION NOT NULL,
  pre_due_at TIMESTAMPTZ NOT NULL,
  pre_last_review_at TIMESTAMPTZ,
  pre_state SMALLINT NOT NULL,
  pre_schedule_status TEXT NOT NULL,
  pre_reps INTEGER NOT NULL,
  pre_lapses INTEGER NOT NULL,
  pre_scheduled_days DOUBLE PRECISION NOT NULL,
  pre_learning_step INTEGER NOT NULL,
  post_stability DOUBLE PRECISION NOT NULL,
  post_difficulty DOUBLE PRECISION NOT NULL,
  post_due_at TIMESTAMPTZ NOT NULL,
  post_last_review_at TIMESTAMPTZ NOT NULL,
  post_state SMALLINT NOT NULL,
  post_schedule_status TEXT NOT NULL,
  post_reps INTEGER NOT NULL,
  post_lapses INTEGER NOT NULL,
  post_scheduled_days DOUBLE PRECISION NOT NULL,
  post_learning_step INTEGER NOT NULL,
  scheduler_version TEXT NOT NULL DEFAULT 'FSRS-6',
  desired_retention DOUBLE PRECISION NOT NULL
);

CREATE TABLE IF NOT EXISTS card_attempt (
  id UUID PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  session_id UUID NOT NULL REFERENCES card_play_session(id) ON DELETE CASCADE,
  card_id TEXT,
  topic_slug TEXT,
  cluster_id TEXT,
  card_type TEXT,
  mode TEXT NOT NULL,
  attempted_at TIMESTAMPTZ NOT NULL,
  local_date DATE NOT NULL,
  correct BOOLEAN NOT NULL,
  critical_miss BOOLEAN NOT NULL DEFAULT FALSE,
  response JSONB NOT NULL,
  duration_ms INTEGER,
  combo_after INTEGER NOT NULL,
  points INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS card_day (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  local_date DATE NOT NULL,
  timezone TEXT NOT NULL,
  new_introduced INTEGER NOT NULL DEFAULT 0,
  reviews_done INTEGER NOT NULL DEFAULT 0,
  practice_attempts INTEGER NOT NULL DEFAULT 0,
  again_count INTEGER NOT NULL DEFAULT 0,
  sittings_closed INTEGER NOT NULL DEFAULT 0,
  sessions_started INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, local_date)
);

CREATE TABLE IF NOT EXISTS card_week (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  week_start DATE NOT NULL,
  timezone TEXT NOT NULL,
  goal_target INTEGER NOT NULL,
  sittings_closed INTEGER NOT NULL DEFAULT 0,
  goal_met BOOLEAN NOT NULL DEFAULT FALSE,
  goal_met_at TIMESTAMPTZ,
  leave_used BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, week_start)
);

CREATE TABLE IF NOT EXISTS card_quest_day (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  local_date DATE NOT NULL,
  slot SMALLINT NOT NULL,
  quest_id TEXT NOT NULL,
  title TEXT NOT NULL,
  target INTEGER NOT NULL,
  progress INTEGER NOT NULL DEFAULT 0,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  cluster_id TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, local_date, slot)
);

CREATE TABLE IF NOT EXISTS card_personal_best (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  best_key TEXT NOT NULL,
  scope_id TEXT NOT NULL DEFAULT '',
  value_num DOUBLE PRECISION NOT NULL,
  session_id UUID,
  achieved_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, best_key, scope_id)
);

CREATE TABLE IF NOT EXISTS card_mastery_snapshot (
  id UUID PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  scope_kind TEXT NOT NULL,
  scope_id TEXT NOT NULL,
  captured_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  local_date DATE NOT NULL,
  trigger TEXT NOT NULL,
  session_id UUID,
  catalog_hash TEXT NOT NULL,
  total_cards INTEGER NOT NULL,
  unseen_count INTEGER NOT NULL,
  attempted_count INTEGER NOT NULL,
  familiar_count INTEGER NOT NULL,
  reliable_count INTEGER NOT NULL,
  durable_count INTEGER NOT NULL,
  due_count INTEGER NOT NULL,
  mean_retrievability DOUBLE PRECISION,
  standing TEXT NOT NULL,
  desired_retention DOUBLE PRECISION NOT NULL
);

CREATE TABLE IF NOT EXISTS card_mastery_current (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  scope_kind TEXT NOT NULL,
  scope_id TEXT NOT NULL,
  snapshot_id UUID NOT NULL REFERENCES card_mastery_snapshot(id) ON DELETE CASCADE,
  captured_at TIMESTAMPTZ NOT NULL,
  catalog_hash TEXT NOT NULL,
  total_cards INTEGER NOT NULL,
  unseen_count INTEGER NOT NULL,
  attempted_count INTEGER NOT NULL,
  familiar_count INTEGER NOT NULL,
  reliable_count INTEGER NOT NULL,
  durable_count INTEGER NOT NULL,
  due_count INTEGER NOT NULL,
  mean_retrievability DOUBLE PRECISION,
  standing TEXT NOT NULL,
  desired_retention DOUBLE PRECISION NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, scope_kind, scope_id)
);

CREATE INDEX IF NOT EXISTS session_user_id_idx ON "session" ("userId");
CREATE INDEX IF NOT EXISTS account_user_id_idx ON "account" ("userId");
CREATE INDEX IF NOT EXISTS verification_identifier_idx ON "verification" ("identifier");
CREATE INDEX IF NOT EXISTS course_lesson_progress_user_idx ON course_lesson_progress (user_id);
CREATE INDEX IF NOT EXISTS course_work_file_user_lesson_idx ON course_work_file (user_id, lesson_id);
CREATE INDEX IF NOT EXISTS card_state_due_idx ON card_state (user_id, due_at);
CREATE INDEX IF NOT EXISTS card_state_topic_idx ON card_state (user_id, topic_slug);
CREATE INDEX IF NOT EXISTS card_state_cluster_idx ON card_state (user_id, cluster_id);
CREATE INDEX IF NOT EXISTS card_review_user_time_idx ON card_review (user_id, reviewed_at DESC);
CREATE INDEX IF NOT EXISTS card_review_user_card_idx ON card_review (user_id, card_id, reviewed_at);
CREATE INDEX IF NOT EXISTS card_play_session_user_idx ON card_play_session (user_id, started_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS card_play_session_one_open_idx ON card_play_session (user_id) WHERE status = 'open';
CREATE INDEX IF NOT EXISTS card_mastery_snapshot_scope_idx ON card_mastery_snapshot (user_id, scope_kind, scope_id, captured_at DESC);
`;

try {
  await pool.query(sql);
  console.log("Database schema is ready.");
} finally {
  await pool.end();
}
