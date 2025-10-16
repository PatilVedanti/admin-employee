"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"

// Types for our recruitment data
interface RecruitmentData {
  id: string
  position: string
  type: string
  location: string
  availability: string
  description: string
  datePosted: string
  status: "Active" | "Closed"
  applicants: number
}

export default function RecruitmentAddPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    position: "",
    type: "",
    location: "",
    availability: "",
    description: ""
  })
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({
      ...prev,
      [id]: value
    }))
    // Clear error when user starts typing
    if (showError) setShowError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setShowError("")

    try {
      // Validate required fields
      if (!formData.position || !formData.type || !formData.location || !formData.availability || !formData.description) {
        setShowError("Please fill in all required fields")
        setIsSubmitting(false)
        return
      }

      // Get existing recruitment data from localStorage
      const existingData = localStorage.getItem('recruitmentData')
      const recruitmentData: RecruitmentData[] = existingData ? JSON.parse(existingData) : []

      // Create new recruitment entry
      const newRecruitment: RecruitmentData = {
        id: `job-${Date.now()}`,
        position: formData.position,
        type: formData.type,
        location: formData.location,
        availability: formData.availability,
        description: formData.description,
        datePosted: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
        status: "Active",
        applicants: 0
      }

      // Add new entry to the beginning of the array
      const updatedData = [newRecruitment, ...recruitmentData]

      // Save to localStorage
      localStorage.setItem('recruitmentData', JSON.stringify(updatedData))

      // Show success message
      setShowSuccess(true)

      // Reset form
      setFormData({
        position: "",
        type: "",
        location: "",
        availability: "",
        description: ""
      })

      // Redirect to recruitment page after a short delay
      setTimeout(() => {
        router.push("/recruitment")
      }, 2000)

    } catch (error) {
      console.error("Error adding job posting:", error)
      setShowError("Failed to add job posting. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container max-w-4xl mx-auto p-4 md:p-6">
      <Card className="w-full">
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl font-bold">Add New Job Posting</CardTitle>
          <p className="text-sm text-muted-foreground">
            Fill in the details below to create a new job posting.
          </p>
        </CardHeader>
        <CardContent>
          {/* Success Message */}
          {showSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-green-800">
                    Job posting added successfully! Redirecting to recruitment page...
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {showError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-red-800">
                    {showError}
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Position */}
            <div className="space-y-2">
              <Label htmlFor="position" className="text-sm font-medium">
                Position Title *
              </Label>
              <Input
                id="position"
                placeholder="e.g., Graphic Designer, Frontend Developer, Product Manager"
                value={formData.position}
                onChange={handleInputChange}
                required
                className="w-full"
                disabled={isSubmitting}
              />
            </div>

            {/* Employee Type and Location - Side by side on larger screens */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="space-y-2">
                <Label htmlFor="type" className="text-sm font-medium">
                  Employment Type *
                </Label>
                <Input
                  id="type"
                  placeholder="e.g., Full Time, Part Time, Internship, Contract"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="text-sm font-medium">
                  Location *
                </Label>
                <Input
                  id="location"
                  placeholder="e.g., Pune, Remote, New York, Hybrid"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Availability */}
            <div className="space-y-2">
              <Label htmlFor="availability" className="text-sm font-medium">
                Availability / Open Positions *
              </Label>
              <Input
                id="availability"
                placeholder="e.g., 5 positions, Immediate joining, 2 weeks notice"
                value={formData.availability}
                onChange={handleInputChange}
                required
                disabled={isSubmitting}
              />
              <p className="text-xs text-muted-foreground">
                Specify number of positions or joining timeline
              </p>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-medium">
                Job Description & Requirements *
              </Label>
              <Textarea
                id="description"
                placeholder="Describe the role, responsibilities, qualifications, and what you're looking for in a candidate..."
                value={formData.description}
                onChange={handleInputChange}
                rows={8}
                required
                className="resize-none"
                disabled={isSubmitting}
              />
              <p className="text-xs text-muted-foreground">
                Provide detailed information about the role and requirements
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button 
                type="submit" 
                className="w-full sm:w-32 bg-green-600 hover:bg-green-700"
                disabled={isSubmitting || showSuccess}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Adding...
                  </>
                ) : (
                  "Add Job"
                )}
              </Button>
              
              <Button 
                type="button" 
                variant="outline" 
                className="w-full sm:w-32"
                onClick={() => router.push("/recruitment")}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            </div>
          </form>

          {/* Reference Section */}
          <details className="rounded-lg border mt-8 p-4 text-sm text-muted-foreground">
            <summary className="cursor-pointer font-medium text-foreground text-base">
              📋 Form Guidelines & Reference
            </summary>
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Position Examples:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Senior Frontend Developer</li>
                    <li>• UX/UI Designer</li>
                    <li>• Product Manager</li>
                    <li>• Data Analyst</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Employment Types:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Full Time</li>
                    <li>• Part Time</li>
                    <li>• Internship</li>
                    <li>• Contract</li>
                  </ul>
                </div>
              </div>
              
              <div className="pt-2">
                <h4 className="font-semibold text-foreground mb-2">Sample Job Description:</h4>
                <div className="bg-muted p-3 rounded-md text-sm">
                  We are looking for a skilled Graphic Designer to create engaging and on-brand graphics for various 
                  media. You'll be working on a wide range of projects, including digital advertisements, social media 
                  graphics, website assets, and print materials. The ideal candidate should have strong creative skills 
                  and a portfolio of work demonstrating their passion for design.
                </div>
              </div>
            </div>
          </details>
        </CardContent>
      </Card>
    </div>
  )
}