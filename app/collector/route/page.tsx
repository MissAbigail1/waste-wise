import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Navigation, Clock, Package } from "lucide-react"
import Link from "next/link"

export default async function RoutePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: collector } = await supabase.from("collectors").select("id").eq("user_id", user!.id).single()

  const today = new Date().toISOString().split("T")[0]
  const { data: collections } = await supabase
    .from("collections")
    .select("*, customers(company_name, company_address, company_size)")
    .eq("collector_id", collector!.id)
    .eq("scheduled_date", today)
    .order("scheduled_time", { ascending: true })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-700 border-green-500/20"
      case "in_progress":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20"
      case "scheduled":
        return "bg-blue-500/10 text-blue-700 border-blue-500/20"
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20"
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Today's Route</h1>
          <p className="text-muted-foreground mt-1">
            {collections?.length || 0} collections scheduled for {new Date().toLocaleDateString()}
          </p>
        </div>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Navigation className="h-4 w-4" />
          Open in Maps
        </Button>
      </div>

      {/* Route Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Route Summary</CardTitle>
          <CardDescription>Overview of today's collections</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500/10 p-3 rounded-lg">
                <MapPin className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Stops</p>
                <p className="text-2xl font-bold">{collections?.length || 0}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-green-500/10 p-3 rounded-lg">
                <Package className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{collections?.filter((c) => c.status === "completed").length || 0}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-yellow-500/10 p-3 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Remaining</p>
                <p className="text-2xl font-bold">{collections?.filter((c) => c.status !== "completed").length || 0}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Collection List */}
      {collections && collections.length > 0 ? (
        <div className="space-y-4">
          {collections.map((collection, index) => (
            <Card key={collection.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <span className="font-bold text-primary">{index + 1}</span>
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-lg">{collection.customers?.company_name}</h3>
                        <Badge className={getStatusColor(collection.status)}>{collection.status}</Badge>
                      </div>

                      <div className="grid gap-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{collection.customers?.company_address}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{collection.scheduled_time || "Time TBD"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Package className="h-4 w-4" />
                          <span>Bins: {collection.bin_types?.join(", ") || "N/A"}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    {collection.status !== "completed" && (
                      <Button asChild>
                        <Link href={`/collector/collections?id=${collection.id}`}>
                          {collection.status === "in_progress" ? "Continue" : "Start Collection"}
                        </Link>
                      </Button>
                    )}
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Navigation className="h-4 w-4" />
                      Navigate
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <MapPin className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Collections Today</h3>
            <p className="text-muted-foreground text-center">You don't have any collections scheduled for today</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
