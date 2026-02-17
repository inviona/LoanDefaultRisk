import type { LoanApplication, PredictionResult, UserProfile } from "./types"

export const mockUser: UserProfile = {
  id: "user-1",
  name: "John Doe",
  email: "john.doe@email.com",
  role: "individual",
}

export const mockApplications: LoanApplication[] = [
  {
    id: "app-1",
    applicantName: "John Doe",
    loanType: "Consumer Loan",
    amount: 450000,
    annuity: 25000,
    status: "approved",
    riskLevel: "low",
    riskScore: 22,
    submittedAt: "2026-01-15",
    income: 225000,
    creditAmount: 450000,
    goodsPrice: 400000,
    extSource1: 0.72,
    extSource2: 0.68,
    extSource3: 0.55,
    incomeType: "Working",
    educationType: "Higher education",
    familyStatus: "Married",
    housingType: "House / apartment",
    gender: "M",
    ownCar: true,
    ownRealty: true,
    daysEmployed: -2190,
    daysBirth: -12775,
  },
  {
    id: "app-2",
    applicantName: "John Doe",
    loanType: "Cash Loan",
    amount: 800000,
    annuity: 45000,
    status: "pending",
    riskLevel: "medium",
    riskScore: 48,
    submittedAt: "2026-02-03",
    income: 180000,
    creditAmount: 800000,
    goodsPrice: 750000,
    extSource1: 0.45,
    extSource2: 0.38,
    extSource3: 0.42,
    incomeType: "Working",
    educationType: "Secondary / secondary special",
    familyStatus: "Single / not married",
    housingType: "Rented apartment",
    gender: "M",
    ownCar: false,
    ownRealty: false,
    daysEmployed: -730,
    daysBirth: -10220,
  },
  {
    id: "app-3",
    applicantName: "John Doe",
    loanType: "Mortgage",
    amount: 2000000,
    annuity: 95000,
    status: "rejected",
    riskLevel: "high",
    riskScore: 78,
    submittedAt: "2025-12-20",
    income: 150000,
    creditAmount: 2000000,
    goodsPrice: 1800000,
    extSource1: 0.2,
    extSource2: 0.15,
    extSource3: 0.18,
    incomeType: "Commercial associate",
    educationType: "Incomplete higher",
    familyStatus: "Civil marriage",
    housingType: "With parents",
    gender: "M",
    ownCar: false,
    ownRealty: false,
    daysEmployed: -365,
    daysBirth: -9125,
  },
]

export const mockPredictions: Record<string, PredictionResult> = {
  "app-1": {
    applicationId: "app-1",
    probability: 0.22,
    prediction: 0,
    riskLevel: "low",
    riskScore: 22,
    financialRatios: {
      creditToIncome: 2.0,
      annuityToIncome: 0.11,
      employmentStability: 0.85,
      creditToGoods: 1.13,
    },
    creditScores: {
      extSource1: 0.72,
      extSource2: 0.68,
      extSource3: 0.55,
    },
    insights: [
      "Strong income-to-credit ratio indicates healthy borrowing capacity",
      "External credit scores are above average across all sources",
      "Stable employment history of 6+ years strengthens the application",
      "Property and vehicle ownership provide additional collateral",
      "Low annuity-to-income ratio suggests comfortable repayment ability",
    ],
  },
  "app-2": {
    applicationId: "app-2",
    probability: 0.48,
    prediction: 0,
    riskLevel: "medium",
    riskScore: 48,
    financialRatios: {
      creditToIncome: 4.44,
      annuityToIncome: 0.25,
      employmentStability: 0.55,
      creditToGoods: 1.07,
    },
    creditScores: {
      extSource1: 0.45,
      extSource2: 0.38,
      extSource3: 0.42,
    },
    insights: [
      "Credit amount is over 4x annual income, which is above typical thresholds",
      "External credit scores are below average and could be improved",
      "Employment tenure of 2 years is moderate but not yet highly stable",
      "No property or vehicle assets reduces available collateral",
      "Consider reducing the loan amount or extending the repayment period",
    ],
  },
  "app-3": {
    applicationId: "app-3",
    probability: 0.78,
    prediction: 1,
    riskLevel: "high",
    riskScore: 78,
    financialRatios: {
      creditToIncome: 13.33,
      annuityToIncome: 0.63,
      employmentStability: 0.28,
      creditToGoods: 1.11,
    },
    creditScores: {
      extSource1: 0.2,
      extSource2: 0.15,
      extSource3: 0.18,
    },
    insights: [
      "Credit-to-income ratio of 13.3x is critically high and unsustainable",
      "Monthly annuity consumes 63% of income, far exceeding safe limits",
      "All external credit scores are significantly below minimum thresholds",
      "Short employment history of 1 year increases default probability",
      "Strongly recommend either reducing the credit amount or increasing income documentation",
    ],
  },
}

export function generateInsightsFromPrediction(
  probability: number,
  formData: {
    totalIncome: number
    creditAmount: number
    annuity: number
    goodsPrice: number
    extSource1: number
    extSource2: number
    extSource3: number
    yearsEmployed: number
  }
): string[] {
  const insights: string[] = []
  const creditToIncome = formData.creditAmount / formData.totalIncome
  const annuityToIncome = formData.annuity / formData.totalIncome
  const avgExtScore = (formData.extSource1 + formData.extSource2 + formData.extSource3) / 3

  if (creditToIncome > 5) {
    insights.push(
      `Credit-to-income ratio of ${creditToIncome.toFixed(1)}x is very high. Consider reducing the loan amount.`
    )
  } else if (creditToIncome > 3) {
    insights.push(
      `Credit-to-income ratio of ${creditToIncome.toFixed(1)}x is moderate. This is within acceptable ranges for most lenders.`
    )
  } else {
    insights.push(
      `Credit-to-income ratio of ${creditToIncome.toFixed(1)}x is healthy, indicating strong borrowing capacity.`
    )
  }

  if (annuityToIncome > 0.4) {
    insights.push(
      `Monthly payment is ${(annuityToIncome * 100).toFixed(0)}% of income, which exceeds the recommended 40% threshold.`
    )
  } else {
    insights.push(
      `Monthly payment is ${(annuityToIncome * 100).toFixed(0)}% of income, well within comfortable repayment limits.`
    )
  }

  if (avgExtScore > 0.6) {
    insights.push("External credit scores are strong, indicating a positive credit history.")
  } else if (avgExtScore > 0.35) {
    insights.push("External credit scores are average. Improving these could lead to better terms.")
  } else {
    insights.push("External credit scores are below average and are a significant risk factor.")
  }

  if (formData.yearsEmployed > 5) {
    insights.push(`${formData.yearsEmployed} years of employment demonstrates strong stability.`)
  } else if (formData.yearsEmployed > 2) {
    insights.push(`${formData.yearsEmployed} years of employment shows moderate job stability.`)
  } else {
    insights.push("Short employment history may affect loan approval odds.")
  }

  if (probability < 0.35) {
    insights.push("Overall risk profile is favorable for loan approval.")
  } else if (probability < 0.65) {
    insights.push("Risk profile is moderate. Additional documentation may strengthen the application.")
  } else {
    insights.push("High default probability. Consider restructuring loan terms or providing additional collateral.")
  }

  return insights
}
