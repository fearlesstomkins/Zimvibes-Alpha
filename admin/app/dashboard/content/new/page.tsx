import { ContentForm } from "@/components/content-form"
import { createClient } from "@/lib/supabase/server"

export default async function NewContentPage() {
  const supabase = await createClient()
  const [{ data: clients }, { data: campaigns }] = await Promise.all([
    supabase.from("clients").select("id, name").order("name"),
    supabase.from("campaigns").select("id, name").order("name"),
  ])

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Create New Content</h1>
        <p className="mt-2 text-slate-600">Add content to your calendar</p>
      </div>
      <ContentForm clients={clients || []} campaigns={campaigns || []} />
    </div>
  )
}
