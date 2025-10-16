"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

// Simple local tabs to match the left sub menu
const tabs = [
  { key: "general", label: "General Details" },
  { key: "profile", label: "Profile" },
  { key: "notification", label: "Notification" },
]

export default function SettingsPage() {
  const [active, setActive] = useState<string>("general")

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm tracking-wider text-muted-foreground">MENU</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setActive(t.key)}
                className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                  active === t.key
                    ? "bg-muted font-semibold text-foreground"
                    : "text-muted-foreground hover:bg-muted/60"
                }`}
              >
                {t.label}
              </button>
            ))}
          </CardContent>
        </Card>
      </aside>

      <section className="lg:col-span-9 space-y-6">
        {active === "general" && <GeneralDetails />}
        {active === "profile" && <ProfileForm />}
        {active === "notification" && <NotificationSettings />}

        <details className="rounded-md border p-3 text-sm text-muted-foreground">
          <summary className="cursor-pointer font-medium text-foreground">Reference</summary>
          <div className="mt-3">
            {active === "general" && (
              <Image
                src="/images/reference/setting-employee-desktop-9.png"
                alt="Settings - General Details reference"
                width={1160}
                height={700}
                className="h-auto w-full rounded-md border"
              />
            )}
            {active === "profile" && (
              <Image
                src="/images/reference/setting-employee-desktop-10.png"
                alt="Settings - Profile reference"
                width={1160}
                height={700}
                className="h-auto w-full rounded-md border"
              />
            )}
            {active === "notification" && (
              <div className="grid grid-cols-1 gap-3">
                <Image
                  src="/images/reference/setting-employee-desktop-11.png"
                  alt="Settings - Notification reference"
                  width={1160}
                  height={700}
                  className="h-auto w-full rounded-md border"
                />
                <Image
                  src="/images/reference/setting-employee-desktop-12.png"
                  alt="Settings - Notification reference (variant)"
                  width={1160}
                  height={700}
                  className="h-auto w-full rounded-md border"
                />
              </div>
            )}
          </div>
        </details>
      </section>
    </div>
  )
}

function GeneralDetails() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>General Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address*</Label>
            <Input id="email" type="email" placeholder="name@company.com" />
          </div>
          <div className="space-y-2">
            <Label>Theme</Label>
            <Select defaultValue="dark">
              <SelectTrigger>
                <SelectValue placeholder="Choose theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="country">Country*</Label>
            <Input id="country" placeholder="Country" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="language">Language*</Label>
            <Input id="language" placeholder="Language" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="bio">Bio*</Label>
            <Textarea id="bio" placeholder="Write a short bio..." rows={5} />
          </div>
        </div>

        <div className="flex items-center gap-3 justify-end">
          <Button variant="secondary">Cancel</Button>
          <Button>Save</Button>
        </div>
      </CardContent>
    </Card>
  )
}

function ProfileForm() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Profile</CardTitle>
        <div className="flex items-center gap-2">
          <Button variant="secondary">Cancel</Button>
          <Button>Save</Button>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name*</Label>
            <Input id="fullName" placeholder="Full name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number*</Label>
            <Input id="phone" type="tel" placeholder="Phone number" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Address*</Label>
            <Input id="address" placeholder="Street, City, Country" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="title">Title*</Label>
            <Input id="title" placeholder="Job title" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email2">Email Address*</Label>
            <Input id="email2" type="email" placeholder="name@company.com" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="bio2">Bio*</Label>
            <Textarea id="bio2" placeholder="Write a short bio..." rows={4} />
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-base">Profile Picture</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-full mx-auto size-20 overflow-hidden border bg-muted" aria-hidden />
              <div className="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
                <div className="mb-2 text-foreground font-medium">Drag a photo here</div>
                <div className="text-xs">or</div>
                <div className="mt-3">
                  <Input type="file" accept="image/*" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  )
}

function NotificationSettings() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Notification</CardTitle>
        <div className="flex items-center gap-2">
          <Button variant="secondary">Cancel</Button>
          <Button>Save</Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="rounded-md border">
          <div className="divide-y">
            {[
              {
                title: "Reminders and Events",
                desc: "Receive push notification whenever your organization requires your attentions",
                defaultChecked: true,
              },
              {
                title: "Promotions and Offers",
                desc: "Receive push notification whenever your organization requires your attentions",
                defaultChecked: false,
              },
              {
                title: "Email Notifications",
                desc: "Receive push notification whenever your organization requires your attentions",
                defaultChecked: true,
              },
              {
                title: "SMS Notifications",
                desc: "Receive push notification whenever your organization requires your attentions",
                defaultChecked: false,
              },
            ].map((row, i) => (
              <div key={i} className="flex items-center gap-4 p-4">
                <div className="flex-1">
                  <div className="font-medium">{row.title}</div>
                  <div className="text-xs text-muted-foreground">{row.desc}</div>
                </div>
                <Switch defaultChecked={row.defaultChecked} aria-label={`${row.title} toggle`} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-md border">
          <div className="divide-y">
            {[
              {
                title: "Mobile Push Notifications",
                desc: "Receive push notification whenever your organization requires your attentions",
                defaultChecked: true,
              },
              {
                title: "Desktop Notifications",
                desc: "Receive push notification whenever your organization requires your attentions",
                defaultChecked: false,
              },
            ].map((row, i) => (
              <div key={i} className="flex items-center gap-4 p-4">
                <div className="flex-1">
                  <div className="font-medium">{row.title}</div>
                  <div className="text-xs text-muted-foreground">{row.desc}</div>
                </div>
                <Switch defaultChecked={row.defaultChecked} aria-label={`${row.title} toggle`} />
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
