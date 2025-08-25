-- Проверяем текущую структуру таблицы projects
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'projects' 
ORDER BY ordinal_position;

-- Добавляем недостающие колонки в таблицу projects
ALTER TABLE projects 
ADD COLUMN IF NOT EXISTS content TEXT,
ADD COLUMN IF NOT EXISTS content_markdown TEXT,
ADD COLUMN IF NOT EXISTS hero_image TEXT,
ADD COLUMN IF NOT EXISTS content_image TEXT,
ADD COLUMN IF NOT EXISTS task TEXT,
ADD COLUMN IF NOT EXISTS solution TEXT,
ADD COLUMN IF NOT EXISTS result TEXT,
ADD COLUMN IF NOT EXISTS characteristics JSONB DEFAULT '[]'::jsonb;

-- Обновляем существующие записи, если нужно
UPDATE projects 
SET 
  content = COALESCE(content, ''),
  content_markdown = COALESCE(content_markdown, ''),
  hero_image = COALESCE(hero_image, ''),
  content_image = COALESCE(content_image, ''),
  task = COALESCE(task, ''),
  solution = COALESCE(solution, ''),
  result = COALESCE(result, ''),
  characteristics = COALESCE(characteristics, '[]'::jsonb);

-- Проверяем обновленную структуру
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'projects' 
ORDER BY ordinal_position;
