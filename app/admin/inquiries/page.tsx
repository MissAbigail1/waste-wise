import { createServerClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, MessageSquare, User, Calendar } from "lucide-react"

export default async function InquiriesPage() {
  const supabase = await createServerClient()

  const { data: inquiries } = await supabase
    .from("inquiries")
    .select(`
      *,
      customer:profiles(full_name, company_name, email)
    `)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Customer Inquiries</h1>
        <p className="text-muted-foreground">Manage support tickets and inquiries</p>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search inquiries..." className="pl-10" />
            </div>
            <Button variant="outline">Filter by Status</Button>
          </div>
        </CardContent>
      </Card>

      {/* Inquiries List */}
      <div className="space-y-4">
        {inquiries && inquiries.length > 0 ? (
          inquiries.map((inquiry: any) => (
            <Card key={inquiry.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3">
                      <MessageSquare className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">{inquiry.subject}</h3>
                      <Badge
                        variant={
                          inquiry.status === "resolved"
                            ? "default"
                            : inquiry.status === "in_progress"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {inquiry.status}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2">{inquiry.message}</p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {inquiry.customer?.company_name || inquiry.customer?.full_name}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {new Date(inquiry.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                    <Button size="sm">Respond</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">No inquiries found</CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
