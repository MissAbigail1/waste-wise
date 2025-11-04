import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Package, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"

export default async function CollectorDashboard() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: profile } = await supabase.from("profiles").select("*, collectors(*)").eq("id", user!.id).single()

  const collector = profile?.collectors?.[0]

  // Get today's collections
  const today = new Date().toISOString().split("T")[0]
  const { data: todayCollections } = await supabase
    .from("collections")
    .select("*, customers(company_name, company_address)")
    .eq("collector_id", collector?.id)
    .eq("scheduled_date", today)
    .order("scheduled_time", { ascending: true })

  // Get statistics
  const { data: completedToday } = await supabase
    .from("collections")
    .select("*")
    .eq("collector_id", collector?.id)
    .eq("scheduled_date", today)
    .eq("status", "completed")

  const { data: allCompleted } = await supabase
    .from("collections")
    .select("*")
    .eq("collector_id", collector?.id)
    .eq("status", "completed")

  const totalWeight = allCompleted?.reduce((sum, col) => sum + (Number(col.weight_kg) || 0), 0) || 0

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Welcome back, {profile?.full_name}!</h1>
        <p className="text-muted-foreground mt-1">Here's your collection overview for today</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Today's Collections</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayCollections?.length || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">Scheduled pickups</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{completedToday?.length || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {todayCollections?.length
                ? `${Math.round(((completedToday?.length || 0) / todayCollections.length) * 100)}% complete`
                : "No collections"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Collections</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{allCompleted?.length || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Weight</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalWeight.toFixed(1)} kg</div>
            <p className="text-xs text-muted-foreground mt-1">Waste collected</p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Route */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Today's Route</CardTitle>
              <CardDescription>Your scheduled collections for today</CardDescription>
            </div>
            <Button asChild>
              <Link href="/collector/route">View Full Route</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {todayCollections && todayCollections.length > 0 ? (
            <div className="space-y-4">
              {todayCollections.slice(0, 5).map((collection) => (
                <div key={collection.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-lg ${collection.status === "completed" ? "bg-green-500/10" : "bg-primary/10"}`}
                    >
                      {collection.status === "completed" ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <MapPin className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{collection.customers?.company_name}</p>
                      <p className="text-sm text-muted-foreground">{collection.customers?.company_address}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {collection.scheduled_time || "Time TBD"} • {collection.bin_types?.join(", ")}
                      </p>
                    </div>
                  </div>
                  {collection.status !== "completed" && (
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/collector/collections?id=${collection.id}`}>Start</Link>
                    </Button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No collections scheduled for today</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
