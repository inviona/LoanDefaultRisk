export const INCOME_TYPES = [
  "Working",
  "Commercial associate",
  "Pensioner",
  "State servant",
  "Student",
] as const

export const EDUCATION_TYPES = [
  "Higher education",
  "Secondary / secondary special",
  "Incomplete higher",
  "Lower secondary",
  "Academic degree",
] as const

export const FAMILY_STATUSES = [
  "Married",
  "Single / not married",
  "Civil marriage",
  "Separated",
  "Widow",
] as const

export const HOUSING_TYPES = [
  "House / apartment",
  "With parents",
  "Municipal apartment",
  "Rented apartment",
  "Office apartment",
  "Co-op apartment",
] as const

export const GENDER_OPTIONS = [
  { label: "Male", value: "M" },
  { label: "Female", value: "F" },
] as const

export const RISK_THRESHOLDS = {
  LOW: 35,
  MEDIUM: 65,
} as const

export function getRiskLevel(score: number): "low" | "medium" | "high" {
  if (score < RISK_THRESHOLDS.LOW) return "low"
  if (score < RISK_THRESHOLDS.MEDIUM) return "medium"
  return "high"
}

export function getRiskColor(level: "low" | "medium" | "high"): string {
  switch (level) {
    case "low":
      return "hsl(var(--risk-low))"
    case "medium":
      return "hsl(var(--risk-medium))"
    case "high":
      return "hsl(var(--risk-high))"
  }
}

export const FORM_STEPS = [
  { id: 1, title: "Personal", description: "Basic information" },
  { id: 2, title: "Financial", description: "Income & credit" },
  { id: 3, title: "Employment", description: "Credit & work history" },
  { id: 4, title: "Review", description: "Confirm & submit" },
] as const

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "New Application", href: "/apply", icon: "FilePlus" },
  { label: "My Applications", href: "/dashboard", icon: "FileText" },
  { label: "Risk Profile", href: "/dashboard", icon: "Shield" },
] as const
