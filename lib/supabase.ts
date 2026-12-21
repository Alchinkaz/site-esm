// The existing content service uses this small query interface against the local API.
type Filter = { field: string; value: unknown; operator: 'eq' | 'neq' }
export type QuerySpec = {
  operation: 'read' | 'insert' | 'update' | 'delete' | 'upsert'
  filters: Filter[]
  selection: string
  order?: { field: string; ascending: boolean }
  limit?: number
  single?: boolean
  values?: unknown
}

type QueryResult = { data: any; error: { message: string } | null }

class Query implements PromiseLike<QueryResult> {
  private spec: QuerySpec = { operation: 'read', filters: [], selection: '*' }
  constructor(private table: string) {}
  select(selection = '*') { this.spec.selection = selection; return this }
  eq(field: string, value: unknown) { this.spec.filters.push({ field, value, operator: 'eq' }); return this }
  neq(field: string, value: unknown) { this.spec.filters.push({ field, value, operator: 'neq' }); return this }
  order(field: string, options?: { ascending?: boolean }) { this.spec.order = { field, ascending: options?.ascending ?? true }; return this }
  limit(limit: number) { this.spec.limit = limit; return this }
  single() { this.spec.single = true; return this }
  insert(values: unknown) { this.spec.operation = 'insert'; this.spec.values = values; return this }
  update(values: unknown) { this.spec.operation = 'update'; this.spec.values = values; return this }
  delete() { this.spec.operation = 'delete'; return this }
  upsert(values: unknown, _options?: { onConflict?: string }) { this.spec.operation = 'upsert'; this.spec.values = values; return this }
  private async run(): Promise<QueryResult> {
    try {
      const response = await fetch(`/api/data/${this.table}`, {
        method: 'POST', credentials: 'same-origin', cache: 'no-store',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(this.spec),
      })
      return await response.json()
    } catch {
      return { data: null, error: { message: 'Ошибка соединения с сервером' } }
    }
  }
  then<TResult1 = QueryResult, TResult2 = never>(
    fulfilled?: ((value: QueryResult) => TResult1 | PromiseLike<TResult1>) | null,
    rejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): Promise<TResult1 | TResult2> {
    return this.run().then(fulfilled, rejected)
  }
}

export const supabase = { from: (table: string) => new Query(table) }
