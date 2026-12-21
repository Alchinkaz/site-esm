import { NextRequest, NextResponse } from 'next/server'
import { executeQuery, getSessionUser, StoreError } from '@/lib/esm-store'

export const runtime = 'nodejs'

export async function POST(request: NextRequest, { params }: { params: Promise<{ table: string }> }) {
  try {
    if (!request.headers.get('content-type')?.includes('application/json')) throw new StoreError('Ожидается JSON', 415)
    const { table } = await params
    const query = await request.json()
    const user = getSessionUser(request.cookies.get('esm_session')?.value)
    return NextResponse.json({ data: executeQuery(table, query, user), error: null })
  } catch (error) {
    const status = error instanceof StoreError ? error.status : 500
    if (status === 500) console.error('ESM data operation failed', error instanceof Error ? error.message : 'unknown')
    return NextResponse.json({ data: null, error: { message: error instanceof StoreError ? error.message : 'Ошибка базы данных' } }, { status })
  }
}
