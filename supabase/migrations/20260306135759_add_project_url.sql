-- Add project_url column to boss_progress for portfolio project submissions
ALTER TABLE boss_progress ADD COLUMN IF NOT EXISTS project_url TEXT;
