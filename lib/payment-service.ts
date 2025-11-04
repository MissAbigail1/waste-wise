// Payment service for mobile money integrations (Orange Money, Afrimoney, Qmoney)

export type PaymentProvider = "orange_money" | "afrimoney" | "qmoney"

export interface PaymentRequest {
  amount: number
  phoneNumber: string
  provider: PaymentProvider
  customerId: string
  subscriptionId?: string
  description: string
}

export interface PaymentResponse {
  success: boolean
  transactionId?: string
  message: string
  reference?: string
}

// Simulate mobile money payment processing
// In production, this would integrate with actual payment provider APIs
export async function processPayment(request: PaymentRequest): Promise<PaymentResponse> {
  try {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Simulate payment processing
    const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // In production, you would call the actual payment provider API here
    // For example:
    // - Orange Money API
    // - Afrimoney API
    // - Qmoney API

    return {
      success: true,
      transactionId,
      reference: transactionId,
      message: "Payment processed successfully",
    }
  } catch (error) {
    return {
      success: false,
      message: "Payment processing failed. Please try again.",
    }
  }
}

export function getProviderName(provider: PaymentProvider): string {
  const names = {
    orange_money: "Orange Money",
    afrimoney: "Afrimoney",
    qmoney: "Qmoney",
  }
  return names[provider]
}

export function formatPhoneNumber(phone: string): string {
  // Format Sierra Leone phone numbers
  // Remove any non-digit characters
  const cleaned = phone.replace(/\D/g, "")

  // Add country code if not present
  if (!cleaned.startsWith("232")) {
    return `232${cleaned}`
  }

  return cleaned
}
