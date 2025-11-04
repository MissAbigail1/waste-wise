import { NextResponse, type NextRequest } from 'next/server'

// Supabase removed: middleware becomes a no-op passthrough.
export async function updateSession(_request: NextRequest) {
  return NextResponse.next()
}
