import { createClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Package, Calendar, Weight, MapPin } from "lucide-react"
import Link from "next/link"

export default async function CollectionsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: customer } = await supabase.from("customers").select("id").eq("user_id", user!.id).single()

  const { data: collections } = await supabase
    .from("collections")
    .select("*, collectors(user_id, profiles(full_name))")
    .eq("customer_id", customer!.id)
    .order("scheduled_date", { ascending: false })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-700 border-green-500/20"
      case "scheduled":
        return "bg-blue-500/10 text-blue-700 border-blue-500/20"
      case "in_progress":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20"
      case "missed":
        return "bg-red-500/10 text-red-700 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20"
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Collections</h1>
          <p className="text-muted-foreground mt-1">View and manage your waste collection history</p>
        </div>
        <Button asChild>
          <Link href="/customer/schedule">Schedule New Collection</Link>
        </Button>
      </div>

      {collections && collections.length > 0 ? (
        <div className="grid gap-4">
          {collections.map((collection) => (
            <Card key={collection.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Package className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-lg">Collection #{collection.id.slice(0, 8).toUpperCase()}</h3>
                        <Badge className={getStatusColor(collection.status)}>{collection.status}</Badge>
                      </div>

                      <div className="grid gap-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>
                            Scheduled: {new Date(collection.scheduled_date).toLocaleDateString()} at{" "}
                            {collection.scheduled_time || "TBD"}
                          </span>
                        </div>

                        {collection.weight_kg && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Weight className="h-4 w-4" />
                            <span>Weight: {collection.weight_kg} kg</span>
                          </div>
                        )}

                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Package className="h-4 w-4" />
                          <span>Bins: {collection.bin_types?.join(", ") || "N/A"}</span>
                        </div>

                        {collection.collectors && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>Collector: {collection.collectors.profiles?.full_name || "Not assigned"}</span>
                          </div>
                        )}

                        {collection.notes && (
                          <p className="text-muted-foreground mt-2">
                            <span className="font-medium">Notes:</span> {collection.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {collection.status === "scheduled" && (
                    <Button variant="outline" size="sm">
                      Reschedule
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Package className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Collections Yet</h3>
            <p className="text-muted-foreground text-center mb-6">You haven't scheduled any waste collections yet</p>
            <Button asChild>
              <Link href="/customer/schedule">Schedule Your First Collection</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
