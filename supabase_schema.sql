-- Создание таблиц для миграции с Local Storage на Supabase

-- 1. Таблица пользователей (Users)
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'superadmin')),
  permissions JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE
);

-- 2. Таблица категорий (Categories)
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Таблица брендов (Brands)
CREATE TABLE brands (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Таблица товаров (Products)
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  description TEXT,
  image VARCHAR(1000),
  additional_images TEXT[],
  features TEXT[],
  category UUID REFERENCES categories(id),
  brand UUID REFERENCES brands(id),
  full_description TEXT,
  technical_specs JSONB,
  applications TEXT[],
  advantages TEXT[],
  show_advantages BOOLEAN DEFAULT false,
  show_applications BOOLEAN DEFAULT false,
  show_download_button BOOLEAN DEFAULT false,
  document_url VARCHAR(1000),
  show_on_homepage BOOLEAN DEFAULT false,
  show_features BOOLEAN DEFAULT false,
  hero_background_image VARCHAR(1000),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Таблица заказов (Orders)
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id),
  product_name VARCHAR(500) NOT NULL,
  product_description TEXT,
  product_image VARCHAR(1000),
  product_category VARCHAR(255),
  product_brand VARCHAR(255),
  product_type VARCHAR(50) CHECK (product_type IN ('production', 'service')),
  quantity INTEGER NOT NULL DEFAULT 1,
  contact VARCHAR(255) NOT NULL,
  city VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'processing', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Таблица услуг (Services)
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  value VARCHAR(255) NOT NULL,
  label VARCHAR(500) NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Таблица данных главной страницы (Homepage)
