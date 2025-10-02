import { createClient } from "@/lib/supabase/server"
import { ExpenseForm } from "@/components/expense-form"
import { notFound } from "next/navigation"

export default async function ExpenseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const [{ data: expense }, { data: campaigns }] = await Promise.all([
    supabase.from("expenses").select("*").eq("id", id).single(),
    supabase.from("campaigns").select("id, name").order("name"),
  ])

  if (!expense) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Edit Expense</h1>
        <p className="mt-2 text-slate-600">Update expense details</p>
      </div>
      <ExpenseForm expense={expense} campaigns={campaigns || []} />
    </div>
  )
}
