import { createClient } from "@/lib/supabase/server"
import { InvoiceForm } from "@/components/invoice-form"
import { notFound } from "next/navigation"

export default async function InvoiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const [{ data: invoice }, { data: clients }] = await Promise.all([
    supabase.from("invoices").select("*").eq("id", id).single(),
    supabase.from("clients").select("id, name").order("name"),
  ])

  if (!invoice) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Edit Invoice</h1>
        <p className="mt-2 text-slate-600">Update invoice details</p>
      </div>
      <InvoiceForm invoice={invoice} clients={clients || []} />
    </div>
  )
}
