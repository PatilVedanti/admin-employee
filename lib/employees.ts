export type Status = "Present" | "Absent" | "Leave" | "Holiday"

export type AttendanceRow = {
  day: string
  date: string // DD - MM - YYYY
  status: Status
}

export type Employee = {
  id: string // slug
  name: string
  role: string
  dept: string
  phone: string
  email: string
  location: string
  doj: string
  empId: string
  type: "Full Time" | "Intern"
  avatar?: string
}

export const employees: Employee[] = [
  {
    id: "kanchan-patil",
    name: "Kanchan Patil",
    role: "Software Engineer",
    dept: "Engineering",
    phone: "123 456 789",
    email: "hello@reallygreatsite.com",
    location: "Pune, Maharashtra",
    doj: "01 September 2025",
    empId: "xxxxxx",
    type: "Full Time",
    avatar: "/kanchan-patil-avatar.jpg",
  },
  {
    id: "sarah-jane",
    name: "Sarah Jane",
    role: "Tax Sarthi",
    dept: "Finance",
    phone: "321 654 987",
    email: "sarah@example.com",
    location: "Mumbai, Maharashtra",
    doj: "12 August 2024",
    empId: "AB1234",
    type: "Intern",
    avatar: "/sarah-jane-avatar.jpg",
  },
  {
    id: "priti-joshi",
    name: "Priti Joshi",
    role: "Mandet Developer",
    dept: "Engineering",
    phone: "987 654 321",
    email: "priti@example.com",
    location: "Bengaluru, Karnataka",
    doj: "10 March 2023",
    empId: "CD5678",
    type: "Full Time",
    avatar: "/priti-joshi-avatar.jpg",
  },
  {
    id: "jothi-thakur",
    name: "Jothi Thakur",
    role: "Marketing",
    dept: "Marketing",
    phone: "555 222 111",
    email: "jothi@example.com",
    location: "Delhi, India",
    doj: "30 June 2022",
    empId: "EF9012",
    type: "Full Time",
    avatar: "/jothi-thakur-avatar.jpg",
  },
]

export function getEmployee(id: string) {
  return employees.find((e) => e.id === id)
}

export function getAttendance(id: string): AttendanceRow[] {
  // Mocked sample for the demo
  return [
    { day: "Monday", date: "01 - 09 - 2025", status: "Present" },
    { day: "Tuesday", date: "02 - 09 - 2025", status: "Absent" },
    { day: "Wednesday", date: "03 - 09 - 2025", status: "Leave" },
    { day: "Thursday", date: "04 - 09 - 2025", status: "Holiday" },
    { day: "Friday", date: "05 - 09 - 2025", status: "Present" },
    { day: "Saturday", date: "06 - 09 - 2025", status: "Present" },
  ]
}
