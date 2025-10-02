import { createClient } from "@/lib/supabase/server"
import { ClientForm } from "@/components/client-form"
import { notFound } from "next/navigation"

export default async function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: client } = await supabase.from("clients").select("*").eq("id", id).single()

  if (!client) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Edit Client</h1>
        <p className="mt-2 text-slate-600">Update client information</p>
      </div>
      <ClientForm client={client} />
    </div>
  )
}
