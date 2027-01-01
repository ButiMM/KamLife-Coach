-- The lock on a training link: the last 4 digits of their number (kept only as a signature), wrong tries, and how many places opened it.
ALTER TABLE link_keep ADD COLUMN IF NOT EXISTS pin TEXT NOT NULL DEFAULT '', ADD COLUMN IF NOT EXISTS tries INTEGER NOT NULL DEFAULT 0, ADD COLUMN IF NOT EXISTS wait_until TIMESTAMPTZ, ADD COLUMN IF NOT EXISTS phones INTEGER NOT NULL DEFAULT 0;
