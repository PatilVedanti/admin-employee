"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronDown, MoreVertical, TrendingDown, TrendingUp, Search } from "lucide-react"
import { AreaChart, Area, ResponsiveContainer, CartesianGrid, XAxis, YAxis, BarChart, Bar } from "recharts"

const area = [
  { m: "Jan", task: 35, intern: 30 },
  { m: "Feb", task: 40, intern: 36 },
  { m: "Mar", task: 45, intern: 38 },
  { m: "Apr", task: 52, intern: 42 },
  { m: "May", task: 48, intern: 40 },
  { m: "Jun", task: 65, intern: 55 },
  { m: "Jul", task: 58, intern: 50 },
  { m: "Aug", task: 62, intern: 52 },
  { m: "Sep", task: 68, intern: 58 },
  { m: "Oct", task: 60, intern: 50 },
  { m: "Nov", task: 65, intern: 55 },
  { m: "Dec", task: 70, intern: 60 },
]

const bars = [
  { m: "Jan", a: 8, c: 4, an: 2 },
  { m: "Feb", a: 10, c: 6, an: 4 },
  { m: "Mar", a: 12, c: 7, an: 5 },
  { m: "Apr", a: 20, c: 12, an: 8 },
  { m: "May", a: 14, c: 7, an: 4 },
  { m: "Jun", a: 16, c: 9, an: 6 },
  { m: "Jul", a: 18, c: 10, an: 7 },
]

// Initial data with status
const initialPendingData = [
  {
    id: 1,
    name: "Mansi Pawar",
    avatar: "/woman-avatar.png",
    dept: "Marketing",
    type: "Personal Leave",
    start: "11 Jan 2025",
    end: "20 Apr 2025",
    status: "pending" as const,
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    avatar: "/employee-avatar.png",
    dept: "Finance",
    type: "Sick Leave",
    start: "18 Aug 2025",
    end: "11 Oct 2025",
    status: "pending" as const,
  },
  {
    id: 3,
    name: "Priya Sharma",
    avatar: "/user-avatar.jpg",
    dept: "Developer",
    type: "Personal Leave",
    start: "27 Jan 2025",
    end: "23 Aug 2025",
    status: "pending" as const,
  },
  {
    id: 4,
    name: "Anjali Singh",
    avatar: "/woman-avatar.png",
    dept: "Graphic Designer",
    type: "Casual Leave",
    start: "19 Jan 2025",
    end: "1 Oct 2025",
    status: "pending" as const,
  },
  {
    id: 5,
    name: "Amit Patel",
    avatar: "/employee-avatar.png",
    dept: "HR",
    type: "Annual Leave",
    start: "15 Mar 2025",
    end: "22 Mar 2025",
    status: "approved" as const,
  },
  {
    id: 6,
    name: "Sneha Verma",
    avatar: "/woman-avatar.png",
    dept: "Sales",
    type: "Sick Leave",
    start: "05 Feb 2025",
    end: "08 Feb 2025",
    status: "rejected" as const,
  },
]

type LeaveStatus = "pending" | "approved" | "rejected"
type LeaveRequest = typeof initialPendingData[0]

