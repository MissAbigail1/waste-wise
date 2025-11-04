import { NextResponse } from "next/server"
// import { createServerClient } from "@/lib/supabase/server"
// import { sendCollectionReminder, sendPaymentReminder } from "@/lib/notification-service"

export async function POST(request: Request) {
  // Supabase removed: disable notifications endpoint
  return NextResponse.json({ error: "Notifications endpoint disabled (auth removed)" }, { status: 410 })
  try {
    const supabase = await createServerClient()
    const body = await request.json()
    const { type, customerId, collectionDate, amount, dueDate } = body

    // Verify admin authentication
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()

    if (profile?.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    let result

    if (type === "collection") {
      result = await sendCollectionReminder(customerId, new Date(collectionDate), ["email", "sms"])
    } else if (type === "payment") {
      result = await sendPaymentReminder(customerId, amount, new Date(dueDate), ["email", "sms"])
    } else {
      return NextResponse.json({ error: "Invalid notification type" }, { status: 400 })
    }

    return NextResponse.json({ success: true, result })
  } catch (error) {
    console.error("[v0] Error sending notification:", error)
    return NextResponse.json({ error: "Failed to send notification" }, { status: 500 })
  }
}
