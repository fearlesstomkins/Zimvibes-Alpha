import type React from "react"
import { createClient } from "@/lib/supabase/server"
import { DashboardNav } from "@/components/dashboard-nav"
import { redirect } from "next/navigation"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Fetch user profile with role
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const userData = {
    email: user.email,
    full_name: profile?.full_name || "",
    role: profile?.role || "client",
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardNav user={userData} />
      <main className="p-6">{children}</main>
    </div>
  )
}