export default function LeavesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<LeaveStatus | "all">("all")
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(initialPendingData)
  const [selectedRows, setSelectedRows] = useState<number[]>([])

  // Filter leave requests based on search and status
  const filteredLeaveRequests = leaveRequests.filter(request => {
    const matchesSearch = request.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         request.dept.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         request.type.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || request.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  // Handle leave status update
  const updateLeaveStatus = (id: number, newStatus: LeaveStatus) => {
    setLeaveRequests(prev => 
      prev.map(request => 
        request.id === id ? { ...request, status: newStatus } : request
      )
    )
  }

  // Handle bulk status update
  const handleBulkStatusUpdate = (newStatus: LeaveStatus) => {
    if (selectedRows.length === 0) return
    
    setLeaveRequests(prev => 
      prev.map(request => 
        selectedRows.includes(request.id) ? { ...request, status: newStatus } : request
      )
    )
    setSelectedRows([])
  }

  // Handle individual checkbox toggle
  const handleCheckboxToggle = (id: number) => {
    setSelectedRows(prev => 
      prev.includes(id) 
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    )
  }

  // Handle select all checkbox
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(filteredLeaveRequests.map(request => request.id))
    } else {
      setSelectedRows([])
    }
  }

  // Get status badge color
  const getStatusBadge = (status: LeaveStatus) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      approved: "bg-green-100 text-green-800 border-green-200",
      rejected: "bg-red-100 text-red-800 border-red-200"
    }
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  return (
    <main className="px-4 py-6 md:px-6 lg:px-10 space-y-6">
      {/* Top Section - Main Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Employee Leave Each Month */}
        <Card className="rounded-2xl">
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4">
            <CardTitle className="text-lg font-bold">Employee Leave Each Month</CardTitle>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-blue-600" />
                <span className="text-xs">Task</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-sky-400" />
                <span className="text-xs">Intern</span>
              </div>
              <MoreVertical className="h-5 w-5 text-muted-foreground cursor-pointer" />
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={area}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="m" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Area type="monotone" dataKey="task" stroke="#2563eb" fill="url(#g1)" strokeWidth={2} />
                <Area type="monotone" dataKey="intern" stroke="#38bdf8" fill="url(#g2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Right Column - Attendance Stats */}
        <div className="space-y-6">
          {/* Present/Absent Cards - Side by side in grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Absent Card */}
            <Card className="border-2 border-red-300 rounded-2xl">
              <CardContent className="p-4 text-center flex flex-col items-center justify-center h-full min-h-[140px]">
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
                  <TrendingDown className="h-5 w-5 text-red-500" />
                </div>
                <div className="text-xs font-semibold text-muted-foreground">Absent Today</div>
                <div className="mt-1 flex items-center justify-center gap-1 text-xl font-bold text-red-500">
                  <TrendingDown className="h-4 w-4" /> 30
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  -5% from yesterday
                </div>
              </CardContent>
            </Card>
            
            {/* Present Card */}
            <Card className="border-2 border-green-300 rounded-2xl">
              <CardContent className="p-4 text-center flex flex-col items-center justify-center h-full min-h-[140px]">
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                <div className="text-xs font-semibold text-muted-foreground">Present Today</div>
                <div className="mt-1 flex items-center justify-center gap-1 text-xl font-bold text-green-600">
                  <TrendingUp className="h-4 w-4" /> 25
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  +8% from yesterday
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Employee Leave Tracker - Below Present/Absent Cards */}
          <Card className="rounded-2xl">
            <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3">
              <CardTitle className="text-sm font-bold">Employee Leave Tracker</CardTitle>
              <Button variant="outline" size="sm" className="h-7 sm:h-8 bg-transparent text-xs">
                Today
              </Button>
            </CardHeader>
            <CardContent className="pt-2">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={bars}>
                  <XAxis dataKey="m" stroke="#9ca3af" fontSize={10} />
                  <Bar dataKey="a" stackId="x" fill="#ef4444" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="c" stackId="x" fill="#fbbf24" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="an" stackId="x" fill="#10b981" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-3 mt-3 text-xs">
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded-sm bg-red-500"></div>
                  <span>Annual</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded-sm bg-yellow-500"></div>
                  <span>Casual</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded-sm bg-green-500"></div>
                  <span>Sick</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Section - Employee Leave Management */}
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4">
          <CardTitle className="text-lg sm:text-xl font-bold">Employee Leave Management</CardTitle>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search employees..." 
                className="pl-10 pr-4"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2 h-10">
                  Status: {statusFilter === "all" ? "All" : statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setStatusFilter("all")}>
                  All Status
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("pending")}>
                  Pending
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("approved")}>
                  Approved
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("rejected")}>
                  Rejected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent>
          {/* Bulk Actions */}
          {selectedRows.length > 0 && (
            <div className="flex items-center gap-3 mb-4 p-3 bg-muted/50 rounded-lg">
              <span className="text-sm font-medium">
                {selectedRows.length} selected
              </span>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  className="bg-green-600 hover:bg-green-700 text-xs h-8"
                  onClick={() => handleBulkStatusUpdate("approved")}
                >
                  Approve Selected
                </Button>
                <Button 
                  size="sm" 
                  variant="destructive" 
                  className="text-xs h-8"
                  onClick={() => handleBulkStatusUpdate("rejected")}
                >
                  Reject Selected
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="text-xs h-8"
                  onClick={() => setSelectedRows([])}
                >
                  Clear
                </Button>
              </div>
            </div>
          )}

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-12">
                    <Checkbox 
                      checked={selectedRows.length === filteredLeaveRequests.length && filteredLeaveRequests.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead className="font-bold text-sm">Full Name</TableHead>
                  <TableHead className="font-bold text-sm">Department</TableHead>
                  <TableHead className="font-bold text-sm">Leave Type</TableHead>
                  <TableHead className="font-bold text-sm">Start Date</TableHead>
                  <TableHead className="font-bold text-sm">End Date</TableHead>
                  <TableHead className="font-bold text-sm">Status</TableHead>
                  <TableHead className="font-bold text-sm text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLeaveRequests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No leave requests found matching your criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredLeaveRequests.map((request) => (
                    <TableRow key={request.id} className="hover:bg-muted/50">
                      <TableCell>
                        <Checkbox 
                          checked={selectedRows.includes(request.id)}
                          onCheckedChange={() => handleCheckboxToggle(request.id)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={request.avatar || "/placeholder.svg"} alt={request.name} />
                            <AvatarFallback className="text-xs">
                              {request.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium text-sm">{request.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{request.dept}</TableCell>
                      <TableCell className="text-sm">{request.type}</TableCell>
                      <TableCell className="text-sm">{request.start}</TableCell>
                      <TableCell className="text-sm">{request.end}</TableCell>
                      <TableCell>
                        {getStatusBadge(request.status)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          {request.status === "pending" && (
                            <>
                              <Button 
                                size="sm" 
                                className="bg-green-600 hover:bg-green-700 text-xs h-8"
                                onClick={() => updateLeaveStatus(request.id, "approved")}
                              >
                                Approve
                              </Button>
                              <Button 
                                size="sm" 
                                variant="destructive" 
                                className="text-xs h-8"
                                onClick={() => updateLeaveStatus(request.id, "rejected")}
                              >
                                Reject
                              </Button>
                            </>
                          )}
                          {request.status !== "pending" && (
                            <div className="text-xs text-muted-foreground italic">
                              {request.status === "approved" ? "Approved" : "Rejected"}
                            </div>
                          )}
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => updateLeaveStatus(request.id, "pending")}>
                                Mark as Pending
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => updateLeaveStatus(request.id, "approved")}>
                                Mark as Approved
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => updateLeaveStatus(request.id, "rejected")}>
                                Mark as Rejected
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}