import { createServerClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Mail, Phone, Truck, MapPin } from "lucide-react"

export default async function CollectorsPage() {
  const supabase = await createServerClient()

  const { data: collectors } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", "collector")
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Collectors</h1>
          <p className="text-muted-foreground">Manage waste collector accounts</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Collector
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search collectors..." className="pl-10" />
            </div>
            <Button variant="outline">Filter</Button>
          </div>
        </CardContent>
      </Card>

      {/* Collectors Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {collectors && collectors.length > 0 ? (
          collectors.map((collector: any) => (
            <Card key={collector.id}>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Truck className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{collector.full_name}</h3>
                      <p className="text-sm text-muted-foreground">ID: {collector.id.slice(0, 8)}</p>
                    </div>
                    <Badge variant="default">Active</Badge>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      {collector.email}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      {collector.phone || "N/A"}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {collector.address || "N/A"}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      Assign Route
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="md:col-span-2">
            <CardContent className="py-12 text-center text-muted-foreground">No collectors found</CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
