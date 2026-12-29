-- One row per private training link. Kam makes the row (name and programme) when he makes the link.
-- Training lands in "data" only after the client says yes (agreed_at), and is wiped when they ask.
-- Opened only with the private key in their link, or by the coach.
CREATE TABLE IF NOT EXISTS link_keep (
  code TEXT PRIMARY KEY,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  report TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL DEFAULT '',
  cfg TEXT NOT NULL DEFAULT '',
  state TEXT NOT NULL DEFAULT 'on',
  made_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  opened_at TIMESTAMPTZ,
  agreed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
