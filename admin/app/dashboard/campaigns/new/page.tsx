import { CampaignForm } from "@/components/campaign-form"
import { createClient } from "@/lib/supabase/server"

export default async function NewCampaignPage() {
  const supabase = await createClient()
  const { data: clients } = await supabase.from("clients").select("id, name").order("name")

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Create New Campaign</h1>
        <p className="mt-2 text-slate-600">Set up a new marketing campaign</p>
      </div>
      <CampaignForm clients={clients || []} />
    </div>
  )
}
