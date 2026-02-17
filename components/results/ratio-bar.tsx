"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface RatioBarProps {
  label: string
  value: number
  maxValue?: number
  formatValue?: (v: number) => string
  thresholds?: { warn: number; danger: number }
  className?: string
}

export function RatioBar({
  label,
  value,
  maxValue = 1,
  formatValue,
  thresholds = { warn: 0.5, danger: 0.75 },
  className,
}: RatioBarProps) {
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(value), 150)
    return () => clearTimeout(timer)
  }, [value])

  const percentage = Math.min((animated / maxValue) * 100, 100)

  const barColor =
    value >= thresholds.danger
      ? "hsl(var(--risk-high))"
      : value >= thresholds.warn
        ? "hsl(var(--risk-medium))"
        : "hsl(var(--risk-low))"

  const displayValue = formatValue
    ? formatValue(value)
    : `${(value * 100).toFixed(0)}%`

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-sm font-semibold text-foreground">
          {displayValue}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${percentage}%`,
            backgroundColor: barColor,
          }}
        />
      </div>
    </div>
  )
}