CREATE TABLE homepage (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  hero JSONB NOT NULL,
  about JSONB NOT NULL,
  advantages JSONB NOT NULL,
  clients JSONB NOT NULL,
  cta_shop JSONB NOT NULL,
  certificates JSONB NOT NULL,
  contacts JSONB NOT NULL,
  cta JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Таблица контактов (Contacts)
CREATE TABLE contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  hero JSONB,
  phone VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  whatsapp_url VARCHAR(1000),
  map_iframe TEXT,
  working_hours JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. Таблица о компании (About)
CREATE TABLE about (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  hero JSONB NOT NULL,
  company_info JSONB NOT NULL,
  statistics JSONB NOT NULL,
  industry_solutions JSONB NOT NULL,
  professional_team JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. Таблица данных услуг (Services Data)
CREATE TABLE services_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  hero JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 11. Таблица данных магазина (Shop)
CREATE TABLE shop (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  hero JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 12. Таблица новостей (News)
CREATE TABLE news (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  description TEXT,
  content_sections JSONB NOT NULL,
  date VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  category VARCHAR(255) NOT NULL,
  image VARCHAR(1000),
  hero_image VARCHAR(1000),
  content_image VARCHAR(1000),
  images TEXT[],
  published BOOLEAN DEFAULT false,
  show_on_homepage BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 13. Таблица блога (Blog)
CREATE TABLE blog (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  hero JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 14. Таблица проектов (Projects)
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  description TEXT,
  task TEXT NOT NULL,
  solution TEXT NOT NULL,
  result TEXT NOT NULL,
  characteristics JSONB,
  date VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  image VARCHAR(1000),
  hero_image VARCHAR(1000),
  content_image VARCHAR(1000),
  published BOOLEAN DEFAULT false,
  show_on_homepage BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 15. Таблица данных страницы проектов (Projects Page)
CREATE TABLE projects_page (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  hero JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Вставка данных по умолчанию

-- 1. Пользователи
INSERT INTO users (username, password, role, permissions) VALUES 
('admin', 'admin123', 'superadmin', 
'{"homepage": true, "products": true, "contacts": true, "about": true, "users": true, "orders": true, "services": true}');

-- 2. Категории
INSERT INTO categories (name) VALUES 
('Автоматизация'),
('КИП'),
('Электрооборудование');

-- 3. Бренды
INSERT INTO brands (name) VALUES 
('ABB'),
('Allen-Bradley'),
('Emerson'),
('Endress+Hauser'),
('Mitsubishi Electric'),
('Odot'),
('Omron'),
('Phoenix Contact'),
('Schneider Electric'),
('Sick'),
('Siemens'),
('TESLA');

-- 4. Товары (основные) - используем подзапросы для получения ID категорий и брендов
INSERT INTO products (title, description, image, category, brand, full_description, features, show_features, show_on_homepage) VALUES 
('SCADA система управления', 'Диспетчерское управление и сбор данных', '/placeholder.svg?height=300&width=400', 
(SELECT id FROM categories WHERE name = 'Автоматизация' LIMIT 1), 
(SELECT id FROM brands WHERE name = 'Schneider Electric' LIMIT 1), 
'Современная SCADA система для диспетчерского управления и сбора данных с промышленных объектов', 
ARRAY['Диспетчерское управление', 'Сбор данных', 'Визуализация процессов'], true, true),

('Контроллер АСУТП SIMATIC S7-1500', 'Программируемый логический контроллер для автоматизации', '/placeholder.svg?height=300&width=400', 
(SELECT id FROM categories WHERE name = 'Автоматизация' LIMIT 1), 
(SELECT id FROM brands WHERE name = 'Siemens' LIMIT 1), 
'Высокопроизводительный программируемый логический контроллер для сложных задач автоматизации', 
ARRAY['Высокая производительность', 'Модульная конструкция', 'Интегрированная безопасность'], true, false),

('Система противоаварийной защиты (ПАЗ)', 'ПАЗ для нефтегазовых объектов', '/placeholder.svg?height=300&width=400', 
(SELECT id FROM categories WHERE name = 'Автоматизация' LIMIT 1), 
(SELECT id FROM brands WHERE name = 'ABB' LIMIT 1), 
'Надежная система противоаварийной защиты для критически важных промышленных объектов', 
ARRAY['Высокая надежность', 'Быстрое реагирование', 'Диагностика состояния'], true, false);

-- 5. Услуги
INSERT INTO services (value, label, description) VALUES 
('analysis', 'Анализ и диагностика объекта автоматизации', 'Комплексный анализ требований и диагностика объекта для максимальной эффективности АСУ'),
('concept', 'Разработка концепции и подбор оборудования', 'Разработка оптимального варианта концепции АСУ и профессиональный подбор оборудования'),
('consulting', 'Консультации и проектирование АСУ ТП', 'Предоставление консультаций и разработка проектно-сметной документации'),
('software', 'Разработка программного обеспечения', 'Создание программ для стабилизации процессов и диагностики оборудования'),
('installation', 'Монтаж и пуско-наладочные работы', 'Выполнение монтажных работ, пуско-наладки и проведение испытаний АСУ'),
('training', 'Обучение персонала и сервисное обслуживание', 'Подготовка персонала и предоставление полного сервисного обслуживания');

-- 6. Главная страница
INSERT INTO homepage (hero, about, advantages, clients, cta_shop, certificates, contacts, cta) VALUES 
('{"title": "Профессиональные решения автоматизации производства", "subtitle": "ТОО «Right Select» — ваш надежный партнер в области внедрения АСКУЭ, SCADA и АСУТП систем для различных отраслей промышленности и энергетики", "badge": "Надежный партнер с 2010 года", "backgroundImage": ""}',
'{"title": "О компании", "text1": "ТОО «Right Select» предлагает решения в области распределения автоматизации производства в различных отраслях промышленности на основе оборудования и компонентов ведущих мировых производителей.", "text2": "Более 16 лет наша компания специализируется на внедрении и наладке систем АСКУЭ, SCADA и АСУТП, поставке контрольно-измерительных приборов, разработке автоматизированных систем управления технологическими процессами и систем противоаварийной защиты на нефтегазовых объектах.", "image": ""}',
'[{"id": "1", "title": "17+", "description": "лет успешной работы в области автоматизации производства", "icon": "Award", "color": "blue"}, {"id": "2", "title": "50+", "description": "реализованных проектов в различной отрасли и сложности", "icon": "Settings", "color": "green"}, {"id": "3", "title": "24/7", "description": "техническая поддержка и сервисное обслуживание", "icon": "Clock", "color": "orange"}]',
'[{"id": "1", "name": "КазМунайГаз", "logoUrl": ""}, {"id": "2", "name": "Тенгизшевройл", "logoUrl": ""}, {"id": "3", "name": "КазТрансОйл", "logoUrl": ""}, {"id": "4", "name": "АНПЗ", "logoUrl": ""}, {"id": "5", "name": "Павлодарский НХЗ", "logoUrl": ""}, {"id": "6", "name": "КазАзот", "logoUrl": ""}]',
'{"title": "Нужно оборудование для АСКУЭ и SCADA систем?", "subtitle": "Вы сможете приобрести его в нашем магазине по цене ниже рыночной!", "buttonText": "Подобрать оборудование", "backgroundImage": ""}',
'[]',
'{"phone1": "+7 (708) 170-87-02", "phone2": "+7 (708) 888-63-84", "phone3": "+7 (705) 876-00-02", "email": "info@right-select.kz", "address": "г. Алматы, ул. Толеби, зд. 302 Б, 3 этаж, 9 кабинет", "mapIframe": "<div style=\"position:relative;overflow:hidden;\"><a href=\"https://yandex.kz/maps/org/right_select/141406226452/?utm_medium=mapframe&utm_source=maps\" style=\"color:#eee;font-size:12px;position:absolute;top:0px;\">Right Select</a><a href=\"https://yandex.kz/maps/162/almaty/category/engineering/184107459/?utm_medium=mapframe&utm_source=maps\" style=\"color:#eee;font-size:12px;position:absolute;top:14px;\">Инжиниринг в Алматы</a><iframe src=\"https://yandex.kz/map-widget/v1/?from=mapframe&ll=76.847657%2C43.242739&mode=poi&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D141406226452&source=mapframe&utm_source=share&z=16\" width=\"560\" height=\"400\" frameborder=\"1\" allowfullscreen=\"true\" style=\"position:relative;\"></iframe></div>"}',
'{"title": "Нужна консультация по выбору услуг?", "subtitle": "Свяжитесь с нами для получения консультации и коммерческого предложения", "buttonText": "Получить консультацию", "backgroundImage": ""}');

-- 7. Контакты
INSERT INTO contacts (hero, phone, email, address, whatsapp_url, map_iframe, working_hours) VALUES 
('{"title": "Контакты", "subtitle": "Свяжитесь с нами любым удобным способом", "backgroundImage": ""}',
'+7 (708) 170-87-02',
'info@right-select.kz',
'г. Алматы, ул. Толеби, зд. 302 Б, 3 этаж, 9 кабинет',
'https://wa.me/77081708702',
'<div style="position:relative;overflow:hidden;"><a href="https://yandex.kz/maps/org/right_select/141406226452/?utm_medium=mapframe&utm_source=maps" style="color:#eee;font-size:12px;position:absolute;top:0px;">Right Select</a><a href="https://yandex.kz/maps/162/almaty/category/engineering/184107459/?utm_medium=mapframe&utm_source=maps" style="color:#eee;font-size:12px;position:absolute;top:14px;">Инжиниринг в Алматы</a><iframe src="https://yandex.kz/map-widget/v1/?from=mapframe&ll=76.847657%2C43.242739&mode=poi&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D141406226452&source=mapframe&utm_source=share&z=16" width="560" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe></div>',
'{"weekdays": "9:00 - 18:00", "saturday": "10:00 - 15:00", "sunday": "выходной"}');

-- 8. О компании
INSERT INTO about (hero, company_info, statistics, industry_solutions, professional_team) VALUES 
('{"title": "О компании", "subtitle": "Более 17 лет профессионального опыта в области промышленной автоматизации", "backgroundImage": ""}',
'{"title": "ТОО «Right Select»", "text1": "Компания ТОО «Right Select» предлагает решения в области распределения автоматизации производства в различных отраслях промышленности на основе оборудования и компонентов ведущих мировых производителей.", "text2": "Мы специализируемся на внедрении и наладке систем АСКУЭ, SCADA и АСУТП, поставке контрольно-измерительных приборов, разработке автоматизированных систем управления технологическими процессами и систем противоаварийной защиты на нефтегазовых объектах."}',
'{"stat1": {"value": "17+", "text": "лет успешной работы в области автоматизации производства"}, "stat2": {"value": "50+", "text": "реализованных проектов в различной отрасли и сложности"}, "stat3": {"value": "24/7", "text": "техническая поддержка и сервисное обслуживание"}}',
'{"title": "Отраслевые решения", "text1": "Мы предоставляем комплексные решения для различных отраслей промышленности: нефтегазовая отрасль, химическая промышленность, энергетика, металлургия, пищевая промышленность и многие другие.", "text2": "Каждый проект мы рассматриваем индивидуально, учитывая специфику производства и требования заказчика. Наши специалисты готовы предложить оптимальное решение для любой задачи автоматизации."}',
'{"title": "Профессиональная команда", "text1": "В нашей команде работают инженеры с высшим техническим образованием и многолетним опытом работы в области автоматизации. Мы постоянно повышаем квалификацию наших специалистов, следим за новейшими технологиями и тенденциями в отрасли.", "text2": "Наши сотрудники имеют сертификаты от ведущих производителей оборудования, что гарантирует высокое качество предоставляемых услуг и технической поддержки."}');

-- 9. Данные услуг
INSERT INTO services_data (hero) VALUES 
('{"title": "Заявка на услуги", "subtitle": "Оставьте заявку на интересующую вас услугу, и наш специалист свяжется с вами для обсуждения деталей проекта", "backgroundImage": ""}');

-- 10. Данные магазина
INSERT INTO shop (hero) VALUES 
('{"title": "Каталог оборудования", "subtitle": "Широкий ассортимент промышленного оборудования от ведущих производителей", "backgroundImage": ""}');

-- 11. Новости
INSERT INTO news (title, description, content_sections, date, author, category, image, hero_image, content_image, published, show_on_homepage) VALUES 
('Завершен крупный проект по модернизации электросетей',
'Успешно завершены работы по модернизации электрических сетей промышленного предприятия с установкой современного оборудования мощностью до 35 кВ.',
'[{"title": "Основные этапы проекта", "text": "Компания ТОО «Right Select» успешно завершила масштабный проект по модернизации электрических сетей крупного промышленного предприятия в г. Актау. Проект включал в себя установку современного оборудования мощностью до 35 кВ и полную реконструкцию существующей инфраструктуры. Проект был выполнен в срок, несмотря на сложные погодные условия и необходимость работы в условиях действующего производства."}]',
'15 декабря 2024',
'Right Select Team',
'Проекты',
'/placeholder.svg?height=200&width=400',
'/placeholder.svg?height=400&width=800',
'/placeholder.svg?height=450&width=800',
true, true),

('Новое партнерство с ведущими производителями оборудования',
'Компания Right Select заключила соглашения о партнерстве с крупнейшими мировыми производителями энергетического оборудования, что позволит предлагать клиентам еще более качественные решения.',
'[{"title": "Новые возможности для клиентов", "text": "ТОО «Right Select» объявляет о заключении стратегических партнерских соглашений с ведущими мировыми производителями энергетического оборудования. Новые партнерства позволят компании предлагать клиентам еще более качественные и инновационные решения. Благодаря новым партнерствам, Right Select получает доступ к передовым технологиям и может предложить клиентам комплексные решения под ключ."}]',
'10 декабря 2024',
'Right Select Team',
'Партнерство',
'/placeholder.svg?height=200&width=400',
'/placeholder.svg?height=400&width=800',
'/placeholder.svg?height=450&width=800',
true, true);

-- 12. Блог
INSERT INTO blog (hero) VALUES 
('{"title": "Новости и статьи", "subtitle": "Актуальная информация о деятельности компании и отрасли", "backgroundImage": ""}');

-- 13. Проекты
INSERT INTO projects (title, description, task, solution, result, characteristics, date, location, image, hero_image, content_image, published, show_on_homepage) VALUES 
('Модернизация системы автоматизации НПЗ',
'Комплексная модернизация системы автоматизации нефтеперерабатывающего завода с внедрением современных SCADA-систем и контроллеров.',
'Заказчику требовалось выполнить комплексную модернизацию системы автоматизации нефтеперерабатывающего завода мощностью 6 млн тонн в год. Существующая система управления была устаревшей и не обеспечивала необходимый уровень контроля технологических процессов. Необходимо было внедрить современные SCADA-системы, обновить контроллеры и создать единую систему мониторинга всех производственных участков.',
'Для решения поставленных задач была разработана комплексная программа модернизации:\n\n• Установка современных программируемых логических контроллеров Siemens S7-1500\n• Внедрение SCADA-системы WinCC для централизованного управления\n• Модернизация узлов учета нефтепродуктов с установкой высокоточных расходомеров Endress+Hauser\n• Автоматизация управления магистрально-насосными агрегатами\n• Создание единой сети передачи данных на базе промышленного Ethernet\n• Разработка и внедрение системы предиктивной диагностики оборудования\n• Обучение персонала работе с новой системой управления',
'Проект был успешно завершен в установленные сроки без остановки производства. Модернизированная система автоматизации обеспечила повышение эффективности переработки на 12%, снижение энергопотребления на 8% и значительное улучшение экологических показателей. Система предиктивной диагностики позволила сократить незапланированные простои на 35%. Заказчик отметил высокое качество выполненных работ и профессионализм команды специалистов.',
'[{"name": "Заказчик", "value": "ТОО «КазМунайГаз»"}, {"name": "Период выполнения", "value": "03.2024 – 11.2024"}, {"name": "Тип работ", "value": "Модернизация, автоматизация, ПНР"}, {"name": "Системы", "value": "SCADA, ПЛК, учет нефтепродуктов, МНА"}, {"name": "Статус", "value": "Сдано в эксплуатацию"}]',
'20 ноября 2024',
'г. Атырау',
'/placeholder.svg?height=200&width=400',
'/placeholder.svg?height=400&width=800',
'/placeholder.svg?height=450&width=800',
true, true);

-- 14. Данные страницы проектов
INSERT INTO projects_page (hero) VALUES 
('{"title": "Наши проекты", "subtitle": "Успешно реализованные проекты в области промышленной автоматизации", "backgroundImage": ""}');

-- Создание политик безопасности (RLS)

-- Включаем RLS для всех таблиц
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE homepage ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE about ENABLE ROW LEVEL SECURITY;
ALTER TABLE services_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE shop ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects_page ENABLE ROW LEVEL SECURITY;

-- Политики для публичного доступа (чтение)
CREATE POLICY "Public read access" ON users FOR SELECT USING (true);
CREATE POLICY "Public read access" ON categories FOR SELECT USING (true);
CREATE POLICY "Public read access" ON brands FOR SELECT USING (true);
CREATE POLICY "Public read access" ON products FOR SELECT USING (true);
CREATE POLICY "Public read access" ON orders FOR SELECT USING (true);
CREATE POLICY "Public read access" ON services FOR SELECT USING (true);
CREATE POLICY "Public read access" ON homepage FOR SELECT USING (true);
CREATE POLICY "Public read access" ON contacts FOR SELECT USING (true);
CREATE POLICY "Public read access" ON about FOR SELECT USING (true);
CREATE POLICY "Public read access" ON services_data FOR SELECT USING (true);
CREATE POLICY "Public read access" ON shop FOR SELECT USING (true);
CREATE POLICY "Public read access" ON news FOR SELECT USING (true);
CREATE POLICY "Public read access" ON blog FOR SELECT USING (true);
CREATE POLICY "Public read access" ON projects FOR SELECT USING (true);
CREATE POLICY "Public read access" ON projects_page FOR SELECT USING (true);

-- Политики для полного доступа (для админ панели)
CREATE POLICY "Full access for admin" ON users FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON categories FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON brands FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON products FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON orders FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON services FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON homepage FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON contacts FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON about FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON services_data FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON shop FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON news FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON blog FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON projects FOR ALL USING (true);
CREATE POLICY "Full access for admin" ON projects_page FOR ALL USING (true);

-- Создание индексов для оптимизации
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_brand ON products(brand);
CREATE INDEX idx_products_show_on_homepage ON products(show_on_homepage);
CREATE INDEX idx_news_published ON news(published);
CREATE INDEX idx_news_show_on_homepage ON news(show_on_homepage);
CREATE INDEX idx_projects_published ON projects(published);
CREATE INDEX idx_projects_show_on_homepage ON projects(show_on_homepage);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);
