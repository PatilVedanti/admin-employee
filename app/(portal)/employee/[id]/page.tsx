"use client"

import React, { useState } from "react"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getEmployee, getAttendance } from "@/lib/employees"
import { ChevronDown } from "lucide-react"

export default function EmployeeDetailPage({ params }: { params: { id: string } }) {
  const emp = getEmployee(params.id)
  if (!emp) return notFound()

  // State for selected year and month
  const [selectedYear, setSelectedYear] = useState("2025")
  const [selectedMonth, setSelectedMonth] = useState("September")
  const [isYearOpen, setIsYearOpen] = useState(false)
  const [isMonthOpen, setIsMonthOpen] = useState(false)

  // Get attendance data based on selected filters
  const rows = getAttendance(emp.id, selectedYear, selectedMonth)

  // Available years and months for dropdown
  const years = ["2023", "2024", "2025", "2026"]
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

  return (
    <main className="px-4 py-6 md:px-6 lg:px-10">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left: Profile */}
        <Card className="xl:col-span-5 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <img
                src={emp.avatar || "/placeholder.svg?height=80&width=80&query=profile%20avatar"}
                alt={`${emp.name}'s profile`}
                className="h-20 w-20 rounded-full object-cover mx-auto sm:mx-0"
              />
              <div className="text-center sm:text-left flex-1">
                <div className="text-xl font-semibold">{emp.name}</div>
                <div className="text-sm font-medium text-muted-foreground mt-1">{emp.role}</div>
                <div className="text-xs text-muted-foreground mt-1">{emp.dept} Department</div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4">
              <DetailRow label="Department" value={emp.dept} />
              <DetailRow label="Phone Number" value={emp.phone} />
              <DetailRow label="Email" value={emp.email} />
              <DetailRow label="Location" value={emp.location} />
            </div>

            <div className="mt-6">
              <div className="text-lg font-semibold mb-4">Employment Details</div>
              <div className="grid grid-cols-1 gap-4">
                <DetailRow label="Date of Joining" value={emp.doj} />
                <DetailRow label="Employee ID" value={emp.empId} />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-sm font-medium text-muted-foreground">Employment Type</div>
                  <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-end">
                    <Chip active={emp.type === "Full Time"}>Full Time</Chip>
                    <Chip active={emp.type === "Intern"}>Intern</Chip>
                    <Chip active={emp.type === "Part Time"}>Part Time</Chip>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right: Attendance */}
        <Card className="xl:col-span-7 rounded-2xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-center text-lg md:text-xl">{emp.name}'s Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Year and Month Selectors */}
            <div className="mb-6 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
              {/* Year Dropdown */}
              <div className="relative w-full sm:w-32">
                <button
                  onClick={() => {
                    setIsYearOpen(!isYearOpen)
                    setIsMonthOpen(false)
                  }}
                  className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  <span>{selectedYear}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${isYearOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isYearOpen && (
                  <div className="absolute left-0 right-0 top-full z-10 mt-1 max-h-60 overflow-auto rounded-md border border-gray-200 bg-white py-1 shadow-lg">
                    {years.map((year) => (
                      <button
                        key={year}
                        onClick={() => {
                          setSelectedYear(year)
                          setIsYearOpen(false)
                        }}
                        className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-100 transition-colors ${
                          selectedYear === year ? 'bg-primary text-primary-foreground' : ''
                        }`}
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Month Dropdown */}
              <div className="relative w-full sm:w-40">
                <button
                  onClick={() => {
                    setIsMonthOpen(!isMonthOpen)
                    setIsYearOpen(false)
                  }}
                  className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  <span>{selectedMonth}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${isMonthOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isMonthOpen && (
                  <div className="absolute left-0 right-0 top-full z-10 mt-1 max-h-60 overflow-auto rounded-md border border-gray-200 bg-white py-1 shadow-lg">
                    {months.map((month) => (
                      <button
                        key={month}
                        onClick={() => {
                          setSelectedMonth(month)
                          setIsMonthOpen(false)
                        }}
                        className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-100 transition-colors ${
                          selectedMonth === month ? 'bg-primary text-primary-foreground' : ''
                        }`}
                      >
                        {month}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Close dropdowns when clicking outside */}
            {(isYearOpen || isMonthOpen) && (
              <div 
                className="fixed inset-0 z-0" 
                onClick={() => {
                  setIsYearOpen(false)
                  setIsMonthOpen(false)
                }}
              />
            )}

            {/* Attendance Table */}
            <div className="rounded-lg border overflow-hidden">
              <div className="grid grid-cols-3 gap-4 bg-muted/50 p-3 md:p-4 border-b">
                <div className="font-semibold text-sm md:text-base text-center md:text-left">Day</div>
                <div className="font-semibold text-sm md:text-base text-center">Date</div>
                <div className="font-semibold text-sm md:text-base text-center md:text-right">Status</div>
              </div>
              
              <div className="divide-y">
                {rows.length > 0 ? (
                  rows.map((r) => (
                    <div key={r.date + r.day} className="grid grid-cols-3 gap-4 p-3 md:p-4 hover:bg-muted/30 transition-colors">
                      <div className="text-sm text-foreground/90 font-medium text-center md:text-left">{r.day}</div>
                      <div className="text-sm text-foreground/90 text-center">{r.date}</div>
                      <div className="flex justify-center md:justify-end">
                        <StatusPill status={r.status} />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-muted-foreground">
                    No attendance records found for {selectedMonth} {selectedYear}.
                  </div>
                )}
              </div>
            </div>

            {/* Summary Stats */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              <StatCard 
                label="Present" 
                value={rows.filter(r => r.status === "Present").length.toString()} 
                color="bg-green-100 text-green-800 border-green-200" 
              />
              <StatCard 
                label="Absent" 
                value={rows.filter(r => r.status === "Absent").length.toString()} 
                color="bg-red-100 text-red-800 border-red-200" 
              />
              <StatCard 
                label="Leave" 
                value={rows.filter(r => r.status === "Leave").length.toString()} 
                color="bg-yellow-100 text-yellow-800 border-yellow-200" 
              />
              <StatCard 
                label="Holidays" 
                value={rows.filter(r => r.status === "Holiday").length.toString()} 
                color="bg-blue-100 text-blue-800 border-blue-200" 
              />
            </div>

            {/* Selected Period Info */}
            <div className="mt-4 text-center text-sm text-muted-foreground">
              Showing attendance for <span className="font-medium">{selectedMonth} {selectedYear}</span>
              {rows.length > 0 && ` • ${rows.length} days recorded`}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2">
      <div className="text-sm font-medium text-muted-foreground">{label}</div>
      <div className="text-sm font-medium text-right sm:text-left break-all">{value}</div>
    </div>
  )
}

function Chip({ active, children }: { active?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        active 
          ? "bg-primary text-primary-foreground shadow-sm" 
          : "bg-muted text-foreground/70 hover:bg-muted/80",
      ].join(" ")}
    >
      {children}
    </span>
  )
}

function StatusPill({ status }: { status: "Present" | "Absent" | "Leave" | "Holiday" }) {
  const config = {
    Present: { color: "bg-green-500", text: "Present" },
    Absent: { color: "bg-red-500", text: "Absent" },
    Leave: { color: "bg-yellow-500", text: "On Leave" },
    Holiday: { color: "bg-blue-500", text: "Holiday" }
  }

  const { color, text } = config[status]

  return (
    <div className="flex items-center w-fit">
      <span className={["h-4 w-1 rounded-l-md", color].join(" ")} />
      <span className="inline-flex items-center rounded-r-md bg-muted px-3 py-1 text-xs font-medium">
        {text}
      </span>
    </div>
  )
}

function StatCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className={`rounded-lg border p-3 text-center ${color}`}>
      <div className="text-lg font-bold">{value}</div>
      <div className="text-xs font-medium opacity-90">{label}</div>
    </div>
  )
}