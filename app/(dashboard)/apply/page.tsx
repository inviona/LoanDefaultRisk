import { MultiStepForm } from "@/components/apply/multi-step-form"

export default function ApplyPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          New Loan Application
        </h1>
        <p className="text-sm text-muted-foreground">
          Fill in your details below to get an instant AI-powered risk
          assessment.
        </p>
      </div>

      <MultiStepForm />
    </div>
  )
}
