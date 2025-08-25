import { supabase } from "../lib/supabase.js"

async function fixHomepageSchema() {
  console.log("=== FIXING HOMEPAGE SCHEMA ===")

  try {
    // Получаем текущие данные
    const { data: currentData, error: fetchError } = await supabase.from("homepage").select("*").single()

    if (fetchError) {
      console.error("Error fetching current data:", fetchError)
      return
    }

    console.log("Current homepage data:", currentData)

    // Проверяем структуру данных
    if (currentData.cta_shop && !currentData.ctaShop) {
      console.log("Found cta_shop, migrating to ctaShop...")

      // Обновляем данные с правильной структурой
      const { error: updateError } = await supabase
        .from("homepage")
        .update({
          ctaShop: currentData.cta_shop,
          certificates: currentData.certificates || [],
        })
        .eq("id", currentData.id)

      if (updateError) {
        console.error("Error updating homepage data:", updateError)
        return
      }

      console.log("Successfully migrated cta_shop to ctaShop")
    }

    // Проверяем финальные данные
    const { data: finalData, error: finalError } = await supabase.from("homepage").select("*").single()

    if (finalError) {
      console.error("Error fetching final data:", finalError)
      return
    }

    console.log("Final homepage data structure:")
    console.log("- hero:", !!finalData.hero)
    console.log("- about:", !!finalData.about)
    console.log("- advantages:", !!finalData.advantages)
    console.log("- clients:", !!finalData.clients)
    console.log("- ctaShop:", !!finalData.ctaShop)
    console.log("- certificates:", !!finalData.certificates)
    console.log("- contacts:", !!finalData.contacts)
    console.log("- cta:", !!finalData.cta)

    if (finalData.ctaShop) {
      console.log("ctaShop content:", finalData.ctaShop)
    }

    console.log("=== SCHEMA FIX COMPLETED ===")
  } catch (error) {
    console.error("Unexpected error:", error)
  }
}

fixHomepageSchema()
