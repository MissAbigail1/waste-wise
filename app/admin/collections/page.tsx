import { createServerClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Calendar, MapPin, User, Truck } from "lucide-react"

export default async function CollectionsPage() {
  const supabase = await createServerClient()

  const { data: collections } = await supabase
    .from("collections")
    .select(`
      *,
      customer:profiles!collections_customer_id_fkey(full_name, company_name, address),
      collector:profiles!collections_collector_id_fkey(full_name)
    `)
    .order("scheduled_date", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Collections</h1>
          <p className="text-muted-foreground">Manage all waste collections</p>
        </div>
        <Button>Schedule Collection</Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search collections..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Collections List */}
      <div className="space-y-4">
        {collections && collections.length > 0 ? (
          collections.map((collection: any) => (
            <Card key={collection.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          collection.status === "completed"
                            ? "default"
                            : collection.status === "in_progress"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {collection.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">#{collection.id.slice(0, 8)}</span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">
                          {collection.customer?.company_name || collection.customer?.full_name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Truck className="h-4 w-4 text-muted-foreground" />
                        <span>{collection.collector?.full_name || "Unassigned"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{new Date(collection.scheduled_date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{collection.customer?.address || "N/A"}</span>
                      </div>
                    </div>

                    {collection.weight_collected && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">Weight: </span>
                        <span className="font-medium">{collection.weight_collected} kg</span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">No collections found</CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
