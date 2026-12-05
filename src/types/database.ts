export type Language = "en" | "hi";

export type PublishStatus = "draft" | "published" | "scheduled" | "archived";

export interface BlogCategory {
  id: string;
  name: string;
  name_hi?: string | null;
  slug: string;
  description?: string | null;
  description_hi?: string | null;
  image_url?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  created_at: string;
  updated_at: string;
}

export interface BlogTag {
  id: string;
  name: string;
  name_hi?: string | null;
  slug: string;
  created_at: string;
}

export interface BlogAuthor {
  id: string;
  name: string;
  name_hi?: string | null;
  slug: string;
  designation?: string | null;
  designation_hi?: string | null;
  bio?: string | null;
  bio_hi?: string | null;
  avatar_url?: string | null;
  social_links?: Record<string, string> | null;
  language: Language;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  content: Record<string, unknown> | string; // Tiptap JSON or HTML fallback
  featured_image?: string | null;
  image_alt?: string | null;
  category_id?: string | null;
  category?: BlogCategory | null;
  author_id?: string | null;
  author?: BlogAuthor | null;
  tags?: BlogTag[];
  language: Language;
  status: PublishStatus;
  featured: boolean;
  reading_time_minutes?: number | null;
  published_at?: string | null;
  scheduled_at?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  canonical_url?: string | null;
  og_image?: string | null;
  focus_keyword?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Book {
  id: string;
  title: string;
  title_hi?: string | null;
  slug: string;
  subtitle?: string | null;
  subtitle_hi?: string | null;
  description?: string | null;
  description_hi?: string | null;
  category?: string | null;
  category_hi?: string | null;
  cover_image?: string | null;
  gallery_images?: string[] | null;
  publisher?: string | null;
  publisher_hi?: string | null;
  publication_year?: string | null;
  published_at?: string | null;
  isbn?: string | null;
  pages?: number | null;
  price_inr?: number | null;
  language: string;
  purchase_links?: Array<{ label: string; label_hi?: string; url: string }> | null;
  detail_route?: string | null;
  featured: boolean;
  status: PublishStatus;
  sort_order: number;
  meta_title?: string | null;
  meta_description?: string | null;
  created_at: string;
  updated_at: string;
}

export interface PoemCategory {
  id: string;
  name: string;
  name_hi?: string | null;
  slug: string;
  created_at: string;
}

export interface Poem {
  id: string;
  title: string;
  title_hi?: string | null;
  slug: string;
  content: string;
  content_hi?: string | null;
  collection_name?: string | null;
  collection_name_hi?: string | null;
  category_id?: string | null;
  category?: PoemCategory | null;
  featured_image?: string | null;
  language: Language;
  featured: boolean;
  status: PublishStatus;
  published_at?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Story {
  id: string;
  title: string;
  title_hi?: string | null;
  slug: string;
  excerpt?: string | null;
  excerpt_hi?: string | null;
  content: string;
  content_hi?: string | null;
  cover_image?: string | null;
  collection_name?: string | null;
  language: Language;
  featured: boolean;
  status: PublishStatus;
  published_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface AudiobookTrack {
  id: string;
  title: string;
  title_hi?: string | null;
  poem_number?: number | null;
  audio_url: string;
  duration_seconds: number;
  duration_label: string;
  notes?: string | null;
  notes_hi?: string | null;
  content_warning?: string | null;
  content_warning_hi?: string | null;
}

export interface Audiobook {
  id: string;
  title: string;
  title_hi?: string | null;
  slug: string;
  description?: string | null;
  description_hi?: string | null;
  cover_image?: string | null;
  narrator?: string | null;
  narrator_hi?: string | null;
  translator?: string | null;
  duration_label?: string | null;
  release_year?: string | null;
  language: string;
  audio_url?: string | null;
  tracks?: AudiobookTrack[] | null;
  external_links?: Array<{ platform: string; url: string }> | null;
  featured: boolean;
  status: PublishStatus;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface VideoItem {
  id: string;
  title: string;
  title_hi?: string | null;
  description?: string | null;
  description_hi?: string | null;
  thumbnail_url?: string | null;
  youtube_url: string;
  embed_url?: string | null;
  platform: string;
  category?: string | null;
  featured: boolean;
  status: PublishStatus;
  published_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface TravelStory {
  id: string;
  title: string;
  title_hi?: string | null;
  slug: string;
  location?: string | null;
  location_hi?: string | null;
  excerpt?: string | null;
  excerpt_hi?: string | null;
  content: Record<string, unknown> | string;
  featured_image?: string | null;
  gallery?: Array<{ url: string; caption?: string; caption_hi?: string }> | null;
  language: Language;
  featured: boolean;
  status: PublishStatus;
  published_at?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  created_at: string;
  updated_at: string;
}

export interface MediaAsset {
  id: string;
  filename: string;
  url: string;
  media_type: "image" | "audio" | "document" | "video";
  mime_type?: string | null;
  size_bytes?: number | null;
  alt_text?: string | null;
  created_at: string;
}

export interface VisitorBookEntry {
  id: string;
  name: string;
  email?: string | null;
  location?: string | null;
  message: string;
  approved: boolean;
  created_at: string;
}

export interface CommentEntry {
  id: string;
  blog_id: string;
  author_name: string;
  author_email?: string | null;
  content: string;
  approved: boolean;
  created_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  name?: string | null;
  status: "active" | "unsubscribed";
  language: Language;
  subscribed_at: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  created_at: string;
}

export interface SiteSettings {
  id: string;
  site_name: string;
  site_name_hi: string;
  site_description: string;
  site_description_hi: string;
  logo_url?: string | null;
  comments_enabled: boolean;
  newsletter_enabled: boolean;
  default_language: Language;
  social_links: Record<string, string>;
  updated_at: string;
}
