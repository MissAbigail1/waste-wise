import type React from "react"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { CustomerSidebar } from "@/components/customer/sidebar"

export default async function CustomerLayout({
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

  if (profile?.role !== "customer") {
    redirect(`/${profile?.role || "auth/login"}`)
  }

  return (
    <div className="flex min-h-screen">
      <CustomerSidebar />
      <main className="flex-1 bg-muted/30">{children}</main>
    </div>
  )
}
