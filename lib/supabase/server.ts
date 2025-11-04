'use server'

// Supabase removed: provide a minimal stub so pages compile without external deps.
// Returns a fake client with minimal methods used across the app.

type QueryResult<T = any> = {
  data?: T[] | T | null
  count?: number | null
  error?: null | { message: string }
}

type QueryBuilder = {
  select: (cols?: string, opts?: any) => Promise<QueryResult>
  eq: (col: string, val: any) => QueryBuilder
  gte: (col: string, val: any) => QueryBuilder
  lt: (col: string, val: any) => QueryBuilder
  order: (col: string, opts?: any) => QueryBuilder
  limit: (n: number) => QueryBuilder
  single: () => Promise<QueryResult>
}

type StubClient = {
  auth: {
    getUser: () => Promise<{ data: { user: { id: string; email: string } | null }; error: null }>
  }
  from: (table: string) => QueryBuilder
}

function makeBuilder(): QueryBuilder {
  return {
    select: async () => ({ data: [], count: 0, error: null }),
    eq: () => makeBuilder(),
    gte: () => makeBuilder(),
    lt: () => makeBuilder(),
    order: () => makeBuilder(),
    limit: () => makeBuilder(),
    single: async () => ({ data: null, count: null, error: null }),
  }
}

export async function createClient(): Promise<StubClient> {
  return {
    auth: {
      // Return a stub user to prevent null assertions from crashing
      getUser: async () => ({ data: { user: { id: 'stub-user', email: 'stub@example.com' } }, error: null }),
    },
    from: () => makeBuilder(),
  }
}

export async function createServerClient(): Promise<StubClient> {
  return createClient()
}
