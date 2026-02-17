"use client"

import { useEffect, useState } from "react"
import { FileText, Clock, BarChart3, Plus, Loader2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/dashboard/stat-card"
import { ApplicationCard } from "@/components/dashboard/application-card"
import { RiskGauge } from "@/components/dashboard/risk-gauge"
import { useRole } from "@/components/dashboard/role-provider"
import { createClient } from "@/lib/supabase/client"
import type { LoanApplication, RiskLevel } from "@/lib/types"

interface DBApplication {
  id: string
  full_name: string
  loan_purpose: string | null
  loan_amount: number
  status: string
  created_at: string
  annual_income: number | null
  credit_score: number | null
  predictions: {
    risk_score: number
    risk_label: string
    default_probability: number
  }[]
}

function mapDBToApp(db: DBApplication): LoanApplication {
  const prediction = db.predictions?.[0]
  const riskScore = prediction?.risk_score ?? 0
  const riskLevel = (prediction?.risk_label ?? "medium") as RiskLevel

  return {
    id: db.id,
    applicantName: db.full_name,
    loanType: db.loan_purpose ?? "Personal Loan",
    amount: db.loan_amount,
    annuity: 0,
    status: db.status === "review" ? "in_review" : (db.status as "pending" | "approved" | "rejected"),
    riskLevel,
    riskScore,
    submittedAt: db.created_at,
    income: db.annual_income ?? 0,
    creditAmount: db.loan_amount,
    goodsPrice: 0,
    extSource1: 0,
    extSource2: 0,
    extSource3: 0,
    incomeType: "",
    educationType: "",
    familyStatus: "",
    housingType: "",
    gender: "",
    ownCar: false,
    ownRealty: false,
    daysEmployed: 0,
    daysBirth: 0,
  }
}

export default function DashboardPage() {
  const { role, userName } = useRole()
  const supabase = createClient()
  const [applications, setApplications] = useState<LoanApplication[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchApplications() {
      const { data, error } = await supabase
        .from("loan_applications")
        .select(`
          id,
          full_name,
          loan_purpose,
          loan_amount,
          status,
          created_at,
          annual_income,
          credit_score,
          predictions (
            risk_score,
            risk_label,
            default_probability
          )
        `)
        .order("created_at", { ascending: false })
        .limit(10)

      if (!error && data) {
        setApplications(data.map((d: unknown) => mapDBToApp(d as DBApplication)))
      }
      setLoading(false)
    }

    fetchApplications()
  }, [supabase])

  const totalApps = applications.length
  const pendingApps = applications.filter(
    (a) => a.status === "pending" || a.status === "in_review"
  ).length
  const avgRisk =
    totalApps > 0
      ? Math.round(
          applications.reduce((acc, a) => acc + a.riskScore, 0) / totalApps
        )
      : 0

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {role === "business" ? "Business Dashboard" : "Dashboard"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {role === "business"
              ? "Overview of all loan applications and risk analytics"
              : "Overview of your loan applications and risk profile"}
          </p>
        </div>
        {role === "individual" && (
          <Button asChild>
            <Link href="/apply">
              <Plus className="mr-2 h-4 w-4" />
              New Application
            </Link>
          </Button>
        )}
      </div>

      {/* Stats row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={FileText}
          label="Total Applications"
          value={loading ? "..." : totalApps}
        />
        <StatCard
          icon={Clock}
          label="Pending Review"
          value={loading ? "..." : pendingApps}
        />
        <StatCard
          icon={BarChart3}
          label="Average Risk Score"
          value={loading ? "..." : `${avgRisk}%`}
          trend={
            totalApps > 0
              ? {
                  value:
                    avgRisk < 50 ? "Good standing" : "Needs attention",
                  positive: avgRisk < 50,
                }
              : undefined
          }
        />
      </div>

      {/* Main content */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Recent Applications */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Recent Applications
            </h2>
            {totalApps > 0 && (
              <Link
                href="/history"
                className="text-xs text-primary hover:underline"
              >
                View all
              </Link>
            )}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : applications.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center">
              <FileText className="mx-auto h-10 w-10 text-muted-foreground/50" />
              <h3 className="mt-4 text-sm font-medium text-foreground">
                No applications yet
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {role === "individual"
                  ? "Submit your first loan application to get started."
                  : "No applications have been submitted yet."}
              </p>
              {role === "individual" && (
                <Button asChild className="mt-4" size="sm">
                  <Link href="/apply">
                    <Plus className="mr-2 h-4 w-4" />
                    New Application
                  </Link>
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {applications.slice(0, 5).map((app) => (
                <ApplicationCard key={app.id} application={app} />
              ))}
            </div>
          )}
        </div>

        {/* Risk Profile */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">
              {role === "business" ? "Risk Overview" : "Your Risk Profile"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {totalApps > 0
                ? "Average across all applications"
                : "No data yet"}
            </p>

            <div className="mt-4 flex justify-center">
              <RiskGauge score={avgRisk} size={220} />
            </div>

            <div className="mt-6 space-y-3">
              <RiskBreakdownRow
                label="Low Risk"
                count={
                  applications.filter((a) => a.riskLevel === "low").length
                }
                color="hsl(var(--risk-low))"
              />
              <RiskBreakdownRow
                label="Medium Risk"
                count={
                  applications.filter((a) => a.riskLevel === "medium").length
                }
                color="hsl(var(--risk-medium))"
              />
              <RiskBreakdownRow
                label="High Risk"
                count={
                  applications.filter((a) => a.riskLevel === "high").length
                }
                color="hsl(var(--risk-high))"
              />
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
