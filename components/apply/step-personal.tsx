"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { GENDER_OPTIONS, INCOME_TYPES } from "@/lib/constants"
import type { LoanFormData } from "@/lib/types"
import { cn } from "@/lib/utils"

interface StepPersonalProps {
  formData: LoanFormData
  errors: Record<string, string>
  onChange: (partial: Partial<LoanFormData>) => void
}

export function StepPersonal({ formData, errors, onChange }: StepPersonalProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-card-foreground">
          Personal Information
        </h3>
        <p className="text-sm text-muted-foreground">
          Tell us about yourself to start your application.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => onChange({ firstName: e.target.value })}
            placeholder="John"
            className={cn(errors.firstName && "border-destructive")}
          />
          {errors.firstName && (
            <p className="text-xs text-destructive">{errors.firstName}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => onChange({ lastName: e.target.value })}
            placeholder="Doe"
            className={cn(errors.lastName && "border-destructive")}
          />
          {errors.lastName && (
            <p className="text-xs text-destructive">{errors.lastName}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="dob">Date of Birth</Label>
          <Input
            id="dob"
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => onChange({ dateOfBirth: e.target.value })}
            className={cn(errors.dateOfBirth && "border-destructive")}
          />
          {errors.dateOfBirth && (
            <p className="text-xs text-destructive">{errors.dateOfBirth}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Gender</Label>
          <Select
            value={formData.gender}
            onValueChange={(v) => onChange({ gender: v })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {GENDER_OPTIONS.map((g) => (
                <SelectItem key={g.value} value={g.value}>
                  {g.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Income Type</Label>
        <Select
          value={formData.incomeType}
          onValueChange={(v) => onChange({ incomeType: v })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {INCOME_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-lg border border-border p-3">
          <Label htmlFor="ownCar" className="cursor-pointer">
            Own a car?
          </Label>
          <Switch
            id="ownCar"
            checked={formData.ownCar}
            onCheckedChange={(v) => onChange({ ownCar: v })}
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border border-border p-3">
          <Label htmlFor="ownRealty" className="cursor-pointer">
            Own property?
          </Label>
          <Switch
            id="ownRealty"
            checked={formData.ownRealty}
            onCheckedChange={(v) => onChange({ ownRealty: v })}
          />
        </div>
      </div>
    </div>
  )
}
