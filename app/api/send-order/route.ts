import { type NextRequest, NextResponse } from "next/server"

const TELEGRAM_BOT_TOKEN = "7952298985:AAEZGX1iV4mR4_F32Vltb5d2hDxEhrG20tQ"
const TELEGRAM_CHAT_ID = "-4888028619"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      productId,
      productName,
      productDescription,
      productImage,
      productCategory,
      productBrand,
      quantity,
      phone,
      messenger,
      city,
    } = body

    // Validate required fields
    if (!productName || !phone || !city || !quantity) {
      return NextResponse.json({ error: "Отсутствуют обязательные поля" }, { status: 400 })
    }

    // Format the message for Telegram
    const message = `🛒 *НОВЫЙ ЗАКАЗ*

📦 *Товар:* ${productName}
${productDescription ? `📝 *Описание:* ${productDescription}` : ""}
${productCategory ? `🏷️ *Категория:* ${productCategory}` : ""}
${productBrand ? `🏭 *Бренд:* ${productBrand}` : ""}
📊 *Количество:* ${quantity} шт.

👤 *Контактная информация:*
📞 *Телефон:* ${phone}
${messenger ? `💬 *Мессенджер:* ${messenger}` : ""}
🏙️ *Город:* ${city}

⏰ *Время заказа:* ${new Date().toLocaleString("ru-RU", {
      timeZone: "Asia/Almaty",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })} (Алматы)

${productId ? `🔗 *ID товара:* ${productId}` : ""}`

    // Send message to Telegram
    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`

    const telegramResponse = await fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "Markdown",
      }),
    })

    if (!telegramResponse.ok) {
      const errorData = await telegramResponse.json()
      console.error("Telegram API error:", errorData)
      throw new Error(`Ошибка отправки в Telegram: ${errorData.description || "Неизвестная ошибка"}`)
    }

    // Save order to Supabase
    try {
      // Import the service
      const { supabaseService } = await import("@/lib/supabase-service")

      // Create order data with correct field names matching the Order interface
      const orderData = {
        productId: productId || null,
        productName,
        productDescription: productDescription || null,
        productImage: productImage || null,
        productCategory: productCategory || null,
        productBrand: productBrand || null,
        productType: "production" as const,
        quantity: Number(quantity),
        contact: phone,
        city,
        status: "new" as const,
        createdAt: new Date().toISOString(),
      }

      console.log("Saving order to Supabase:", orderData)

      // Save to Supabase
      const savedOrder = await supabaseService.createOrder(orderData)
      console.log("Order saved successfully:", savedOrder)
    } catch (storageError) {
      console.error("Error saving order to Supabase:", storageError)
      // Don't fail the request if Supabase save fails, but log the error
    }

    // If there's a product image, send it as well
    if (productImage && productImage !== "/placeholder.svg" && !productImage.includes("placeholder.svg")) {
      try {
        const imageUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`
        await fetch(imageUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            photo: productImage,
            caption: `Изображение товара: ${productName}`,
          }),
        })
      } catch (imageError) {
        console.error("Error sending image:", imageError)
        // Don't fail the whole request if image sending fails
      }
    }

    return NextResponse.json({ success: true, message: "Заказ успешно отправлен" })
  } catch (error) {
    console.error("Error processing order:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Внутренняя ошибка сервера" },
      { status: 500 },
    )
  }
}
