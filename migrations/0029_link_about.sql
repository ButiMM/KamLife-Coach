-- What Kam said about the client (front page line, steps, what they agreed) and, when he changed it, their programme move by move.
ALTER TABLE link_keep ADD COLUMN IF NOT EXISTS about JSONB NOT NULL DEFAULT '{}'::jsonb;
