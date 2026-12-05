-- Seed initial categories, author, and site settings

INSERT INTO public.blog_categories (name, name_hi, slug, description, description_hi)
VALUES
  ('Science Blog', 'विज्ञान ब्लॉग', 'science-blog', 'Articles on clean energy, climate change, and science.', 'स्वच्छ ऊर्जा, जलवायु परिवर्तन और विज्ञान पर लेख।'),
  ('Literature Blog', 'साहित्य ब्लॉग', 'literature-blog', 'Essays, memoirs, and reflections on Hindi literature and poetry.', 'साहित्य, कविता और संस्मरणों पर लेख।')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.blog_authors (name, name_hi, slug, designation, designation_hi, language)
VALUES
  ('Saumitra Saxena', 'सौमित्र सक्सेना', 'saumitra-saxena', 'Poet, Writer & Research Scientist', 'कवि, कथाकार एवं वरिष्ठ वैज्ञानिक', 'en')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.site_settings (site_name, site_name_hi, comments_enabled, newsletter_enabled, default_language)
SELECT 'Saumitra Saxena', 'सौमित्र सक्सेना', FALSE, TRUE, 'en'
WHERE NOT EXISTS (SELECT 1 FROM public.site_settings);
