-- Mitra Saumitra Website — Complete Supabase PostgreSQL Schema & RLS Policies
-- Run in Supabase SQL Editor or via `supabase db push`

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. AUTHENTICATION & ROLES
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.user_roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('admin', 'editor')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, role)
);

-- Helper function to check admin role in RLS
CREATE OR REPLACE FUNCTION public.is_admin(uid UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = uid AND role IN ('admin', 'editor')
  );
$$;

-- 2. BLOG CMS
CREATE TABLE IF NOT EXISTS public.blog_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  name_hi TEXT,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  description_hi TEXT,
  image_url TEXT,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.blog_tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  name_hi TEXT,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.blog_authors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  name_hi TEXT,
  slug TEXT UNIQUE NOT NULL,
  designation TEXT,
  designation_hi TEXT,
  bio TEXT,
  bio_hi TEXT,
  avatar_url TEXT,
  social_links JSONB DEFAULT '{}'::jsonb,
  language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.blogs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content JSONB NOT NULL DEFAULT '{"type":"doc","content":[]}'::jsonb,
  featured_image TEXT,
  image_alt TEXT,
  category_id UUID REFERENCES public.blog_categories(id) ON DELETE SET NULL,
  author_id UUID REFERENCES public.blog_authors(id) ON DELETE SET NULL,
  language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'scheduled', 'archived')),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  reading_time_minutes INTEGER DEFAULT 3,
  published_at TIMESTAMPTZ,
  scheduled_at TIMESTAMPTZ,
  meta_title TEXT,
  meta_description TEXT,
  canonical_url TEXT,
  og_image TEXT,
  focus_keyword TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.blog_tag_relations (
  blog_id UUID NOT NULL REFERENCES public.blogs(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES public.blog_tags(id) ON DELETE CASCADE,
  PRIMARY KEY (blog_id, tag_id)
);

CREATE TABLE IF NOT EXISTS public.blog_revisions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  blog_id UUID NOT NULL REFERENCES public.blogs(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content JSONB NOT NULL,
  saved_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. LITERARY CONTENT
CREATE TABLE IF NOT EXISTS public.books (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  title_hi TEXT,
  slug TEXT UNIQUE NOT NULL,
  subtitle TEXT,
  subtitle_hi TEXT,
  description TEXT,
  description_hi TEXT,
  category TEXT,
  category_hi TEXT,
  cover_image TEXT,
  gallery_images JSONB DEFAULT '[]'::jsonb,
  publisher TEXT,
  publisher_hi TEXT,
  publication_year TEXT,
  published_at TIMESTAMPTZ,
  isbn TEXT,
  pages INTEGER,
  price_inr INTEGER,
  language TEXT NOT NULL DEFAULT 'Hindi',
  purchase_links JSONB DEFAULT '[]'::jsonb,
  detail_route TEXT,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.poem_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  name_hi TEXT,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.poems (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  title_hi TEXT,
  slug TEXT UNIQUE NOT NULL,
  content TEXT NOT NULL,
  content_hi TEXT,
  collection_name TEXT,
  collection_name_hi TEXT,
  category_id UUID REFERENCES public.poem_categories(id) ON DELETE SET NULL,
  featured_image TEXT,
  language TEXT NOT NULL DEFAULT 'hi' CHECK (language IN ('en', 'hi')),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMPTZ DEFAULT NOW(),
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.stories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  title_hi TEXT,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  excerpt_hi TEXT,
  content TEXT NOT NULL,
  content_hi TEXT,
  cover_image TEXT,
  collection_name TEXT,
  language TEXT NOT NULL DEFAULT 'hi' CHECK (language IN ('en', 'hi')),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. AUDIO & VIDEO
CREATE TABLE IF NOT EXISTS public.audiobooks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  title_hi TEXT,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  description_hi TEXT,
  cover_image TEXT,
  narrator TEXT,
  narrator_hi TEXT,
  translator TEXT,
  duration_label TEXT,
  release_year TEXT,
  language TEXT NOT NULL DEFAULT 'Hindi',
  audio_url TEXT,
  tracks JSONB DEFAULT '[]'::jsonb,
  external_links JSONB DEFAULT '[]'::jsonb,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.videos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  title_hi TEXT,
  description TEXT,
  description_hi TEXT,
  thumbnail_url TEXT,
  youtube_url TEXT NOT NULL,
  embed_url TEXT,
  platform TEXT NOT NULL DEFAULT 'YouTube',
  category TEXT,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. TRAVELS
CREATE TABLE IF NOT EXISTS public.travels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  title_hi TEXT,
  slug TEXT UNIQUE NOT NULL,
  location TEXT,
  location_hi TEXT,
  excerpt TEXT,
  excerpt_hi TEXT,
  content JSONB NOT NULL DEFAULT '{"type":"doc","content":[]}'::jsonb,
  featured_image TEXT,
  gallery JSONB DEFAULT '[]'::jsonb,
  language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi')),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMPTZ DEFAULT NOW(),
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.travel_gallery (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  travel_id UUID NOT NULL REFERENCES public.travels(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  caption_hi TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. MEDIA LIBRARY
CREATE TABLE IF NOT EXISTS public.media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  filename TEXT NOT NULL,
  url TEXT NOT NULL,
  media_type TEXT NOT NULL CHECK (media_type IN ('image', 'audio', 'document', 'video')),
  mime_type TEXT,
  size_bytes BIGINT,
  alt_text TEXT,
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. ENGAGEMENT
CREATE TABLE IF NOT EXISTS public.visitors_book (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT,
  location TEXT,
  message TEXT NOT NULL,
  approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  blog_id UUID NOT NULL REFERENCES public.blogs(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  author_email TEXT,
  content TEXT NOT NULL,
  approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed')),
  language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi')),
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. SETTINGS & SEO
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  site_name TEXT NOT NULL DEFAULT 'Saumitra Saxena',
  site_name_hi TEXT NOT NULL DEFAULT 'सौमित्र सक्सेना',
  site_description TEXT NOT NULL DEFAULT 'Hindi poet, storyteller, novelist, and research scientist.',
  site_description_hi TEXT NOT NULL DEFAULT 'हिन्दी कवि, कथाकार, उपन्यासकार और वैज्ञानिक।',
  logo_url TEXT,
  comments_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  newsletter_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  default_language TEXT NOT NULL DEFAULT 'en',
  social_links JSONB DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.seo_metadata (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  route TEXT UNIQUE NOT NULL,
  meta_title TEXT,
  meta_description TEXT,
  canonical_url TEXT,
  og_title TEXT,
  og_description TEXT,
  og_image TEXT,
  robots TEXT DEFAULT 'index, follow',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_blogs_slug ON public.blogs(slug);
CREATE INDEX IF NOT EXISTS idx_blogs_status_published ON public.blogs(status, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_books_slug ON public.books(slug);
CREATE INDEX IF NOT EXISTS idx_poems_slug ON public.poems(slug);
CREATE INDEX IF NOT EXISTS idx_travels_slug ON public.travels(slug);

-- ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_authors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_tag_relations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_revisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.poem_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.poems ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audiobooks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.travels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.travel_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.visitors_book ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_metadata ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (Published content only)
CREATE POLICY "Public read published blogs" ON public.blogs FOR SELECT USING (status = 'published' OR public.is_admin(auth.uid()));
CREATE POLICY "Public read blog categories" ON public.blog_categories FOR SELECT USING (true);
CREATE POLICY "Public read blog tags" ON public.blog_tags FOR SELECT USING (true);
CREATE POLICY "Public read blog authors" ON public.blog_authors FOR SELECT USING (true);
CREATE POLICY "Public read published books" ON public.books FOR SELECT USING (status = 'published' OR public.is_admin(auth.uid()));
CREATE POLICY "Public read poem categories" ON public.poem_categories FOR SELECT USING (true);
CREATE POLICY "Public read published poems" ON public.poems FOR SELECT USING (status = 'published' OR public.is_admin(auth.uid()));
CREATE POLICY "Public read published stories" ON public.stories FOR SELECT USING (status = 'published' OR public.is_admin(auth.uid()));
CREATE POLICY "Public read published audiobooks" ON public.audiobooks FOR SELECT USING (status = 'published' OR public.is_admin(auth.uid()));
CREATE POLICY "Public read published videos" ON public.videos FOR SELECT USING (status = 'published' OR public.is_admin(auth.uid()));
CREATE POLICY "Public read published travels" ON public.travels FOR SELECT USING (status = 'published' OR public.is_admin(auth.uid()));
CREATE POLICY "Public read travel gallery" ON public.travel_gallery FOR SELECT USING (true);
CREATE POLICY "Public read approved visitors book" ON public.visitors_book FOR SELECT USING (approved = true OR public.is_admin(auth.uid()));
CREATE POLICY "Public read approved comments" ON public.comments FOR SELECT USING (approved = true OR public.is_admin(auth.uid()));
CREATE POLICY "Public read site settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Public read seo metadata" ON public.seo_metadata FOR SELECT USING (true);

-- Public Insert Policies (Engagement forms)
CREATE POLICY "Public insert contact submissions" ON public.contact_submissions FOR INSERT WITH CHECK (true);
CREATE POLICY "Public insert newsletter" ON public.newsletter_subscribers FOR INSERT WITH CHECK (true);
CREATE POLICY "Public insert visitors book" ON public.visitors_book FOR INSERT WITH CHECK (approved = false);
CREATE POLICY "Public insert comments" ON public.comments FOR INSERT WITH CHECK (approved = false);

-- Admin Full Access Policies
CREATE POLICY "Admin full access blogs" ON public.blogs FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access blog_categories" ON public.blog_categories FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access blog_tags" ON public.blog_tags FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access blog_authors" ON public.blog_authors FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access blog_tag_relations" ON public.blog_tag_relations FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access blog_revisions" ON public.blog_revisions FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access books" ON public.books FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access poem_categories" ON public.poem_categories FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access poems" ON public.poems FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access stories" ON public.stories FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access audiobooks" ON public.audiobooks FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access videos" ON public.videos FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access travels" ON public.travels FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access travel_gallery" ON public.travel_gallery FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access media" ON public.media FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access visitors_book" ON public.visitors_book FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access comments" ON public.comments FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access newsletter" ON public.newsletter_subscribers FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access contact" ON public.contact_submissions FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access settings" ON public.site_settings FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin full access seo" ON public.seo_metadata FOR ALL USING (public.is_admin(auth.uid()));
CREATE POLICY "Admin read profiles" ON public.profiles FOR SELECT USING (auth.uid() = id OR public.is_admin(auth.uid()));
CREATE POLICY "Admin read roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id OR public.is_admin(auth.uid()));
