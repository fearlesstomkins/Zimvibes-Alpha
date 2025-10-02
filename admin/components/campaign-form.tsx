"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Trash2 } from "lucide-react"

interface CampaignFormProps {
  campaign?: {
    id: string
    client_id: string | null
    name: string
    description: string | null
    status: string
    channels: string[] | null
    budget: number | null
    spent: number | null
    start_date: string | null
    end_date: string | null
    goals: string | null
  }
  clients: Array<{ id: string; name: string }>
}

const channelOptions = ["social", "email", "ppc", "seo", "content", "display"]

export function CampaignForm({ campaign, clients }: CampaignFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    client_id: campaign?.client_id || "",
    name: campaign?.name || "",
    description: campaign?.description || "",
    status: campaign?.status || "draft",
    channels: campaign?.channels || [],
    budget: campaign?.budget?.toString() || "",
    spent: campaign?.spent?.toString() || "0",
    start_date: campaign?.start_date || "",
    end_date: campaign?.end_date || "",
    goals: campaign?.goals || "",
  })

  const handleChannelToggle = (channel: string) => {
    const channels = formData.channels || []
    if (channels.includes(channel)) {
      setFormData({ ...formData, channels: channels.filter((c) => c !== channel) })
    } else {
      setFormData({ ...formData, channels: [...channels, channel] })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()

    try {
      const data = {
        ...formData,
        budget: formData.budget ? Number.parseFloat(formData.budget) : null,
        spent: formData.spent ? Number.parseFloat(formData.spent) : 0,
        client_id: formData.client_id || null,
      }

      if (campaign) {
        const { error } = await supabase.from("campaigns").update(data).eq("id", campaign.id)
        if (error) throw error
      } else {
        const {
          data: { user },
        } = await supabase.auth.getUser()
        const { error } = await supabase.from("campaigns").insert({ ...data, created_by: user?.id })
        if (error) throw error
      }
      router.push("/dashboard/campaigns")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!campaign || !confirm("Are you sure you want to delete this campaign?")) return

    setIsLoading(true)
    const supabase = createClient()

    try {
      const { error } = await supabase.from("campaigns").delete().eq("id", campaign.id)
      if (error) throw error
      router.push("/dashboard/campaigns")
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
            <Label htmlFor="name">Campaign Name *</Label>
            <Input
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="client_id">Client</Label>
            <Select
              value={formData.client_id}
              onValueChange={(value) => setFormData({ ...formData, client_id: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a client" />
              </SelectTrigger>
              <SelectContent>
                {clients.map((client) => (
                  <SelectItem key={client.id} value={client.id}>
                    {client.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget">Budget ($)</Label>
              <Input
                id="budget"
                type="number"
                step="0.01"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Channels</Label>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {channelOptions.map((channel) => (
                <div key={channel} className="flex items-center space-x-2">
                  <Checkbox
                    id={channel}
                    checked={formData.channels?.includes(channel)}
                    onCheckedChange={() => handleChannelToggle(channel)}
                  />
                  <label
                    htmlFor={channel}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 capitalize"
                  >
                    {channel}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="start_date">Start Date</Label>
              <Input
                id="start_date"
                type="date"
                value={formData.start_date}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end_date">End Date</Label>
              <Input
                id="end_date"
                type="date"
                value={formData.end_date}
                onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="goals">Campaign Goals</Label>
            <Textarea
              id="goals"
              rows={3}
              value={formData.goals}
              onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
            />
          </div>

          {error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{error}</div>}

          <div className="flex items-center justify-between">
            <div>
              {campaign && (
                <Button type="button" variant="destructive" onClick={handleDelete} disabled={isLoading}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Campaign
                </Button>
              )}
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => router.back()} disabled={isLoading}>
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : campaign ? "Update Campaign" : "Create Campaign"}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
