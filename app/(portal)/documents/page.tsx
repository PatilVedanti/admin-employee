"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"

// Extended documents list with payslip at top
const docs = [
  "Payslip",
  "Resume",
  "Aadhar card",
  "Pan card",
  "Bank account detail",
  "Previous experience letter",
  "10th marksheet",
  "12th marksheet",
  "Graduation marksheet",
]

const employees = [
  { id: "1", name: "Prajakta Tayde", role: "Graphic Designer", department: "Design" },
  { id: "2", name: "Jone Kolte", role: "Marketing Executive", department: "Marketing" },
  { id: "3", name: "Mangesh Patil", role: "Frontend Developer", department: "Engineering" },
  { id: "4", name: "Sneha Sharma", role: "Finance Manager", department: "Finance" },
  { id: "5", name: "Swapnali Deshmukh", role: "Backend Developer", department: "Engineering" },
  { id: "6", name: "Rahul Verma", role: "HR Manager", department: "Human Resources" },
  { id: "7", name: "Priya Singh", role: "Product Manager", department: "Product" },
]

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

const years = ["2023", "2024", "2025"]

// Interface for uploaded files
interface UploadedFile {
  name: string
  type: string
  size: number
  url: string
}

// Interface for employee document data
interface EmployeeDocumentData {
  status: Record<string, boolean>
  files: Record<string, UploadedFile>
}

