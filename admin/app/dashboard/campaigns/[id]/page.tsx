import { createClient } from "@/lib/supabase/server"
import { CampaignForm } from "@/components/campaign-form"
import { notFound } from "next/navigation"

export default async function CampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const [{ data: campaign }, { data: clients }] = await Promise.all([
    supabase.from("campaigns").select("*").eq("id", id).single(),
    supabase.from("clients").select("id, name").order("name"),
  ])

  if (!campaign) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Edit Campaign</h1>
        <p className="mt-2 text-slate-600">Update campaign details</p>
      </div>
      <CampaignForm campaign={campaign} clients={clients || []} />
    </div>
  )
}
