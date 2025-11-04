import { createServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Truck, Package, TrendingUp, AlertCircle } from "lucide-react"

export default async function AdminDashboard() {
  const supabase = await createServerClient()

  // Fetch dashboard statistics
  const [
    { count: totalCustomers },
    { count: totalCollectors },
    { count: totalCollections },
    { count: pendingCollections },
    { count: activeSubscriptions },
    { count: pendingInquiries },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }).eq("role", "customer"),
    supabase.from("profiles").select("*", { count: "exact", head: true }).eq("role", "collector"),
    supabase.from("collections").select("*", { count: "exact", head: true }),
    supabase.from("collections").select("*", { count: "exact", head: true }).eq("status", "scheduled"),
    supabase.from("subscriptions").select("*", { count: "exact", head: true }).eq("status", "active"),
    supabase.from("inquiries").select("*", { count: "exact", head: true }).eq("status", "pending"),
  ])

  // Fetch recent collections
  const { data: recentCollections } = await supabase
    .from("collections")
    .select(`
      *,
      customer:profiles!collections_customer_id_fkey(full_name, company_name),
      collector:profiles!collections_collector_id_fkey(full_name)
    `)
    .order("scheduled_date", { ascending: false })
    .limit(5)

  const stats = [
    {
      title: "Total Customers",
      value: totalCustomers || 0,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Total Collectors",
      value: totalCollectors || 0,
      icon: Truck,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Total Collections",
      value: totalCollections || 0,
      icon: Package,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Pending Collections",
      value: pendingCollections || 0,
      icon: AlertCircle,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Active Subscriptions",
      value: activeSubscriptions || 0,
      icon: TrendingUp,
      color: "text-teal-600",
      bgColor: "bg-teal-100",
    },
    {
      title: "Pending Inquiries",
      value: pendingInquiries || 0,
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">Overview of Waste Wise operations</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Collections */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Collections</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentCollections && recentCollections.length > 0 ? (
              recentCollections.map((collection: any) => (
                <div key={collection.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="space-y-1">
                    <div className="font-medium">
                      {collection.customer?.company_name || collection.customer?.full_name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Collector: {collection.collector?.full_name || "Unassigned"}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(collection.scheduled_date).toLocaleDateString()}
                    </div>
                  </div>
                  <div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        collection.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : collection.status === "in_progress"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {collection.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">No collections yet</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
