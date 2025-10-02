import { createClient } from "@/lib/supabase/server"
import { TaskForm } from "@/components/task-form"
import { notFound } from "next/navigation"

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ projectId: string; taskId: string }>
}) {
  const { projectId, taskId } = await params
  const supabase = await createClient()

  const [{ data: task }, { data: profiles }] = await Promise.all([
    supabase.from("tasks").select("*").eq("id", taskId).single(),
    supabase.from("profiles").select("id, full_name, email").order("full_name"),
  ])

  if (!task) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Edit Task</h1>
        <p className="mt-2 text-slate-600">Update task details</p>
      </div>
      <TaskForm projectId={projectId} task={task} profiles={profiles || []} />
    </div>
  )
}
