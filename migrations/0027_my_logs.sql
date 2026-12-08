-- What a manual-coaching client logs on her own link (www.kamlife.co.za/plan/#k-<code>).
-- Keyed by the random link code only: no names or phone numbers here.
CREATE TABLE IF NOT EXISTS my_logs (
  id SERIAL PRIMARY KEY,
  code TEXT NOT NULL,
  day DATE NOT NULL,
  kind TEXT NOT NULL,
  num NUMERIC,
  info JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS my_logs_code_day ON my_logs (code, day);
