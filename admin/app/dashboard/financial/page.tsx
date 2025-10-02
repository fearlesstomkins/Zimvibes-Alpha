import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, DollarSign, TrendingUp, TrendingDown } from "lucide-react"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default async function FinancialPage() {
  const supabase = await createClient()

  const [{ data: invoices }, { data: expenses }] = await Promise.all([
    supabase.from("invoices").select("*, clients(name)").order("issue_date", { ascending: false }),
    supabase.from("expenses").select("*, campaigns(name)").order("date", { ascending: false }),
  ])

  // Calculate financial summary
  const totalRevenue = invoices?.reduce((sum, inv) => sum + Number(inv.amount), 0) || 0
  const paidRevenue =
    invoices?.filter((inv) => inv.status === "paid").reduce((sum, inv) => sum + Number(inv.amount), 0) || 0
  const pendingRevenue =
    invoices?.filter((inv) => inv.status === "pending").reduce((sum, inv) => sum + Number(inv.amount), 0) || 0
  const totalExpenses = expenses?.reduce((sum, exp) => sum + Number(exp.amount), 0) || 0
  const profit = paidRevenue - totalExpenses

  const summaryStats = [
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      subtitle: `Paid: $${paidRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Pending Revenue",
      value: `$${pendingRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Total Expenses",
      value: `$${totalExpenses.toLocaleString()}`,
      icon: TrendingDown,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
    {
      title: "Net Profit",
      value: `$${profit.toLocaleString()}`,
      icon: profit >= 0 ? TrendingUp : TrendingDown,
      color: profit >= 0 ? "text-green-600" : "text-red-600",
      bgColor: profit >= 0 ? "bg-green-100" : "bg-red-100",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Financial Management</h1>
          <p className="mt-2 text-slate-600">Track invoices, expenses, and profitability</p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/financial/invoices/new">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Invoice
            </Button>
          </Link>
          <Link href="/dashboard/financial/expenses/new">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Plus className="h-4 w-4" />
              New Expense
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {summaryStats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">{stat.title}</CardTitle>
                <div className={`rounded-full p-2 ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                {stat.subtitle && <p className="mt-1 text-xs text-slate-600">{stat.subtitle}</p>}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Tabs defaultValue="invoices" className="space-y-4">
        <TabsList>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Invoices</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b text-left text-sm text-slate-600">
                      <th className="pb-3 font-medium">Invoice #</th>
                      <th className="pb-3 font-medium">Client</th>
                      <th className="pb-3 font-medium">Amount</th>
                      <th className="pb-3 font-medium">Issue Date</th>
                      <th className="pb-3 font-medium">Due Date</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices && invoices.length > 0 ? (
                      invoices.map((invoice) => (
                        <tr key={invoice.id} className="border-b text-sm">
                          <td className="py-3 font-medium">{invoice.invoice_number}</td>
                          <td className="py-3">{invoice.clients?.name || "N/A"}</td>
                          <td className="py-3">${Number(invoice.amount).toLocaleString()}</td>
                          <td className="py-3">{new Date(invoice.issue_date).toLocaleDateString()}</td>
                          <td className="py-3">{new Date(invoice.due_date).toLocaleDateString()}</td>
                          <td className="py-3">
                            <Badge
                              variant={
                                invoice.status === "paid"
                                  ? "default"
                                  : invoice.status === "overdue"
                                    ? "destructive"
                                    : "secondary"
                              }
                            >
                              {invoice.status}
                            </Badge>
                          </td>
                          <td className="py-3">
                            <Link href={`/dashboard/financial/invoices/${invoice.id}`}>
                              <Button variant="ghost" size="sm">
                                View
                              </Button>
                            </Link>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-sm text-slate-600">
                          No invoices found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expenses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b text-left text-sm text-slate-600">
                      <th className="pb-3 font-medium">Date</th>
                      <th className="pb-3 font-medium">Category</th>
                      <th className="pb-3 font-medium">Campaign</th>
                      <th className="pb-3 font-medium">Description</th>
                      <th className="pb-3 font-medium text-right">Amount</th>
                      <th className="pb-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses && expenses.length > 0 ? (
                      expenses.map((expense) => (
                        <tr key={expense.id} className="border-b text-sm">
                          <td className="py-3">{new Date(expense.date).toLocaleDateString()}</td>
                          <td className="py-3 capitalize">{expense.category}</td>
                          <td className="py-3">{expense.campaigns?.name || "General"}</td>
                          <td className="py-3">{expense.description || "—"}</td>
                          <td className="py-3 text-right font-medium">${Number(expense.amount).toLocaleString()}</td>
                          <td className="py-3">
                            <Link href={`/dashboard/financial/expenses/${expense.id}`}>
                              <Button variant="ghost" size="sm">
                                View
                              </Button>
                            </Link>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-sm text-slate-600">
                          No expenses found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
