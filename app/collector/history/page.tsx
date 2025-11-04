import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, Calendar, Weight, MapPin } from "lucide-react"

export default async function HistoryPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: collector } = await supabase.from("collectors").select("id").eq("user_id", user!.id).single()

  const { data: collections } = await supabase
    .from("collections")
    .select("*, customers(company_name, company_address)")
    .eq("collector_id", collector!.id)
    .order("scheduled_date", { ascending: false })
    .limit(50)

  const completedCollections = collections?.filter((c) => c.status === "completed") || []
  const totalWeight = completedCollections.reduce((sum, col) => sum + (Number(col.weight_kg) || 0), 0)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Collection History</h1>
        <p className="text-muted-foreground mt-1">View your past collections and performance</p>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Collections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{completedCollections.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Weight</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalWeight.toFixed(1)} kg</div>
            <p className="text-xs text-muted-foreground mt-1">Waste collected</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Weight</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {completedCollections.length > 0 ? (totalWeight / completedCollections.length).toFixed(1) : 0} kg
            </div>
            <p className="text-xs text-muted-foreground mt-1">Per collection</p>
          </CardContent>
        </Card>
      </div>

      {/* Collection History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Collections</CardTitle>
          <CardDescription>Your collection history</CardDescription>
        </CardHeader>
        <CardContent>
          {collections && collections.length > 0 ? (
            <div className="space-y-4">
              {collections.map((collection) => (
                <div key={collection.id} className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex items-start gap-4 flex-1">
                    <div
                      className={`p-3 rounded-lg ${collection.status === "completed" ? "bg-green-500/10" : "bg-gray-500/10"}`}
                    >
                      <Package
                        className={`h-5 w-5 ${collection.status === "completed" ? "text-green-600" : "text-gray-600"}`}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{collection.customers?.company_name}</h3>
                        <Badge
                          className={
                            collection.status === "completed"
                              ? "bg-green-500/10 text-green-700"
                              : "bg-gray-500/10 text-gray-700"
                          }
                        >
                          {collection.status}
                        </Badge>
                      </div>
                      <div className="grid gap-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(collection.scheduled_date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3 w-3" />
                          <span>{collection.customers?.company_address}</span>
                        </div>
                        {collection.weight_kg && (
                          <div className="flex items-center gap-2">
                            <Weight className="h-3 w-3" />
                            <span>{collection.weight_kg} kg collected</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Collection History</h3>
              <p className="text-muted-foreground">Your completed collections will appear here</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
