"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { CalendarIcon } from "lucide-react"

const binTypes = [
  { id: "green", label: "Green Bin (Organic Waste)", color: "bg-green-500" },
  { id: "blue", label: "Blue Bin (Recyclables)", color: "bg-blue-500" },
  { id: "yellow", label: "Yellow Bin (General Waste)", color: "bg-yellow-500" },
]

export default function ScheduleCollectionPage() {
  const [date, setDate] = useState<Date>()
  const [selectedBins, setSelectedBins] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleSchedule = async () => {
    if (!date || selectedBins.length === 0) {
      setError("Please select a date and at least one bin type")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      const { data: customer } = await supabase.from("customers").select("id").eq("user_id", user!.id).single()

      const { error: insertError } = await supabase.from("collections").insert({
        customer_id: customer!.id,
        scheduled_date: date.toISOString().split("T")[0],
        bin_types: selectedBins,
        status: "scheduled",
      })

      if (insertError) throw insertError

      router.push("/customer")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Schedule Collection</h1>
        <p className="text-muted-foreground mt-1">Choose a date and bin types for your waste pickup</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Select Date</CardTitle>
            <CardDescription>Choose when you want your waste collected</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(date) => date < new Date()}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Select Bin Types</CardTitle>
            <CardDescription>Choose which bins need to be collected</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {binTypes.map((bin) => (
              <div key={bin.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                <Checkbox
                  id={bin.id}
                  checked={selectedBins.includes(bin.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedBins([...selectedBins, bin.id])
                    } else {
                      setSelectedBins(selectedBins.filter((b) => b !== bin.id))
                    }
                  }}
                />
                <div className="flex items-center gap-3 flex-1">
                  <div className={`w-4 h-4 rounded ${bin.color}`} />
                  <Label htmlFor={bin.id} className="cursor-pointer">
                    {bin.label}
                  </Label>
                </div>
              </div>
            ))}

            {date && (
              <div className="mt-6 p-4 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-2">Collection Summary</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarIcon className="h-4 w-4" />
                  <span>
                    {date.toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Bins: {selectedBins.length > 0 ? selectedBins.join(", ") : "None selected"}
                </p>
              </div>
            )}

            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button
              className="w-full mt-4"
              onClick={handleSchedule}
              disabled={isLoading || !date || selectedBins.length === 0}
            >
              {isLoading ? "Scheduling..." : "Schedule Collection"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
