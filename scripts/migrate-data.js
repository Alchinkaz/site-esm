// Скрипт для миграции данных из Local Storage в Supabase
// Запускать в браузере на странице сайта

console.log('=== НАЧАЛО МИГРАЦИИ ДАННЫХ ===')

// Функция для получения данных из Local Storage
function getLocalStorageData() {
  const data = {}
  
  // Пользователи
  try {
    const users = JSON.parse(localStorage.getItem('admin_users') || '[]')
    data.users = users
    console.log('Пользователи из Local Storage:', users.length)
  } catch (e) {
    console.error('Ошибка при получении пользователей:', e)
    data.users = []
  }

  // Категории
  try {
    const categories = JSON.parse(localStorage.getItem('admin_categories') || '[]')
    data.categories = categories
    console.log('Категории из Local Storage:', categories.length)
  } catch (e) {
    console.error('Ошибка при получении категорий:', e)
    data.categories = []
  }

  // Бренды
  try {
    const brands = JSON.parse(localStorage.getItem('admin_brands') || '[]')
    data.brands = brands
    console.log('Бренды из Local Storage:', brands.length)
  } catch (e) {
    console.error('Ошибка при получении брендов:', e)
    data.brands = []
  }

  // Товары
  try {
    const products = JSON.parse(localStorage.getItem('admin_products') || '[]')
    data.products = products
    console.log('Товары из Local Storage:', products.length)
  } catch (e) {
    console.error('Ошибка при получении товаров:', e)
    data.products = []
  }

  // Заказы
  try {
    const orders = JSON.parse(localStorage.getItem('admin_orders') || '[]')
    data.orders = orders
    console.log('Заказы из Local Storage:', orders.length)
  } catch (e) {
    console.error('Ошибка при получении заказов:', e)
    data.orders = []
  }

  // Главная страница
  try {
    const homepage = JSON.parse(localStorage.getItem('homepage_data') || 'null')
    data.homepage = homepage
    console.log('Данные главной страницы:', homepage ? 'найдены' : 'не найдены')
  } catch (e) {
    console.error('Ошибка при получении данных главной страницы:', e)
    data.homepage = null
  }

  // Контакты
  try {
    const contacts = JSON.parse(localStorage.getItem('contacts_data') || 'null')
    data.contacts = contacts
    console.log('Данные контактов:', contacts ? 'найдены' : 'не найдены')
  } catch (e) {
    console.error('Ошибка при получении данных контактов:', e)
    data.contacts = null
  }

  // О компании
  try {
    const about = JSON.parse(localStorage.getItem('about_data') || 'null')
    data.about = about
    console.log('Данные о компании:', about ? 'найдены' : 'не найдены')
  } catch (e) {
    console.error('Ошибка при получении данных о компании:', e)
    data.about = null
  }

  // Услуги
  try {
    const services = JSON.parse(localStorage.getItem('services_data') || 'null')
    data.services = services
    console.log('Данные услуг:', services ? 'найдены' : 'не найдены')
  } catch (e) {
    console.error('Ошибка при получении данных услуг:', e)
    data.services = null
  }

  // Магазин
  try {
    const shop = JSON.parse(localStorage.getItem('shop_data') || 'null')
    data.shop = shop
    console.log('Данные магазина:', shop ? 'найдены' : 'не найдены')
  } catch (e) {
    console.error('Ошибка при получении данных магазина:', e)
    data.shop = null
  }

  // Новости
  try {
    const news = JSON.parse(localStorage.getItem('news_data') || '[]')
    data.news = news
    console.log('Новости из Local Storage:', news.length)
  } catch (e) {
    console.error('Ошибка при получении новостей:', e)
    data.news = []
  }

  // Блог
  try {
    const blog = JSON.parse(localStorage.getItem('blog_data') || 'null')
    data.blog = blog
    console.log('Данные блога:', blog ? 'найдены' : 'не найдены')
  } catch (e) {
    console.error('Ошибка при получении данных блога:', e)
    data.blog = null
  }

  // Проекты
  try {
    const projects = JSON.parse(localStorage.getItem('projects_data') || '[]')
    data.projects = projects
    console.log('Проекты из Local Storage:', projects.length)
  } catch (e) {
    console.error('Ошибка при получении проектов:', e)
    data.projects = []
  }

  // Страница проектов
  try {
    const projectsPage = JSON.parse(localStorage.getItem('projects_page_data') || 'null')
    data.projectsPage = projectsPage
    console.log('Данные страницы проектов:', projectsPage ? 'найдены' : 'не найдены')
  } catch (e) {
    console.error('Ошибка при получении данных страницы проектов:', e)
    data.projectsPage = null
  }

  return data
}

