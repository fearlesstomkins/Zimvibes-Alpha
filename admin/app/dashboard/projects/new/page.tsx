import { ProjectForm } from "@/components/project-form"
import { createClient } from "@/lib/supabase/server"

export default async function NewProjectPage() {
  const supabase = await createClient()
  const { data: clients } = await supabase.from("clients").select("id, name").order("name")

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Create New Project</h1>
        <p className="mt-2 text-slate-600">Set up a new project with tasks and milestones</p>
      </div>
      <ProjectForm clients={clients || []} />
    </div>
  )
}
