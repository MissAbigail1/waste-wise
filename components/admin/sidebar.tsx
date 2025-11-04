"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createBrowserClient } from "@supabase/ssr"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import Logo from "@/components/logo"
import {
  LayoutDashboard,
  Users,
  Truck,
  Package,
  CreditCard,
  MessageSquare,
  GraduationCap,
  Archive,
  FileText,
  Settings,
  UserCog,
  LogOut,
  Leaf,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Collectors", href: "/admin/collectors", icon: Truck },
  { name: "Collections", href: "/admin/collections", icon: Package },
  { name: "Payments", href: "/admin/payments", icon: CreditCard },
  { name: "Inquiries", href: "/admin/inquiries", icon: MessageSquare },
  { name: "Training", href: "/admin/training", icon: GraduationCap },
  { name: "Inventory", href: "/admin/inventory", icon: Archive },
  { name: "Reports", href: "/admin/reports", icon: FileText },
  { name: "Settings", href: "/admin/settings", icon: Settings },
  { name: "Users", href: "/admin/users", icon: UserCog },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [adminName, setAdminName] = useState("")
  const [adminRole, setAdminRole] = useState("")

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      )

      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name, admin_role")
          .eq("id", user.id)
          .single()

        if (profile) {
          setAdminName(profile.full_name || "Admin")
          setAdminRole(profile.admin_role || "Super Admin")
        }
      }
    }

    fetchProfile()
  }, [])

  const handleLogout = async () => {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    )

    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <div className="w-64 bg-primary text-primary-foreground flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-primary-foreground/20">
        <div className="flex items-center gap-3">
          <Logo width={120} height={54} />
          <div>
            <div className="font-bold text-lg">Admin Portal</div>
          </div>
        </div>
      </div>

      {/* Admin Info */}
      <div className="p-4 border-b border-primary-foreground/20">
        <div className="text-sm font-medium">{adminName}</div>
        <div className="text-xs opacity-80">{adminRole}</div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive ? "bg-primary-foreground text-primary" : "hover:bg-primary-foreground/10",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-primary-foreground/20">
        <Button
          variant="ghost"
          className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </Button>
      </div>
    </div>
  )
}
