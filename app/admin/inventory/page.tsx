import { createServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Package, AlertTriangle } from "lucide-react"

export default async function InventoryPage() {
  const supabase = await createServerClient()

  const { data: inventory } = await supabase.from("inventory").select("*").order("item_name", { ascending: true })

  // Calculate stats
  const totalItems = inventory?.reduce((sum, item) => sum + item.quantity, 0) || 0
  const lowStockItems = inventory?.filter((item) => item.quantity <= item.reorder_level).length || 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground">Manage bins, equipment, and supplies</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Items</CardTitle>
            <Package className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalItems}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock Items</CardTitle>
            <AlertTriangle className="h-5 w-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{lowStockItems}</div>
          </CardContent>
        </Card>
      </div>

      {/* Inventory List */}
      <div className="grid gap-4">
        {inventory && inventory.length > 0 ? (
          inventory.map((item: any) => (
            <Card key={item.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold">{item.item_name}</h3>
                      {item.quantity <= item.reorder_level && <Badge variant="destructive">Low Stock</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <div className="flex items-center gap-6 text-sm">
                      <div>
                        <span className="text-muted-foreground">Quantity: </span>
                        <span className="font-medium">{item.quantity}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Reorder Level: </span>
                        <span className="font-medium">{item.reorder_level}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Unit: </span>
                        <span className="font-medium">{item.unit}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Update Stock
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
            <CardContent className="py-12 text-center text-muted-foreground">No inventory items found</CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
