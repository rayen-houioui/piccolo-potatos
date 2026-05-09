-- ============================================================
-- Piccolo Potato's — Supabase PostgreSQL Schema
-- ============================================================
-- Run this in Supabase Dashboard > SQL Editor
-- ============================================================

-- Create the orders table
CREATE TABLE IF NOT EXISTS public.orders (
  id          UUID            DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT            NOT NULL,
  phone       TEXT            NOT NULL,
  command     TEXT            NOT NULL,
  created_at  TIMESTAMPTZ     DEFAULT NOW() NOT NULL
);

-- Index for sorting by newest first (used in admin dashboard)
CREATE INDEX IF NOT EXISTS orders_created_at_idx
  ON public.orders (created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can INSERT (public form submissions)
CREATE POLICY "Allow public inserts" ON public.orders
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Policy: Nobody can SELECT via anon key (admin uses service role key)
-- The API route uses supabaseAdmin (service role) which bypasses RLS.
-- This prevents direct client-side reads from leaking customer data.
CREATE POLICY "Block public reads" ON public.orders
  FOR SELECT
  TO anon
  USING (false);

-- ============================================================
-- Verify: check the table exists
-- SELECT * FROM public.orders LIMIT 5;
-- ============================================================
