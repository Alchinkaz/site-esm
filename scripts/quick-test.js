// Быстрый тест основных функций сайта
// Запускать в консоли браузера на главной странице

console.log("🚀 Быстрый тест основных функций...")

// Функция для проверки загрузки страницы
function testPageLoad() {
  console.log("📄 Тест загрузки страницы...")
  
  // Проверяем основные элементы
  const elements = [
    'header',
    'main',
    'footer'
  ]
  
  elements.forEach(element => {
    const el = document.querySelector(element)
    if (el) {
      console.log(`✅ ${element} найден`)
    } else {
      console.log(`❌ ${element} не найден`)
    }
  })
}

// Функция для проверки консольных ошибок
function testConsoleErrors() {
  console.log("🔍 Проверка ошибок в консоли...")
  
  // Перехватываем ошибки
  const originalError = console.error
  const errors = []
  
  console.error = function(...args) {
    errors.push(args.join(' '))
    originalError.apply(console, args)
  }
  
  // Ждем немного и проверяем ошибки
  setTimeout(() => {
    if (errors.length === 0) {
      console.log("✅ Ошибок в консоли не обнаружено")
    } else {
      console.log(`❌ Найдено ${errors.length} ошибок в консоли:`)
      errors.forEach(error => console.log(`   - ${error}`))
    }
  }, 2000)
}

// Функция для проверки производительности
function testPerformance() {
  console.log("⚡ Тест производительности...")
  
  const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart
  console.log(`📊 Время загрузки страницы: ${loadTime}ms`)
  
  if (loadTime < 3000) {
    console.log("✅ Время загрузки в норме")
  } else {
    console.log("⚠️ Время загрузки медленное")
  }
}

// Функция для проверки ссылок
function testLinks() {
  console.log("🔗 Тест ссылок...")
  
  const links = document.querySelectorAll('a[href]')
  console.log(`📊 Найдено ${links.length} ссылок`)
  
  // Проверяем основные ссылки
  const importantLinks = [
    '/contacts',
    '/about',
    '/services',
    '/shop',
    '/news',
    '/projects'
  ]
  
  importantLinks.forEach(link => {
    const found = Array.from(links).some(a => a.href.includes(link))
    if (found) {
      console.log(`✅ Ссылка ${link} найдена`)
    } else {
      console.log(`❌ Ссылка ${link} не найдена`)
    }
  })
}

// Функция для проверки форм
function testForms() {
  console.log("📝 Тест форм...")
  
  const forms = document.querySelectorAll('form')
  console.log(`📊 Найдено ${forms.length} форм`)
  
  forms.forEach((form, index) => {
    console.log(`✅ Форма ${index + 1}: ${form.action || 'без action'}`)
  })
}

// Функция для проверки изображений
function testImages() {
  console.log("🖼️ Тест изображений...")
  
  const images = document.querySelectorAll('img')
  console.log(`📊 Найдено ${images.length} изображений`)
  
  let loadedImages = 0
  let failedImages = 0
  
  images.forEach(img => {
    if (img.complete && img.naturalHeight !== 0) {
      loadedImages++
    } else {
      failedImages++
    }
  })
  
  console.log(`✅ Загружено: ${loadedImages}`)
  if (failedImages > 0) {
    console.log(`❌ Не загружено: ${failedImages}`)
  }
}

// Запускаем все тесты
async function runQuickTest() {
  console.log("🧪 Запуск быстрого теста...")
  
  testPageLoad()
  testConsoleErrors()
  testPerformance()
  testLinks()
  testForms()
  testImages()
  
  console.log("🎉 Быстрый тест завершен!")
  console.log("📋 Для полного тестирования Supabase используйте scripts/test-supabase.js")
}

// Запускаем тест
runQuickTest()

// Экспортируем функцию
window.runQuickTest = runQuickTest
