import { NextRequest, NextResponse } from "next/server"
import type { FlaskPredictRequest } from "@/lib/types"

const FLASK_API_URL = process.env.FLASK_API_URL || "http://localhost:5000"

export async function POST(request: NextRequest) {
  try {
    const body: FlaskPredictRequest = await request.json()

    // Validate required fields
    const requiredFields = [
      "amt_income",
      "amt_credit",
      "amt_annuity",
      "amt_goods_price",
      "ext_source_1",
      "ext_source_2",
      "ext_source_3",
      "days_birth",
      "days_employed",
      "flag_own_car",
      "flag_own_realty",
      "name_income_type",
      "name_education_type",
      "name_family_status",
      "name_housing_type",
      "code_gender",
    ] as const

    for (const field of requiredFields) {
      if (body[field] === undefined || body[field] === null) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Try the Flask API first
    try {
      const flaskRes = await fetch(`${FLASK_API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(10000),
      })

      if (flaskRes.ok) {
        const data = await flaskRes.json()
        return NextResponse.json(data)
      }

      // If Flask returns an error, fall through to mock
      console.warn("[v0] Flask API returned non-ok status, falling back to mock")
    } catch {
      // Flask server not available - use fallback mock calculation
      console.warn("[v0] Flask API unavailable, using mock prediction")
    }

    // Fallback mock prediction logic (simulates XGBoost behavior)
    const probability = calculateMockProbability(body)
    const riskLevel =
      probability < 0.35 ? "Low" : probability < 0.65 ? "Medium" : "High"

    return NextResponse.json({
      probability,
      prediction: probability >= 0.5 ? 1 : 0,
      risk_level: riskLevel,
      status: "success",
      source: "mock",
    })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

/**
 * Simulates an XGBoost-like probability calculation using feature weights
 * derived from typical credit default models.
 */
function calculateMockProbability(data: FlaskPredictRequest): number {
  let score = 0.5

  // External sources are the strongest predictors (negative = less risk)
  const avgExt =
    (data.ext_source_1 + data.ext_source_2 + data.ext_source_3) / 3
  score -= (avgExt - 0.5) * 0.6

  // Credit-to-income ratio
  const creditToIncome = data.amt_credit / Math.max(data.amt_income, 1)
  if (creditToIncome > 8) score += 0.15
  else if (creditToIncome > 4) score += 0.08
  else if (creditToIncome < 2) score -= 0.05

  // Annuity burden
  const annuityRatio = data.amt_annuity / Math.max(data.amt_income, 1)
  if (annuityRatio > 0.5) score += 0.12
  else if (annuityRatio > 0.3) score += 0.05
  else score -= 0.03

  // Age factor (older applicants are generally lower risk)
  const ageYears = Math.abs(data.days_birth) / 365
  if (ageYears > 40) score -= 0.05
  else if (ageYears < 25) score += 0.08

  // Employment stability
  const empYears = Math.abs(data.days_employed) / 365
  if (empYears > 5) score -= 0.08
  else if (empYears < 1) score += 0.1

  // Asset ownership
  if (data.flag_own_car === "Y") score -= 0.02
  if (data.flag_own_realty === "Y") score -= 0.04

  // Education
  if (data.name_education_type === "Higher education") score -= 0.04
  else if (data.name_education_type === "Lower secondary") score += 0.06

  // Clamp to [0.02, 0.98]
  return Math.max(0.02, Math.min(0.98, score))
}
