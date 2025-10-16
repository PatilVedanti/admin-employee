"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Topbar() {
  return (
    <header className="flex items-start justify-between">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Hello, John Doe</h1>
        <p className="text-sm text-muted-foreground">Have a wonderful day !!</p>
      </div>
      <div className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3">
        <Avatar className="h-10 w-10">
          <AvatarImage src="/employee-avatar.png" alt="John Doe" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div className="leading-tight">
          <div className="font-semibold">John Doe</div>
          <div className="text-xs text-muted-foreground">Employee ID - xxxxxxx</div>
        </div>
      </div>
    </header>
  )
}
