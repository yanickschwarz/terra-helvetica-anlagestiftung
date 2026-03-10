import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder-anon-key'
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? supabaseAnonKey

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

export type Database = {
  public: {
    Tables: {
      documents: { Row: { id: string; title: string; category: string; file_url: string; language: string; year: number | null; sort_order: number; created_at: string; updated_at: string; subcategory: string | null }; Insert: any; Update: any }
      team_members: { Row: { id: string; name: string; role: string; type: string; bio: string | null; email: string | null; phone: string | null; image_url: string | null; sort_order: number; created_at: string }; Insert: any; Update: any }
      portfolio_properties: { Row: { id: string; name: string; location: string | null; canton: string; apartments: number | null; commercial_units: number | null; construction_year: string | null; status: string; image_url: string | null; description: string | null; sort_order: number; created_at: string }; Insert: any; Update: any }
      news_articles: { Row: { id: string; title: string; slug: string; excerpt: string | null; content: string | null; image_url: string | null; published_at: string; category: string; created_at: string; updated_at: string }; Insert: any; Update: any }
      memberships: { Row: { id: string; name: string; logo_url: string | null; website_url: string | null; sort_order: number }; Insert: any; Update: any }
      site_settings: { Row: { id: string; key: string; value: string; updated_at: string }; Insert: any; Update: any }
      admin_users: { Row: { id: string; email: string; name: string; created_at: string }; Insert: any; Update: any }
    }
  }
}
