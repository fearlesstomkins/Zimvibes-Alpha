"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Shield } from "lucide-react"

interface TeamMemberFormProps {
  profile: {
    id: string
    email: string
    full_name: string | null
    role: string
    avatar_url: string | null
  }
}

export function TeamMemberForm({ profile }: TeamMemberFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    full_name: profile.full_name || "",
    role: profile.role,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()

    try {
      const { error } = await supabase.from("profiles").update(formData).eq("id", profile.id)
      if (error) throw error
      router.push("/dashboard/team")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={profile.email} disabled className="bg-slate-50" />
            <p className="text-xs text-slate-500">Email cannot be changed</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="full_name">Full Name</Label>
            <Input
              id="full_name"
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Role & Permissions
            </Label>
            <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">Admin</span>
                    <span className="text-xs text-slate-500">Full system access</span>
                  </div>
                </SelectItem>
                <SelectItem value="manager">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">Manager</span>
                    <span className="text-xs text-slate-500">Manage clients, campaigns, and finances</span>
                  </div>
                </SelectItem>
                <SelectItem value="specialist">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">Specialist</span>
                    <span className="text-xs text-slate-500">View and manage content</span>
                  </div>
                </SelectItem>
                <SelectItem value="client">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">Client</span>
                    <span className="text-xs text-slate-500">Limited access</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-lg border bg-slate-50 p-4">
            <h4 className="mb-2 text-sm font-semibold text-slate-900">Role Permissions</h4>
            <ul className="space-y-1 text-sm text-slate-600">
              {formData.role === "admin" && (
                <>
                  <li>• Full access to all features</li>
                  <li>• Manage team members and roles</li>
                  <li>• Delete any data</li>
                  <li>• View all financial information</li>
                </>
              )}
              {formData.role === "manager" && (
                <>
                  <li>• Manage clients and campaigns</li>
                  <li>• View and manage finances</li>
                  <li>• Create and edit content</li>
                  <li>• View analytics and reports</li>
                </>
              )}
              {formData.role === "specialist" && (
                <>
                  <li>• View clients and campaigns</li>
                  <li>• Create and manage content</li>
                  <li>• View analytics</li>
                  <li>• Limited financial access</li>
                </>
              )}
              {formData.role === "client" && (
                <>
                  <li>• View own profile only</li>
                  <li>• Limited dashboard access</li>
                  <li>• No management capabilities</li>
                </>
              )}
            </ul>
          </div>

          {error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{error}</div>}

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => router.back()} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : "Update Member"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
