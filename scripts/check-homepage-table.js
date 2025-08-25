import { supabase } from "../lib/supabase.js"

async function checkHomepageTable() {
  console.log("=== CHECKING HOMEPAGE TABLE STRUCTURE ===")

  try {
    // Проверяем существующие данные
    const { data: existingData, error: fetchError } = await supabase.from("homepage").select("*").limit(1).single()

    if (fetchError && fetchError.code !== "PGRST116") {
      console.error("Error fetching homepage data:", fetchError)
      console.log("Table might not exist or be empty")
    } else if (existingData) {
      console.log("Existing homepage data found:")
      console.log("Available fields:", Object.keys(existingData))

      // Проверяем конкретные поля
      console.log("Field analysis:")
      console.log("- hero:", typeof existingData.hero, existingData.hero ? "✓" : "✗")
      console.log("- about:", typeof existingData.about, existingData.about ? "✓" : "✗")
      console.log(
        "- advantages:",
        typeof existingData.advantages,
        Array.isArray(existingData.advantages) ? `✓ (${existingData.advantages.length} items)` : "✗",
      )
      console.log(
        "- clients:",
        typeof existingData.clients,
        Array.isArray(existingData.clients) ? `✓ (${existingData.clients.length} items)` : "✗",
      )
      console.log("- cta_shop:", typeof existingData.cta_shop, existingData.cta_shop ? "✓" : "✗")
      console.log("- ctaShop:", typeof existingData.ctaShop, existingData.ctaShop ? "✓" : "✗")
      console.log(
        "- certificates:",
        typeof existingData.certificates,
        Array.isArray(existingData.certificates) ? `✓ (${existingData.certificates.length} items)` : "✗",
      )
      console.log("- contacts:", typeof existingData.contacts, existingData.contacts ? "✓" : "✗")
      console.log("- cta:", typeof existingData.cta, existingData.cta ? "✓" : "✗")

      if (existingData.cta_shop) {
        console.log("cta_shop content:", existingData.cta_shop)
      }
    } else {
      console.log("No existing homepage data found")
    }

    // Попробуем вставить тестовые данные
    console.log("\n=== TESTING DATA INSERT ===")

    const testData = {
      hero: {
        title: "Test Title",
        subtitle: "Test Subtitle",
        badge: "Test Badge",
        backgroundImage: "",
      },
      about: {
        title: "Test About",
        text1: "Test text 1",
        text2: "Test text 2",
        image: "",
      },
      advantages: [
        {
          id: "1",
          title: "Test Advantage",
          description: "Test description",
          icon: "Award",
          color: "blue",
        },
      ],
      clients: [
        {
          id: "1",
          name: "Test Client",
          logoUrl: "",
        },
      ],
      cta_shop: {
        title: "Test CTA Shop Title",
        subtitle: "Test CTA Shop Subtitle",
        buttonText: "Test Button",
        backgroundImage: "",
      },
      certificates: [],
      contacts: {
        phone1: "+7 (708) 170-87-02",
        phone2: "+7 (708) 888-63-84",
        phone3: "+7 (705) 876-00-02",
        email: "info@right-select.kz",
        address: "Test Address",
        mapIframe: "",
      },
      cta: {
        title: "Test CTA Title",
        subtitle: "Test CTA Subtitle",
        buttonText: "Test CTA Button",
        backgroundImage: "",
      },
    }

    // Если данные существуют, обновляем, иначе вставляем
    if (existingData) {
      const { data: updateResult, error: updateError } = await supabase
        .from("homepage")
        .update(testData)
        .eq("id", existingData.id)
        .select()

      if (updateError) {
        console.error("Error updating test data:", updateError)
        console.error("Error details:", updateError.message, updateError.details, updateError.hint)
      } else {
        console.log("✓ Test data updated successfully")
        console.log("Updated data:", updateResult)
      }
    } else {
      const { data: insertResult, error: insertError } = await supabase.from("homepage").insert(testData).select()

      if (insertError) {
        console.error("Error inserting test data:", insertError)
        console.error("Error details:", insertError.message, insertError.details, insertError.hint)
      } else {
        console.log("✓ Test data inserted successfully")
        console.log("Inserted data:", insertResult)
      }
    }

    console.log("=== HOMEPAGE TABLE CHECK COMPLETED ===")
  } catch (error) {
    console.error("Unexpected error:", error)
  }
}

checkHomepageTable()
