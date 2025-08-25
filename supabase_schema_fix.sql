-- Исправление схемы базы данных для соответствия структуре данных

-- Обновляем структуру таблицы homepage для соответствия интерфейсу
ALTER TABLE homepage 
DROP COLUMN IF EXISTS cta_shop,
DROP COLUMN IF EXISTS certificates;

-- Добавляем правильные колонки
ALTER TABLE homepage 
ADD COLUMN IF NOT EXISTS "ctaShop" JSONB NOT NULL DEFAULT '{}',
ADD COLUMN IF NOT EXISTS "certificates" JSONB NOT NULL DEFAULT '[]';

-- Обновляем существующие данные
UPDATE homepage SET 
"ctaShop" = COALESCE(cta_shop, '{"title": "Нужно оборудование для АСКУЭ и SCADA систем?", "subtitle": "Вы сможете приобрести его в нашем магазине по цене ниже рыночной!", "buttonText": "Подобрать оборудование", "backgroundImage": ""}'::jsonb),
"certificates" = COALESCE(certificates, '[]'::jsonb)
WHERE cta_shop IS NOT NULL OR certificates IS NOT NULL;

-- Если старые колонки существуют, удаляем их
DO $$ 
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'homepage' AND column_name = 'cta_shop') THEN
        ALTER TABLE homepage DROP COLUMN cta_shop;
    END IF;
END $$;
