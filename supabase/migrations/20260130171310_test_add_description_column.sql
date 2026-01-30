-- Migration: test_add_description_column
-- Created: 2026-01-30T17:13:10.074252

ALTER TABLE shipping_zones ADD COLUMN IF NOT EXISTS description TEXT