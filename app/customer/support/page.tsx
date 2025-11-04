"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { createClient } from "@/lib/supabase/client"
import { HelpCircle, MessageSquare, Clock } from "lucide-react"

export default function SupportPage() {
  const [inquiries, setInquiries] = useState<any[]>([])
  const [formData, setFormData] = useState({ subject: "", message: "" })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const supabase = createClient()

  useEffect(() => {
    fetchInquiries()
  }, [])

  const fetchInquiries = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const { data: customer } = await supabase.from("customers").select("id").eq("user_id", user!.id).single()

    const { data } = await supabase
      .from("inquiries")
      .select("*")
      .eq("customer_id", customer!.id)
      .order("created_at", { ascending: false })

    setInquiries(data || [])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      const { data: customer } = await supabase.from("customers").select("id").eq("user_id", user!.id).single()

      const { error } = await supabase.from("inquiries").insert({
        customer_id: customer!.id,
        subject: formData.subject,
        message: formData.message,
        status: "open",
      })

      if (error) throw error

      setMessage({ type: "success", text: "Your inquiry has been submitted successfully!" })
      setFormData({ subject: "", message: "" })
      fetchInquiries()
    } catch (error: any) {
      setMessage({ type: "error", text: error.message })
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-blue-500/10 text-blue-700 border-blue-500/20"
      case "in_progress":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20"
      case "resolved":
        return "bg-green-500/10 text-green-700 border-green-500/20"
      case "closed":
        return "bg-gray-500/10 text-gray-700 border-gray-500/20"
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20"
    }
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold">Support</h1>
        <p className="text-muted-foreground mt-1">Get help with your waste management services</p>
      </div>

      {/* Submit New Inquiry */}
      <Card>
        <CardHeader>
          <CardTitle>Submit a New Inquiry</CardTitle>
          <CardDescription>Our support team will respond within 24 hours</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                placeholder="Brief description of your issue"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Provide details about your inquiry..."
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>

            {message && (
              <div
                className={`p-4 rounded-lg ${message.type === "success" ? "bg-green-500/10 text-green-700" : "bg-red-500/10 text-red-700"}`}
              >
                {message.text}
              </div>
            )}

            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Submitting..." : "Submit Inquiry"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Previous Inquiries */}
      <Card>
        <CardHeader>
          <CardTitle>Your Inquiries</CardTitle>
          <CardDescription>Track the status of your support requests</CardDescription>
        </CardHeader>
        <CardContent>
          {inquiries.length > 0 ? (
            <div className="space-y-4">
              {inquiries.map((inquiry) => (
                <div key={inquiry.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded">
                        <MessageSquare className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{inquiry.subject}</h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                          <Clock className="h-3 w-3" />
                          {new Date(inquiry.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(inquiry.status)}>{inquiry.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{inquiry.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <HelpCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Inquiries Yet</h3>
              <p className="text-muted-foreground">Submit your first inquiry using the form above</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
