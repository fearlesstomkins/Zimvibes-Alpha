import { ExpenseForm } from "@/components/expense-form"
import { createClient } from "@/lib/supabase/server"

export default async function NewExpensePage() {
  const supabase = await createClient()
  const { data: campaigns } = await supabase.from("campaigns").select("id, name").order("name")

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Add New Expense</h1>
        <p className="mt-2 text-slate-600">Record a new business expense</p>
      </div>
      <ExpenseForm campaigns={campaigns || []} />
    </div>
  )
}
