-- Проверяем текущую структуру таблицы news
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'news' 
ORDER BY ordinal_position;

-- Добавляем недостающие колонки в таблицу news
ALTER TABLE news 
ADD COLUMN IF NOT EXISTS content_image TEXT,
ADD COLUMN IF NOT EXISTS hero_image TEXT,
ADD COLUMN IF NOT EXISTS content_sections JSONB DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS images TEXT[] DEFAULT '{}';

-- Обновляем существующие записи, если нужно
UPDATE news 
SET 
  content_sections = COALESCE(content_sections, '[]'::jsonb),
  images = COALESCE(images, '{}');

-- Проверяем обновленную структуру
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'news' 
ORDER BY ordinal_position;
