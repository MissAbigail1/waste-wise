import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Calendar, Clock, MapPin, Users } from "lucide-react"

export default async function TrainingPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: customer } = await supabase.from("customers").select("id").eq("user_id", user!.id).single()

  // Get all training sessions
  const { data: trainingSessions } = await supabase
    .from("training_sessions")
    .select("*")
    .gte("scheduled_date", new Date().toISOString().split("T")[0])
    .order("scheduled_date", { ascending: true })

  // Get user's enrollments
  const { data: enrollments } = await supabase
    .from("training_enrollments")
    .select("training_session_id, attended")
    .eq("customer_id", customer!.id)

  const enrolledSessionIds = enrollments?.map((e) => e.training_session_id) || []

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Training & Education</h1>
        <p className="text-muted-foreground mt-1">Learn best practices for waste management and sustainability</p>
      </div>

      {/* Training Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Sessions Attended</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{enrollments?.filter((e) => e.attended).length || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">Total completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Upcoming Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{trainingSessions?.length || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">Available to join</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Enrolled</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{enrolledSessionIds.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Sessions registered</p>
          </CardContent>
        </Card>
      </div>

      {/* Available Training Sessions */}
      <Card>
        <CardHeader>
          <CardTitle>Available Training Sessions</CardTitle>
          <CardDescription>Register for upcoming waste management training</CardDescription>
        </CardHeader>
        <CardContent>
          {trainingSessions && trainingSessions.length > 0 ? (
            <div className="space-y-4">
              {trainingSessions.map((session) => {
                const isEnrolled = enrolledSessionIds.includes(session.id)
                return (
                  <div key={session.id} className="border rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <GraduationCap className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">{session.title}</h3>
                            {isEnrolled && <Badge className="bg-green-500/10 text-green-700">Enrolled</Badge>}
                          </div>
                          <p className="text-muted-foreground text-sm mb-4">{session.description}</p>

                          <div className="grid gap-2 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              <span>{new Date(session.scheduled_date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span>
                                {session.scheduled_time} ({session.duration_minutes} minutes)
                              </span>
                            </div>
                            {session.location && (
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>{session.location}</span>
                              </div>
                            )}
                            {session.max_participants && (
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Users className="h-4 w-4" />
                                <span>Max {session.max_participants} participants</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <Button disabled={isEnrolled}>{isEnrolled ? "Enrolled" : "Enroll Now"}</Button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <GraduationCap className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Training Sessions Available</h3>
              <p className="text-muted-foreground">Check back later for upcoming training opportunities</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
