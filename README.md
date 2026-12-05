# Mitra Saumitra — Author & Literary Publishing Website

Official bilingual (English & Hindi) Next.js + TypeScript + Supabase website for **Saumitra Saxena (सौमित्र)** — poet, storyteller, novelist, and research scientist.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`) + scoped editorial page stylesheets
- **Forms & Validation:** React Hook Form, Zod
- **Rich Text CMS:** Tiptap (`@tiptap/react`)
- **Backend:** Supabase (PostgreSQL, Authentication, Storage, Row Level Security)
- **SEO:** Next.js Metadata API, `sitemap.ts`, `robots.ts`, `hreflang`, Open Graph, JSON-LD

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Copy `.env.example` to `.env.local` and fill in your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
   NEXT_PUBLIC_SITE_URL=https://mitrasaumitra.com
   ```

3. **Set Up Supabase Database:**
   - Run `supabase/migrations/001_initial_schema.sql` in the Supabase SQL Editor.
   - Run `supabase/seed.sql` to create initial blog categories (`Science Blog`, `Literature Blog`), default author, and site settings.
   - Create an admin user in Supabase Authentication and insert their `user_id` into `public.user_roles` with `role = 'admin'`.

4. **Run Development Server:**
   ```bash
   npm run dev
   ```

5. **Typecheck, Lint & Production Build:**
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   npm start
   ```

## Routes Overview

- **Public (English):** `/`, `/about-us`, `/books`, `/books/[slug]`, `/amar-chitra`, `/sabse-pahle-sandesh`, `/ek-swapnadrashta-ka-romanticism`, `/mitra`, `/i-like-to-wash-my-face-with-seawater`, `/kahin-door-jakar`, `/poetry`, `/poetry/[slug]`, `/audiobooks`, `/videos`, `/travels`, `/travels/[slug]`, `/blogs`, `/blogs/[slug]`, `/science-blog`, `/literature-blog`, `/contact`, `/privacy-policy`
- **Public (Hindi):** `/hi/...` mirrors all public routes with localized UI, Devanagari typography, and `hreflang` metadata.
- **Admin CMS:** `/admin-login`, `/admin`, `/admin/blogs`, `/admin/categories`, `/admin/tags`, `/admin/authors`, `/admin/books`, `/admin/poetry`, `/admin/stories`, `/admin/audiobooks`, `/admin/videos`, `/admin/travels`, `/admin/media`, `/admin/visitors-book`, `/admin/comments`, `/admin/subscribers`, `/admin/seo`, `/admin/settings`

## Project Structure

- `src/app/(website)/` — Public bilingual App Router pages (`/` and `/hi/...`)
- `src/app/admin/` & `src/app/(admin-auth)/` — Admin CMS routes
- `src/components/website/` — Shared `Header`, `Footer`, `SocialIcons`, and page views (`pages/`)
- `public/assets/` — Static media, audio samples, and interactive page scripts (`home`, `amarchitra`, `sandesh`, `audiobooks`, `journeys`, `swapnadrashta`, `books`)
- `supabase/` — Database schema migrations and seed data
