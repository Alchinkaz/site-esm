// Скрипт для тестирования подключения к Supabase
// Запускать в браузере в консоли разработчика

console.log("🧪 Начинаем тестирование Supabase...")

// Функция для тестирования подключения
async function testSupabaseConnection() {
  try {
    console.log("1️⃣ Тестирование подключения к Supabase...")
    
    // Импортируем сервис
    const { supabaseService } = await import('/lib/supabase-service.js')
    
    console.log("✅ Сервис импортирован успешно")
    
    // Тестируем получение данных
    console.log("2️⃣ Тестирование чтения данных...")
    
    const users = await supabaseService.getUsers()
    console.log("✅ Пользователи загружены:", users.length, "записей")
    
    const products = await supabaseService.getProducts()
    console.log("✅ Товары загружены:", products.length, "записей")
    
    const orders = await supabaseService.getOrders()
    console.log("✅ Заказы загружены:", orders.length, "записей")
    
    const categories = await supabaseService.getCategories()
    console.log("✅ Категории загружены:", categories.length, "записей")
    
    const brands = await supabaseService.getBrands()
    console.log("✅ Бренды загружены:", brands.length, "записей")
    
    const homepage = await supabaseService.getHomepage()
    console.log("✅ Главная страница загружена:", homepage ? "да" : "нет")
    
    const contacts = await supabaseService.getContacts()
    console.log("✅ Контакты загружены:", contacts ? "да" : "нет")
    
    const about = await supabaseService.getAbout()
    console.log("✅ О компании загружено:", about ? "да" : "нет")
    
    const services = await supabaseService.getServices()
    console.log("✅ Услуги загружены:", services ? "да" : "нет")
    
    const shop = await supabaseService.getShop()
    console.log("✅ Магазин загружен:", shop ? "да" : "нет")
    
    const news = await supabaseService.getNews()
    console.log("✅ Новости загружены:", news.length, "записей")
    
    const blog = await supabaseService.getBlog()
    console.log("✅ Блог загружен:", blog ? "да" : "нет")
    
    const projects = await supabaseService.getProjects()
    console.log("✅ Проекты загружены:", projects.length, "записей")
    
    const projectsPage = await supabaseService.getProjectsPage()
    console.log("✅ Страница проектов загружена:", projectsPage ? "да" : "нет")
    
    console.log("🎉 Все тесты чтения данных прошли успешно!")
    
    // Тестируем создание тестовой записи
    console.log("3️⃣ Тестирование создания данных...")
    
    const testCategory = await supabaseService.createCategory({
      name: "Тестовая категория " + Date.now()
    })
    console.log("✅ Тестовая категория создана:", testCategory)
    
    // Удаляем тестовую запись
    if (testCategory) {
      await supabaseService.deleteCategory(testCategory.id)
      console.log("✅ Тестовая категория удалена")
    }
    
    console.log("🎉 Все тесты прошли успешно!")
    console.log("📊 Статистика данных:")
    console.log("   - Пользователи:", users.length)
    console.log("   - Товары:", products.length)
    console.log("   - Заказы:", orders.length)
    console.log("   - Категории:", categories.length)
    console.log("   - Бренды:", brands.length)
    console.log("   - Новости:", news.length)
    console.log("   - Проекты:", projects.length)
    
  } catch (error) {
    console.error("❌ Ошибка при тестировании:", error)
    console.error("Детали ошибки:", error.message)
  }
}

// Запускаем тестирование
testSupabaseConnection()

// Экспортируем функцию для повторного использования
window.testSupabaseConnection = testSupabaseConnection
