import { ClipboardList, Cpu, FileCheck } from "lucide-react"

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Submit Application",
    description:
      "Fill out a simple multi-step form with your personal, financial, and employment details. The process takes less than 5 minutes.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Analyzes Risk",
    description:
      "Our XGBoost model processes 15+ features including income ratios, credit scores, and employment history to generate a prediction.",
  },
  {
    icon: FileCheck,
    step: "03",
    title: "Get Instant Results",
    description:
      "Receive a detailed risk assessment with visual gauges, financial ratio breakdowns, credit score radar charts, and actionable recommendations.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-secondary/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            How It Works
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Three steps to smarter decisions
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step} className="relative text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <item.icon className="h-6 w-6" />
              </div>
              <span className="mt-4 block font-mono text-xs font-bold uppercase tracking-widest text-primary">
                Step {item.step}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
