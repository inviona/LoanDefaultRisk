"use client"

import { useEffect, useState } from "react"
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts"

interface CreditRadarProps {
  extSource1: number
  extSource2: number
  extSource3: number
}

export function CreditRadar({
  extSource1,
  extSource2,
  extSource3,
}: CreditRadarProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const data = [
    { subject: "Credit Bureau 1", value: extSource1 * 100, fullMark: 100 },
    { subject: "Credit Bureau 2", value: extSource2 * 100, fullMark: 100 },
    { subject: "Credit Bureau 3", value: extSource3 * 100, fullMark: 100 },
  ]

  if (!mounted) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-32 w-32 animate-pulse rounded-full bg-muted" />
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
        <PolarGrid stroke="hsl(var(--border))" />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
        />
        <PolarRadiusAxis
          angle={90}
          domain={[0, 100]}
          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
        />
        <Radar
          name="Score"
          dataKey="value"
          stroke="hsl(var(--primary))"
          fill="hsl(var(--primary))"
          fillOpacity={0.2}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  )
}
