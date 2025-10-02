import { createClient } from "@/lib/supabase/server"
import { TeamMemberForm } from "@/components/team-member-form"
import { notFound, redirect } from "next/navigation"

export default async function TeamMemberDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  // Check if current user is admin
  const {
    data: { user },
  } = await supabase.auth.getUser()
  const { data: currentProfile } = await supabase.from("profiles").select("role").eq("id", user?.id).single()

  if (currentProfile?.role !== "admin") {
    redirect("/dashboard/team")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", id).single()

  if (!profile) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Edit Team Member</h1>
        <p className="mt-2 text-slate-600">Update team member role and permissions</p>
      </div>
      <TeamMemberForm profile={profile} />
    </div>
  )
}
