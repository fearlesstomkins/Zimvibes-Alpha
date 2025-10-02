import { TaskForm } from "@/components/task-form"
import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"

export default async function NewTaskPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const [{ data: project }, { data: profiles }] = await Promise.all([
    supabase.from("projects").select("id, name").eq("id", id).single(),
    supabase.from("profiles").select("id, full_name, email").order("full_name"),
  ])

  if (!project) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Add New Task</h1>
        <p className="mt-2 text-slate-600">Create a task for {project.name}</p>
      </div>
      <TaskForm projectId={id} profiles={profiles || []} />
    </div>
  )
}
