"use client"

import type React from "react"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={
        {
          // brand and subtle neutrals as CSS variables for use in children
          ["--brand-blue" as any]: "oklch(0.63 0.1 254)", // solid accessible blue
        } as React.CSSProperties
      }
    >
      <div className="mx-auto flex max-w-[1280px] gap-6 px-4 py-8">
        <aside className="w-[220px] shrink-0">
          <Sidebar />
        </aside>
        <div className="flex-1">
          <Topbar />
          <main className="mt-6">{children}</main>
        </div>
      </div>
    </div>
  )
}
