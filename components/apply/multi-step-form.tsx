"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { ProgressStepper } from "@/components/apply/progress-stepper"
import { StepPersonal } from "@/components/apply/step-personal"
import { StepFinancial } from "@/components/apply/step-financial"
import { StepCredit } from "@/components/apply/step-credit"
import { StepReview } from "@/components/apply/step-review"
import { createClient } from "@/lib/supabase/client"
import type { LoanFormData } from "@/lib/types"
import { ArrowLeft, ArrowRight, Loader2, Send } from "lucide-react"

const defaultFormData: LoanFormData = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  gender: "M",
  ownCar: false,
  ownRealty: false,
  incomeType: "Working",
  totalIncome: 200000,
  creditAmount: 500000,
  annuity: 25000,
  goodsPrice: 450000,
  yearsEmployed: 3,
  extSource1: 0.5,
  extSource2: 0.5,
  extSource3: 0.5,
  educationType: "Higher education",
  familyStatus: "Married",
  housingType: "House / apartment",
}

export function MultiStepForm() {
  const router = useRouter()
  const supabase = createClient()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<LoanFormData>(defaultFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function updateFormData(partial: Partial<LoanFormData>) {
    setFormData((prev) => ({ ...prev, ...partial }))
  }

  function validateStep(stepNum: number): boolean {
    const newErrors: Record<string, string> = {}

    if (stepNum === 1) {
      if (!formData.firstName.trim())
        newErrors.firstName = "First name is required"
      if (!formData.lastName.trim())
        newErrors.lastName = "Last name is required"
      if (!formData.dateOfBirth)
        newErrors.dateOfBirth = "Date of birth is required"
    }

    if (stepNum === 2) {
      if (formData.totalIncome <= 0)
        newErrors.totalIncome = "Income must be positive"
      if (formData.creditAmount <= 0)
        newErrors.creditAmount = "Credit amount must be positive"
      if (formData.annuity <= 0)
        newErrors.annuity = "Annuity must be positive"
      if (formData.goodsPrice <= 0)
        newErrors.goodsPrice = "Goods price must be positive"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleNext() {
    if (validateStep(step)) {
      setStep((s) => Math.min(s + 1, 4))
    }
  }

  function handlePrev() {
    setStep((s) => Math.max(s - 1, 1))
  }

  async function handleSubmit() {
    setIsSubmitting(true)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        toast.error("You must be logged in to submit an application.")
        router.push("/auth/login")
        return
      }

      // Compute derived fields
      const birthDate = new Date(formData.dateOfBirth)
      const today = new Date()
      const daysBirth = -Math.floor(
        (today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24)
      )
      const personAge = Math.floor(Math.abs(daysBirth) / 365)
      const loanPercentIncome =
        formData.creditAmount / Math.max(formData.totalIncome, 1)

      // 1. Insert application into Supabase
      const { data: application, error: appError } = await supabase
        .from("loan_applications")
        .insert({
          user_id: user.id,
          full_name: `${formData.firstName} ${formData.lastName}`,
          email: user.email,
          date_of_birth: formData.dateOfBirth,
          loan_amount: formData.creditAmount,
          loan_purpose: "Personal Loan",
          loan_term: 12,
          annual_income: formData.totalIncome,
          existing_debt: 0,
          employment_status: formData.incomeType,
          credit_score: Math.round(
            ((formData.extSource1 + formData.extSource2 + formData.extSource3) /
              3) *
              850
          ),
          credit_history_length: Math.round(formData.yearsEmployed),
          person_age: personAge,
          person_income: formData.totalIncome,
          person_emp_length: formData.yearsEmployed,
          loan_int_rate: 10.5,
          loan_percent_income: loanPercentIncome,
          cb_person_cred_hist_length: Math.round(formData.yearsEmployed),
          person_home_ownership: formData.housingType,
          loan_grade: "B",
          cb_person_default_on_file: "N",
          status: "pending",
        })
        .select()
        .single()

      if (appError) {
        throw new Error(appError.message || "Error saving application")
      }

      // 2. Call ML API via Next.js proxy
      const payload = {
        amt_income: formData.totalIncome,
        amt_credit: formData.creditAmount,
        amt_annuity: formData.annuity,
        amt_goods_price: formData.goodsPrice,
        ext_source_1: formData.extSource1,
        ext_source_2: formData.extSource2,
        ext_source_3: formData.extSource3,
        days_birth: daysBirth,
        days_employed: -(formData.yearsEmployed * 365),
        flag_own_car: formData.ownCar ? "Y" : "N",
        flag_own_realty: formData.ownRealty ? "Y" : "N",
        name_income_type: formData.incomeType,
        name_education_type: formData.educationType,
        name_family_status: formData.familyStatus,
        name_housing_type: formData.housingType,
        code_gender: formData.gender,
      }

      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const predictionData = await res.json()

      if (!res.ok) {
        throw new Error(predictionData.error || "Prediction failed")
      }

      // 3. Determine risk score and label
      const probability = predictionData.probability
      const riskScore = Math.round(probability * 100)
      const riskLabel =
        riskScore < 35 ? "low" : riskScore < 65 ? "medium" : "high"

      // 4. Save prediction to Supabase
      const { error: predError } = await supabase
        .from("predictions")
        .insert({
          application_id: application.id,
          user_id: user.id,
          risk_score: riskScore,
          default_probability: probability,
          risk_label: riskLabel,
          recommendation:
            riskLabel === "low"
              ? "Application looks strong. Low default risk."
              : riskLabel === "medium"
                ? "Moderate risk. Additional review recommended."
                : "High risk application. Careful review required.",
          feature_importances: {
            creditToIncome:
              formData.creditAmount / Math.max(formData.totalIncome, 1),
            annuityToIncome:
              formData.annuity / Math.max(formData.totalIncome, 1),
            employmentStability: Math.min(formData.yearsEmployed / 10, 1),
            creditToGoods:
              formData.goodsPrice > 0
                ? formData.creditAmount / formData.goodsPrice
                : 0,
            extSource1: formData.extSource1,
            extSource2: formData.extSource2,
            extSource3: formData.extSource3,
          },
        })

      if (predError) {
        console.warn("Failed to save prediction:", predError.message)
      }

      // 5. Update application status based on risk
      await supabase
        .from("loan_applications")
        .update({
          status: riskLabel === "high" ? "denied" : riskLabel === "medium" ? "review" : "approved",
        })
        .eq("id", application.id)

      // 6. Store in sessionStorage for immediate display on results page
      const resultForSession = {
        applicationId: application.id,
        probability,
        prediction: predictionData.prediction,
        riskLevel: riskLabel,
        riskScore,
        financialRatios: {
          creditToIncome:
            formData.creditAmount / Math.max(formData.totalIncome, 1),
          annuityToIncome:
            formData.annuity / Math.max(formData.totalIncome, 1),
          employmentStability: Math.min(formData.yearsEmployed / 10, 1),
          creditToGoods:
            formData.goodsPrice > 0
              ? formData.creditAmount / formData.goodsPrice
              : 0,
        },
        creditScores: {
          extSource1: formData.extSource1,
          extSource2: formData.extSource2,
          extSource3: formData.extSource3,
        },
        formData: {
          totalIncome: formData.totalIncome,
          creditAmount: formData.creditAmount,
          annuity: formData.annuity,
          goodsPrice: formData.goodsPrice,
          extSource1: formData.extSource1,
          extSource2: formData.extSource2,
          extSource3: formData.extSource3,
          yearsEmployed: formData.yearsEmployed,
        },
      }

      sessionStorage.setItem(
        `prediction-${application.id}`,
        JSON.stringify(resultForSession)
      )

      toast.success("Application submitted! Redirecting to results...")
      router.push(`/results/${application.id}`)
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong"
      toast.error(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <ProgressStepper currentStep={step} />

      <div className="rounded-xl border border-border bg-card p-6 md:p-8">
        {step === 1 && (
          <StepPersonal
            formData={formData}
            errors={errors}
            onChange={updateFormData}
          />
        )}
        {step === 2 && (
          <StepFinancial
            formData={formData}
            errors={errors}
            onChange={updateFormData}
          />
        )}
        {step === 3 && (
          <StepCredit formData={formData} onChange={updateFormData} />
        )}
        {step === 4 && (
          <StepReview formData={formData} onEditStep={setStep} />
        )}

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={step === 1}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>

          {step < 4 ? (
            <Button onClick={handleNext}>
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Submit Application
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
