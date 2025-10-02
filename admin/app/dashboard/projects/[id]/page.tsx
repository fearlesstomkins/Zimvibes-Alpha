import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, CheckCircle2, Circle, Clock } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const [{ data: project }, { data: tasks }] = await Promise.all([
    supabase.from("projects").select("*, clients(name)").eq("id", id).single(),
    supabase
      .from("tasks")
      .select("*, profiles(full_name)")
      .eq("project_id", id)
      .order("created_at", { ascending: false }),
  ])

  if (!project) {
    notFound()
  }

  const completedTasks = tasks?.filter((t) => t.status === "completed").length || 0
  const totalTasks = tasks?.length || 0
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{project.name}</h1>
          {project.clients && <p className="mt-2 text-slate-600">Client: {project.clients.name}</p>}
        </div>
        <div className="flex gap-3">
          <Link href={`/dashboard/projects/${id}/tasks/new`}>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Task
            </Button>
          </Link>
          <Link href={`/dashboard/projects/${id}/edit`}>
            <Button variant="outline">Edit Project</Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge
              variant={
                project.status === "active" ? "default" : project.status === "completed" ? "secondary" : "outline"
              }
              className="text-base"
            >
              {project.status}
            </Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">
              {completedTasks}/{totalTasks} tasks
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-slate-100">
              <div className="h-2 rounded-full bg-blue-600 transition-all" style={{ width: `${progress}%` }} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">Timeline</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            {project.start_date && <div>Start: {new Date(project.start_date).toLocaleDateString()}</div>}
            {project.end_date && <div>End: {new Date(project.end_date).toLocaleDateString()}</div>}
          </CardContent>
        </Card>
      </div>

      {project.description && (
        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600">{project.description}</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tasks && tasks.length > 0 ? (
              tasks.map((task) => {
                const StatusIcon =
                  task.status === "completed" ? CheckCircle2 : task.status === "in-progress" ? Clock : Circle
                return (
                  <Link key={task.id} href={`/dashboard/projects/${id}/tasks/${task.id}`}>
                    <div className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-slate-50 cursor-pointer">
                      <div className="flex items-center gap-3 flex-1">
                        <StatusIcon
                          className={`h-5 w-5 ${
                            task.status === "completed"
                              ? "text-green-600"
                              : task.status === "in-progress"
                                ? "text-blue-600"
                                : "text-slate-400"
                          }`}
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-slate-900">{task.title}</h4>
                          {task.description && (
                            <p className="text-sm text-slate-600 line-clamp-1">{task.description}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {task.profiles && (
                          <span className="text-sm text-slate-600">{task.profiles.full_name || "Unassigned"}</span>
                        )}
                        <Badge
                          variant={
                            task.priority === "high"
                              ? "destructive"
                              : task.priority === "medium"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {task.priority}
                        </Badge>
                        {task.due_date && (
                          <span className="text-sm text-slate-600">{new Date(task.due_date).toLocaleDateString()}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                )
              })
            ) : (
              <div className="py-8 text-center text-sm text-slate-600">
                No tasks yet. Add your first task to get started.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
