"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { getRiskColor, getRiskLevel } from "@/lib/constants"
import { cn } from "@/lib/utils"

const PieChart = dynamic(
  () => import("recharts").then((mod) => mod.PieChart),
  { ssr: false }
)
const Pie = dynamic(
  () => import("recharts").then((mod) => mod.Pie),
  { ssr: false }
)
const Cell = dynamic(
  () => import("recharts").then((mod) => mod.Cell),
  { ssr: false }
)

interface RiskGaugeProps {
  score: number
  size?: number
  className?: string
  showLabel?: boolean
}

export function RiskGauge({
  score,
  size = 200,
  className,
  showLabel = true,
}: RiskGaugeProps) {
  const [mounted, setMounted] = useState(false)
  const [animatedScore, setAnimatedScore] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      const timer = setTimeout(() => setAnimatedScore(score), 100)
      return () => clearTimeout(timer)
    }
  }, [score, mounted])

  const riskLevel = getRiskLevel(score)
  const riskColor = getRiskColor(riskLevel)
  const remainingColor = "hsl(var(--muted))"

  const data = [
    { value: animatedScore },
    { value: 100 - animatedScore },
  ]

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="relative" style={{ width: size, height: size / 2 + 20 }}>
        {mounted ? (
          <PieChart width={size} height={size}>
            <Pie
              data={data}
              cx={size / 2}
              cy={size / 2}
              startAngle={180}
              endAngle={0}
              innerRadius={size * 0.32}
              outerRadius={size * 0.44}
              cornerRadius={4}
              paddingAngle={2}
              dataKey="value"
              animationBegin={0}
              animationDuration={1200}
              animationEasing="ease-out"
            >
              <Cell fill={riskColor} />
              <Cell fill={remainingColor} />
            </Pie>
          </PieChart>
        ) : (
          <div
            className="flex items-end justify-center"
            style={{ width: size, height: size / 2 + 20 }}
          >
            <div className="h-4 w-24 animate-pulse rounded bg-muted" />
          </div>
        )}

        {/* Center text */}
        {mounted && (
          <div
            className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center"
            style={{ top: size * 0.28 }}
          >
            <span
              className="font-bold tracking-tight"
              style={{
                fontSize: size * 0.16,
                color: riskColor,
              }}
            >
              {score}%
            </span>
          </div>
        )}
      </div>

      {showLabel && (
        <div className="mt-1 flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: riskColor }}
          />
          <span className="text-sm font-medium capitalize text-muted-foreground">
            {riskLevel} Risk
          </span>
        </div>
      )}
    </div>
  )
}
