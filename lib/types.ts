export type RiskLevel = "low" | "medium" | "high"

export type ApplicationStatus = "pending" | "approved" | "rejected" | "in_review"

export type UserRole = "individual" | "business"

export interface UserProfile {
  id: string
  name: string
  email: string
  role: UserRole
  avatarUrl?: string
}

export interface LoanApplication {
  id: string
  applicantName: string
  loanType: string
  amount: number
  annuity: number
  status: ApplicationStatus
  riskLevel: RiskLevel
  riskScore: number
  submittedAt: string
  income: number
  creditAmount: number
  goodsPrice: number
  extSource1: number
  extSource2: number
  extSource3: number
  incomeType: string
  educationType: string
  familyStatus: string
  housingType: string
  gender: string
  ownCar: boolean
  ownRealty: boolean
  daysEmployed: number
  daysBirth: number
}

export interface PredictionResult {
  applicationId: string
  probability: number
  prediction: number
  riskLevel: RiskLevel
  riskScore: number
  financialRatios: {
    creditToIncome: number
    annuityToIncome: number
    employmentStability: number
    creditToGoods: number
  }
  creditScores: {
    extSource1: number
    extSource2: number
    extSource3: number
  }
  insights: string[]
}

export interface LoanFormData {
  // Step 1: Personal
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: string
  ownCar: boolean
  ownRealty: boolean
  incomeType: string
  // Step 2: Financial
  totalIncome: number
  creditAmount: number
  annuity: number
  goodsPrice: number
  // Step 3: Credit & Employment
  yearsEmployed: number
  extSource1: number
  extSource2: number
  extSource3: number
  educationType: string
  familyStatus: string
  housingType: string
}

export interface FlaskPredictRequest {
  amt_income: number
  amt_credit: number
  amt_annuity: number
  amt_goods_price: number
  ext_source_1: number
  ext_source_2: number
  ext_source_3: number
  days_birth: number
  days_employed: number
  flag_own_car: string
  flag_own_realty: string
  name_income_type: string
  name_education_type: string
  name_family_status: string
  name_housing_type: string
  code_gender: string
}

export interface FlaskPredictResponse {
  probability: number
  prediction: number
  risk_level: string
  status: string
}
