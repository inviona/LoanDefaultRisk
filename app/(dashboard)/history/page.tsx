"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  FileText,
  Plus,
  Loader2,
  Search,
  ArrowUpDown,
  History,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ApplicationCard } from "@/components/dashboard/application-card"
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
  email: string | null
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
    status:
      db.status === "review"
        ? "in_review"
        : (db.status as "pending" | "approved" | "rejected"),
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

export default function HistoryPage() {
  const { role } = useRole()
  const supabase = createClient()
  const [applications, setApplications] = useState<LoanApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [riskFilter, setRiskFilter] = useState<string>("all")

  useEffect(() => {
    async function fetchApplications() {
      const { data, error } = await supabase
        .from("loan_applications")
        .select(
          `
          id,
          full_name,
          loan_purpose,
          loan_amount,
          status,
          created_at,
          annual_income,
          credit_score,
          email,
          predictions (
            risk_score,
            risk_label,
            default_probability
          )
        `
        )
        .order("created_at", { ascending: false })

      if (!error && data) {
        setApplications(
          data.map((d: unknown) => mapDBToApp(d as DBApplication))
        )
      }
      setLoading(false)
    }

    fetchApplications()
  }, [supabase])

  const filteredApps = applications.filter((app) => {
    const matchesSearch =
      searchQuery === "" ||
      app.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.loanType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.id.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus =
      statusFilter === "all" || app.status === statusFilter

    const matchesRisk =
      riskFilter === "all" || app.riskLevel === riskFilter

    return matchesSearch && matchesStatus && matchesRisk
  })

  const statusCounts = {
    all: applications.length,
    pending: applications.filter((a) => a.status === "pending").length,
    approved: applications.filter((a) => a.status === "approved").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
    in_review: applications.filter((a) => a.status === "in_review").length,
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {role === "business" ? "All Applications" : "My Applications"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {role === "business"
              ? "Review and manage all submitted loan applications"
              : "Track and review your submitted loan applications"}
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

      {/* Status summary */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["all", "All"],
            ["pending", "Pending"],
            ["approved", "Approved"],
            ["rejected", "Rejected"],
            ["in_review", "In Review"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setStatusFilter(key)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              statusFilter === key
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-card text-muted-foreground hover:bg-muted"
            }`}
          >
            {label}
            <Badge
              variant="secondary"
              className="h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px]"
            >
              {statusCounts[key]}
            </Badge>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search applications..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={riskFilter} onValueChange={setRiskFilter}>
          <SelectTrigger className="w-full sm:w-[160px]">
            <ArrowUpDown className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Risk Level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Risk Levels</SelectItem>
            <SelectItem value="low">Low Risk</SelectItem>
            <SelectItem value="medium">Medium Risk</SelectItem>
            <SelectItem value="high">High Risk</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Applications list */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Loading applications...
            </p>
          </div>
        </div>
      ) : filteredApps.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-12 text-center">
          {applications.length === 0 ? (
            <>
              <History className="mx-auto h-12 w-12 text-muted-foreground/40" />
              <h3 className="mt-4 text-base font-medium text-foreground">
                No applications yet
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {role === "individual"
                  ? "Submit your first loan application to see it here."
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
            </>
          ) : (
            <>
              <Search className="mx-auto h-12 w-12 text-muted-foreground/40" />
              <h3 className="mt-4 text-base font-medium text-foreground">
                No matching applications
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Try adjusting your search or filters.
              </p>
              <Button
                variant="outline"
                className="mt-4"
                size="sm"
                onClick={() => {
                  setSearchQuery("")
                  setStatusFilter("all")
                  setRiskFilter("all")
                }}
              >
                Clear Filters
              </Button>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">
            Showing {filteredApps.length} of {applications.length} applications
          </p>
          {filteredApps.map((app) => (
            <ApplicationCard key={app.id} application={app} />
          ))}
        </div>
      )}
    </div>
  )
}
