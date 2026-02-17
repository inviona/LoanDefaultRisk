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
      if (!formData.firstName.trim()) newErrors.firstName = "First name is required"
      if (!formData.lastName.trim()) newErrors.lastName = "Last name is required"
      if (!formData.dateOfBirth) newErrors.dateOfBirth = "Date of birth is required"
    }

    if (stepNum === 2) {
      if (formData.totalIncome <= 0) newErrors.totalIncome = "Income must be positive"
      if (formData.creditAmount <= 0) newErrors.creditAmount = "Credit amount must be positive"
      if (formData.annuity <= 0) newErrors.annuity = "Annuity must be positive"
      if (formData.goodsPrice <= 0) newErrors.goodsPrice = "Goods price must be positive"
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

    // Compute days_birth from DOB
    const birthDate = new Date(formData.dateOfBirth)
    const today = new Date()
    const daysBirth = -Math.floor(
      (today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24)
    )
    const daysEmployed = -(formData.yearsEmployed * 365)

    const payload = {
      amt_income: formData.totalIncome,
      amt_credit: formData.creditAmount,
      amt_annuity: formData.annuity,
      amt_goods_price: formData.goodsPrice,
      ext_source_1: formData.extSource1,
      ext_source_2: formData.extSource2,
      ext_source_3: formData.extSource3,
      days_birth: daysBirth,
      days_employed: daysEmployed,
      flag_own_car: formData.ownCar ? "Y" : "N",
      flag_own_realty: formData.ownRealty ? "Y" : "N",
      name_income_type: formData.incomeType,
      name_education_type: formData.educationType,
      name_family_status: formData.familyStatus,
      name_housing_type: formData.housingType,
      code_gender: formData.gender,
    }

    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Prediction failed")
      }

      // Store prediction result in sessionStorage for the results page
      const resultId = `new-${Date.now()}`
      const result = {
        applicationId: resultId,
        probability: data.probability,
        prediction: data.prediction,
        riskLevel: data.risk_level,
        riskScore: Math.round(data.probability * 100),
        financialRatios: {
          creditToIncome: formData.creditAmount / formData.totalIncome,
          annuityToIncome: formData.annuity / formData.totalIncome,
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

      sessionStorage.setItem(`prediction-${resultId}`, JSON.stringify(result))

      toast.success("Prediction complete! Redirecting to results...")
      router.push(`/results/${resultId}`)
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
          <StepCredit
            formData={formData}
            onChange={updateFormData}
          />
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
