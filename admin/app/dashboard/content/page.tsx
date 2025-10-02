import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Calendar, FileText, ImageIcon, Video } from "lucide-react"
import Link from "next/link"

export default async function ContentPage() {
  const supabase = await createClient()

  const { data: contentItems } = await supabase
    .from("content_items")
    .select("*, clients(name), campaigns(name)")
    .order("scheduled_date", { ascending: false })

  // Count by status
  const statusCounts = contentItems?.reduce(
    (acc, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const stats = [
    { label: "Draft", count: statusCounts?.draft || 0, color: "text-slate-600", bgColor: "bg-slate-100" },
    { label: "Scheduled", count: statusCounts?.scheduled || 0, color: "text-blue-600", bgColor: "bg-blue-100" },
    { label: "Published", count: statusCounts?.published || 0, color: "text-green-600", bgColor: "bg-green-100" },
    { label: "Archived", count: statusCounts?.archived || 0, color: "text-orange-600", bgColor: "bg-orange-100" },
  ]

  const getContentIcon = (type: string) => {
    switch (type) {
      case "video":
        return Video
      case "image":
        return ImageIcon
      default:
        return FileText
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Content Management</h1>
          <p className="mt-2 text-slate-600">Manage your content calendar and publishing schedule</p>
        </div>
        <Link href="/dashboard/content/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            New Content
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

      <div className="grid gap-6">
        {contentItems && contentItems.length > 0 ? (
          contentItems.map((item) => {
            const Icon = getContentIcon(item.content_type)
            return (
              <Link key={item.id} href={`/dashboard/content/${item.id}`}>
                <Card className="transition-shadow hover:shadow-lg cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="rounded-lg bg-slate-100 p-2">
                          <Icon className="h-5 w-5 text-slate-600" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                          <div className="mt-2 flex flex-wrap gap-2 text-sm text-slate-600">
                            {item.clients && <span>Client: {item.clients.name}</span>}
                            {item.campaigns && <span>• Campaign: {item.campaigns.name}</span>}
                            {item.platform && <span>• Platform: {item.platform}</span>}
                          </div>
                        </div>
                      </div>
                      <Badge
                        variant={
                          item.status === "published"
                            ? "default"
                            : item.status === "scheduled"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {item.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {item.scheduled_date
                          ? `Scheduled: ${new Date(item.scheduled_date).toLocaleString()}`
                          : "Not scheduled"}
                      </div>
                      {item.content_type && (
                        <Badge variant="outline" className="capitalize">
                          {item.content_type}
                        </Badge>
                      )}
                    </div>
                    {item.content && <p className="mt-3 text-sm text-slate-600 line-clamp-2">{item.content}</p>}
                  </CardContent>
                </Card>
              </Link>
            )
          })
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-slate-300 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No content yet</h3>
              <p className="text-sm text-slate-600 mb-4">Start creating content for your campaigns</p>
              <Link href="/dashboard/content/new">
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  New Content
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
