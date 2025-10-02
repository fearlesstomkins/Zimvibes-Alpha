import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Mail, Phone, Building2, TrendingUp } from "lucide-react"
import Link from "next/link"

export default async function LeadsPage() {
  const supabase = await createClient()

  const { data: leads } = await supabase.from("leads").select("*").order("created_at", { ascending: false })

  // Count by status
  const statusCounts = leads?.reduce(
    (acc, lead) => {
      acc[lead.status] = (acc[lead.status] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const stats = [
    { label: "New", count: statusCounts?.new || 0, color: "text-blue-600", bgColor: "bg-blue-100" },
    { label: "Contacted", count: statusCounts?.contacted || 0, color: "text-purple-600", bgColor: "bg-purple-100" },
    { label: "Qualified", count: statusCounts?.qualified || 0, color: "text-green-600", bgColor: "bg-green-100" },
    { label: "Won", count: statusCounts?.won || 0, color: "text-emerald-600", bgColor: "bg-emerald-100" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Lead & CRM</h1>
          <p className="mt-2 text-slate-600">Manage your sales pipeline and lead conversions</p>
        </div>
        <Link href="/dashboard/leads/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Lead
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{stat.count}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {leads && leads.length > 0 ? (
          leads.map((lead) => (
            <Link key={lead.id} href={`/dashboard/leads/${lead.id}`}>
              <Card className="transition-shadow hover:shadow-lg cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{lead.name}</CardTitle>
                      {lead.company && (
                        <div className="mt-1 flex items-center gap-1 text-sm text-slate-600">
                          <Building2 className="h-3 w-3" />
                          {lead.company}
                        </div>
                      )}
                    </div>
                    <Badge
                      variant={
                        lead.status === "won" ? "default" : lead.status === "qualified" ? "secondary" : "outline"
                      }
                    >
                      {lead.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {lead.email && (
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Mail className="h-4 w-4" />
                      {lead.email}
                    </div>
                  )}
                  {lead.phone && (
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Phone className="h-4 w-4" />
                      {lead.phone}
                    </div>
                  )}
                  {lead.source && (
                    <div className="mt-3 pt-3 border-t">
                      <p className="text-xs text-slate-500">Source</p>
                      <p className="text-sm font-medium text-slate-900 capitalize">{lead.source}</p>
                    </div>
                  )}
                  {lead.score > 0 && (
                    <div className="flex items-center gap-1 text-sm text-slate-600">
                      <TrendingUp className="h-4 w-4" />
                      Score: {lead.score}
                    </div>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))
        ) : (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <TrendingUp className="h-12 w-12 text-slate-300 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No leads yet</h3>
              <p className="text-sm text-slate-600 mb-4">Start capturing and managing leads</p>
              <Link href="/dashboard/leads/new">
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Lead
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
