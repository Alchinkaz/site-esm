import { NextRequest, NextResponse } from 'next/server'
import { authenticate, changePassword, getSessionUser, revokeSession, sessionIdentity, StoreError, switchUser } from '@/lib/esm-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
const attempts = new Map<string, { count: number; until: number }>()
const cookie = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' as const, path: '/' }

export function GET(request: NextRequest) {
  const user = sessionIdentity(request.cookies.get('esm_session')?.value)
  return NextResponse.json({ user }, { status: user ? 200 : 401, headers: { 'Cache-Control': 'no-store' } })
}
export async function POST(request: NextRequest) {
  const token = request.cookies.get('esm_session')?.value
  try {
    if (!request.headers.get('content-type')?.includes('application/json')) throw new StoreError('Ожидается JSON', 415)
    const body = await request.json()
    if (body.action === 'login') {
      if (typeof body.username !== 'string' || typeof body.password !== 'string' || body.username.length > 128 || body.password.length > 256) throw new StoreError('Неверный логин или пароль', 401)
      const key = `${request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown'}:${body.username}`
      const prior = attempts.get(key)
      if (prior && prior.until > Date.now() && prior.count >= 8) throw new StoreError('Слишком много попыток. Повторите позже.', 429)
      const result = authenticate(body.username, body.password)
      if (!result) {
        for (const [id, attempt] of attempts) if (attempt.until <= Date.now()) attempts.delete(id)
        attempts.set(key, { count: (prior && prior.until > Date.now() ? prior.count : 0) + 1, until: Date.now() + 15 * 60 * 1000 })
        throw new StoreError('Неверный логин или пароль', 401)
      }
      attempts.delete(key)
      revokeSession(token)
      const response = NextResponse.json({ user: result.user })
      response.cookies.set('esm_session', result.token, { ...cookie, maxAge: 12 * 60 * 60 })
      return response
    }
    if (body.action === 'logout') {
      revokeSession(token)
      const response = NextResponse.json({ success: true })
      response.cookies.set('esm_session', '', { ...cookie, maxAge: 0 })
      return response
    }
    const user = getSessionUser(token)
    if (!user || !token) throw new StoreError('Требуется авторизация', 401)
    if (body.action === 'switch') return NextResponse.json({ user: switchUser(user, token, String(body.id || '')) })
    if (body.action === 'password') {
      changePassword(user, String(body.currentPassword || ''), String(body.newPassword || ''))
      const response = NextResponse.json({ success: true })
      response.cookies.set('esm_session', '', { ...cookie, maxAge: 0 })
      return response
    }
    throw new StoreError('Некорректное действие')
  } catch (error) {
    return NextResponse.json({ error: error instanceof StoreError ? error.message : 'Ошибка авторизации' }, { status: error instanceof StoreError ? error.status : 500 })
  }
}
