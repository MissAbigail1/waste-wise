import { createServerClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Calendar, Users, MapPin, Clock } from "lucide-react"

export default async function TrainingPage() {
  const supabase = await createServerClient()

  const { data: sessions } = await supabase
    .from("training_sessions")
    .select(`
      *,
      enrollments:training_enrollments(count)
    `)
    .order("session_date", { ascending: true })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Training Sessions</h1>
          <p className="text-muted-foreground">Manage waste management training programs</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Session
        </Button>
      </div>

      {/* Training Sessions */}
      <div className="grid gap-4 md:grid-cols-2">
        {sessions && sessions.length > 0 ? (
          sessions.map((session: any) => (
            <Card key={session.id}>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-semibold text-lg">{session.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{session.description}</p>
                    </div>
                    <Badge variant={session.status === "completed" ? "default" : "secondary"}>{session.status}</Badge>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {new Date(session.session_date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {session.duration} minutes
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {session.location}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {session.enrollments?.[0]?.count || 0} / {session.max_participants} enrolled
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="md:col-span-2">
            <CardContent className="py-12 text-center text-muted-foreground">
              No training sessions scheduled
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
