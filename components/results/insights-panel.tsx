import { Lightbulb } from "lucide-react"

interface InsightsPanelProps {
  insights: string[]
}

export function InsightsPanel({ insights }: InsightsPanelProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-chart-3" />
        <h3 className="text-lg font-semibold text-card-foreground">
          AI Insights
        </h3>
      </div>
      <ul className="mt-4 space-y-3">
        {insights.map((insight, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span className="text-sm leading-relaxed text-muted-foreground">
              {insight}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
