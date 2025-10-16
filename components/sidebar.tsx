"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  ClipboardList,
  Calendar,
  Plane,
  FolderOpen,
  UserSearch,
  // LifeBuoy,
  Settings,
  Bell,
} from "lucide-react"
import { cn } from "@/lib/utils"

const mainNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/employee", label: "Employee", icon: Users },
  { href: "/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/tasks", label: "Task", icon: ClipboardList },
  { href: "/calendar", label: "Calendar", icon: Calendar },
  { href: "/leaves", label: "Leaves", icon: Plane },
  { href: "/documents", label: "Documents", icon: FolderOpen },
  { href: "/recruitment", label: "Recruitment", icon: UserSearch },
]

const secondaryNav = [
  // { href: "/support", label: "Support", icon: LifeBuoy },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/alerts", label: "Alert", icon: Bell },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="sticky top-8 rounded-xl border bg-sidebar p-4">
      <div className="px-2 pb-3">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">MENU</div>
      </div>
      <nav className="space-y-1">
        {mainNav.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-muted font-semibold text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-8 px-2 pb-3">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Support</div>
      </div>
      <nav className="space-y-1">
        {secondaryNav.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-muted font-semibold text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
