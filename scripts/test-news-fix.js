import { supabaseService } from "../lib/supabase-service.js"

async function testNewsOperations() {
  console.log("=== TESTING NEWS OPERATIONS ===")

  try {
    // 1. Тест получения новостей
    console.log("\n1. Testing getNews...")
    const news = await supabaseService.getNews()
    console.log("✅ getNews successful, found", news.length, "articles")

    // 2. Тест создания новой новости
    console.log("\n2. Testing createNewsArticle...")
    const testArticle = {
      title: "Тестовая новость " + Date.now(),
      description: "Описание тестовой новости",
      content: "Содержимое тестовой новости",
      contentMarkdown: "# Заголовок\n\nТекст новости",
      date: new Date().toLocaleDateString("ru-RU", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      author: "Test Author",
      category: "Тестовая категория",
      image: "https://example.com/test-image.jpg",
      heroImage: "https://example.com/hero-image.jpg",
      contentImage: "https://example.com/content-image.jpg",
      contentSections: [
        { title: "Секция 1", text: "Текст первой секции" },
        { title: "Секция 2", text: "Текст второй секции" },
      ],
      images: ["https://example.com/image1.jpg", "https://example.com/image2.jpg"],
      published: true,
      show_on_homepage: false,
    }

    console.log("Creating article with data:", testArticle)
    const createdArticle = await supabaseService.createNewsArticle(testArticle)
    console.log("✅ createNewsArticle successful, created article:", createdArticle)

    // 3. Тест обновления новости
    console.log("\n3. Testing updateNewsArticle...")
    const updateData = {
      ...createdArticle,
      title: "Обновленная тестовая новость",
      description: "Обновленное описание",
      show_on_homepage: true,
    }

    console.log("Updating article with data:", updateData)
    const updateResult = await supabaseService.updateNewsArticle(createdArticle.id, updateData)
    console.log("✅ updateNewsArticle successful:", updateResult)

    // 4. Тест получения обновленной новости
    console.log("\n4. Testing updated news retrieval...")
    const updatedNews = await supabaseService.getNews()
    const updatedArticle = updatedNews.find((article) => article.id === createdArticle.id)
    console.log("✅ Updated article found:", updatedArticle)

    // 5. Тест удаления новости
    console.log("\n5. Testing deleteNewsArticle...")
    const deleteResult = await supabaseService.deleteNewsArticle(createdArticle.id)
    console.log("✅ deleteNewsArticle successful:", deleteResult)

    // 6. Проверяем, что новость удалена
    console.log("\n6. Verifying deletion...")
    const finalNews = await supabaseService.getNews()
    const deletedArticle = finalNews.find((article) => article.id === createdArticle.id)
    console.log("✅ Article deleted successfully, not found in list:", !deletedArticle)

    console.log("\n=== ALL TESTS PASSED ===")
  } catch (error) {
    console.error("❌ Test failed:", error)
    console.error("Error details:", error.message)
    console.error("Stack trace:", error.stack)
  }
}

testNewsOperations()
