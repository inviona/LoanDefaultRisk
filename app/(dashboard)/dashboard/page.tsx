import { FileText, Clock, BarChart3, Plus } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/dashboard/stat-card"
import { ApplicationCard } from "@/components/dashboard/application-card"
import { RiskGauge } from "@/components/dashboard/risk-gauge"
import { mockApplications } from "@/lib/mock-data"

export default function DashboardPage() {
  const totalApps = mockApplications.length
  const pendingApps = mockApplications.filter(
    (a) => a.status === "pending" || a.status === "in_review"
  ).length
  const avgRisk = Math.round(
    mockApplications.reduce((acc, a) => acc + a.riskScore, 0) /
      mockApplications.length
  )

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Overview of your loan applications and risk profile
          </p>
        </div>
        <Button asChild>
          <Link href="/apply">
            <Plus className="mr-2 h-4 w-4" />
            New Application
          </Link>
        </Button>
      </div>

      {/* Stats row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={FileText}
          label="Total Applications"
          value={totalApps}
          trend={{ value: "+1 this month", positive: true }}
        />
        <StatCard
          icon={Clock}
          label="Pending Review"
          value={pendingApps}
        />
        <StatCard
          icon={BarChart3}
          label="Average Risk Score"
          value={`${avgRisk}%`}
          trend={{
            value: avgRisk < 50 ? "Good standing" : "Needs attention",
            positive: avgRisk < 50,
          }}
        />
      </div>

      {/* Main content - 2 columns */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Recent Applications - takes 3 cols */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Recent Applications
            </h2>
            <span className="text-xs text-muted-foreground">
              {totalApps} total
            </span>
          </div>
          <div className="space-y-3">
            {mockApplications.map((app) => (
              <ApplicationCard key={app.id} application={app} />
            ))}
          </div>
        </div>

        {/* Risk Profile - takes 2 cols */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">
              Your Risk Profile
            </h2>
            <p className="text-sm text-muted-foreground">
              Average across all applications
            </p>

            <div className="mt-4 flex justify-center">
              <RiskGauge score={avgRisk} size={220} />
            </div>

            {/* Risk breakdown */}
            <div className="mt-6 space-y-3">
              <RiskBreakdownRow label="Low Risk" count={mockApplications.filter(a => a.riskLevel === "low").length} color="hsl(var(--risk-low))" />
              <RiskBreakdownRow label="Medium Risk" count={mockApplications.filter(a => a.riskLevel === "medium").length} color="hsl(var(--risk-medium))" />
              <RiskBreakdownRow label="High Risk" count={mockApplications.filter(a => a.riskLevel === "high").length} color="hsl(var(--risk-high))" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function RiskBreakdownRow({
  label,
  count,
  color,
}: {
  label: string
  count: number
  color: string
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: color }}
        />
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <span className="text-sm font-medium text-card-foreground">{count}</span>
    </div>
  )
}
