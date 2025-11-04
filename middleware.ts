import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

// Supabase removed: pass through requests without session handling
export async function middleware(_request: NextRequest) {
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
