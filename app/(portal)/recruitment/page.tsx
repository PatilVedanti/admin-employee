"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useEffect, useState } from "react"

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

export default function RecruitmentPage() {
  const [jobs, setJobs] = useState<RecruitmentData[]>([])
  const [loading, setLoading] = useState(true)

  // Load jobs from localStorage on component mount
  useEffect(() => {
    const loadJobs = () => {
      try {
        const storedJobs = localStorage.getItem('recruitmentData')
        if (storedJobs) {
          setJobs(JSON.parse(storedJobs))
        }
      } catch (error) {
        console.error("Error loading jobs:", error)
      } finally {
        setLoading(false)
      }
    }

    loadJobs()

    // Listen for storage changes to update in real-time
    const handleStorageChange = () => {
      loadJobs()
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  // Calculate completion percentage based on applicants (for demo purposes)
  const getCompletionPercentage = (job: RecruitmentData) => {
    // For demo, using a simple calculation based on applicants
    if (job.status === "Closed") return 100
    const maxApplicants = 20 // Maximum expected applicants for a position
    return Math.min(Math.round((job.applicants / maxApplicants) * 100), 100)
  }

  // Get status color
  const getStatusColor = (status: "Active" | "Closed") => {
    return status === "Active" ? "text-green-600" : "text-red-600"
  }

  // Get completion badge color
  const getCompletionColor = (percentage: number) => {
    if (percentage >= 100) return "bg-green-100 text-green-800 border-green-200"
    if (percentage >= 75) return "bg-blue-100 text-blue-800 border-blue-200"
    if (percentage >= 50) return "bg-yellow-100 text-yellow-800 border-yellow-200"
    return "bg-gray-100 text-gray-800 border-gray-200"
  }

  // Delete job function
  const deleteJob = (jobId: string) => {
    const updatedJobs = jobs.filter(job => job.id !== jobId)
    setJobs(updatedJobs)
    localStorage.setItem('recruitmentData', JSON.stringify(updatedJobs))
  }

  // Toggle job status
  const toggleJobStatus = (jobId: string) => {
    const updatedJobs = jobs.map(job => 
      job.id === jobId 
        ? { ...job, status: job.status === "Active" ? "Closed" : "Active" }
        : job
    )
    setJobs(updatedJobs)
    localStorage.setItem('recruitmentData', JSON.stringify(updatedJobs))
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Recruitment</h1>
          <Link href="/recruitment/add">
            <Button className="font-semibold">+ Add Job</Button>
          </Link>
        </div>
        <Card>
          <CardContent className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading jobs...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Recruitment</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {jobs.length} open position{jobs.length !== 1 ? 's' : ''} • {jobs.filter(job => job.status === "Active").length} active
          </p>
        </div>
        <Link href="/recruitment/add">
          <Button className="font-semibold bg-green-600 hover:bg-green-700 w-full sm:w-auto">
            + Add New Job
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{jobs.length}</div>
            <div className="text-sm text-blue-800">Total Positions</div>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">{jobs.filter(job => job.status === "Active").length}</div>
            <div className="text-sm text-green-800">Active Positions</div>
          </CardContent>
        </Card>
        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-orange-600">{jobs.reduce((total, job) => total + job.applicants, 0)}</div>
            <div className="text-sm text-orange-800">Total Applicants</div>
          </CardContent>
        </Card>
      </div>

      {/* Open Positions */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold">Open Positions</CardTitle>
          <p className="text-sm text-muted-foreground">
            Manage and view all job postings
          </p>
        </CardHeader>
        <CardContent>
          {jobs.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => {
                const completionPercentage = getCompletionPercentage(job)
                
                return (
                  <Dialog key={job.id}>
                    <DialogTrigger asChild>
                      <button className="rounded-lg border p-4 text-left transition-all hover:shadow-md hover:border-primary/50 group">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="text-lg font-semibold group-hover:text-primary transition-colors">
                              {job.position}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {job.type} • {job.location}
                            </div>
                          </div>
                          <div className={`rounded-full border px-2 py-1 text-xs font-medium ${getCompletionColor(completionPercentage)}`}>
                            {completionPercentage}%
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm">
                          <div>
                            <span className={`text-xs font-medium ${getStatusColor(job.status)}`}>
                              {job.status}
                            </span>
                            <span className="text-xs text-muted-foreground ml-2">
                              • {job.applicants} applicants
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Posted: {job.datePosted}
                          </div>
                        </div>

                        {/* Progress bar */}
                        <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              completionPercentage >= 100 ? 'bg-green-500' :
                              completionPercentage >= 75 ? 'bg-blue-500' :
                              completionPercentage >= 50 ? 'bg-yellow-500' : 'bg-gray-400'
                            }`}
                            style={{ width: `${completionPercentage}%` }}
                          />
                        </div>
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-2xl">{job.position}</DialogTitle>
                        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mt-2">
                          <span className="bg-muted px-2 py-1 rounded-md">{job.type}</span>
                          <span className="bg-muted px-2 py-1 rounded-md">{job.location}</span>
                          <span className="bg-muted px-2 py-1 rounded-md">{job.availability}</span>
                          <span className={`px-2 py-1 rounded-md ${
                            job.status === "Active" 
                              ? "bg-green-100 text-green-800" 
                              : "bg-red-100 text-red-800"
                          }`}>
                            {job.status}
                          </span>
                        </div>
                      </DialogHeader>
                      
                      <div className="space-y-6">
                        {/* Job Details */}
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Job Description</h3>
                          <div className="bg-muted/30 p-4 rounded-lg">
                            <p className="text-sm whitespace-pre-wrap">{job.description}</p>
                          </div>
                        </div>

                        {/* Additional Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold mb-2">Position Details</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Employment Type:</span>
                                <span className="font-medium">{job.type}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Location:</span>
                                <span className="font-medium">{job.location}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Availability:</span>
                                <span className="font-medium">{job.availability}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold mb-2">Recruitment Stats</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Date Posted:</span>
                                <span className="font-medium">{job.datePosted}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Applicants:</span>
                                <span className="font-medium">{job.applicants}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Completion:</span>
                                <span className="font-medium">{completionPercentage}%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                          <Button 
                            onClick={() => toggleJobStatus(job.id)}
                            variant={job.status === "Active" ? "outline" : "default"}
                            className="flex-1"
                          >
                            {job.status === "Active" ? "Close Position" : "Reopen Position"}
                          </Button>
                          <Button 
                            onClick={() => deleteJob(job.id)}
                            variant="destructive"
                            className="flex-1"
                          >
                            Delete Position
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">No job postings yet</h3>
              <p className="text-muted-foreground mb-4">Get started by creating your first job posting.</p>
              <Link href="/recruitment/add">
                <Button className="bg-green-600 hover:bg-green-700">
                  + Create Your First Job Posting
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Reference Section */}
      <details className="rounded-lg border p-4 text-sm text-muted-foreground">
        <summary className="cursor-pointer font-medium text-foreground text-base">
          📋 Recruitment Dashboard Guide
        </summary>
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Status Indicators:</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Active - Accepting applications</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>Closed - No longer accepting applications</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Completion Levels:</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>100% - Position filled/closed</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span>75%+ - Good progress</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span>50%+ - Moderate progress</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </details>
    </div>
  )
}