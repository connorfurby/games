import { accountsEnabled } from '@/shared/supabase'
import { demoBackend } from './demoBackend'
import type { SocialBackend } from './model'
import { supabaseBackend } from './supabaseBackend'

/**
 * Where social data lives: the account server when accounts are on, otherwise the
 * in-memory demo town (localhost, missing env, previews, tests).
 */
export function social(): SocialBackend {
  return accountsEnabled() ? supabaseBackend : demoBackend
}
