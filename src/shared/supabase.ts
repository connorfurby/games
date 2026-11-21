import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { isLocalPlayHost } from './localPlay'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabaseConfigured = !!(url && key)

/**
 * Real accounts + cloud. False on localhost even when `.env.local` has Supabase keys,
 * so `npm run dev` never forces Google sign-in or writes cloud saves.
 */
export function accountsEnabled(): boolean {
  return supabaseConfigured && !isLocalPlayHost()
}

// Untyped client: table Row/Insert shapes live in database.types.ts and are asserted at call sites.
// Generated Database generics from supabase-js are brittle across CLI versions for this app.
let client: SupabaseClient | null = null

/** Lazy singleton. Null when accounts are off (missing env or localhost). */
export function getSupabase(): SupabaseClient | null {
  if (!accountsEnabled()) return null
  if (!client) {
    client = createClient(url!, key!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce',
      },
    })
  }
  return client
}
