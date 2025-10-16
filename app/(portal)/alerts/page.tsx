"use client"

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export default function AlertsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Alert</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-sm font-medium">Basic Information</div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Full name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" type="tel" placeholder="Contact number" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select defaultValue="human-care">
                <SelectTrigger id="type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="human-care">Human Care</SelectItem>
                  <SelectItem value="facility">Facility</SelectItem>
                  <SelectItem value="security">Security</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="place">Place</Label>
              <Input id="place" placeholder="City" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="desc">Description</Label>
              <Textarea id="desc" placeholder="Please describe the situation" rows={3} />
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" placeholder="Address" />
            </div>
          </div>
          <div className="flex justify-end">
            <Button className="bg-green-600 text-primary-foreground hover:bg-green-700">Submit</Button>
          </div>
        </CardContent>
      </Card>

      <details className="rounded-md border p-3 text-sm text-muted-foreground">
        <summary className="cursor-pointer font-medium text-foreground">Reference</summary>
        <div className="mt-3">
          <Image
            src="/images/reference/setting-employee-desktop-13.png"
            alt="Alert page reference"
            width={1160}
            height={700}
            className="h-auto w-full rounded-md border"
          />
        </div>
      </details>
    </div>
  )
}
