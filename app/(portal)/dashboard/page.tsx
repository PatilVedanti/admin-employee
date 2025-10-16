"use client"

import type React from "react"
import { useState, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, Gift, CalendarDays, ChevronRight, Users, UserCheck, UserX, BarChart3, X, Upload } from "lucide-react"
import { cn } from "@/lib/utils"

interface Post {
  id: string
  author: string
  role: string
  timeAgo: string
  content: string
  image?: string
}

export default function DashboardPage() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      author: "Vaibhav Kumar",
      role: "Graphic Designer • ONE6ICB",
      timeAgo: "2d ago",
      content: '"New week, new mindset, new energy! Monday isn\'t just a day — it\'s an opportunity to take one step closer to your goals. Let go of what didn\'t happen yesterday... and begin again today. Whether it\'s a small win or a big one, every Monday is a fresh start. So get up, smile, and show the world — you\'re ready to win!"',
      image: "/new-week-new-goals-typography-on-road.jpg"
    }
  ])
  
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [newPostContent, setNewPostContent] = useState("")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleWriteSomethingClick = () => {
    setIsCreatePostOpen(true)
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePostSubmit = () => {
    if (newPostContent.trim() || selectedImage) {
      const newPost: Post = {
        id: Date.now().toString(),
        author: "You",
        role: "Employee • ONE6ICB",
        timeAgo: "Just now",
        content: newPostContent,
        image: selectedImage || undefined
      }
      
      setPosts(prev => [newPost, ...prev])
      setNewPostContent("")
      setSelectedImage(null)
      setImageFile(null)
      setIsUploadModalOpen(false)
      setIsCreatePostOpen(false)
    }
  }

  const removeImage = () => {
    setSelectedImage(null)
    setImageFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Center Feed */}
      <Card className="lg:col-span-2">
        <CardHeader className="pb-3">
          <CardTitle className="font-semibold tracking-tight">Feed</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Composer */}
          <Dialog open={isCreatePostOpen} onOpenChange={setIsCreatePostOpen}>
            <DialogTrigger asChild>
              <div 
                className="flex items-center justify-between rounded-full border bg-muted/30 px-5 py-3 text-sm cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={handleWriteSomethingClick}
              >
                <span className="text-muted-foreground">Write Something</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-foreground/70">
                  <Plus className="h-4 w-4" />
                </span>
              </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Create Post</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <textarea
                  placeholder="What's on your mind?"
                  className="w-full h-32 p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                />
                
                <Dialog open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      className="w-full justify-center gap-2"
                      onClick={() => setIsUploadModalOpen(true)}
                    >
                      <Plus className="h-4 w-4" />
                      Add Media
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Upload Media</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                        {selectedImage ? (
                          <div className="relative">
                            <Image
                              src={selectedImage}
                              alt="Preview"
                              width={400}
                              height={300}
                              className="w-full h-auto rounded-lg max-h-48 object-cover"
                            />
                            <Button
                              variant="destructive"
                              size="icon"
                              className="absolute -top-2 -right-2 h-6 w-6"
                              onClick={removeImage}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">No image selected</p>
                          </div>
                        )}
                      </div>
                      
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        accept="image/*"
                        className="hidden"
                      />
                      
                      <Button 
                        className="w-full justify-center gap-2"
                        onClick={handleUploadClick}
                      >
                        <Upload className="h-4 w-4" />
                        Upload from Device
                      </Button>
                      
                      <Button 
                        className="w-full justify-center"
                        onClick={handlePostSubmit}
                        disabled={!newPostContent.trim() && !selectedImage}
                      >
                        Post
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <div className="flex gap-2">
                  <Button 
                    className="flex-1"
                    variant="outline"
                    onClick={() => setIsCreatePostOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={handlePostSubmit}
                    disabled={!newPostContent.trim() && !selectedImage}
                  >
                    Post
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Posts */}
          {posts.map((post) => (
            <div key={post.id} className="rounded-xl border bg-card">
              <div className="flex items-start gap-3 p-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/diverse-avatars.png" alt={post.author} />
                  <AvatarFallback>{post.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div className="font-semibold leading-tight">{post.author}</div>
                  <div className="text-xs text-muted-foreground leading-snug">{post.role} • {post.timeAgo}</div>
                </div>
              </div>

              <div className="mx-4 mb-4 h-[2px] bg-border" />

              <div className="px-4 pb-4">
                <div
                  className="max-h-48 overflow-y-auto rounded-lg bg-muted/20 p-4 text-sm leading-6"
                  style={{ scrollbarWidth: "thin" }}
                >
                  <p className="text-foreground whitespace-pre-wrap">{post.content}</p>
                  {post.image && (
                    <div className="mt-4 rounded-lg border overflow-hidden">
                      <Image
                        src={post.image}
                        alt="Post image"
                        width={720}
                        height={420}
                        className="h-auto w-full rounded-lg"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Right Rail - Rest of the code remains the same */}
      <div className="space-y-4">
        <Link href="/employee/new" className="block">
          <Button className="w-full justify-between rounded-md px-4 py-6 text-base font-semibold text-white bg-primary hover:bg-primary/90">
            <span className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/40">
                <Plus className="h-4 w-4" />
              </span>
              Add New Employee
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/40">
              <ChevronRight className="h-4 w-4" />
            </span>
          </Button>
        </Link>

        <Link href="/attendance/mark" className="block">
          <Button className="w-full justify-between rounded-md px-4 py-6 text-base font-semibold text-white bg-primary hover:bg-primary/90">
            <span className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/40">
                <UserCheck className="h-4 w-4" />
              </span>
              Mark Attendance
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/40">
              <ChevronRight className="h-4 w-4" />
            </span>
          </Button>
        </Link>

        {/* Celebration */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-md border p-2">
                <Gift className="h-5 w-5" />
              </div>
              <div className="text-sm">
                <div className="font-medium">Today&apos;s celebration</div>
                <div className="mt-2 flex items-center gap-2">
                  <Avatar className="h-7 w-7">
                    <AvatarImage src="/diverse-woman-avatar.png" alt="Sarah Jane" />
                    <AvatarFallback>SJ</AvatarFallback>
                  </Avatar>
                  <div className="leading-tight">
                    <div className="text-sm font-medium">Sarah Jane</div>
                    <div className="text-xs text-muted-foreground">Happy birthday!! 🎉🎉</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-medium">
                <CalendarDays className="h-4 w-4" />
                Upcoming Schedule
              </div>
              <span className="rounded border bg-muted px-2 py-0.5 text-xs">Today</span>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <ul className="list-disc space-y-2 pl-6 text-sm">
              <li>12:30 Demo Meeting..</li>
              <li>13:00 meeting...</li>
              <li>15:00 Daily meet...</li>
              <li>Employee UI Task..</li>
            </ul>
          </CardContent>
        </Card>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatTile
            title="Total Employee"
            value="55"
            icon={<Users className="h-5 w-5" />}
            colorVar="var(--color-chart-4)"
          />
          <StatTile
            title="Present Today"
            value="25"
            icon={<UserCheck className="h-5 w-5" />}
            colorVar="var(--color-chart-2)"
          />
          <StatTile
            title="Absent Today"
            value="30"
            icon={<UserX className="h-5 w-5" />}
            colorVar="var(--destructive)"
          />
          <StatTile
            title="Performance"
            value="70%"
            icon={<BarChart3 className="h-5 w-5" />}
            colorVar="var(--color-chart-3)"
          />
        </div>
      </div>
    </div>
  )
}

function StatTile({
  title,
  value,
  icon,
  colorVar,
}: {
  title: string
  value: string
  icon: React.ReactNode
  colorVar: string
}) {
  return (
    <div className={cn("rounded-md border p-3", "bg-card text-foreground shadow-sm")} style={{ borderColor: colorVar }}>
      <div className="flex items-center justify-between">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-md border"
          style={{ borderColor: colorVar, color: colorVar }}
        >
          {icon}
        </div>
        <div className="text-right">
          <div className="text-xs text-muted-foreground">{title}</div>
          <div className="text-lg font-semibold" style={{ color: colorVar }}>
            {value}
          </div>
        </div>
      </div>
    </div>
  )
}