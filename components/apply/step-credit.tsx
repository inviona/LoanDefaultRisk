"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Info } from "lucide-react"
import {
  EDUCATION_TYPES,
  FAMILY_STATUSES,
  HOUSING_TYPES,
} from "@/lib/constants"
import type { LoanFormData } from "@/lib/types"

interface StepCreditProps {
  formData: LoanFormData
  onChange: (partial: Partial<LoanFormData>) => void
}

export function StepCredit({ formData, onChange }: StepCreditProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-card-foreground">
          Credit & Employment
        </h3>
        <p className="text-sm text-muted-foreground">
          External credit scores and employment details for the ML model.
        </p>
      </div>

      <TooltipProvider>
        {/* Years Employed */}
        <div className="space-y-2">
          <Label htmlFor="yearsEmployed">Years Employed</Label>
          <Input
            id="yearsEmployed"
            type="number"
            min={0}
            max={50}
            value={formData.yearsEmployed || ""}
            onChange={(e) =>
              onChange({ yearsEmployed: Number(e.target.value) })
            }
            placeholder="Years at current employer"
          />
        </div>

        {/* External Source Sliders */}
        <div className="space-y-5">
          <SliderField
            label="External Source 1"
            tooltip="Normalized score from the first external credit data source (0 = worst, 1 = best)"
            value={formData.extSource1}
            onChange={(v) => onChange({ extSource1: v })}
          />
          <SliderField
            label="External Source 2"
            tooltip="Normalized score from the second external credit data source (0 = worst, 1 = best)"
            value={formData.extSource2}
            onChange={(v) => onChange({ extSource2: v })}
          />
          <SliderField
            label="External Source 3"
            tooltip="Normalized score from the third external credit data source (0 = worst, 1 = best)"
            value={formData.extSource3}
            onChange={(v) => onChange({ extSource3: v })}
          />
        </div>

        {/* Selects */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Education</Label>
            <Select
              value={formData.educationType}
              onValueChange={(v) => onChange({ educationType: v })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {EDUCATION_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Family Status</Label>
            <Select
              value={formData.familyStatus}
              onValueChange={(v) => onChange({ familyStatus: v })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FAMILY_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Housing Type</Label>
          <Select
            value={formData.housingType}
            onValueChange={(v) => onChange({ housingType: v })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {HOUSING_TYPES.map((h) => (
                <SelectItem key={h} value={h}>
                  {h}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </TooltipProvider>
    </div>
  )
}

function SliderField({
  label,
  tooltip,
  value,
  onChange,
}: {
  label: string
  tooltip: string
  value: number
  onChange: (v: number) => void
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Label className="text-sm">{label}</Label>
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="h-3.5 w-3.5 text-muted-foreground" />
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-[220px] text-xs">{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        </div>
        <span className="font-mono text-sm font-medium text-foreground">
          {value.toFixed(2)}
        </span>
      </div>
      <Slider
        value={[value * 100]}
        min={0}
        max={100}
        step={1}
        onValueChange={([v]) => onChange(v / 100)}
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>0.00</span>
        <span>1.00</span>
      </div>
    </div>
  )
}
