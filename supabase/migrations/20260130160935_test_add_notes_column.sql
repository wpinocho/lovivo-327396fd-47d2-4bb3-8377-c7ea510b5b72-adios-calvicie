-- Migration: test_add_notes_column
-- Created: 2026-01-30T16:09:35.035536

ALTER TABLE shipping_zones ADD COLUMN IF NOT EXISTS notes TEXT