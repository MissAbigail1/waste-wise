"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createBrowserClient } from "@supabase/ssr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { processPayment, formatPhoneNumber, type PaymentProvider } from "@/lib/payment-service"
import { ArrowLeft, CreditCard, Loader2 } from "lucide-react"
import Link from "next/link"

export default function MakePaymentPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [provider, setProvider] = useState<PaymentProvider>("orange_money")
  const [amount, setAmount] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      )

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        setError("Please log in to make a payment")
        setLoading(false)
        return
      }

      // Process payment
      const result = await processPayment({
        amount: Number.parseFloat(amount),
        phoneNumber: formatPhoneNumber(phoneNumber),
        provider,
        customerId: user.id,
        description: "Waste management subscription payment",
      })

      if (result.success) {
        // Record payment in database
        await supabase.from("payments").insert({
          customer_id: user.id,
          amount: Number.parseFloat(amount),
          payment_method: provider,
          payment_date: new Date().toISOString(),
          status: "completed",
          transaction_reference: result.transactionId,
        })

        setSuccess(true)
        setTimeout(() => {
          router.push("/customer/payments")
        }, 2000)
      } else {
        setError(result.message)
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-4 py-8">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CreditCard className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold">Payment Successful!</h2>
              <p className="text-muted-foreground">Your payment has been processed successfully.</p>
              <Button onClick={() => router.push("/customer/payments")}>View Payment History</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/customer/payments">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Make Payment</h1>
          <p className="text-muted-foreground">Pay for your waste management subscription</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (Le)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="1"
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter your mobile money number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
              />
              <p className="text-sm text-muted-foreground">
                Enter the phone number linked to your mobile money account
              </p>
            </div>

            {/* Payment Provider */}
            <div className="space-y-3">
              <Label>Payment Method</Label>
              <RadioGroup value={provider} onValueChange={(value) => setProvider(value as PaymentProvider)}>
                <div className="flex items-center space-x-2 border rounded-lg p-4">
                  <RadioGroupItem value="orange_money" id="orange" />
                  <Label htmlFor="orange" className="flex-1 cursor-pointer">
                    <div className="font-medium">Orange Money</div>
                    <div className="text-sm text-muted-foreground">Pay with Orange Money</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-4">
                  <RadioGroupItem value="afrimoney" id="afri" />
                  <Label htmlFor="afri" className="flex-1 cursor-pointer">
                    <div className="font-medium">Afrimoney</div>
                    <div className="text-sm text-muted-foreground">Pay with Afrimoney</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-4">
                  <RadioGroupItem value="qmoney" id="qmoney" />
                  <Label htmlFor="qmoney" className="flex-1 cursor-pointer">
                    <div className="font-medium">Qmoney</div>
                    <div className="text-sm text-muted-foreground">Pay with Qmoney</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">{error}</div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing Payment...
                </>
              ) : (
                <>
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pay Le {amount || "0"}
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Payment Info */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-3">Payment Information</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Payments are processed securely through mobile money providers</li>
            <li>• You will receive a confirmation SMS from your mobile money provider</li>
            <li>• Payment confirmation may take a few minutes to reflect in your account</li>
            <li>• Keep your transaction reference for future inquiries</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
