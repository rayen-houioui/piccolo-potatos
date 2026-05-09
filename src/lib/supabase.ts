// src/lib/supabase.ts
// Supabase client instances for client-side and server-side usage

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Client-side Supabase instance (uses anon key, respects RLS)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server-side Supabase instance (uses service role key, bypasses RLS)
// ONLY use this in Server Actions or API routes — never expose to the browser
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// TypeScript type for the orders table
export type Order = {
  id: string;
  name: string;
  phone: string;
  command: string;
  created_at: string;
};
