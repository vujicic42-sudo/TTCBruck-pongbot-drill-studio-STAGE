-- Per-coach drill library order, independent of drill content and saved filters.
-- Run once against pongbot-stage-db before deploying v1.22.2.
CREATE TABLE IF NOT EXISTS coach_drill_library_order (
    profile_id INTEGER PRIMARY KEY,
    drill_ids_json TEXT NOT NULL DEFAULT '[]',
    updated_at TEXT NOT NULL,
    FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
);
