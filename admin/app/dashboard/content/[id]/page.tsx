import { createClient } from "@/lib/supabase/server"
import { ContentForm } from "@/components/content-form"
import { notFound } from "next/navigation"

export default async function ContentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const [{ data: content }, { data: clients }, { data: campaigns }] = await Promise.all([
    supabase.from("content_items").select("*").eq("id", id).single(),
    supabase.from("clients").select("id, name").order("name"),
    supabase.from("campaigns").select("id, name").order("name"),
  ])

  if (!content) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Edit Content</h1>
        <p className="mt-2 text-slate-600">Update content details</p>
      </div>
      <ContentForm content={content} clients={clients || []} campaigns={campaigns || []} />
    </div>
  )
}
