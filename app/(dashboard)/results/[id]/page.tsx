"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
  Download,
  FileText,
  TrendingDown,
  TrendingUp,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RiskGauge } from "@/components/dashboard/risk-gauge"
import { CreditRadar } from "@/components/results/credit-radar"
import { RatioBar } from "@/components/results/ratio-bar"
import { InsightsPanel } from "@/components/results/insights-panel"
import { generateInsightsFromPrediction } from "@/lib/mock-data"
import { createClient } from "@/lib/supabase/client"
import type { PredictionResult } from "@/lib/types"
import { getRiskColor, getRiskLevel } from "@/lib/constants"

interface ResultWithFormData extends PredictionResult {
  formData?: {
    totalIncome: number
    creditAmount: number
    annuity: number
    goodsPrice: number
    extSource1: number
    extSource2: number
    extSource3: number
    yearsEmployed: number
  }
}

export default function ResultsPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const supabase = createClient()
  const [result, setResult] = useState<ResultWithFormData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadResult() {
      // 1. Check sessionStorage first (for newly submitted applications)
      const stored = sessionStorage.getItem(`prediction-${id}`)
      if (stored) {
        const parsed = JSON.parse(stored) as ResultWithFormData
        if (!parsed.insights && parsed.formData) {
          parsed.insights = generateInsightsFromPrediction(
            parsed.probability,
            parsed.formData
          )
        }
        setResult(parsed)
        setLoading(false)
        return
      }

      // 2. Fetch from Supabase
      const { data: prediction } = await supabase
        .from("predictions")
        .select(
          `
          *,
          loan_applications (
            id, full_name, loan_amount, loan_purpose, annual_income, 
            person_emp_length, credit_score
          )
        `
        )
        .eq("application_id", id)
        .single()

      if (prediction) {
        const app = prediction.loan_applications as Record<string, unknown> | null
        const fi = (prediction.feature_importances as Record<string, number>) || {}

        const resultData: ResultWithFormData = {
          applicationId: id,
          probability: prediction.default_probability,
          prediction: prediction.default_probability >= 0.5 ? 1 : 0,
          riskLevel: prediction.risk_label,
          riskScore: prediction.risk_score,
          financialRatios: {
            creditToIncome: fi.creditToIncome ?? 0,
            annuityToIncome: fi.annuityToIncome ?? 0,
            employmentStability: fi.employmentStability ?? 0,
            creditToGoods: fi.creditToGoods ?? 0,
          },
          creditScores: {
            extSource1: fi.extSource1 ?? 0.5,
            extSource2: fi.extSource2 ?? 0.5,
            extSource3: fi.extSource3 ?? 0.5,
          },
          insights: [],
          formData: {
            totalIncome: (app?.annual_income as number) ?? 0,
            creditAmount: (app?.loan_amount as number) ?? 0,
            annuity: 0,
            goodsPrice: 0,
            extSource1: fi.extSource1 ?? 0.5,
            extSource2: fi.extSource2 ?? 0.5,
            extSource3: fi.extSource3 ?? 0.5,
            yearsEmployed: (app?.person_emp_length as number) ?? 0,
          },
        }

        resultData.insights = generateInsightsFromPrediction(
          resultData.probability,
          resultData.formData!
        )

        setResult(resultData)
        setLoading(false)
        return
      }

      // Not found
      setLoading(false)
    }

    loadResult()
  }, [id, supabase])

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-center space-y-3">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">
            Loading prediction results...
          </p>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="flex h-96 flex-col items-center justify-center space-y-4">
        <FileText className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-lg font-semibold text-foreground">
          Result Not Found
        </h2>
        <p className="text-sm text-muted-foreground">
          The prediction result for this application was not found.
        </p>
        <Button asChild variant="outline">
          <Link href="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
      </div>
    )
  }

  const riskLevel = result.riskLevel || getRiskLevel(result.riskScore)
  const riskColor = getRiskColor(riskLevel)

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Go back</span>
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Prediction Results
            </h1>
            <p className="text-sm text-muted-foreground">
              Application {id.slice(0, 8)}...
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="px-3 py-1 text-sm font-medium"
            style={{
              borderColor: riskColor,
              color: riskColor,
            }}
          >
            {result.prediction === 1 ? (
              <TrendingDown className="mr-1.5 h-3.5 w-3.5" />
            ) : (
              <TrendingUp className="mr-1.5 h-3.5 w-3.5" />
            )}
            {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)} Risk
          </Badge>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-3">
          {/* Risk Score + Probability */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">
              Risk Assessment
            </h2>
            <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-8">
              <RiskGauge score={result.riskScore} size={200} />
              <div className="flex-1 space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Default Probability
                  </p>
                  <p
                    className="text-3xl font-bold"
                    style={{ color: riskColor }}
                  >
                    {(result.probability * 100).toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Model Prediction
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    {result.prediction === 1
                      ? "Likely to Default"
                      : "Likely to Repay"}
                  </p>
                </div>
                <div className="rounded-lg bg-muted/50 px-4 py-3">
                  <p className="text-xs text-muted-foreground">
                    This score is generated by an XGBoost model trained on
                    historical credit data. A higher score indicates a higher
                    probability of default.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Ratios */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 text-lg font-semibold text-card-foreground">
              Financial Ratios
            </h2>
            <div className="space-y-5">
              <RatioBar
                label="Credit-to-Income Ratio"
                value={result.financialRatios.creditToIncome}
                maxValue={15}
                formatValue={(v) => `${v.toFixed(1)}x`}
                thresholds={{ warn: 4, danger: 8 }}
              />
              <RatioBar
                label="Annuity-to-Income Ratio"
                value={result.financialRatios.annuityToIncome}
                maxValue={1}
                formatValue={(v) => `${(v * 100).toFixed(0)}%`}
                thresholds={{ warn: 0.3, danger: 0.5 }}
              />
              <RatioBar
                label="Employment Stability"
                value={result.financialRatios.employmentStability}
                maxValue={1}
                formatValue={(v) => `${(v * 100).toFixed(0)}%`}
                thresholds={{ warn: 0.7, danger: 0.4 }}
              />
              <RatioBar
                label="Credit-to-Goods Ratio"
                value={result.financialRatios.creditToGoods}
                maxValue={2}
                formatValue={(v) => `${v.toFixed(2)}x`}
                thresholds={{ warn: 1.2, danger: 1.5 }}
              />
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Credit Radar */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">
              External Credit Scores
            </h2>
            <p className="text-sm text-muted-foreground">
              Normalized scores from three credit bureaus
            </p>
            <CreditRadar
              extSource1={result.creditScores.extSource1}
              extSource2={result.creditScores.extSource2}
              extSource3={result.creditScores.extSource3}
            />
            <div className="mt-2 space-y-2">
              {[
                {
                  label: "Bureau 1",
                  value: result.creditScores.extSource1,
                },
                {
                  label: "Bureau 2",
                  value: result.creditScores.extSource2,
                },
                {
                  label: "Bureau 3",
                  value: result.creditScores.extSource3,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-muted-foreground">
                    {item.label}
                  </span>
                  <span className="font-mono text-sm font-medium text-foreground">
                    {(item.value * 100).toFixed(0)}/100
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Insights */}
          {result.insights && result.insights.length > 0 && (
            <InsightsPanel insights={result.insights} />
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between rounded-xl border border-border bg-card p-6">
        <div>
          <h3 className="font-semibold text-card-foreground">
            {"What's next?"}
          </h3>
          <p className="text-sm text-muted-foreground">
            Submit a new application or review your dashboard.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" asChild>
            <Link href="/dashboard">View Dashboard</Link>
          </Button>
          <Button asChild>
            <Link href="/apply">New Application</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
