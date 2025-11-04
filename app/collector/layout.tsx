import type React from "react"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { CollectorSidebar } from "@/components/collector/sidebar"

export default async function CollectorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (profile?.role !== "collector") {
    redirect(`/${profile?.role || "auth/login"}`)
  }

  return (
    <div className="flex min-h-screen">
      <CollectorSidebar />
      <main className="flex-1 bg-muted/30">{children}</main>
    </div>
  )
}
