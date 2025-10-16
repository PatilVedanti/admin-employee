"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from "recharts"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const weekly = [
  { d: "Mo", v: 70 },
  { d: "Tu", v: 50 },
  { d: "We", v: 75 },
  { d: "Th", v: 60 },
  { d: "Fr", v: 72 },
  { d: "Sa", v: 48 },
  { d: "Su", v: 76 },
]

const donut = [
  { name: "Present", value: 20, color: "#38a169" },
  { name: "Absent", value: 2, color: "#e53e3e" },
  { name: "Leave", value: 1, color: "#D4AF37" },
  { name: "Other", value: 2, color: "#93c5fd" },
]

// Department data with attendance percentages
const departments = [
  { id: 1, name: "Development", attendance: 85 },
  { id: 2, name: "Marketing", attendance: 72 },
  { id: 3, name: "Sales", attendance: 68 },
  { id: 4, name: "HR", attendance: 90 },
  { id: 5, name: "Design", attendance: 78 },
  { id: 6, name: "Finance", attendance: 88 },
]

// Employee data with different statuses
const employeeData = [
  {
    id: 1,
    name: "Mansi Pawar",
    department: "Development",
    joinDate: "27 Jan 2025",
    status: "present" as const,
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    department: "Marketing",
    joinDate: "15 Mar 2024",
    status: "absent" as const,
  },
  {
    id: 3,
    name: "Priya Sharma",
    department: "Sales",
    joinDate: "10 Feb 2025",
    status: "on leave" as const,
  },
  {
    id: 4,
    name: "Anjali Singh",
    department: "HR",
    joinDate: "05 Jan 2025",
    status: "present" as const,
  },
  {
    id: 5,
    name: "Amit Patel",
    department: "Finance",
    joinDate: "20 Dec 2024",
    status: "on leave" as const,
  },
  {
    id: 6,
    name: "Sneha Verma",
    department: "Design",
    joinDate: "08 Nov 2024",
    status: "absent" as const,
  },
  {
    id: 7,
    name: "Rahul Mehta",
    department: "Development",
    joinDate: "12 Oct 2024",
    status: "present" as const,
  },
  {
    id: 8,
    name: "Neha Gupta",
    department: "Marketing",
    joinDate: "30 Sep 2024",
    status: "on leave" as const,
  },
]

type EmployeeStatus = "present" | "absent" | "on leave"

