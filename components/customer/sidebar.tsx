"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  Calendar,
  Package,
  CreditCard,
  Leaf,
  GraduationCap,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import Logo from "@/components/logo"

const navigation = [
  { name: "Dashboard", href: "/customer", icon: LayoutDashboard },
  { name: "Schedule Collection", href: "/customer/schedule", icon: Calendar },
  { name: "My Collections", href: "/customer/collections", icon: Package },
  { name: "Payments", href: "/customer/payments", icon: CreditCard },
  { name: "Sustainability", href: "/customer/sustainability", icon: Leaf },
  { name: "Training", href: "/customer/training", icon: GraduationCap },
  { name: "Settings", href: "/customer/settings", icon: Settings },
  { name: "Support", href: "/customer/support", icon: HelpCircle },
]

export function CustomerSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <div className="w-64 bg-card border-r flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b">
        <Link href="/" className="flex items-center gap-2">
          <Logo width={140} height={60} />
        </Link>
        <p className="text-xs text-muted-foreground mt-2">Customer Portal</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5" />
          Logout
        </Button>
      </div>
    </div>
  )
}
