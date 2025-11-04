import { NextResponse } from "next/server"
// import { createServerClient } from "@/lib/supabase/server"

// Webhook endpoint for payment provider callbacks
export async function POST(request: Request) {
  // Supabase removed: disable payment webhook endpoint
  return NextResponse.json({ error: "Payment webhook disabled (auth removed)" }, { status: 410 })
  try {
    const body = await request.json()
    const { transactionId, status, amount, customerId, provider } = body

    // Verify webhook signature (in production, verify the request is from the payment provider)
    const signature = request.headers.get("x-webhook-signature")
    // Add signature verification logic here

    const supabase = await createServerClient()

    // Update payment status in database
    const { error } = await supabase
      .from("payments")
      .update({
        status: status === "success" ? "completed" : "failed",
        updated_at: new Date().toISOString(),
      })
      .eq("transaction_reference", transactionId)

    if (error) {
      console.error("[v0] Error updating payment:", error)
      return NextResponse.json({ error: "Failed to update payment" }, { status: 500 })
    }

    // If payment successful, update subscription status
    if (status === "success") {
      await supabase
        .from("subscriptions")
        .update({
          status: "active",
          last_payment_date: new Date().toISOString(),
        })
        .eq("customer_id", customerId)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Webhook error:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}
