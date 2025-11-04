import { NextRequest, NextResponse } from 'next/server'

export async function POST(_request: NextRequest) {
  return NextResponse.json({
    success: false,
    message: 'Supabase has been removed from this project.',
    details: 'Database setup endpoint is disabled.',
  }, { status: 410 })
}

export async function GET(request: NextRequest) {
  return POST(request)
}