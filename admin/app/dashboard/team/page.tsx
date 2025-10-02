import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { UserCircle, Mail, Shield } from "lucide-react"
import Link from "next/link"

export default async function TeamPage() {
  const supabase = await createClient()

  const { data: profiles } = await supabase.from("profiles").select("*").order("created_at", { ascending: false })

  // Count by role
  const roleCounts = profiles?.reduce(
    (acc, profile) => {
      acc[profile.role] = (acc[profile.role] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const roleStats = [
    { role: "admin", count: roleCounts?.admin || 0, color: "bg-red-100 text-red-700" },
    { role: "manager", count: roleCounts?.manager || 0, color: "bg-blue-100 text-blue-700" },
    { role: "specialist", count: roleCounts?.specialist || 0, color: "bg-green-100 text-green-700" },
    { role: "client", count: roleCounts?.client || 0, color: "bg-slate-100 text-slate-700" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Team & User Management</h1>
        <p className="mt-2 text-slate-600">Manage team members and their access permissions</p>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {roleStats.map((stat) => (
          <Card key={stat.role}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 capitalize">{stat.role}s</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{stat.count}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Team Members</CardTitle>
            <Badge variant="outline" className="gap-1">
              <Shield className="h-3 w-3" />
              Role-Based Access Control
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {profiles && profiles.length > 0 ? (
              profiles.map((profile) => (
                <Link key={profile.id} href={`/dashboard/team/${profile.id}`}>
                  <div className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-slate-50 cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                        <UserCircle className="h-8 w-8 text-slate-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">{profile.full_name || "Unnamed User"}</h3>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Mail className="h-3 w-3" />
                          {profile.email}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          profile.role === "admin"
                            ? "destructive"
                            : profile.role === "manager"
                              ? "default"
                              : "secondary"
                        }
                        className="capitalize"
                      >
                        {profile.role}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="py-8 text-center text-sm text-slate-600">No team members found</div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Role Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left text-sm text-slate-600">
                  <th className="pb-3 font-medium">Permission</th>
                  <th className="pb-3 font-medium text-center">Admin</th>
                  <th className="pb-3 font-medium text-center">Manager</th>
                  <th className="pb-3 font-medium text-center">Specialist</th>
                  <th className="pb-3 font-medium text-center">Client</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b">
                  <td className="py-3">View Clients</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">—</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">Manage Clients</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">—</td>
                  <td className="py-3 text-center">—</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">Delete Clients</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">—</td>
                  <td className="py-3 text-center">—</td>
                  <td className="py-3 text-center">—</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">View Campaigns</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">—</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">Manage Campaigns</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">—</td>
                  <td className="py-3 text-center">—</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">View Analytics</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">—</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">View Financial Data</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">—</td>
                  <td className="py-3 text-center">—</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">Manage Invoices</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">—</td>
                  <td className="py-3 text-center">—</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">Manage Content</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">—</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">Manage Team</td>
                  <td className="py-3 text-center">✓</td>
                  <td className="py-3 text-center">—</td>
                  <td className="py-3 text-center">—</td>
                  <td className="py-3 text-center">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
