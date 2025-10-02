import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, DollarSign, Calendar } from "lucide-react"
import Link from "next/link"

export default async function CampaignsPage() {
  const supabase = await createClient()

  const { data: campaigns } = await supabase
    .from("campaigns")
    .select("*, clients(name)")
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Campaigns</h1>
          <p className="mt-2 text-slate-600">Manage your marketing campaigns across all channels</p>
        </div>
        <Link href="/dashboard/campaigns/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            New Campaign
          </Button>
        </Link>
      </div>

      <div className="grid gap-6">
        {campaigns?.map((campaign) => (
          <Link key={campaign.id} href={`/dashboard/campaigns/${campaign.id}`}>
            <Card className="transition-shadow hover:shadow-lg cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl">{campaign.name}</CardTitle>
                    {campaign.clients && <p className="mt-1 text-sm text-slate-600">Client: {campaign.clients.name}</p>}
                  </div>
                  <Badge
                    variant={
                      campaign.status === "active"
                        ? "default"
                        : campaign.status === "completed"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {campaign.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Budget</p>
                    <div className="flex items-center gap-1 text-lg font-semibold text-slate-900">
                      <DollarSign className="h-4 w-4" />
                      {campaign.budget ? Number(campaign.budget).toLocaleString() : "N/A"}
                    </div>
                    {campaign.spent !== null && (
                      <p className="text-xs text-slate-600">Spent: ${Number(campaign.spent).toLocaleString()}</p>
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Duration</p>
                    <div className="flex items-center gap-1 text-sm text-slate-900">
                      <Calendar className="h-4 w-4" />
                      {campaign.start_date && campaign.end_date
                        ? `${new Date(campaign.start_date).toLocaleDateString()} - ${new Date(campaign.end_date).toLocaleDateString()}`
                        : "Not set"}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Channels</p>
                    <div className="flex flex-wrap gap-1">
                      {campaign.channels && campaign.channels.length > 0 ? (
                        campaign.channels.map((channel: string) => (
                          <Badge key={channel} variant="outline" className="text-xs">
                            {channel}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-sm text-slate-600">None</span>
                      )}
                    </div>
                  </div>
                </div>
                {campaign.description && (
                  <p className="mt-4 text-sm text-slate-600 line-clamp-2">{campaign.description}</p>
                )}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {!campaigns || campaigns.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No campaigns yet</h3>
            <p className="text-sm text-slate-600 mb-4">Create your first marketing campaign</p>
            <Link href="/dashboard/campaigns/new">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Campaign
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : null}
    </div>
  )
}
