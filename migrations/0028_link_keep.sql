-- What a client chose to keep safe from her own training link: one row per link, replaced each time.
-- Written only after she says yes (agreed_at), deleted in full when she asks. Opened only with her private link key or by the coach.
CREATE TABLE IF NOT EXISTS link_keep (
  code TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  report TEXT NOT NULL DEFAULT '',
  agreed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
