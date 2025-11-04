import { NextResponse } from "next/server"
import { createServerClient } from "@/lib/supabase/server"
import { sendCollectionReminder, sendPaymentReminder } from "@/lib/notification-service"

// This endpoint would be called by a cron job to send automated reminders
export async function GET(request: Request) {
  try {
    const supabase = await createServerClient()

    // Verify cron secret (in production, use a secret key)
    const authHeader = request.headers.get("authorization")
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(0, 0, 0, 0)

    const dayAfterTomorrow = new Date(tomorrow)
    dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1)

    // Find collections scheduled for tomorrow
    const { data: upcomingCollections } = await supabase
      .from("collections")
      .select("*, customer:profiles!collections_customer_id_fkey(id, email, phone)")
      .eq("status", "scheduled")
      .gte("scheduled_date", tomorrow.toISOString())
      .lt("scheduled_date", dayAfterTomorrow.toISOString())

    // Send collection reminders
    const collectionReminders = await Promise.all(
      (upcomingCollections || []).map((collection) =>
        sendCollectionReminder(collection.customer_id, new Date(collection.scheduled_date), ["email", "sms"]),
      ),
    )

    // Find payments due in 3 days
    const threeDaysFromNow = new Date()
    threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3)

    const { data: upcomingPayments } = await supabase
      .from("subscriptions")
      .select("*, customer:profiles!subscriptions_customer_id_fkey(id, email, phone)")
      .eq("status", "active")
      .lte("next_billing_date", threeDaysFromNow.toISOString())

    // Send payment reminders
    const paymentReminders = await Promise.all(
      (upcomingPayments || []).map((subscription) =>
        sendPaymentReminder(subscription.customer_id, subscription.price, new Date(subscription.next_billing_date), [
          "email",
          "sms",
        ]),
      ),
    )

    return NextResponse.json({
      success: true,
      collectionReminders: collectionReminders.length,
      paymentReminders: paymentReminders.length,
    })
  } catch (error) {
    console.error("[v0] Error in automated reminders:", error)
    return NextResponse.json({ error: "Failed to process automated reminders" }, { status: 500 })
  }
}
