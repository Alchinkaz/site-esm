import { type NextRequest, NextResponse } from "next/server"
import { supabaseService } from "@/lib/supabase-service"

const TELEGRAM_BOT_TOKEN = "7952298985:AAEZGX1iV4mR4_F32Vltb5d2hDxEhrG20tQ"
const TELEGRAM_CHAT_ID = "-4888028619"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()
    const { service, name, company, phone, email, description, budget, timeline, agreement } = formData

    // Validate required fields
    if (!service || !name || !phone || !agreement) {
      return NextResponse.json({ error: "Отсутствуют обязательные поля" }, { status: 400 })
    }

    // Получаем полное название услуги
    let serviceName = service
    try {
      const servicesData = await supabaseService.getServices()
      const selectedService = servicesData.services.find((s) => s.value === service)
      if (selectedService) {
        serviceName = selectedService.label
      }
    } catch (error) {
      console.error("Error fetching service name:", error)
      // Используем значение по умолчанию, если не удалось получить название
    }

    // Budget ranges mapping
    const budgetRanges: { [key: string]: string } = {
      "under-1m": "До 1 млн тенге",
      "1m-5m": "1-5 млн тенге",
      "5m-10m": "5-10 млн тенге",
      "10m-50m": "10-50 млн тенге",
      "over-50m": "Свыше 50 млн тенге",
      discuss: "Обсудим индивидуально",
    }

    // Timeline options mapping
    const timelineOptions: { [key: string]: string } = {
      urgent: "Срочно (до 1 месяца)",
      "1-3months": "1-3 месяца",
      "3-6months": "3-6 месяцев",
      "6-12months": "6-12 месяцев",
      "over-year": "Более года",
      flexible: "Гибкие сроки",
    }

    // Format the message for Telegram
    let message = `🔧 *НОВАЯ ЗАЯВКА НА УСЛУГИ*

📋 *Услуга:* ${serviceName}

👤 *Контактная информация:*
👨‍💼 *Имя:* ${name}`

    if (company) {
      message += `\n🏢 *Компания:* ${company}`
    }

    message += `\n📞 *Телефон:* ${phone}`

    if (email) {
      message += `\n📧 *Email:* ${email}`
    }

    if (description) {
      message += `\n\n📝 *Описание проекта:*\n${description}`
    }

    if (budget) {
      message += `\n\n💰 *Бюджет:* ${budgetRanges[budget] || budget}`
    }

    if (timeline) {
      message += `\n⏱️ *Сроки:* ${timelineOptions[timeline] || timeline}`
    }

    message += `\n\n⏰ *Время заявки:* ${new Date().toLocaleString("ru-RU", {
      timeZone: "Asia/Almaty",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })} (Алматы)`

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

    // Save service request to Supabase
    try {
      const serviceRequestData = {
        productId: null,
        productName: serviceName, // Используем полное название услуги
        productDescription: description || null,
        productImage: null,
        productCategory: "Услуги",
        productBrand: null,
        productType: "service" as const,
        quantity: 1,
        contact: phone,
        city: email || "Не указан", // Используем email как дополнительную контактную информацию
        status: "new" as const,
        createdAt: new Date().toISOString(),
      }

      console.log("Saving service request to Supabase:", serviceRequestData)

      const savedOrder = await supabaseService.createOrder(serviceRequestData)
      console.log("Service request saved successfully:", savedOrder)
    } catch (storageError) {
      console.error("Error saving service request to Supabase:", storageError)
      // Don't fail the request if Supabase save fails, but log the error
    }

    return NextResponse.json({ success: true, message: "Заявка успешно отправлена" })
  } catch (error) {
    console.error("Error processing service request:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Внутренняя ошибка сервера" },
      { status: 500 },
    )
  }
}
