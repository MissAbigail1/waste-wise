import { createServerClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Mail, Shield } from "lucide-react"

export default async function UsersPage() {
  const supabase = await createServerClient()

  const { data: adminUsers } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", "admin")
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admin Users</h1>
          <p className="text-muted-foreground">Manage admin accounts and roles</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Admin User
        </Button>
      </div>

      {/* Admin Users List */}
      <div className="grid gap-4">
        {adminUsers && adminUsers.length > 0 ? (
          adminUsers.map((user: any) => (
            <Card key={user.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Shield className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{user.full_name}</h3>
                        <Badge variant="secondary">{user.admin_role || "Super Admin"}</Badge>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      {user.email}
                    </div>

                    <div className="text-sm text-muted-foreground">
                      Created: {new Date(user.created_at).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Edit Role
                    </Button>
                    <Button variant="outline" size="sm">
                      View Activity
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">No admin users found</CardContent>
          </Card>
        )}
      </div>

      {/* Role Descriptions */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-4">Admin Roles</h3>
          <div className="space-y-3 text-sm">
            <div>
              <span className="font-medium">Super Admin:</span> Full system access and control
            </div>
            <div>
              <span className="font-medium">Operations Manager:</span> Manage collections, collectors, and routes
            </div>
            <div>
              <span className="font-medium">Finance Manager:</span> Manage payments and financial reports
            </div>
            <div>
              <span className="font-medium">Support Staff:</span> Handle customer inquiries and support
            </div>
            <div>
              <span className="font-medium">Training Coordinator:</span> Manage training sessions and programs
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
