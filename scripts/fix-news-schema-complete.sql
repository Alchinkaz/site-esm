-- Добавляем недостающие колонки в таблицу news
ALTER TABLE news 
ADD COLUMN IF NOT EXISTS content TEXT,
ADD COLUMN IF NOT EXISTS content_markdown TEXT,
ADD COLUMN IF NOT EXISTS hero_image TEXT,
ADD COLUMN IF NOT EXISTS content_image TEXT,
ADD COLUMN IF NOT EXISTS content_sections JSONB DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS images TEXT[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS show_on_homepage BOOLEAN DEFAULT false;

-- Обновляем существующие записи, устанавливая значения по умолчанию для новых колонок
UPDATE news 
SET 
  content = COALESCE(content, ''),
  content_markdown = COALESCE(content_markdown, ''),
  hero_image = COALESCE(hero_image, ''),
  content_image = COALESCE(content_image, ''),
  content_sections = COALESCE(content_sections, '[]'::jsonb),
  images = COALESCE(images, '{}'),
  show_on_homepage = COALESCE(show_on_homepage, false)
WHERE 
  content IS NULL 
  OR content_markdown IS NULL 
  OR hero_image IS NULL 
  OR content_image IS NULL 
  OR content_sections IS NULL 
  OR images IS NULL 
  OR show_on_homepage IS NULL;

-- Проверяем структуру таблицы
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'news' 
ORDER BY ordinal_position;
