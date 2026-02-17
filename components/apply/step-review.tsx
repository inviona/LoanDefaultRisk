"use client"

import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"
import type { LoanFormData } from "@/lib/types"

interface StepReviewProps {
  formData: LoanFormData
  onEditStep: (step: number) => void
}

export function StepReview({ formData, onEditStep }: StepReviewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-card-foreground">
          Review Your Application
        </h3>
        <p className="text-sm text-muted-foreground">
          Please verify all information before submitting for analysis.
        </p>
      </div>

      <ReviewSection title="Personal Information" onEdit={() => onEditStep(1)}>
        <ReviewRow label="Name" value={`${formData.firstName} ${formData.lastName}`} />
        <ReviewRow label="Date of Birth" value={formData.dateOfBirth} />
        <ReviewRow label="Gender" value={formData.gender === "M" ? "Male" : "Female"} />
        <ReviewRow label="Income Type" value={formData.incomeType} />
        <ReviewRow label="Own Car" value={formData.ownCar ? "Yes" : "No"} />
        <ReviewRow label="Own Property" value={formData.ownRealty ? "Yes" : "No"} />
      </ReviewSection>

      <ReviewSection title="Financial Information" onEdit={() => onEditStep(2)}>
        <ReviewRow
          label="Total Annual Income"
          value={`$${formData.totalIncome.toLocaleString()}`}
        />
        <ReviewRow
          label="Credit Amount"
          value={`$${formData.creditAmount.toLocaleString()}`}
        />
        <ReviewRow
          label="Loan Annuity"
          value={`$${formData.annuity.toLocaleString()}`}
        />
        <ReviewRow
          label="Goods Price"
          value={`$${formData.goodsPrice.toLocaleString()}`}
        />
      </ReviewSection>

      <ReviewSection title="Credit & Employment" onEdit={() => onEditStep(3)}>
        <ReviewRow
          label="Years Employed"
          value={`${formData.yearsEmployed} years`}
        />
        <ReviewRow
          label="External Source 1"
          value={formData.extSource1.toFixed(2)}
        />
        <ReviewRow
          label="External Source 2"
          value={formData.extSource2.toFixed(2)}
        />
        <ReviewRow
          label="External Source 3"
          value={formData.extSource3.toFixed(2)}
        />
        <ReviewRow label="Education" value={formData.educationType} />
        <ReviewRow label="Family Status" value={formData.familyStatus} />
        <ReviewRow label="Housing Type" value={formData.housingType} />
      </ReviewSection>
    </div>
  )
}

function ReviewSection({
  title,
  onEdit,
  children,
}: {
  title: string
  onEdit: () => void
  children: React.ReactNode
}) {
  return (
    <div className="rounded-lg border border-border p-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-card-foreground">{title}</h4>
        <Button
          variant="ghost"
          size="sm"
          onClick={onEdit}
          className="h-7 text-xs text-primary"
        >
          <Pencil className="mr-1 h-3 w-3" />
          Edit
        </Button>
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-card-foreground">{value}</span>
    </div>
  )
}
