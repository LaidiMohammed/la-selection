import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

/**
 * Server-only Supabase client (service role).
 * Used by the admin API routes for INSERT/UPDATE/DELETE — it bypasses RLS,
 * which is exactly why it must NEVER be exposed to the browser. The anon
 * client (lib/supabase/client.ts) serves public reads.
 */
export const serviceClient =
  supabaseUrl && serviceRoleKey
    ? createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } })
    : null;

export const isServiceConfigured = Boolean(serviceClient);