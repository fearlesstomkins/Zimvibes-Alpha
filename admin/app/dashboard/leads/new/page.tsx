import { LeadForm } from "@/components/lead-form"

export default function NewLeadPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Add New Lead</h1>
        <p className="mt-2 text-slate-600">Capture a new lead in your pipeline</p>
      </div>
      <LeadForm />
    </div>
  )
}
