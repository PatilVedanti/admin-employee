"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function MarkEmployeeAttendancePage() {
  const [form, setForm] = useState({
    name: "Pratikshya Thorat",
    date: "",
    time: "",
    status: "",
    reason: "",
  })

  return (
    <main className="px-6 py-6 md:px-10">
      <Card className="mx-auto w-full max-w-3xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-extrabold">Employee Attendance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base font-bold">
              Employee Name
            </Label>
            <Input
              id="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="text-base font-bold">
              Date
            </Label>
            <Input
              id="date"
              placeholder="dd/mm/2025"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="time" className="text-base font-bold">
              Time
            </Label>
            <Input
              id="time"
              placeholder="12:00"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status" className="text-base font-bold">
              Status
            </Label>
            <Input
              id="status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason" className="text-base font-bold">
              Reason ( if any)
            </Label>
            <Textarea
              id="reason"
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              className="min-h-24 resize-none"
            />
          </div>

          <Button className="h-12 w-full bg-green-600 hover:bg-green-700 text-lg font-semibold">Submit</Button>
        </CardContent>
      </Card>
    </main>
  )
}
