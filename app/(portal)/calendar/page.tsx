"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export default function EmployeeCalendarPage() {
  const currentDate = new Date()
  const [month, setMonth] = useState<number>(currentDate.getMonth())
  const [year, setYear] = useState<number>(currentDate.getFullYear())

  const [tasks, setTasks] = useState<{ date: string; title: string; description: string }[]>([])
  const [events, setEvents] = useState<{ date: string; title: string }[]>([])

  // Form states
  const [taskTitle, setTaskTitle] = useState("")
  const [taskDescription, setTaskDescription] = useState("")
  const [taskDate, setTaskDate] = useState("")
  const [eventTitle, setEventTitle] = useState("")
  const [eventDate, setEventDate] = useState("")

  // Dialog open states
  const [taskDialogOpen, setTaskDialogOpen] = useState(false)
  const [eventDialogOpen, setEventDialogOpen] = useState(false)

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ]

  // Generate days in month grid
  const getDaysInMonth = (month: number, year: number) => {
    const firstDay = new Date(year, month, 1).getDay()
    const totalDays = new Date(year, month + 1, 0).getDate()
    const daysArray = []

    // Empty slots before 1st day
    for (let i = 0; i < firstDay; i++) daysArray.push(null)
    // Actual days
    for (let d = 1; d <= totalDays; d++) daysArray.push(d)
    return daysArray
  }

  const calendarDays = getDaysInMonth(month, year)
  const years = Array.from({ length: 11 }, (_, i) => 2020 + i)

  // Add task with title, description, date
  const addTask = () => {
    if (!taskTitle || !taskDate) return
    setTasks([...tasks, { title: taskTitle, description: taskDescription, date: taskDate }])
    setTaskTitle("")
    setTaskDescription("")
    setTaskDate("")
    setTaskDialogOpen(false) // Close after submit
  }

  // Add event with title, date
  const addEvent = () => {
    if (!eventTitle || !eventDate) return
    setEvents([...events, { title: eventTitle, date: eventDate }])
    setEventTitle("")
    setEventDate("")
    setEventDialogOpen(false) // Close after submit
  }

  // Helper: format date to YYYY-MM-DD
  const formatDate = (year: number, month: number, day: number) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* MAIN CALENDAR */}
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <Select value={month.toString()} onValueChange={(v) => setMonth(Number(v))}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Select Month" />
              </SelectTrigger>
              <SelectContent>
                {monthNames.map((m, i) => (
                  <SelectItem key={i} value={i.toString()}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={year.toString()} onValueChange={(v) => setYear(Number(v))}>
              <SelectTrigger className="w-[100px]">
                <SelectValue placeholder="Select Year" />
              </SelectTrigger>
              <SelectContent>
                {years.map((y) => (
                  <SelectItem key={y} value={y.toString()}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2">
            {/* Add Task Dialog */}
            <Dialog open={taskDialogOpen} onOpenChange={setTaskDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" variant="secondary">
                  Add Task / Meeting
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Task / Meeting</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  <Input
                    placeholder="Task Title"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                  />
                  <Textarea
                    placeholder="Task Description"
                    value={taskDescription}
                    onChange={(e) => setTaskDescription(e.target.value)}
                  />
                  <Input
                    type="date"
                    value={taskDate}
                    onChange={(e) => setTaskDate(e.target.value)}
                  />
                  <Button onClick={addTask}>Add Task</Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Add Event Dialog */}
            <Dialog open={eventDialogOpen} onOpenChange={setEventDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" variant="secondary">
                  Add Event
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Event</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  <Input
                    placeholder="Event Title"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                  />
                  <Input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                  />
                  <Button onClick={addEvent}>Add Event</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>

        <CardContent>
          {/* Calendar Header */}
          <div className="grid grid-cols-7 text-xs font-medium text-muted-foreground mb-2">
            {days.map((d) => (
              <div key={d} className="py-2 text-center">
                {d}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((day, index) => {
              if (!day) return <div key={index} className="aspect-square" />
              const fullDate = formatDate(year, month, day)
              const dayTasks = tasks.filter((t) => t.date === fullDate)
              const dayEvents = events.filter((e) => e.date === fullDate)

              return (
                <div
                  key={index}
                  className="rounded-md border aspect-square p-1 text-xs overflow-y-auto bg-muted/20 hover:bg-muted/40 transition-all"
                >
                  <div className="font-semibold">{day}</div>
                  <div className="mt-1 space-y-1 text-[10px]">
                    {dayTasks.map((t, i) => (
                      <div key={i} className="bg-blue-200 text-blue-800 px-1 rounded">
                        {t.title}
                      </div>
                    ))}
                    {dayEvents.map((e, i) => (
                      <div key={i} className="bg-green-200 text-green-800 px-1 rounded">
                        {e.title}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* SIDE PANELS */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Task List / Meeting</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            {tasks.length === 0 ? (
              <p className="text-muted-foreground">No tasks yet.</p>
            ) : (
              tasks.map((t, i) => (
                <li key={i}>
                  <span className="font-semibold">{t.title}</span> — {t.date}
                  <p className="text-muted-foreground text-xs">{t.description}</p>
                </li>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Events</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            {events.length === 0 ? (
              <p className="text-muted-foreground">No events yet.</p>
            ) : (
              events.map((e, i) => (
                <li key={i}>
                  <span className="font-semibold">{e.title}</span> — {e.date}
                </li>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
