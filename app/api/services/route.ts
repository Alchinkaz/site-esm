import { NextRequest, NextResponse } from 'next/server'
import { recordOrder, serviceLabel } from '@/lib/esm-store'
import { notifyOrder, textField } from '@/lib/esm-orders'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const service = textField(body.service,200)
    const name = textField(body.name,200)
    const phone = textField(body.phone,100)
    const email = textField(body.email,200)
    if (!service || !name || !phone || !body.agreement) {
      return NextResponse.json({ error: 'Отсутствуют обязательные поля' }, { status: 400 })
    }
    const title = serviceLabel(service)
    const description = [
      `Имя: ${name}`, body.company && `Компания: ${textField(body.company,200)}`,
      email && `Email: ${email}`, body.description && textField(body.description),
      body.budget && `Бюджет: ${textField(body.budget,100)}`, body.timeline && `Сроки: ${textField(body.timeline,100)}`,
    ].filter(Boolean).join('\n')
    recordOrder({ product_name: title, product_description: description, product_category: 'Услуги',
      product_type: 'service', quantity: 1, contact: phone, city: email || 'Не указан' })
    await notifyOrder(`НОВАЯ ЗАЯВКА НА УСЛУГИ\nУслуга: ${title}\nТелефон: ${phone}\n${description}`)
    return NextResponse.json({ success: true, message: 'Заявка успешно отправлена' })
  } catch {
    return NextResponse.json({ error: 'Не удалось сохранить заявку. Попробуйте ещё раз.' }, { status: 500 })
  }
}
