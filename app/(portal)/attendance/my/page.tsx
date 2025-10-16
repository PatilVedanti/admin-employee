"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChevronDown } from "lucide-react"

const rows = [
  { day: "Monday", date: "01 - 09-2025", in: "09:31", out: "06:01", status: "Present", color: "bg-green-600" },
  { day: "Tuesday", date: "02 - 09-2025", in: "09:42", out: "06:12", status: "Absent", color: "bg-red-600" },
  { day: "Wednesday", date: "03 - 09-2025", in: "09:36", out: "06:06", status: "Leave", color: "bg-yellow-500" },
  { day: "Thursday", date: "04 - 09-2025", in: "09:42", out: "06:12", status: "Holiday", color: "bg-blue-500" },
  { day: "Friday", date: "05 - 09-2025", in: "09:57", out: "06:27", status: "Present", color: "bg-green-600" },
  { day: "Saturday", date: "06 - 09-2025", in: "09:59", out: "06:29", status: "Present", color: "bg-green-600" },
]

export default function MyAttendancePage() {
  return (
    <main className="px-6 py-6 md:px-10">
      <Card className="rounded-2xl">
        <CardHeader className="pb-0">
          <CardTitle className="text-center text-2xl font-extrabold">My Attendance</CardTitle>
          <div className="mt-6 flex items-center justify-center gap-6">
            <Button className="rounded-md px-6">2025</Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button className="rounded-md px-6" variant="default">
                  September <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="center" className="w-56">
                <div className="grid gap-2">
                  {[
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June",
                    "July",
                    "August",
                    "September",
                    "October",
                    "November",
                    "December",
                  ].map((m) => (
                    <button key={m} className="text-left text-sm hover:underline">
                      {m}
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </CardHeader>
        <CardContent className="pt-10">
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Day</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Check - In</TableHead>
                  <TableHead>Check - Out</TableHead>
                  <TableHead>Status</TableHead>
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
