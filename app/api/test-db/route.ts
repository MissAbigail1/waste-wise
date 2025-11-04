import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Supabase has been removed from this project.',
    details: 'Database connectivity tests are disabled.',
    timestamp: new Date().toISOString(),
  })
}