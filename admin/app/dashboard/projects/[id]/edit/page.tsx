import { createClient } from "@/lib/supabase/server"
import { ProjectForm } from "@/components/project-form"
import { notFound } from "next/navigation"

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const [{ data: project }, { data: clients }] = await Promise.all([
    supabase.from("projects").select("*").eq("id", id).single(),
    supabase.from("clients").select("id, name").order("name"),
  ])

  if (!project) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Edit Project</h1>
        <p className="mt-2 text-slate-600">Update project details</p>
      </div>
      <ProjectForm project={project} clients={clients || []} />
    </div>
  )
}
