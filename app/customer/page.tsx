import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Package, Leaf, TrendingUp, AlertCircle } from "lucide-react"
import Link from "next/link"

export default async function CustomerDashboard() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: profile } = await supabase.from("profiles").select("*, customers(*)").eq("id", user!.id).single()

  const customer = profile?.customers?.[0]

  // Get upcoming collections
  const { data: upcomingCollections } = await supabase
    .from("collections")
    .select("*")
    .eq("customer_id", customer?.id)
    .eq("status", "scheduled")
    .order("scheduled_date", { ascending: true })
    .limit(3)

  // Get recent collections
  const { data: recentCollections } = await supabase
    .from("collections")
    .select("*")
    .eq("customer_id", customer?.id)
    .eq("status", "completed")
    .order("completed_at", { ascending: false })
    .limit(5)

  // Calculate total waste collected
  const totalWaste = recentCollections?.reduce((sum, col) => sum + (Number(col.weight_kg) || 0), 0) || 0

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Welcome back, {profile?.full_name}!</h1>
        <p className="text-muted-foreground mt-1">Here's your waste management overview</p>
      </div>

      {/* Onboarding Alert */}
      {!customer?.onboarding_completed && (
        <Card className="border-accent bg-accent/5">
          <CardContent className="flex items-start gap-4 pt-6">
            <AlertCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Complete Your Setup</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Finish setting up your account to start scheduling waste collections
              </p>
              <Button size="sm" className="mt-3" asChild>
                <Link href="/customer/settings">Complete Setup</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Next Collection</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {upcomingCollections?.[0]?.scheduled_date
                ? new Date(upcomingCollections[0].scheduled_date).toLocaleDateString()
                : "Not scheduled"}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {customer?.subscription_frequency || "Weekly"} collection
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Collections</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recentCollections?.length || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Waste Collected</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalWaste.toFixed(1)} kg</div>
            <p className="text-xs text-muted-foreground mt-1">Total this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Sustainability Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-success mt-1">+5% from last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Collections */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Upcoming Collections</CardTitle>
              <CardDescription>Your scheduled waste pickups</CardDescription>
            </div>
            <Button asChild>
              <Link href="/customer/schedule">Schedule New</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {upcomingCollections && upcomingCollections.length > 0 ? (
            <div className="space-y-4">
              {upcomingCollections.map((collection) => (
                <div key={collection.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">
                        {new Date(collection.scheduled_date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {collection.scheduled_time || "Time TBD"} • {collection.bin_types?.join(", ") || "All bins"}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No upcoming collections scheduled</p>
              <Button className="mt-4" asChild>
                <Link href="/customer/schedule">Schedule Collection</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Collections</CardTitle>
          <CardDescription>Your collection history</CardDescription>
        </CardHeader>
        <CardContent>
          {recentCollections && recentCollections.length > 0 ? (
            <div className="space-y-3">
              {recentCollections.map((collection) => (
                <div key={collection.id} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="bg-success/10 p-2 rounded">
                      <Package className="h-4 w-4 text-success" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{new Date(collection.completed_at).toLocaleDateString()}</p>
                      <p className="text-xs text-muted-foreground">
                        {collection.weight_kg ? `${collection.weight_kg} kg collected` : "Completed"}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-success font-medium">Completed</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No collection history yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