export default function DocumentsPage() {
  const [selectedMonth, setSelectedMonth] = useState("September")
  const [selectedYear, setSelectedYear] = useState("2025")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedEmployee, setSelectedEmployee] = useState<typeof employees[0] | null>(null)
  const [isMonthOpen, setIsMonthOpen] = useState(false)
  const [isDirectoryOpen, setIsDirectoryOpen] = useState(false)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [currentUploadDoc, setCurrentUploadDoc] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  // State for employee documents - each employee has their own document data
  const [employeeDocuments, setEmployeeDocuments] = useState<Record<string, EmployeeDocumentData>>({})

  // Mock logged-in user (in real app, this would come from authentication)
  const [loggedInUser] = useState(employees[0]) // Prajakta Tayde is logged in

  // Initialize document data for all employees
  useEffect(() => {
    const initialDocuments: Record<string, EmployeeDocumentData> = {}
    
    employees.forEach(employee => {
      const initialStatus: Record<string, boolean> = {}
      const initialFiles: Record<string, UploadedFile> = {}
      
      docs.forEach(doc => {
        initialStatus[doc] = false
        initialFiles[doc] = {
          name: "",
          type: "",
          size: 0,
          url: ""
        }
      })
      
      initialDocuments[employee.id] = {
        status: initialStatus,
        files: initialFiles
      }
    })
    
    setEmployeeDocuments(initialDocuments)
    // Set logged-in user as selected by default
    setSelectedEmployee(loggedInUser)
  }, [loggedInUser])

  // Filter employees based on search
  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.department.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Get current employee's document data
  const getCurrentEmployeeData = () => {
    if (!selectedEmployee) return { status: {}, files: {} }
    return employeeDocuments[selectedEmployee.id] || { status: {}, files: {} }
  }

  const currentEmployeeData = getCurrentEmployeeData()

  // Check if currently viewing own documents
  const isViewingOwnDocuments = selectedEmployee?.id === loggedInUser.id

  // Handle file selection
  const handleFileSelect = (docName: string) => {
    setCurrentUploadDoc(docName)
    setUploadDialogOpen(true)
  }

  // Trigger file input click
  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && currentUploadDoc && selectedEmployee) {
      // Create a blob URL for the file
      const fileUrl = URL.createObjectURL(file)
      
      const uploadedFile: UploadedFile = {
        name: file.name,
        type: file.type,
        size: file.size,
        url: fileUrl
      }

      setEmployeeDocuments(prev => ({
        ...prev,
        [selectedEmployee.id]: {
          ...prev[selectedEmployee.id],
          status: {
            ...prev[selectedEmployee.id]?.status,
            [currentUploadDoc]: true
          },
          files: {
            ...prev[selectedEmployee.id]?.files,
            [currentUploadDoc]: uploadedFile
          }
        }
      }))

      setUploadDialogOpen(false)
      setCurrentUploadDoc("")
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  // Handle document reupload
  const handleReupload = (docName: string) => {
    if (!selectedEmployee) return

    setEmployeeDocuments(prev => ({
      ...prev,
      [selectedEmployee.id]: {
        ...prev[selectedEmployee.id],
        status: {
          ...prev[selectedEmployee.id]?.status,
          [docName]: false
        },
        files: {
          ...prev[selectedEmployee.id]?.files,
          [docName]: { name: "", type: "", size: 0, url: "" }
        }
      }
    }))
  }

  // Handle download document
  const handleDownload = (docName: string) => {
    const file = currentEmployeeData.files[docName]
    if (file && file.url) {
      const a = document.createElement('a')
      a.href = file.url
      a.download = file.name || `${docName}_${selectedMonth}_${selectedYear}.pdf`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }
  }

  // Handle view document
  const handleViewDocument = (docName: string) => {
    const file = currentEmployeeData.files[docName]
    if (file && file.url) {
      window.open(file.url, '_blank')
    }
  }

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  // Handle switching back to own documents
  const handleViewMyDocuments = () => {
    setSelectedEmployee(loggedInUser)
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Employee Documents Section - Shows selected employee's documents */}
      <section className="lg:col-span-7">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <CardTitle className="text-lg">
                  {isViewingOwnDocuments ? "My Documents" : `${selectedEmployee?.name}'s Documents`}
                </CardTitle>
                {selectedEmployee && (
                  <p className="text-sm text-muted-foreground">
                    {selectedEmployee.role} • {selectedEmployee.department}
                    {!isViewingOwnDocuments && (
                      <span className="text-blue-600 ml-2">• Viewing as Admin</span>
                    )}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                {/* View My Documents Button - Only show when viewing other employee's documents */}
                {!isViewingOwnDocuments && (
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={handleViewMyDocuments}
                    className="whitespace-nowrap"
                  >
                    View My Documents
                  </Button>
                )}
                
                {/* Month and Year Picker */}
                <div className="relative">
                  <Button 
                    size="sm" 
                    variant="secondary"
                    onClick={() => setIsMonthOpen(!isMonthOpen)}
                    className="min-w-[120px]"
                    disabled={!selectedEmployee}
                  >
                    {selectedMonth} {selectedYear} ▾
                  </Button>
                  
                  {isMonthOpen && (
                    <div className="absolute top-full right-0 mt-1 z-20 bg-white border rounded-lg shadow-lg p-3 min-w-[200px]">
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Year</label>
                          <select 
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                          >
                            {years.map(year => (
                              <option key={year} value={year}>{year}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Month</label>
                          <select 
                            value={selectedMonth}
                            onChange={(e) => setSelectedMonth(e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                          >
                            {months.map(month => (
                              <option key={month} value={month}>{month}</option>
                            ))}
                          </select>
                        </div>
                        <Button 
                          size="sm" 
                          onClick={() => setIsMonthOpen(false)}
                          className="w-full"
                        >
                          Apply
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {!selectedEmployee ? (
              <div className="text-center py-8 text-muted-foreground">
                <div className="mb-3">
                  <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <p>Please select an employee to view their documents</p>
              </div>
            ) : (
              docs.map((doc) => {
                const isUploaded = currentEmployeeData.status[doc]
                const uploadedFile = currentEmployeeData.files[doc]
                
                return (
                  <div key={doc} className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3 flex-1">
                      <Checkbox
                        id={`${selectedEmployee.id}-${doc}`}
                        checked={isUploaded}
                        onCheckedChange={(v) => {
                          setEmployeeDocuments(prev => ({
                            ...prev,
                            [selectedEmployee.id]: {
                              ...prev[selectedEmployee.id],
                              status: {
                                ...prev[selectedEmployee.id]?.status,
                                [doc]: !!v
                              }
                            }
                          }))
                        }}
                        disabled={!isViewingOwnDocuments} // Only allow checking own documents
                      />
                      <label htmlFor={`${selectedEmployee.id}-${doc}`} className="text-sm font-medium flex-1">
                        {doc}
                        {doc === "Payslip" && (
                          <span className="text-xs text-muted-foreground block">
                            {selectedMonth} {selectedYear}
                          </span>
                        )}
                        {isUploaded && uploadedFile.name && (
                          <span className="text-xs text-green-600 block">
                            {uploadedFile.name} ({formatFileSize(uploadedFile.size)})
                          </span>
                        )}
                      </label>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {!isUploaded ? (
                        <Button 
                          size="sm" 
                          variant="secondary"
                          onClick={() => handleFileSelect(doc)}
                          disabled={!isViewingOwnDocuments} // Only allow uploading own documents
                        >
                          Upload here…
                        </Button>
                      ) : (
                        <>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="text-xs"
                            onClick={() => handleViewDocument(doc)}
                          >
                            View
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="text-xs"
                            onClick={() => handleDownload(doc)}
                          >
                            Download
                          </Button>
                          {isViewingOwnDocuments && (
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="text-xs"
                              onClick={() => handleReupload(doc)}
                            >
                              Reupload
                            </Button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </CardContent>
        </Card>
      </section>

      {/* Employee Directory Section */}
      <aside className="lg:col-span-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Employee Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex flex-col sm:flex-row gap-2">
              <Input 
                placeholder="Search employees by name, role, or department..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1"
              />
              
              <Button 
                variant="secondary" 
                className="whitespace-nowrap"
                onClick={() => setIsDirectoryOpen(true)}
              >
                View All
              </Button>
            </div>

            {/* Selected Employee Info */}
            {selectedEmployee && (
              <div className={`mb-4 p-3 rounded-lg border ${
                isViewingOwnDocuments 
                  ? 'bg-primary/10 border-primary/20' 
                  : 'bg-blue-50 border-blue-200'
              }`}>
                <div className={`font-medium ${isViewingOwnDocuments ? 'text-primary' : 'text-blue-700'}`}>
                  {selectedEmployee.name}
                  {isViewingOwnDocuments && " (You)"}
                </div>
                <div className="text-xs text-muted-foreground">
                  {selectedEmployee.role} • {selectedEmployee.department}
                </div>
                <div className={`text-xs mt-1 ${
                  isViewingOwnDocuments ? 'text-green-600' : 'text-blue-600'
                }`}>
                  {isViewingOwnDocuments ? '✓ Viewing your documents' : '✓ Viewing as Admin'}
                </div>
              </div>
            )}

            <ScrollArea className="h-[320px]">
              <div className="space-y-2">
                {/* Logged-in user at the top */}
                <button
                  onClick={() => setSelectedEmployee(loggedInUser)}
                  className={`w-full rounded-lg border p-3 text-left transition-colors hover:bg-muted/50 ${
                    isViewingOwnDocuments ? 'bg-primary/10 border-primary' : ''
                  }`}
                >
                  <div className="font-medium flex items-center gap-2">
                    {loggedInUser.name}
                    <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                      You
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {loggedInUser.role} • {loggedInUser.department}
                  </div>
                  <div className="text-xs text-green-600 mt-1">
                    {employeeDocuments[loggedInUser.id] ? 
                      `${Object.values(employeeDocuments[loggedInUser.id].status).filter(Boolean).length} of ${docs.length} documents uploaded` 
                      : '0 documents uploaded'
                    }
                  </div>
                </button>

                {/* Other employees */}
                {filteredEmployees
                  .filter(employee => employee.id !== loggedInUser.id)
                  .map((employee) => {
                    const isSelected = selectedEmployee?.id === employee.id
                    const employeeDocData = employeeDocuments[employee.id]
                    const uploadedCount = employeeDocData ? Object.values(employeeDocData.status).filter(Boolean).length : 0
                    
                    return (
                      <button
                        key={employee.id}
                        onClick={() => setSelectedEmployee(employee)}
                        className={`w-full rounded-lg border p-3 text-left transition-colors hover:bg-muted/50 ${
                          isSelected ? 'bg-blue-50 border-blue-200' : ''
                        }`}
                      >
                        <div className="font-medium">{employee.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {employee.role} • {employee.department}
                        </div>
                        <div className="text-xs text-green-600 mt-1">
                          {uploadedCount} of {docs.length} documents uploaded
                        </div>
                      </button>
                    )
                  })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </aside>

      {/* Directory Modal */}
      <Dialog open={isDirectoryOpen} onOpenChange={setIsDirectoryOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Employee Directory</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Input 
              placeholder="Search employees..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <ScrollArea className="h-64">
              <div className="space-y-2">
                {/* Logged-in user in modal */}
                <button
                  onClick={() => {
                    setSelectedEmployee(loggedInUser)
                    setIsDirectoryOpen(false)
                  }}
                  className={`w-full rounded-lg border p-3 text-left transition-colors hover:bg-muted/50 ${
                    isViewingOwnDocuments ? 'bg-primary/10 border-primary' : ''
                  }`}
                >
                  <div className="font-medium flex items-center gap-2">
                    {loggedInUser.name}
                    <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                      You
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {loggedInUser.role} • {loggedInUser.department}
                  </div>
                </button>

                {/* Other employees in modal */}
                {filteredEmployees
                  .filter(employee => employee.id !== loggedInUser.id)
                  .map((employee) => {
                    const isSelected = selectedEmployee?.id === employee.id
                    
                    return (
                      <button
                        key={employee.id}
                        onClick={() => {
                          setSelectedEmployee(employee)
                          setIsDirectoryOpen(false)
                        }}
                        className={`w-full rounded-lg border p-3 text-left transition-colors hover:bg-muted/50 ${
                          isSelected ? 'bg-blue-50 border-blue-200' : ''
                        }`}
                      >
                        <div className="font-medium">{employee.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {employee.role} • {employee.department}
                        </div>
                      </button>
                    )
                  })}
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Upload {currentUploadDoc}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Select a file to upload for {selectedEmployee?.name}'s {currentUploadDoc}
              {currentUploadDoc === "Payslip" && ` (${selectedMonth} ${selectedYear})`}
            </p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">
                  Click the button below to select a file from your device
                </div>
                <Button 
                  onClick={handleUploadClick} 
                  className="w-full"
                  disabled={!isViewingOwnDocuments} // Only allow uploading own documents
                >
                  Choose File from Device
                </Button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  className="hidden"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                />
              </div>
            </div>
            
            <div className="text-xs text-muted-foreground">
              Supported formats: PDF, DOC, DOCX, JPG, JPEG, PNG
            </div>
            
            {!isViewingOwnDocuments && (
              <div className="text-xs text-orange-600 bg-orange-50 p-2 rounded">
                Note: You can only upload documents for your own profile.
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Close dropdown when clicking outside */}
      {isMonthOpen && (
        <div 
          className="fixed inset-0 z-10" 
          onClick={() => setIsMonthOpen(false)}
        />
      )}

      {/* Reference Section */}
      <details className="lg:col-span-12 rounded-lg border p-4 text-sm text-muted-foreground">
        <summary className="cursor-pointer font-medium text-foreground text-base">
          📋 Documents Management Guide
        </summary>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Document Access:</h4>
            <ul className="space-y-2 text-sm">
              <li>• <strong>Your documents</strong> are shown by default</li>
              <li>• <strong>"You" badge</strong> identifies logged-in user</li>
              <li>• <strong>View other employees</strong> documents as admin</li>
              <li>• <strong>Upload/Reupload</strong> only available for your own documents</li>
              <li>• <strong>View/Download</strong> available for all employees</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Employee Directory:</h4>
            <ul className="space-y-2 text-sm">
              <li>• <strong>You are listed first</strong> in the directory</li>
              <li>• Search employees by name, role, or department</li>
              <li>• Document upload counts for each employee</li>
              <li>• Clear visual indicators for current selection</li>
            </ul>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Image
            src="/images/reference/document-employee-desktop-1.png"
            alt="Documents reference A"
            width={1024}
            height={640}
            className="h-auto w-full rounded-md border"
          />
          <Image
            src="/images/reference/desktop-27.png"
            alt="Documents reference B"
            width={1024}
            height={640}
            className="h-auto w-full rounded-md border"
          />
        </div>
      </details>
    </div>
  )
}