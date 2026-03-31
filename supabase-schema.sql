-- Terra Helvetica Anlagestiftung - Supabase Schema
-- Run this in your Supabase SQL editor

-- Documents table
CREATE TABLE IF NOT EXISTS documents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  subcategory TEXT,
  file_url TEXT NOT NULL,
  language TEXT DEFAULT 'DE',
  year INTEGER,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Team members table
CREATE TABLE IF NOT EXISTS team_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  type TEXT CHECK (type IN ('team', 'stiftungsrat', 'partner')) DEFAULT 'team',
  bio TEXT,
  email TEXT,
  phone TEXT,
  image_url TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Portfolio properties table
CREATE TABLE IF NOT EXISTS portfolio_properties (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT,
  canton TEXT NOT NULL,
  apartments INTEGER,
  commercial_units INTEGER,
  construction_year TEXT,
  status TEXT DEFAULT 'active',
  image_url TEXT,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- News articles table
CREATE TABLE IF NOT EXISTS news_articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  image_url TEXT,
  published_at TIMESTAMPTZ DEFAULT NOW(),
  category TEXT DEFAULT 'News',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Memberships table
CREATE TABLE IF NOT EXISTS memberships (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  logo_url TEXT,
  website_url TEXT,
  sort_order INTEGER DEFAULT 0
);

-- Site settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Admin users table (mirrors Supabase Auth)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public read documents" ON documents FOR SELECT USING (true);
CREATE POLICY "Public read team" ON team_members FOR SELECT USING (true);
CREATE POLICY "Public read portfolio" ON portfolio_properties FOR SELECT USING (true);
CREATE POLICY "Public read news" ON news_articles FOR SELECT USING (true);
CREATE POLICY "Public read memberships" ON memberships FOR SELECT USING (true);
CREATE POLICY "Public read settings" ON site_settings FOR SELECT USING (true);

-- Authenticated write policies (admin only)
CREATE POLICY "Auth write documents" ON documents FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write team" ON team_members FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write portfolio" ON portfolio_properties FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write news" ON news_articles FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write memberships" ON memberships FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write settings" ON site_settings FOR ALL USING (auth.role() = 'authenticated');

-- Storage buckets (run separately in Supabase Dashboard > Storage)
-- Create buckets: 'documents' (public) and 'images' (public)

-- Seed initial membership data
INSERT INTO memberships (name, logo_url, website_url, sort_order) VALUES
  ('Swiss Sustainable Real Estate Index', '/images/logo-ssrei.png', 'https://www.ssrei.ch', 1),
  ('Schweizerischer Pensionskassenverband', '/images/logo-asip.png', 'https://www.asip.ch', 2),
  ('Swiss Sustainable Finance', '/images/logo-ssf.png', 'https://www.sustainablefinance.ch', 3),
  ('KGAST', '/images/logo-kgast.png', 'https://www.kgast.ch', 4)
ON CONFLICT DO NOTHING;

-- Newsletter subscribers table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  anrede TEXT NOT NULL CHECK (anrede IN ('Herr', 'Frau', 'Divers')),
  vorname TEXT NOT NULL,
  nachname TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  subscribed_at TIMESTAMPTZ DEFAULT NOW(),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed'))
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insert" ON newsletter_subscribers FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow authenticated read" ON newsletter_subscribers FOR SELECT TO authenticated USING (true);
