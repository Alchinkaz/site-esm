import 'server-only'

export function textField(value: unknown, limit = 2000) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : ''
}

export async function notifyOrder(message: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chat = process.env.TELEGRAM_CHAT_ID
  if (!token || !chat) return
  try {
    const result = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text: message.slice(0,4096) }), signal: AbortSignal.timeout(8000),
    })
    if (!result.ok) console.error('Telegram notification failed', result.status)
  } catch {
    console.error('Telegram notification unavailable')
  }
}
