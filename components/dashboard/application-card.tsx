import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { LoanApplication } from "@/lib/types"

import { getRiskColor } from "@/lib/constants"

const statusConfig: Record<
  string,
  { label: string; color: string }
> = {
  pending: {
    label: "Pending",
    color: "hsl(var(--risk-medium))",
  },
  approved: {
    label: "Approved",
    color: "hsl(var(--risk-low))",
  },
  rejected: {
    label: "Rejected",
    color: "hsl(var(--risk-high))",
  },
  in_review: {
    label: "In Review",
    color: "hsl(var(--primary))",
  },
}

export function ApplicationCard({
  application,
}: {
  application: LoanApplication
}) {
  const status = statusConfig[application.status] ?? statusConfig.pending

  return (
    <Link
      href={`/results/${application.id}`}
      className="group flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-center gap-4">
        {/* Risk indicator */}
        <div className="flex flex-col items-center gap-0.5">
          <div
            className="h-10 w-10 rounded-full border-2 flex items-center justify-center text-xs font-bold"
            style={{
              borderColor: getRiskColor(application.riskLevel),
              color: getRiskColor(application.riskLevel),
              backgroundColor: `${getRiskColor(application.riskLevel)}15`,
            }}
          >
            {application.riskScore}%
          </div>
        </div>

        <div>
          <p className="font-medium text-card-foreground">
            {application.loanType}
          </p>
          <p className="text-sm text-muted-foreground">
            ${application.amount.toLocaleString()} &middot;{" "}
            {new Date(application.submittedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Badge
          variant="outline"
          style={{
            borderColor: `${status.color}40`,
            color: status.color,
            backgroundColor: `${status.color}12`,
          }}
        >
          {status.label}
        </Badge>
        <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  )
}