export default function AttendanceOverviewPage() {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0])
  const [currentDeptIndex, setCurrentDeptIndex] = useState(0)
  const [employeeFilter, setEmployeeFilter] = useState<"all" | EmployeeStatus>("all")

  const currentDepartment = departments[currentDeptIndex]

  // Filter employees based on selected status
  const filteredEmployees = employeeFilter === "all" 
    ? employeeData 
    : employeeData.filter(employee => employee.status === employeeFilter)

  // Semi-circle progress component - properly positioned at top
  const SemiCircleProgress = ({ percentage }: { percentage: number }) => {
    const radius = 60
    const circumference = Math.PI * radius
    const strokeDasharray = circumference
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    return (
      <div className="relative flex justify-center items-start h-32">
        <svg width="140" height="70" viewBox="0 0 140 70" className="transform">
          {/* Background circle */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="12"
            strokeLinecap="round"
            pathLength="100"
          />
          {/* Progress circle */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            pathLength="100"
          />
        </svg>
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-center">
          <div className="text-2xl font-bold">{percentage}%</div>
          <div className="text-xs text-muted-foreground">Attendance</div>
        </div>
      </div>
    )
  }

  const nextDepartment = () => {
    setCurrentDeptIndex((prev) => (prev + 1) % departments.length)
  }

  const prevDepartment = () => {
    setCurrentDeptIndex((prev) => (prev - 1 + departments.length) % departments.length)
  }

  // Status badge component with colors
  const StatusBadge = ({ status }: { status: EmployeeStatus }) => {
    const statusConfig = {
      present: {
        label: "Present",
        className: "bg-green-100 text-green-800 border-green-200"
      },
      absent: {
        label: "Absent",
        className: "bg-red-100 text-red-800 border-red-200"
      },
      "on leave": {
        label: "On Leave",
        className: "bg-yellow-100 text-yellow-800 border-yellow-200"
      }
    }

    const config = statusConfig[status]

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${config.className}`}>
        {config.label}
      </span>
    )
  }

  return (
    <main className="px-6 py-6 md:px-10">
      <div className="grid grid-cols-1 gap-6">
        {/* Top Row - KPIs and Action Buttons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* KPI Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="rounded-2xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Todays Attendances</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-extrabold tracking-tight">50</div>
                <div className="text-sm text-muted-foreground">Employees in Building</div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Todays Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-extrabold tracking-tight">91.5%</div>
                <div className="text-sm text-muted-foreground">Vs. Yesterday</div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href="/attendance/my" className="w-full">
              <Button className="w-full h-14 rounded-md text-base">View Attendance</Button>
            </Link>
            <Link href="/attendance/mark" className="w-full">
              <Button className="w-full h-14 rounded-md text-base" variant="default">
                Mark Attendance
              </Button>
            </Link>
            <Link
              href="/attendance/employee"
              className="w-full text-center text-sm font-medium text-primary underline underline-offset-4"
            >
              Employee Attendance
            </Link>
          </div>
        </div>

        {/* Middle Row - Chart and Tracker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Weekly attendance chart */}
          <Card className="lg:col-span-8 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base">Employees Weekly Attendance</CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weekly}>
                    <XAxis 
                      dataKey="d" 
                      axisLine={false} 
                      tickLine={false}
                      label={{ value: 'Days of Week', position: 'insideBottom', offset: -5 }}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false}
                      label={{ value: 'Attendance %', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip 
                      formatter={(value) => [`${value}%`, 'Attendance']}
                      labelFormatter={(label) => `Day: ${label}`}
                    />
                    <Bar 
                      dataKey="v" 
                      fill="#1e3a8a" 
                      radius={[6, 6, 0, 0]}
                      name="Attendance"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Attendance Tracker */}
          <Card className="lg:col-span-4 rounded-2xl">
            <CardHeader className="py-4">
              <CardTitle className="text-base">Attendance Tracker</CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6">
              {/* Date Picker */}
              <div className="mb-6">
                <label htmlFor="attendance-date" className="block text-sm font-medium mb-2">
                  Select Date
                </label>
                <input
                  type="date"
                  id="attendance-date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Semi-circle Progress - Properly positioned at top */}
              <div className="mb-6">
                <SemiCircleProgress percentage={currentDepartment.attendance} />
              </div>

              {/* Department Slider */}
              <div className="space-y-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Department</span>
                  <span className="text-xs text-muted-foreground">
                    {currentDeptIndex + 1} of {departments.length}
                  </span>
                </div>
                
                <div className="flex items-center justify-between gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevDepartment}
                    className="h-8 w-8 flex-shrink-0"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex-1 text-center">
                    <div className="font-semibold text-sm">{currentDepartment.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {currentDepartment.attendance}% Attendance
                    </div>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextDepartment}
                    className="h-8 w-8 flex-shrink-0"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>

                {/* Department Progress Dots */}
                <div className="flex justify-center gap-1 mt-2">
                  {departments.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentDeptIndex(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentDeptIndex ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row - Leaves and Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Employee Status Table */}
          <Card className="lg:col-span-8 rounded-2xl">
            <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4">
              <CardTitle className="text-base">Employee Status</CardTitle>
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  variant={employeeFilter === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setEmployeeFilter("all")}
                  className="text-xs h-8"
                >
                  All
                </Button>
                <Button
                  variant={employeeFilter === "present" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setEmployeeFilter("present")}
                  className="text-xs h-8"
                >
                  Present
                </Button>
                <Button
                  variant={employeeFilter === "absent" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setEmployeeFilter("absent")}
                  className="text-xs h-8"
                >
                  Absent
                </Button>
                <Button
                  variant={employeeFilter === "on leave" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setEmployeeFilter("on leave")}
                  className="text-xs h-8"
                >
                  On Leave
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="rounded-md border">
                <div className="grid grid-cols-6 gap-4 px-4 py-3 text-sm font-medium">
                  <span>Employee</span>
                  <span>Department</span>
                  <span>Join Date</span>
                  <span>Status</span>
                  <span className="col-span-2">Actions</span>
                </div>
                <Separator />
                {filteredEmployees.length === 0 ? (
                  <div className="px-4 py-8 text-center text-muted-foreground">
                    No employees found with the selected status.
                  </div>
                ) : (
                  filteredEmployees.map((employee) => (
                    <div key={employee.id} className="grid grid-cols-6 gap-4 px-4 py-3 text-sm items-center hover:bg-muted/50">
                      <span className="font-medium">{employee.name}</span>
                      <span>{employee.department}</span>
                      <span>{employee.joinDate}</span>
                      <td>
                        <StatusBadge status={employee.status} />
                      </td>
                      <td className="col-span-2">
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" className="text-xs h-7">
                            View
                          </Button>
                          <Button size="sm" variant="outline" className="text-xs h-7">
                            Edit
                          </Button>
                        </div>
                      </td>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Month summary */}
          <Card className="lg:col-span-4 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base">My This Month Attendance Summary</CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3 rounded-md border px-3 py-2">
                    <span className="h-5 w-1.5 rounded bg-green-600" />
                    <div>
                      <div className="text-sm font-semibold">Present</div>
                      <div className="text-xs text-muted-foreground">20</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-md border px-3 py-2">
                    <span className="h-5 w-1.5 rounded bg-red-600" />
                    <div>
                      <div className="text-sm font-semibold">Absent</div>
                      <div className="text-xs text-muted-foreground">2</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-md border px-3 py-2">
                    <span className="h-5 w-1.5 rounded bg-yellow-500" />
                    <div>
                      <div className="text-sm font-semibold">Leave</div>
                      <div className="text-xs text-muted-foreground">1</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <PieChart width={160} height={160}>
                    <Pie data={donut} dataKey="value" nameKey="name" innerRadius={52} outerRadius={70}>
                      {donut.map((d, i) => (
                        <Cell key={i} fill={d.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}