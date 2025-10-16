"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronDown, Pencil } from "lucide-react"

const employees = [
  { id: 101, name: "Pratikshya Thorat", avatar: "/user-avatar.jpg" },
  { id: 102, name: "Naina Pawar", avatar: "/woman-avatar.png" },
  { id: 103, name: "Prakash Pande", avatar: "/employee-avatar.png" },
  { id: 104, name: "John Doe", avatar: "/user-avatar.jpg" },
]

const rows = [
  { day: "Monday", date: "01 - 09-2025", in: "09:31", out: "06:01", status: "Present", color: "bg-green-600" },
  { day: "Tuesday", date: "02 - 09-2025", in: "09:42", out: "06:12", status: "Absent", color: "bg-red-500" },
  { day: "Wednesday", date: "03 - 09-2025", in: "09:36", out: "06:06", status: "Leave", color: "bg-yellow-400" },
  { day: "Thursday", date: "04 - 09-2025", in: "09:42", out: "06:12", status: "Holiday", color: "bg-blue-500" },
  { day: "Friday", date: "05 - 09-2025", in: "09:57", out: "06:27", status: "Present", color: "bg-green-600" },
  { day: "Saturday", date: "06 - 09-2025", in: "09:59", out: "06:29", status: "Present", color: "bg-green-600" },
]

export default function EmployeeAttendancePage() {
  const [selected, setSelected] = useState(employees[0])
  const [open, setOpen] = useState(false)

  return (
    <main className="px-6 py-6 md:px-10">
      <Card className="rounded-2xl">
        <CardHeader className="space-y-6">
          <div className="flex items-center justify-between">
            <CardTitle className="text-3xl font-extrabold">Employee Attendance</CardTitle>
            <Link href="/attendance/mark-employee">
              <Button className="bg-(--brand-blue) hover:bg-(--brand-blue)/90">
                <Pencil className="mr-2 h-4 w-4" />
                Edit Employee Attendance
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="h-12 px-8 text-lg font-semibold">
                  {selected.name}
                  <ChevronDown className="ml-2 h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="sr-only">Select employee</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  {employees.map((e) => (
                    <button
                      key={e.id}
                      className="flex w-full items-center gap-4 rounded-lg border p-4 text-left hover:bg-muted"
                      onClick={() => {
                        setSelected(e)
                        setOpen(false)
                      }}
                    >
                      <Avatar className="h-16 w-16">
                        <AvatarImage alt={e.name} src={e.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{e.name.at(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-xl font-bold">{e.id}</div>
                        <div className="text-xl font-bold">{e.name}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </DialogContent>
            </Dialog>

            <Button className="h-12 px-8 text-lg font-semibold">2025</Button>
            <Button className="h-12 px-8 text-lg font-semibold">
              September
              <ChevronDown className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          <div className="rounded-lg border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-bold">Day</TableHead>
                  <TableHead className="font-bold">Date</TableHead>
                  <TableHead className="font-bold">Check - In</TableHead>
                  <TableHead className="font-bold">Check - Out</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((r, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{r.day}</TableCell>
                    <TableCell>{r.date}</TableCell>
                    <TableCell>{r.in}</TableCell>
                    <TableCell>{r.out}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={`h-5 w-1.5 rounded ${r.color}`} />
                        <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium">{r.status}</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
