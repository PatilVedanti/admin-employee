"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

interface Employee {
  id: string
  fullName: string
  position: string
  email: string
  salary: string
  phone: string
  bloodGroup: string
  aadhaar: string
  userType: string
  pan: string
  userId: string
  bankAccount: string
  password: string
  ifsc: string
}

export default function AddEmployeePage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // Initialize form state
  const [formData, setFormData] = useState({
    fullName: "",
    position: "",
    email: "",
    salary: "",
    phone: "",
    bloodGroup: "",
    aadhaar: "",
    userType: "",
    pan: "",
    userId: "",
    bankAccount: "",
    password: "",
    ifsc: ""
  })

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({
      ...prev,
      [id]: value
    }))
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Get existing employees from localStorage
      const existingEmployees = JSON.parse(localStorage.getItem('employees') || '[]')
      
      // Create new employee object
      const newEmployee: Employee = {
        id: Date.now().toString(), // Generate unique ID
        fullName: formData.fullName,
        position: formData.position,
        email: formData.email,
        salary: formData.salary,
        phone: formData.phone,
        bloodGroup: formData.bloodGroup,
        aadhaar: formData.aadhaar,
        userType: formData.userType,
        pan: formData.pan,
        userId: formData.userId,
        bankAccount: formData.bankAccount,
        password: formData.password,
        ifsc: formData.ifsc
      }

      // Add new employee to the list
      const updatedEmployees = [...existingEmployees, newEmployee]
      
      // Save to localStorage
      localStorage.setItem('employees', JSON.stringify(updatedEmployees))

      // Optional: You can also make an API call here to save to a backend
      // await fetch('/api/employees', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(newEmployee)
      // })

      // Reset form
      setFormData({
        fullName: "",
        position: "",
        email: "",
        salary: "",
        phone: "",
        bloodGroup: "",
        aadhaar: "",
        userType: "",
        pan: "",
        userId: "",
        bankAccount: "",
        password: "",
        ifsc: ""
      })

      // Show success message (you can use a toast notification here)
      alert("Employee added successfully!")
      
      // Redirect to employees list page or dashboard
      router.push("/employees") // Change this to your actual employees list route

    } catch (error) {
      console.error("Error adding employee:", error)
      alert("Error adding employee. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const formFields = [
    { id: "fullName", label: "Full Name", type: "text", required: true },
    { id: "position", label: "Employee Position", type: "text", required: true },
    { id: "email", label: "Email", type: "email", required: true },
    { id: "salary", label: "Salary Offered", type: "text", required: true },
    { id: "phone", label: "Phone Number", type: "tel", required: true },
    { id: "bloodGroup", label: "Blood Group", type: "text" },
    { id: "aadhaar", label: "Aadhaar Number", type: "text" },
    { id: "userType", label: "User Type", type: "text", required: true },
    { id: "pan", label: "Pan Card Number", type: "text" },
    { id: "userId", label: "User ID", type: "text", required: true },
    { id: "bankAccount", label: "Bank A/C Number", type: "text" },
    { id: "password", label: "Password", type: "password", required: true },
    { id: "ifsc", label: "IFSC Code", type: "text" },
  ]

  return (
    <main className="px-6 py-6 md:px-10">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-center">Add New Employee</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {formFields.map((field) => (
              <div key={field.id} className="space-y-2">
                <Label htmlFor={field.id} className="text-xs uppercase tracking-wide">
                  {field.label} {field.required && <span className="text-red-500">*</span>}
                </Label>
                <Input 
                  id={field.id} 
                  type={field.type} 
                  value={formData[field.id as keyof typeof formData]}
                  onChange={handleInputChange}
                  required={field.required}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              </div>
            ))}
            <div className="md:col-span-2 flex justify-end gap-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => router.back()}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="rounded-md px-8"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Adding..." : "Submit"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}