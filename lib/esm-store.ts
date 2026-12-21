import 'server-only'
import { createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import seed from './esm-seed.json'
import type { QuerySpec } from './supabase'

type Row = Record<string, any> & { id: string }
const publicTables = Object.keys(seed)
const tables = new Set([...publicTables, 'users', 'orders'])
const singletonTables = new Set(['homepage', 'contacts', 'about', 'services_data', 'shop', 'blog', 'projects_page'])
const permissions: Record<string, string> = {
  users: 'users', orders: 'orders', categories: 'products', brands: 'products', products: 'products',
  shop: 'products', homepage: 'homepage', news: 'homepage', blog: 'homepage', projects: 'homepage',
  projects_page: 'homepage', contacts: 'contacts', about: 'about', services: 'services', services_data: 'services',
}
const sessionDuration = 12 * 60 * 60 * 1000
let connection: DatabaseSync | undefined

export class StoreError extends Error {
  constructor(message: string, readonly status = 400) { super(message) }
}

function hashPassword(password: string) {
  if (password.length < 8 || password.length > 256) throw new StoreError('Пароль должен содержать от 8 до 256 символов')
  const salt = randomBytes(16).toString('hex')
  return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`
}
function matchesPassword(password: string, stored: unknown) {
  if (typeof stored !== 'string' || password.length > 256) return false
  const [salt, digest] = stored.split(':')
  if (!salt || !digest || digest.length !== 128) return false
  return timingSafeEqual(scryptSync(password, salt, 64), Buffer.from(digest, 'hex'))
}
const tokenHash = (token: string) => createHash('sha256').update(token).digest('hex')
const now = () => new Date().toISOString()

function db(): DatabaseSync {
  if (connection) return connection
  const directory = process.env.ESM_DATA_DIR || join(process.cwd(), '.esm-data')
  mkdirSync(directory, { recursive: true, mode: 0o700 })
  const database = new DatabaseSync(join(directory, 'esm.sqlite'))
  database.exec(`PRAGMA busy_timeout=10000; PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS records (table_name TEXT NOT NULL, id TEXT NOT NULL, body TEXT NOT NULL, PRIMARY KEY(table_name,id));
    CREATE TABLE IF NOT EXISTS meta (name TEXT PRIMARY KEY);
    CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires INTEGER NOT NULL);`)
  database.exec('BEGIN IMMEDIATE')
  try {
    if (!database.prepare('SELECT 1 FROM meta WHERE name=?').get('seeded')) {
      const insert = database.prepare('INSERT INTO records VALUES (?,?,?)')
      for (const [table, rows] of Object.entries(seed)) {
        for (const row of rows) insert.run(table, row.id, JSON.stringify(row))
      }
      const password = process.env.ESM_ADMIN_PASSWORD
      if (!password) throw new Error('ESM_ADMIN_PASSWORD must be configured before first start')
      const user = {
        id: randomUUID(), username: 'admin', password: hashPassword(password), role: 'superadmin',
        permissions: Object.fromEntries(Object.values(permissions).map(key => [key, true])), created_at: now(),
      }
      insert.run('users', user.id, JSON.stringify(user))
      database.prepare('INSERT INTO meta VALUES (?)').run('seeded')
    }
    database.exec('COMMIT')
    connection = database
    return database
  } catch (error) {
    database.exec('ROLLBACK'); database.close(); throw error
  }
}

function read(table: string): Row[] {
  return db().prepare('SELECT body FROM records WHERE table_name=?').all(table).map(row => JSON.parse(String(row.body)))
}
function find(table: string, id: unknown): Row | undefined {
  if (typeof id !== "string") return undefined
  const result = db().prepare('SELECT body FROM records WHERE table_name=? AND id=?').get(table, id)
  return result ? JSON.parse(String(result.body)) : undefined
}
function write(table: string, row: Row, insertOnly = false) {
  db().prepare(insertOnly ? 'INSERT INTO records VALUES (?,?,?)' :
    'INSERT INTO records VALUES (?,?,?) ON CONFLICT(table_name,id) DO UPDATE SET body=excluded.body').run(table, row.id, JSON.stringify(row))
}
function transaction<T>(action: () => T): T {
  const database = db()
  database.exec('BEGIN IMMEDIATE')
  try { const result = action(); database.exec('COMMIT'); return result }
  catch (error) { database.exec('ROLLBACK'); throw error }
}
function publicUser(user: Row) {
  const { password: _password, ...visible } = user
  return visible
}
export function getSessionUser(token?: string): Row | undefined {
  if (!token || token.length !== 64) return undefined
  const session = db().prepare('SELECT user_id FROM sessions WHERE token=? AND expires>?').get(tokenHash(token), Date.now())
  return session ? find('users', String(session.user_id)) : undefined
}
export function sessionIdentity(token?: string) {
  const user = getSessionUser(token)
  return user ? publicUser(user) : null
}
export function authenticate(username: string, password: string) {
  const user = read('users').find(row => row.username === username)
  if (!user || !matchesPassword(password, user.password)) return null
  const token = randomBytes(32).toString('hex')
  transaction(() => {
    write('users', { ...user, last_login: now() })
    db().prepare('DELETE FROM sessions WHERE expires<=?').run(Date.now())
    db().prepare('INSERT INTO sessions VALUES (?,?,?)').run(tokenHash(token), user.id, Date.now() + sessionDuration)
  })
  return { token, user: publicUser({ ...user, last_login: now() }) }
}
export function revokeSession(token?: string) {
  if (token) db().prepare('DELETE FROM sessions WHERE token=?').run(tokenHash(token))
}
export function changePassword(user: Row, current: string, next: string) {
  transaction(() => {
    const latest = find('users', user.id)
    if (!latest || !matchesPassword(current, latest.password)) throw new StoreError('Неверный текущий пароль', 403)
    write('users', { ...latest, password: hashPassword(next) })
    db().prepare('DELETE FROM sessions WHERE user_id=?').run(user.id)
  })
}
export function switchUser(actor: Row, token: string, id: string) {
  if (actor.role !== 'superadmin') throw new StoreError('Недостаточно прав', 403)
  const user = find('users', id)
  if (!user) throw new StoreError('Пользователь не найден', 404)
  transaction(() => {
    write('users', { ...user, last_login: now() })
    db().prepare('UPDATE sessions SET user_id=? WHERE token=?').run(user.id, tokenHash(token))
  })
  return publicUser(user)
}

function allowed(user: Row | undefined, table: string) {
  return Boolean(user && (user.role === 'superadmin' || user.permissions?.[permissions[table]] === true))
}
function withSelection(table: string, row: Row, selection: string) {
  if (table === 'users') return publicUser(row)
  if (selection === 'id') return { id: row.id }
  if (table === 'products' && selection.includes('category_data')) {
    const category = find('categories', row.category)
    const brand = find('brands', row.brand)
    return { ...row, category_data: category ? { id: category.id, name: category.name } : null,
      brand_data: brand ? { id: brand.id, name: brand.name } : null }
  }
  return row
}
function asObject(value: unknown): Record<string, any> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new StoreError('Некорректные данные')
  return Object.fromEntries(Object.entries(value).filter(([key]) => !['__proto__','constructor','prototype'].includes(key)))
}
function updatedRow(table: string, input: unknown, previous?: Row): Row {
  const values = asObject(input)
  if (previous && values.id && values.id !== previous.id) throw new StoreError('Нельзя изменить идентификатор')
  if (table === 'users') {
    if (values.password) values.password = hashPassword(String(values.password))
    else if (previous) delete values.password
    else throw new StoreError('Укажите пароль')
    if (values.role && !['admin','superadmin'].includes(values.role)) throw new StoreError('Некорректная роль')
    const username = values.username ?? previous?.username
    if (typeof username !== 'string' || !username.trim() || read('users').some(row => row.username === username && row.id !== previous?.id)) {
      throw new StoreError('Имя пользователя занято или некорректно')
    }
  }
  const id = previous?.id || values.id || randomUUID()
  if (typeof id !== 'string' || id.length > 128) throw new StoreError('Некорректный идентификатор')
  return { created_at: now(), ...previous, ...values, id, updated_at: now() }
}
function format(table: string, rows: Row[], query: QuerySpec) {
  const values = rows.map(row => withSelection(table, row, query.selection || '*'))
  if (query.single) {
    if (values.length !== 1) throw new StoreError('Запись не найдена', 404)
    return values[0]
  }
  return values
}
export function executeQuery(table: string, query: QuerySpec, user?: Row) {
  if (!tables.has(table)) throw new StoreError('Раздел не найден', 404)
  if (!query || !['read','insert','update','delete','upsert'].includes(query.operation) || !Array.isArray(query.filters) || query.filters.length > 20) {
    throw new StoreError('Некорректный запрос')
  }
  if (query.filters.some(filter => !filter || !['eq','neq'].includes(filter.operator) || typeof filter.field !== 'string')) throw new StoreError('Некорректный фильтр')
  const matches = (row: Row) => query.filters.every(filter => filter.operator === 'eq' ? row[filter.field] === filter.value : row[filter.field] !== filter.value)
  if (query.operation === 'read') {
    if (!publicTables.includes(table) && !allowed(user, table)) throw new StoreError('Требуется авторизация', 401)
    let rows = read(table).filter(matches)
    if (['news','projects'].includes(table) && !allowed(user, table)) rows = rows.filter(row => row.published === true)
    if (query.order && typeof query.order.field === 'string') {
      const { field, ascending } = query.order
      rows.sort((a,b) => String(a[field] ?? '').localeCompare(String(b[field] ?? '')) * (ascending ? 1 : -1))
    }
    if (Number.isInteger(query.limit) && query.limit! >= 0) rows = rows.slice(0, query.limit)
    return format(table, rows, query)
  }
  if (!allowed(user, table) || (table === 'users' && user?.role !== 'superadmin')) throw new StoreError('Недостаточно прав', 403)
  return transaction(() => {
    const records = read(table).filter(matches)
    if (query.operation === 'delete') {
      if (table === 'users' && records.some(row => row.id === user?.id)) throw new StoreError('Нельзя удалить текущего пользователя')
      for (const row of records) {
        db().prepare('DELETE FROM records WHERE table_name=? AND id=?').run(table,row.id)
        if (table === 'users') db().prepare('DELETE FROM sessions WHERE user_id=?').run(row.id)
      }
      return format(table, records, query)
    }
    if (query.operation === 'update') {
      const rows = records.map(row => updatedRow(table, query.values, row))
      if (table === 'users' && rows.some(row => row.id === user?.id && row.role !== 'superadmin')) throw new StoreError('Нельзя снять собственные права суперадминистратора')
      for (const row of rows) write(table,row)
      return format(table, rows, query)
    }
    const inputs = Array.isArray(query.values) ? query.values : [query.values]
    const rows = inputs.map(input => {
      const values = asObject(input)
      const previous = query.operation === 'upsert' ? (values.id ? find(table,values.id) : singletonTables.has(table) ? read(table)[0] : undefined) : undefined
      const row = updatedRow(table, values, previous)
      write(table,row,query.operation === 'insert' || !previous)
      return row
    })
    return format(table, rows, query)
  })
}
export function recordOrder(fields: Record<string, any>) {
  return transaction(() => {
    const row = updatedRow('orders', { ...fields, status: 'new' })
    write('orders', row, true)
    return row.id
  })
}
export function serviceLabel(value: string) {
  return read('services').find(service => service.value === value)?.label || value
}
export function productDetails(id: string) {
  return find('products',id)
}
