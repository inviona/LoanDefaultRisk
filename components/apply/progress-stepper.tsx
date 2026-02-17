import { Check } from "lucide-react"
import { FORM_STEPS } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface ProgressStepperProps {
  currentStep: number
}

export function ProgressStepper({ currentStep }: ProgressStepperProps) {
  return (
    <nav aria-label="Form progress" className="mb-8">
      <ol className="flex items-center gap-2">
        {FORM_STEPS.map((step, idx) => {
          const isCompleted = currentStep > step.id
          const isCurrent = currentStep === step.id

          return (
            <li key={step.id} className="flex flex-1 items-center gap-2">
              <div className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex w-full items-center gap-2">
                  {/* Step circle */}
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                      isCompleted && "bg-primary text-primary-foreground",
                      isCurrent &&
                        "border-2 border-primary bg-primary/10 text-primary",
                      !isCompleted &&
                        !isCurrent &&
                        "border-2 border-border bg-card text-muted-foreground"
                    )}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      step.id
                    )}
                  </div>

                  {/* Connector line */}
                  {idx < FORM_STEPS.length - 1 && (
                    <div
                      className={cn(
                        "h-0.5 flex-1 rounded-full transition-colors",
                        isCompleted ? "bg-primary" : "bg-border"
                      )}
                    />
                  )}
                </div>

                {/* Label */}
                <span
                  className={cn(
                    "text-xs font-medium transition-colors",
                    isCurrent ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <span className="hidden sm:inline">{step.title}</span>
                  <span className="sm:hidden">{step.id}</span>
                </span>
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