// Функция для создания SQL команд для импорта данных
function generateSQLCommands(data) {
  const sqlCommands = []
  
  // Добавляем комментарии для разделения
  sqlCommands.push('-- ========================================')
  sqlCommands.push('-- МИГРАЦИЯ ДАННЫХ ИЗ LOCAL STORAGE')
  sqlCommands.push('-- ========================================')
  sqlCommands.push('')

  // Пользователи
  if (data.users && data.users.length > 0) {
    sqlCommands.push('-- Пользователи')
    sqlCommands.push('DELETE FROM users WHERE id != \'00000000-0000-0000-0000-000000000000\';')
    sqlCommands.push('INSERT INTO users (id, username, password, role, permissions, created_at, last_login) VALUES')
    
    const userValues = data.users.map(user => {
      const permissions = JSON.stringify(user.permissions).replace(/'/g, "''")
      const lastLogin = user.last_login ? `'${user.last_login}'` : 'NULL'
      return `('${user.id}', '${user.username}', '${user.password}', '${user.role}', '${permissions}'::jsonb, '${user.created_at}', ${lastLogin})`
    }).join(',\n')
    
    sqlCommands.push(userValues + ';')
    sqlCommands.push('')
  }

  // Категории
  if (data.categories && data.categories.length > 0) {
    sqlCommands.push('-- Категории')
    sqlCommands.push('DELETE FROM categories WHERE id != \'00000000-0000-0000-0000-000000000000\';')
    sqlCommands.push('INSERT INTO categories (id, name, created_at) VALUES')
    
    const categoryValues = data.categories.map(cat => 
      `('${cat.id}', '${cat.name}', '${cat.created_at}')`
    ).join(',\n')
    
    sqlCommands.push(categoryValues + ';')
    sqlCommands.push('')
  }

  // Бренды
  if (data.brands && data.brands.length > 0) {
    sqlCommands.push('-- Бренды')
    sqlCommands.push('DELETE FROM brands WHERE id != \'00000000-0000-0000-0000-000000000000\';')
    sqlCommands.push('INSERT INTO brands (id, name, created_at) VALUES')
    
    const brandValues = data.brands.map(brand => 
      `('${brand.id}', '${brand.name}', '${brand.created_at}')`
    ).join(',\n')
    
    sqlCommands.push(brandValues + ';')
    sqlCommands.push('')
  }

  // Товары
  if (data.products && data.products.length > 0) {
    sqlCommands.push('-- Товары')
    sqlCommands.push('DELETE FROM products WHERE id != \'00000000-0000-0000-0000-000000000000\';')
    sqlCommands.push('INSERT INTO products (id, title, description, image, additional_images, features, category, brand, full_description, technical_specs, applications, advantages, show_advantages, show_applications, show_download_button, document_url, show_on_homepage, show_features, hero_background_image, created_at) VALUES')
    
    const productValues = data.products.map(product => {
      const additionalImages = product.additional_images ? `ARRAY[${product.additional_images.map(img => `'${img}'`).join(', ')}]` : 'NULL'
      const features = product.features ? `ARRAY[${product.features.map(f => `'${f}'`).join(', ')}]` : 'NULL'
      const technicalSpecs = product.technical_specs ? `'${JSON.stringify(product.technical_specs)}'::jsonb` : 'NULL'
      const applications = product.applications ? `ARRAY[${product.applications.map(app => `'${app}'`).join(', ')}]` : 'NULL'
      const advantages = product.advantages ? `ARRAY[${product.advantages.map(adv => `'${adv}'`).join(', ')}]` : 'NULL'
      const fullDescription = product.full_description ? `'${product.full_description.replace(/'/g, "''")}'` : 'NULL'
      const documentUrl = product.document_url ? `'${product.document_url}'` : 'NULL'
      const heroBackgroundImage = product.hero_background_image ? `'${product.hero_background_image}'` : 'NULL'
      const image = product.image ? `'${product.image}'` : 'NULL'
      
      return `('${product.id}', '${product.title.replace(/'/g, "''")}', '${product.description.replace(/'/g, "''")}', ${image}, ${additionalImages}, ${features}, '${product.category}', '${product.brand}', ${fullDescription}, ${technicalSpecs}, ${applications}, ${advantages}, ${product.show_advantages || false}, ${product.show_applications || false}, ${product.show_download_button || false}, ${documentUrl}, ${product.show_on_homepage || false}, ${product.show_features || false}, ${heroBackgroundImage}, '${product.created_at || new Date().toISOString()}')`
    }).join(',\n')
    
    sqlCommands.push(productValues + ';')
    sqlCommands.push('')
  }

  // Заказы
  if (data.orders && data.orders.length > 0) {
    sqlCommands.push('-- Заказы')
    sqlCommands.push('DELETE FROM orders WHERE id != \'00000000-0000-0000-0000-000000000000\';')
    sqlCommands.push('INSERT INTO orders (id, product_id, product_name, product_description, product_image, product_category, product_brand, product_type, quantity, contact, city, status, created_at) VALUES')
    
    const orderValues = data.orders.map(order => {
      const productId = order.productId ? `'${order.productId}'` : 'NULL'
      const productDescription = order.productDescription ? `'${order.productDescription.replace(/'/g, "''")}'` : 'NULL'
      const productImage = order.productImage ? `'${order.productImage}'` : 'NULL'
      const productCategory = order.productCategory ? `'${order.productCategory}'` : 'NULL'
      const productBrand = order.productBrand ? `'${order.productBrand}'` : 'NULL'
      const productType = order.productType ? `'${order.productType}'` : 'NULL'
      
      return `('${order.id}', ${productId}, '${order.productName.replace(/'/g, "''")}', ${productDescription}, ${productImage}, ${productCategory}, ${productBrand}, ${productType}, ${order.quantity}, '${order.contact.replace(/'/g, "''")}', '${order.city.replace(/'/g, "''")}', '${order.status}', '${order.createdAt}')`
    }).join(',\n')
    
    sqlCommands.push(orderValues + ';')
    sqlCommands.push('')
  }

  // Главная страница
  if (data.homepage) {
    sqlCommands.push('-- Главная страница')
    sqlCommands.push('INSERT INTO homepage (id, hero, about, advantages, clients, cta_shop, certificates, contacts, cta) VALUES')
    sqlCommands.push(`('default', '${JSON.stringify(data.homepage.hero).replace(/'/g, "''")}'::jsonb, '${JSON.stringify(data.homepage.about).replace(/'/g, "''")}'::jsonb, '${JSON.stringify(data.homepage.advantages).replace(/'/g, "''")}'::jsonb, '${JSON.stringify(data.homepage.clients).replace(/'/g, "''")}'::jsonb, '${JSON.stringify(data.homepage.ctaShop).replace(/'/g, "''")}'::jsonb, '${JSON.stringify(data.homepage.certificates || []).replace(/'/g, "''")}'::jsonb, '${JSON.stringify(data.homepage.contacts).replace(/'/g, "''")}'::jsonb, '${JSON.stringify(data.homepage.cta).replace(/'/g, "''")}'::jsonb)`)
    sqlCommands.push('ON CONFLICT (id) DO UPDATE SET')
    sqlCommands.push('hero = EXCLUDED.hero,')
    sqlCommands.push('about = EXCLUDED.about,')
    sqlCommands.push('advantages = EXCLUDED.advantages,')
    sqlCommands.push('clients = EXCLUDED.clients,')
    sqlCommands.push('cta_shop = EXCLUDED.cta_shop,')
    sqlCommands.push('certificates = EXCLUDED.certificates,')
    sqlCommands.push('contacts = EXCLUDED.contacts,')
    sqlCommands.push('cta = EXCLUDED.cta;')
    sqlCommands.push('')
  }

  // Контакты
  if (data.contacts) {
    sqlCommands.push('-- Контакты')
    sqlCommands.push('INSERT INTO contacts (id, hero, phone, email, address, whatsapp_url, map_iframe, working_hours) VALUES')
    sqlCommands.push(`('default', '${JSON.stringify(data.contacts.hero || {}).replace(/'/g, "''")}'::jsonb, '${data.contacts.phone}', '${data.contacts.email}', '${data.contacts.address.replace(/'/g, "''")}', '${data.contacts.whatsappUrl || ''}', '${(data.contacts.mapIframe || '').replace(/'/g, "''")}', '${JSON.stringify(data.contacts.workingHours).replace(/'/g, "''")}'::jsonb)`)
    sqlCommands.push('ON CONFLICT (id) DO UPDATE SET')
    sqlCommands.push('hero = EXCLUDED.hero,')
    sqlCommands.push('phone = EXCLUDED.phone,')
    sqlCommands.push('email = EXCLUDED.email,')
    sqlCommands.push('address = EXCLUDED.address,')
    sqlCommands.push('whatsapp_url = EXCLUDED.whatsapp_url,')
    sqlCommands.push('map_iframe = EXCLUDED.map_iframe,')
    sqlCommands.push('working_hours = EXCLUDED.working_hours;')
    sqlCommands.push('')
  }

  // О компании
  if (data.about) {
    sqlCommands.push('-- О компании')
    sqlCommands.push('INSERT INTO about (id, hero, company_info, statistics, industry_solutions, professional_team) VALUES')
    sqlCommands.push(`('default', '${JSON.stringify(data.about.hero).replace(/'/g, "''")}'::jsonb, '${JSON.stringify(data.about.companyInfo).replace(/'/g, "''")}'::jsonb, '${JSON.stringify(data.about.statistics).replace(/'/g, "''")}'::jsonb, '${JSON.stringify(data.about.industrySolutions).replace(/'/g, "''")}'::jsonb, '${JSON.stringify(data.about.professionalTeam).replace(/'/g, "''")}'::jsonb)`)
    sqlCommands.push('ON CONFLICT (id) DO UPDATE SET')
    sqlCommands.push('hero = EXCLUDED.hero,')
    sqlCommands.push('company_info = EXCLUDED.company_info,')
    sqlCommands.push('statistics = EXCLUDED.statistics,')
    sqlCommands.push('industry_solutions = EXCLUDED.industry_solutions,')
    sqlCommands.push('professional_team = EXCLUDED.professional_team;')
    sqlCommands.push('')
  }

  // Услуги
  if (data.services) {
    sqlCommands.push('-- Услуги')
    sqlCommands.push('INSERT INTO services_data (id, hero) VALUES')
    sqlCommands.push(`('default', '${JSON.stringify(data.services.hero).replace(/'/g, "''")}'::jsonb)`)
    sqlCommands.push('ON CONFLICT (id) DO UPDATE SET')
    sqlCommands.push('hero = EXCLUDED.hero;')
    sqlCommands.push('')
    
    if (data.services.services && data.services.services.length > 0) {
      sqlCommands.push('-- Список услуг')
      sqlCommands.push('DELETE FROM services WHERE id != \'00000000-0000-0000-0000-000000000000\';')
      sqlCommands.push('INSERT INTO services (id, value, label, description, created_at) VALUES')
      
      const serviceValues = data.services.services.map(service => 
        `('${service.id}', '${service.value}', '${service.label.replace(/'/g, "''")}', '${service.description.replace(/'/g, "''")}', '${service.created_at || new Date().toISOString()}')`
      ).join(',\n')
      
      sqlCommands.push(serviceValues + ';')
      sqlCommands.push('')
    }
  }

  // Магазин
  if (data.shop) {
    sqlCommands.push('-- Магазин')
    sqlCommands.push('INSERT INTO shop (id, hero) VALUES')
    sqlCommands.push(`('default', '${JSON.stringify(data.shop.hero).replace(/'/g, "''")}'::jsonb)`)
    sqlCommands.push('ON CONFLICT (id) DO UPDATE SET')
    sqlCommands.push('hero = EXCLUDED.hero;')
    sqlCommands.push('')
  }

  // Новости
  if (data.news && data.news.length > 0) {
    sqlCommands.push('-- Новости')
    sqlCommands.push('DELETE FROM news WHERE id != \'00000000-0000-0000-0000-000000000000\';')
    sqlCommands.push('INSERT INTO news (id, title, description, content_sections, date, author, category, image, hero_image, content_image, images, published, show_on_homepage, created_at, updated_at) VALUES')
    
    const newsValues = data.news.map(article => {
      const heroImage = article.heroImage ? `'${article.heroImage}'` : 'NULL'
      const contentImage = article.contentImage ? `'${article.contentImage}'` : 'NULL'
      const images = article.images && article.images.length > 0 ? `ARRAY[${article.images.map(img => `'${img}'`).join(', ')}]` : 'NULL'
      const contentSections = `'${JSON.stringify(article.contentSections).replace(/'/g, "''")}'::jsonb`
      
      return `('${article.id}', '${article.title.replace(/'/g, "''")}', '${article.description.replace(/'/g, "''")}', ${contentSections}, '${article.date}', '${article.author.replace(/'/g, "''")}', '${article.category.replace(/'/g, "''")}', '${article.image}', ${heroImage}, ${contentImage}, ${images}, ${article.published || false}, ${article.show_on_homepage || false}, '${article.created_at}', '${article.updated_at}')`
    }).join(',\n')
    
    sqlCommands.push(newsValues + ';')
    sqlCommands.push('')
  }

  // Блог
  if (data.blog) {
    sqlCommands.push('-- Блог')
    sqlCommands.push('INSERT INTO blog (id, hero) VALUES')
    sqlCommands.push(`('default', '${JSON.stringify(data.blog.hero).replace(/'/g, "''")}'::jsonb)`)
    sqlCommands.push('ON CONFLICT (id) DO UPDATE SET')
    sqlCommands.push('hero = EXCLUDED.hero;')
    sqlCommands.push('')
  }

  // Проекты
  if (data.projects && data.projects.length > 0) {
    sqlCommands.push('-- Проекты')
    sqlCommands.push('DELETE FROM projects WHERE id != \'00000000-0000-0000-0000-000000000000\';')
    sqlCommands.push('INSERT INTO projects (id, title, description, task, solution, result, characteristics, date, location, image, hero_image, content_image, published, show_on_homepage, created_at, updated_at) VALUES')
    
    const projectValues = data.projects.map(project => {
      const heroImage = project.heroImage ? `'${project.heroImage}'` : 'NULL'
      const contentImage = project.contentImage ? `'${project.contentImage}'` : 'NULL'
      const characteristics = project.characteristics && project.characteristics.length > 0 ? `'${JSON.stringify(project.characteristics).replace(/'/g, "''")}'::jsonb` : 'NULL'
      
      return `('${project.id}', '${project.title.replace(/'/g, "''")}', '${project.description.replace(/'/g, "''")}', '${project.task.replace(/'/g, "''")}', '${project.solution.replace(/'/g, "''")}', '${project.result.replace(/'/g, "''")}', ${characteristics}, '${project.date}', '${project.location.replace(/'/g, "''")}', '${project.image}', ${heroImage}, ${contentImage}, ${project.published || false}, ${project.show_on_homepage || false}, '${project.created_at}', '${project.updated_at}')`
    }).join(',\n')
    
    sqlCommands.push(projectValues + ';')
    sqlCommands.push('')
  }

  // Страница проектов
  if (data.projectsPage) {
    sqlCommands.push('-- Страница проектов')
    sqlCommands.push('INSERT INTO projects_page (id, hero) VALUES')
    sqlCommands.push(`('default', '${JSON.stringify(data.projectsPage.hero).replace(/'/g, "''")}'::jsonb)`)
    sqlCommands.push('ON CONFLICT (id) DO UPDATE SET')
    sqlCommands.push('hero = EXCLUDED.hero;')
    sqlCommands.push('')
  }

  sqlCommands.push('-- ========================================')
  sqlCommands.push('-- МИГРАЦИЯ ЗАВЕРШЕНА')
  sqlCommands.push('-- ========================================')

  return sqlCommands.join('\n')
}

// Основная функция миграции
function migrateData() {
  console.log('Начинаем миграцию данных...')
  
  // Получаем данные из Local Storage
  const localData = getLocalStorageData()
  
  // Генерируем SQL команды
  const sqlCommands = generateSQLCommands(localData)
  
  // Выводим результат
  console.log('=== SQL КОМАНДЫ ДЛЯ МИГРАЦИИ ===')
  console.log(sqlCommands)
  
  // Сохраняем в файл (если возможно)
  try {
    const blob = new Blob([sqlCommands], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'migration_data.sql'
    a.click()
    URL.revokeObjectURL(url)
    console.log('SQL файл сохранен как migration_data.sql')
  } catch (e) {
    console.log('Не удалось сохранить файл, но SQL команды выведены в консоль')
  }
  
  console.log('=== МИГРАЦИЯ ЗАВЕРШЕНА ===')
  console.log('Скопируйте SQL команды выше и выполните их в консоли Supabase')
  
  return {
    localData,
    sqlCommands
  }
}

// Запускаем миграцию
const migrationResult = migrateData()

// Экспортируем для использования в консоли
window.migrationResult = migrationResult
