"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { LoanFormData } from "@/lib/types"
import { cn } from "@/lib/utils"
import { DollarSign, Info } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface StepFinancialProps {
  formData: LoanFormData
  errors: Record<string, string>
  onChange: (partial: Partial<LoanFormData>) => void
}

export function StepFinancial({
  formData,
  errors,
  onChange,
}: StepFinancialProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-card-foreground">
          Financial Information
        </h3>
        <p className="text-sm text-muted-foreground">
          Provide your income and loan details for risk assessment.
        </p>
      </div>

      <TooltipProvider>
        <div className="grid gap-4 sm:grid-cols-2">
          <FinancialField
            id="totalIncome"
            label="Total Annual Income"
            tooltip="Your total annual income before taxes"
            value={formData.totalIncome}
            error={errors.totalIncome}
            onChange={(v) => onChange({ totalIncome: v })}
          />

          <FinancialField
            id="creditAmount"
            label="Credit Amount Requested"
            tooltip="The total loan amount you wish to borrow"
            value={formData.creditAmount}
            error={errors.creditAmount}
            onChange={(v) => onChange({ creditAmount: v })}
          />

          <FinancialField
            id="annuity"
            label="Loan Annuity"
            tooltip="The monthly payment amount for the loan"
            value={formData.annuity}
            error={errors.annuity}
            onChange={(v) => onChange({ annuity: v })}
          />

          <FinancialField
            id="goodsPrice"
            label="Goods Price"
            tooltip="The price of goods for which the loan is being requested"
            value={formData.goodsPrice}
            error={errors.goodsPrice}
            onChange={(v) => onChange({ goodsPrice: v })}
          />
        </div>
      </TooltipProvider>

      {/* Preview ratios */}
      {formData.totalIncome > 0 && formData.creditAmount > 0 && (
        <div className="rounded-lg border border-border bg-muted/50 p-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Quick Preview
          </p>
          <div className="grid gap-2 text-sm sm:grid-cols-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Credit-to-Income Ratio
              </span>
              <span
                className="font-mono font-medium"
                style={{
                  color:
                    formData.creditAmount / formData.totalIncome > 5
                      ? "hsl(var(--risk-high))"
                      : formData.creditAmount / formData.totalIncome > 3
                        ? "hsl(var(--risk-medium))"
                        : "hsl(var(--risk-low))",
                }}
              >
                {(formData.creditAmount / formData.totalIncome).toFixed(1)}x
              </span>
            </div>
            {formData.annuity > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Annuity-to-Income
                </span>
                <span
                  className="font-mono font-medium"
                  style={{
                    color:
                      formData.annuity / formData.totalIncome > 0.4
                        ? "hsl(var(--risk-high))"
                        : formData.annuity / formData.totalIncome > 0.25
                          ? "hsl(var(--risk-medium))"
                          : "hsl(var(--risk-low))",
                  }}
                >
                  {((formData.annuity / formData.totalIncome) * 100).toFixed(0)}
                  %
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function FinancialField({
  id,
  label,
  tooltip,
  value,
  error,
  onChange,
}: {
  id: string
  label: string
  tooltip: string
  value: number
  error?: string
  onChange: (v: number) => void
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5">
        <Label htmlFor={id}>{label}</Label>
        <Tooltip>
          <TooltipTrigger asChild>
            <Info className="h-3.5 w-3.5 text-muted-foreground" />
          </TooltipTrigger>
          <TooltipContent>
            <p className="max-w-[200px] text-xs">{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </div>
      <div className="relative">
        <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id={id}
          type="number"
          min={0}
          value={value || ""}
          onChange={(e) => onChange(Number(e.target.value))}
          className={cn("pl-9", error && "border-destructive")}
          placeholder="0"
        />
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
