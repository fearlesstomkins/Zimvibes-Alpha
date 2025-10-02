import { createClient } from "@/lib/supabase/server"
import { LeadForm } from "@/components/lead-form"
import { notFound } from "next/navigation"

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: lead } = await supabase.from("leads").select("*").eq("id", id).single()

  if (!lead) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Edit Lead</h1>
        <p className="mt-2 text-slate-600">Update lead information</p>
      </div>
      <LeadForm lead={lead} />
    </div>
  )
}
