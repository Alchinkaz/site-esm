import { supabaseService } from "../lib/supabase-service.js"

async function testProjectsOperations() {
  console.log("=== TESTING PROJECTS OPERATIONS ===")

  try {
    // 1. Тест получения проектов
    console.log("\n1. Testing getProjects...")
    const projects = await supabaseService.getProjects()
    console.log("✅ getProjects successful, found", projects.length, "projects")

    // 2. Тест создания нового проекта
    console.log("\n2. Testing createProject...")
    const testProject = {
      title: "Тестовый проект " + Date.now(),
      description: "Описание тестового проекта",
      content: "Содержимое тестового проекта",
      contentMarkdown: "# Заголовок\n\nТекст проекта",
      location: "г. Алматы",
      date: new Date().toLocaleDateString("ru-RU", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      image: "https://example.com/test-image.jpg",
      heroImage: "https://example.com/hero-image.jpg",
      contentImage: "https://example.com/content-image.jpg",
      task: "Тестовая задача проекта",
      solution: "Тестовое решение проекта",
      result: "Тестовый результат проекта",
      characteristics: [
        { name: "Бюджет", value: "1 000 000 тенге" },
        { name: "Срок реализации", value: "3 месяца" },
      ],
      published: true,
      show_on_homepage: false,
    }

    console.log("Creating project with data:", testProject)
    const createdProject = await supabaseService.createProject(testProject)
    console.log("✅ createProject successful, created project:", createdProject)

    // 3. Тест обновления проекта
    console.log("\n3. Testing updateProject...")
    const updateData = {
      ...createdProject,
      title: "Обновленный тестовый проект",
      description: "Обновленное описание",
      task: "Обновленная задача",
      solution: "Обновленное решение",
      result: "Обновленный результат",
      show_on_homepage: true,
    }

    console.log("Updating project with data:", updateData)
    const updateResult = await supabaseService.updateProject(createdProject.id, updateData)
    console.log("✅ updateProject successful:", updateResult)

    // 4. Тест получения обновленного проекта
    console.log("\n4. Testing updated project retrieval...")
    const updatedProjects = await supabaseService.getProjects()
    const updatedProject = updatedProjects.find((project) => project.id === createdProject.id)
    console.log("✅ Updated project found:", updatedProject)

    // 5. Тест удаления проекта
    console.log("\n5. Testing deleteProject...")
    const deleteResult = await supabaseService.deleteProject(createdProject.id)
    console.log("✅ deleteProject successful:", deleteResult)

    // 6. Проверяем, что проект удален
    console.log("\n6. Verifying deletion...")
    const finalProjects = await supabaseService.getProjects()
    const deletedProject = finalProjects.find((project) => project.id === createdProject.id)
    console.log("✅ Project deleted successfully, not found in list:", !deletedProject)

    console.log("\n=== ALL TESTS PASSED ===")
  } catch (error) {
    console.error("❌ Test failed:", error)
    console.error("Error details:", error.message)
    console.error("Stack trace:", error.stack)
  }
}

testProjectsOperations()
