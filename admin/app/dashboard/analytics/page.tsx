import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Eye, MousePointer, Target } from "lucide-react"

export default async function AnalyticsPage() {
  const supabase = await createClient()

  // Fetch analytics data
  const { data: metrics } = await supabase
    .from("analytics_metrics")
    .select("*, campaigns(name)")
    .order("date", { ascending: false })
    .limit(30)

  // Calculate totals
  const totals = metrics?.reduce(
    (acc, metric) => ({
      impressions: acc.impressions + (metric.impressions || 0),
      clicks: acc.clicks + (metric.clicks || 0),
      conversions: acc.conversions + (metric.conversions || 0),
      cost: acc.cost + Number(metric.cost || 0),
      revenue: acc.revenue + Number(metric.revenue || 0),
    }),
    { impressions: 0, clicks: 0, conversions: 0, cost: 0, revenue: 0 },
  )

  const ctr = totals && totals.impressions > 0 ? ((totals.clicks / totals.impressions) * 100).toFixed(2) : "0.00"
  const conversionRate = totals && totals.clicks > 0 ? ((totals.conversions / totals.clicks) * 100).toFixed(2) : "0.00"
  const roi = totals && totals.cost > 0 ? (((totals.revenue - totals.cost) / totals.cost) * 100).toFixed(2) : "0.00"

  const stats = [
    {
      title: "Total Impressions",
      value: totals?.impressions.toLocaleString() || "0",
      icon: Eye,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Total Clicks",
      value: totals?.clicks.toLocaleString() || "0",
      subtitle: `CTR: ${ctr}%`,
      icon: MousePointer,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Conversions",
      value: totals?.conversions.toLocaleString() || "0",
      subtitle: `Rate: ${conversionRate}%`,
      icon: Target,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "ROI",
      value: `${roi}%`,
      subtitle: `Revenue: $${totals?.revenue.toLocaleString() || "0"}`,
      icon: Number.parseFloat(roi) >= 0 ? TrendingUp : TrendingDown,
      color: Number.parseFloat(roi) >= 0 ? "text-green-600" : "text-red-600",
      bgColor: Number.parseFloat(roi) >= 0 ? "bg-green-100" : "bg-red-100",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Analytics & Reporting</h1>
        <p className="mt-2 text-slate-600">Track performance metrics and campaign results</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">{stat.title}</CardTitle>
                <div className={`rounded-full p-2 ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                {stat.subtitle && <p className="mt-1 text-xs text-slate-600">{stat.subtitle}</p>}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left text-sm text-slate-600">
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Campaign</th>
                  <th className="pb-3 font-medium">Platform</th>
                  <th className="pb-3 font-medium text-right">Impressions</th>
                  <th className="pb-3 font-medium text-right">Clicks</th>
                  <th className="pb-3 font-medium text-right">Conversions</th>
                  <th className="pb-3 font-medium text-right">Cost</th>
                  <th className="pb-3 font-medium text-right">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {metrics && metrics.length > 0 ? (
                  metrics.slice(0, 10).map((metric) => (
                    <tr key={metric.id} className="border-b text-sm">
                      <td className="py-3">{new Date(metric.date).toLocaleDateString()}</td>
                      <td className="py-3">{metric.campaigns?.name || "N/A"}</td>
                      <td className="py-3 capitalize">{metric.platform || "N/A"}</td>
                      <td className="py-3 text-right">{metric.impressions?.toLocaleString()}</td>
                      <td className="py-3 text-right">{metric.clicks?.toLocaleString()}</td>
                      <td className="py-3 text-right">{metric.conversions?.toLocaleString()}</td>
                      <td className="py-3 text-right">${Number(metric.cost).toFixed(2)}</td>
                      <td className="py-3 text-right">${Number(metric.revenue).toFixed(2)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-sm text-slate-600">
                      No analytics data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
