-- URL2TG Cloudflare D1 Initial Migration Schema
-- Run with: npx wrangler d1 execute url2tg-db --file=./migrations/001_initial.sql

CREATE TABLE IF NOT EXISTS uploads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    public_id TEXT UNIQUE NOT NULL,
    filename TEXT NOT NULL,
    source_domain TEXT,
    file_size INTEGER NOT NULL DEFAULT 0,
    mime_type TEXT NOT NULL,
    upload_type TEXT NOT NULL CHECK(upload_type IN ('media', 'document')),
    category TEXT,
    telegram_method TEXT,
    telegram_message_id INTEGER,
    status TEXT NOT NULL DEFAULT 'completed',
    error_code TEXT,
    error_message TEXT,
    duration_ms INTEGER DEFAULT 0,
    is_api_request INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_uploads_public_id ON uploads(public_id);
CREATE INDEX IF NOT EXISTS idx_uploads_created_at ON uploads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_uploads_status ON uploads(status);
