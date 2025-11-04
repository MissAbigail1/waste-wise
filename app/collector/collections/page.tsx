"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createClient } from "@/lib/supabase/client"
import { useRouter, useSearchParams } from "next/navigation"
import { MapPin, CheckCircle, Weight } from "lucide-react"

export default function CollectionsPage() {
  const [collection, setCollection] = useState<any>(null)
  const [weight, setWeight] = useState("")
  const [notes, setNotes] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const supabase = createClient()
  const router = useRouter()
  const searchParams = useSearchParams()
  const collectionId = searchParams.get("id")

  useEffect(() => {
    if (collectionId) {
      fetchCollection()
    }
  }, [collectionId])

  const fetchCollection = async () => {
    const { data } = await supabase
      .from("collections")
      .select("*, customers(company_name, company_address)")
      .eq("id", collectionId)
      .single()

    setCollection(data)
    setNotes(data?.notes || "")
  }

  const handleStartCollection = async () => {
    setIsLoading(true)
    try {
      const { error } = await supabase.from("collections").update({ status: "in_progress" }).eq("id", collectionId)

      if (error) throw error
      fetchCollection()
      setMessage({ type: "success", text: "Collection started!" })
    } catch (error: any) {
      setMessage({ type: "error", text: error.message })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCompleteCollection = async () => {
    if (!weight) {
      setMessage({ type: "error", text: "Please enter the weight collected" })
      return
    }

    setIsLoading(true)
    try {
      const { error } = await supabase
        .from("collections")
        .update({
          status: "completed",
          weight_kg: Number.parseFloat(weight),
          notes: notes,
          completed_at: new Date().toISOString(),
        })
        .eq("id", collectionId)

      if (error) throw error
      setMessage({ type: "success", text: "Collection completed successfully!" })
      setTimeout(() => router.push("/collector"), 2000)
    } catch (error: any) {
      setMessage({ type: "error", text: error.message })
    } finally {
      setIsLoading(false)
    }
  }

  if (!collection) {
    return (
      <div className="p-6">
        <p>Loading collection details...</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold">Collection Details</h1>
        <p className="text-muted-foreground mt-1">Manage this waste collection</p>
      </div>

      {/* Collection Info */}
      <Card>
        <CardHeader>
          <CardTitle>Location Information</CardTitle>
          <CardDescription>Customer details and collection requirements</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="bg-primary/10 p-3 rounded-lg">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">{collection.customers?.company_name}</h3>
              <p className="text-muted-foreground">{collection.customers?.company_address}</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 pt-4 border-t">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Scheduled Time</p>
              <p className="font-medium">{collection.scheduled_time || "Not specified"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Bin Types</p>
              <p className="font-medium">{collection.bin_types?.join(", ") || "N/A"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Collection Form */}
      {collection.status !== "completed" && (
        <Card>
          <CardHeader>
            <CardTitle>Complete Collection</CardTitle>
            <CardDescription>Record collection details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="weight">Weight Collected (kg)</Label>
              <div className="flex items-center gap-2">
                <Weight className="h-4 w-4 text-muted-foreground" />
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="Enter weight in kg"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Add any notes about this collection..."
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            {message && (
              <div
                className={`p-4 rounded-lg ${message.type === "success" ? "bg-green-500/10 text-green-700" : "bg-red-500/10 text-red-700"}`}
              >
                {message.text}
              </div>
            )}

            <div className="flex gap-3">
              {collection.status === "scheduled" && (
                <Button onClick={handleStartCollection} disabled={isLoading} variant="outline">
                  {isLoading ? "Starting..." : "Start Collection"}
                </Button>
              )}
              <Button onClick={handleCompleteCollection} disabled={isLoading} className="gap-2">
                <CheckCircle className="h-4 w-4" />
                {isLoading ? "Completing..." : "Complete Collection"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {collection.status === "completed" && (
        <Card className="border-green-500/20 bg-green-500/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-green-500 p-3 rounded-full">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Collection Completed</h3>
                <p className="text-sm text-muted-foreground">
                  Weight: {collection.weight_kg} kg • Completed at {new Date(collection.completed_at).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
