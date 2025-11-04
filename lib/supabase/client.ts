'use client'

// Supabase removed: provide a minimal stub so client-side pages compile.
// Returns a fake client that reports auth disabled.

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
    signInWithPassword: (args: any) => Promise<{ data: { session: null; user: null }; error: { message: string } }>
    signUp: (args: any) => Promise<{ data: { user: null }; error: { message: string } }>
    resetPasswordForEmail: (email: string) => Promise<{ data: null; error: { message: string } }>
    verifyOtp: (args: any) => Promise<{ data: null; error: { message: string } }>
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

export function createClient(): StubClient {
  return {
    auth: {
      signInWithPassword: async () => ({ data: { session: null, user: null }, error: { message: 'Auth disabled (Supabase removed)' } }),
      signUp: async () => ({ data: { user: null }, error: { message: 'Auth disabled (Supabase removed)' } }),
      resetPasswordForEmail: async () => ({ data: null, error: { message: 'Auth disabled (Supabase removed)' } }),
      verifyOtp: async () => ({ data: null, error: { message: 'Auth disabled (Supabase removed)' } }),
      getUser: async () => ({ data: { user: { id: 'stub-user', email: 'stub@example.com' } }, error: null }),
    },
    from: () => makeBuilder(),
  }
}
