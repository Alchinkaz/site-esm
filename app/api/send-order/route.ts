import { NextRequest, NextResponse } from 'next/server'
import { productDetails, recordOrder } from '@/lib/esm-store'
import { notifyOrder, textField } from '@/lib/esm-orders'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const productId = textField(body.productId,128)
    const product = productId ? productDetails(productId) : undefined
    const productName = textField(product?.title || body.productName,200)
    const phone = textField(body.phone,100)
    const city = textField(body.city,200)
    const quantity = Number(body.quantity)
    if (!productName || !phone || !city || !Number.isInteger(quantity) || quantity < 1 || quantity > 100000) {
      return NextResponse.json({ error: 'Проверьте обязательные поля заказа' }, { status: 400 })
    }
    const messenger = textField(body.messenger,100)
    const details = {
      product_id: productId || null, product_name: productName,
      product_description: textField(product?.description || body.productDescription),
      product_image: textField(product?.image || body.productImage),
      product_category: textField(body.productCategory,200), product_brand: textField(body.productBrand,200),
      product_type: 'production', quantity, contact: phone, city, messenger,
    }
    recordOrder(details)
    await notifyOrder(`НОВЫЙ ЗАКАЗ\nТовар: ${productName}\nКоличество: ${quantity}\nТелефон: ${phone}\nМессенджер: ${messenger}\nГород: ${city}`)
    return NextResponse.json({ success: true, message: 'Заказ успешно отправлен' })
  } catch {
    return NextResponse.json({ error: 'Не удалось сохранить заказ. Попробуйте ещё раз.' }, { status: 500 })
  }
}
