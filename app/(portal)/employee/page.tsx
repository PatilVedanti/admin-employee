"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip, PieChart, Pie, Cell, Legend } from "recharts"
import { CheckCircle2, Clock3, Search } from "lucide-react"
import { employees } from "@/lib/employees"
import { useState } from "react"

const perf = [
  { m: "Jan", e: 35, i: 25 },
  { m: "Feb", e: 50, i: 28 },
  { m: "Mar", e: 42, i: 24 },
  { m: "Apr", e: 55, i: 26 },
  { m: "May", e: 40, i: 22 },
  { m: "Jun", e: 60, i: 27 },
  { m: "Jul", e: 38, i: 20 },
  { m: "Aug", e: 48, i: 24 },
  { m: "Sep", e: 52, i: 25 },
  { m: "Oct", e: 45, i: 22 },
  { m: "Nov", e: 70, i: 32 },
  { m: "Dec", e: 28, i: 18 },
]

// Data for pie chart
const hoursData = [
  { name: "Completed", value: 67, color: "#16a34a" },
  { name: "Remaining", value: 33, color: "#e5e7eb" }
]

export default function EmployeeOverviewPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showAll, setShowAll] = useState(false)

  // Filter employees based on search term
  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.role.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Determine which employees to display
  const displayedEmployees = showAll ? employees : (searchTerm ? filteredEmployees : employees.slice(0, 8))

  // Custom tooltip for performance chart
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-sm">
          <p className="font-semibold text-gray-800">{label}</p>
          <p className="text-sm text-green-600">
            Employees: <span className="font-medium">{payload[0]?.value}</span>
          </p>
          <p className="text-sm text-green-800">
            Interns: <span className="font-medium">{payload[1]?.value}</span>
          </p>
        </div>
      )
    }
    return null
  }

  // Custom legend for performance chart
  const renderLegend = (props: any) => {
    const { payload } = props
    return (
      <div className="flex justify-center gap-6 mt-4">
        {payload.map((entry: any, index: number) => (
          <div key={`legend-${index}`} className="flex items-center gap-2 text-sm">
            <div 
              className="w-3 h-3 rounded-sm" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-gray-600">{entry.value}</span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <main className="px-4 py-6 md:px-6 lg:px-10">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Overall Employee Performance Card */}
        <Card className="xl:col-span-7 rounded-2xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-base md:text-lg">Overall Employee Performance</CardTitle>
          </CardHeader>
          <CardContent className="h-64 md:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={perf}>
                <XAxis 
                  dataKey="m" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend content={renderLegend} />
                <Area 
                  dataKey="e" 
                  stroke="#16a34a" 
                  fill="#86efac" 
                  strokeWidth={2}
                  name="Employees"
                />
                <Area 
                  dataKey="i" 
                  stroke="#14532d" 
                  fill="#bbf7d0" 
                  strokeWidth={2}
                  name="Interns"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Right Column - Add Employee Button and Hours Card */}
        <div className="xl:col-span-5 flex flex-col gap-4 md:gap-6">
          <Link href="/employee/new" className="w-full">
            <Button className="h-12 w-full rounded-md text-sm md:text-base">Add New Employee</Button>
          </Link>
          <Card className="rounded-2xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-base md:text-lg">Total Hours Worked</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 items-center gap-3 md:gap-4">
                {/* Left: Check-in */}
                <div className="flex flex-col items-start gap-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-green-600" aria-hidden />
                    <span className="text-xs md:text-sm text-muted-foreground">Check-in</span>
                  </div>
                  <div className="text-sm md:text-lg font-semibold">09:00</div>
                </div>

                {/* Center: Pie Chart */}
                <div className="flex justify-center">
                  <div className="h-28 w-28 md:h-32 md:w-32">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={hoursData}
                          cx="50%"
                          cy="50%"
                          innerRadius={20}
                          outerRadius={35}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {hoursData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="text-center -mt-6 md:-mt-8">
                      <div className="text-xs md:text-sm font-medium">Total Hours</div>
                      <div className="text-sm md:text-lg font-bold">8h00m</div>
                    </div>
                  </div>
                </div>

                {/* Right: Check-out */}
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 md:h-5 md:w-5 text-sky-600" aria-hidden />
                    <span className="text-xs md:text-sm text-muted-foreground">Check-out</span>
                  </div>
                  <div className="text-sm md:text-lg font-semibold">05:00</div>
                </div>
              </div>

              <div className="mt-4 md:mt-6 flex items-center justify-center gap-4 md:gap-8 text-xs md:text-sm">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-green-600" />
                  <span>Hours Completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-gray-300" />
                  <span>Hours Remaining</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Employee Database Card */}
        <Card className="xl:col-span-12 rounded-2xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-base md:text-lg">Employee Database</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Search Bar and Show All Button */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search employees by name or role..."
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm md:text-base"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value)
                    setShowAll(false)
                  }}
                />
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  setShowAll(true)
                  setSearchTerm("")
                }}
                className="whitespace-nowrap text-sm md:text-base"
              >
                {showAll ? "Showing All Employees" : "Show All Employees"}
              </Button>
            </div>

            {/* Employee Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {displayedEmployees.length > 0 ? (
                displayedEmployees.map((e) => (
                  <Link
                    key={e.id}
                    href={`/employee/${e.id}`}
                    className="rounded-lg border p-4 md:p-6 text-center transition-colors hover:bg-muted/30 hover:shadow-sm"
                  >
                    <div className="mx-auto mb-3 md:mb-4 h-12 w-12 md:h-16 md:w-16 overflow-hidden rounded-full bg-muted">
                      <img
                        src={e.avatar || "/placeholder.svg?height=64&width=64&query=avatar"}
                        alt={e.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="font-semibold text-sm md:text-base">{e.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">{e.role}</div>
                  </Link>
                ))
              ) : (
                <div className="col-span-full text-center py-8 text-muted-foreground">
                  No employees found matching your search.
                </div>
              )}
            </div>

            {/* Show count info */}
            <div className="mt-4 text-sm text-muted-foreground text-center">
              {searchTerm ? (
                <>
                  Showing {filteredEmployees.length} of {employees.length} employees for "{searchTerm}"
                </>
              ) : showAll ? (
                <>
                  Showing all {employees.length} employees
                </>
              ) : (
                <>
                  Showing {displayedEmployees.length} of {employees.length} employees
                  {displayedEmployees.length < employees.length && (
                    <Button
                      variant="link"
                      onClick={() => setShowAll(true)}
                      className="ml-2 text-primary hover:text-primary/80"
                    >
                      Show all
                    </Button>
                  )}
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}